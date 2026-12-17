(()=>{var e0=[[[.72,.85,22.34],[1.21,.14,17.86],42,"\u706F\u706B\u6CBF\u77F3\u677F\u8FB9\u7F18\u94FA\u5F00\u3002\u76F8\u90BB\u677F\u9762\u7684\u5012\u89D2\u548C\u78E8\u635F\u7A0B\u5EA6\u7565\u6709\u5DEE\u522B\u3002"],[[6.3,9.8,12.9],[.4,2.5,1.2],41,"\u4ECE\u4E0A\u9762\u770B\uFF0C\u6F06\u6901\u3001\u706F\u5217\u548C\u5C71\u6CB3\u5728\u540C\u4E00\u5EA7\u4E3B\u5BA4\u4E2D\u3002"],[[7.04,1.17,9.59],[7.79,.49,11.75],47,"\u6C34\u94F6\u8D34\u8FD1\u6CB3\u5CB8\u65F6\u5F62\u6210\u4E00\u9053\u5411\u4E0B\u5F2F\u66F2\u7684\u4EAE\u8FB9\u3002\u5730\u5F62\u4E0E\u6D41\u5411\u5747\u4E3A\u63A8\u60F3\u3002"],[[.78,3.29,4.65],[0,3.1,3.53],39,"\u8FD1\u770B\u94DC\u94FA\u9996\u3001\u8854\u73AF\u548C\u6F06\u9762\u4E0A\u7684\u5F69\u7ED8\u3002\u73AF\u4E0E\u94FA\u9996\u5206\u522B\u6295\u5F71\u3002"],[[1.18,4.9,1.9],[.69,3.1,.45],52,"\u8FD1\u770B\u5185\u68FA\u4FA7\u9762\u7684\u7EC7\u9526\u548C\u7389\u9970\u3002\u6446\u653E\u65B9\u5F0F\u4E3A\u63A8\u60F3\u3002"],[[-5.32,12.9,2.87],[-6.4,16.78,.56],53,"\u65E5\u8F6E\u7531\u6F06\u7ED8\u3001\u94DC\u5708\u548C\u4E00\u5468\u5D4C\u73E0\u7EC4\u6210\u3002\u65E5\u4E2D\u9E1F\u548C\u661F\u4F4D\u4E3A\u827A\u672F\u63A8\u60F3\u3002"],[[2.55,1.871,25.797],[3.16,1.847,25.18],36,"\u8FD1\u770B\u51A0\u5E26\u4E0B\u7684\u53D1\u4E1D\u3001\u773C\u7751\u548C\u5507\u8FB9\u7684\u523B\u7EBF\u3002\u9762\u8C8C\u3001\u987B\u7709\u4E0E\u6B8B\u5F69\u7684\u5206\u5E03\u4E3A\u827A\u672F\u63A8\u6F14\u3002"],[[2.44,1.52,-14.21],[3.48,1.2,-14.65],56,"\u8FD1\u770B\u94DC\u9E64\u7684\u7FBD\u7247\u3001\u9888\u90E8\u548C\u5C40\u90E8\u94DC\u7EFF\u3002\u5730\u5BAB\u6C34\u79BD\u9648\u5217\u4E3A\u63A8\u60F3\u3002"],[[-3.32,2.18,-21.17],[-5.87,1.93,-23.22],38,"\u89C2\u5BDF\u53E0\u538B\u7684\u7B52\u74E6\u3001\u5377\u4E91\u7EB9\u74E6\u5F53\u548C\u6A90\u4E0B\u4F38\u51FA\u7684\u693D\u5934\u3002\u5BAB\u89C2\u5F62\u5236\u4E3A\u63A8\u6F14\u3002"],[[1.32,3.07,-33.61],[.1,2.74,-35.86],49,"\u517D\u9762\u94FA\u9996\u4E0B\u7684\u8854\u73AF\u4E0E\u6263\u94AE\u76F8\u5957\u3002\u7EB9\u6837\u548C\u95E8\u6247\u7ED3\u6784\u4E3A\u827A\u672F\u63A8\u60F3\u3002"],[[17.53,1.72,.87],[19.11,1.38,0],53,"\u6CBF\u7740\u53CC\u8033\u770B\u8179\u90E8\u7684\u4EA4\u9519\u7EB9\u5E26\u4E0E\u8DB3\u90E8\u7684\u517D\u9762\u3002\u88C5\u9970\u7EC6\u8282\u548C\u94DC\u7EFF\u5206\u5E03\u4E3A\u63A8\u60F3\u3002"],[[1.69,1.24,16.62],[2.46,.985,16],40,"\u706F\u76D8\u7684\u5377\u7EB9\u4E0B\u7559\u6709\u4E00\u5708\u6DF1\u8272\u94F8\u75D5\u3002\u9760\u8FD1\u706F\u82AF\u53EF\u89C1\u6CB9\u9762\u7684\u53CD\u5149\u3002"]];function Fh(i){let[[e,t,n],[s,r,o],a,A]=e0[i],c=Math.atan2(e-s,n-o),l=Math.atan2(r-t,Math.hypot(e-s,n-o));return{x:e,y:t,z:n,yaw:c,pitch:l,fov:a,note:A,focus:[3,4,6,7,10,11].includes(i)?Math.hypot(e-s,t-r,n-o):0}}var hs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},us={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hu=0,xl=1,uu=2;var Cl=1,lA=2,bi=3,Oi=0,sn=1,mt=2,Yi=0,bs=1,zo=2,wl=3,vl=4,fu=5,rs=100,du=101,pu=102,gu=103,mu=104,Eu=200,Bu=201,xu=202,Cu=203,za=204,Ha=205,wu=206,vu=207,Mu=208,yu=209,_u=210,Iu=211,bu=212,Su=213,Qu=214,hA=0,uA=1,fA=2,ki=3,dA=4,pA=5,gA=6,mA=7,EA=0,Tu=1,Du=2,Wi=0,Ru=1,Uu=2,Fu=3,BA=4,Pu=5,Lu=6,Nu=7;var Ml=300,Os=301,ks=302,xA=303,CA=304,Ho=306,Cn=1e3,ss=1001,Va=1002,tn=1003,Gu=1004;var Vo=1005;var Wt=1006,wA=1007;var Ln=1008,yl=1008,Jn=1009,_l=1010,Il=1011,Ur=1012,vA=1013,si=1014,Ei=1015,rn=1016,MA=1017,yA=1018,Fr=1020,bl=35902,Sl=35899,Ql=1021,Tl=1022,vn=1023,Cr=1026,Pr=1027,fs=1028,_A=1029,Dl=1030,IA=1031;var bA=1033,Yo=33776,Wo=33777,Xo=33778,Jo=33779,SA=35840,QA=35841,TA=35842,DA=35843,RA=36196,UA=37492,FA=37496,PA=37808,LA=37809,NA=37810,GA=37811,OA=37812,kA=37813,zA=37814,HA=37815,VA=37816,YA=37817,WA=37818,XA=37819,JA=37820,KA=37821,qA=36492,ZA=36494,jA=36495,$A=36283,ec=36284,tc=36285,nc=36286;var po=2300,Ya=2301,Oa=2302,al=2400,Al=2401,cl=2402;var Ou=3200,ku=3201;var ic=0,zu=1,Xi="",Ut="srgb",Ss="srgb-linear",go="linear",wt="srgb";var Is=7680;var ll=519,Hu=512,Vu=513,Yu=514,Rl=515,Wu=516,Xu=517,Ju=518,Ku=519,hl=35044,Ul=35048;var Fl="300 es",di=2e3,mo=2001;var Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ph=1234567,lo=Math.PI/180,Qs=180/Math.PI;function zs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function Pl(i,e){return(i%e+e)%e}function t0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function n0(i,e,t){return i!==e?(t-i)/(e-i):0}function ho(i,e,t){return(1-t)*i+t*e}function i0(i,e,t,n){return ho(i,e,1-Math.exp(-t*n))}function s0(i,e=1){return e-Math.abs(Pl(i,e*2)-e)}function r0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function o0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function a0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function A0(i,e){return i+Math.random()*(e-i)}function c0(i){return i*(.5-Math.random())}function l0(i){i!==void 0&&(Ph=i);let e=Ph+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function h0(i){return i*lo}function u0(i){return i*Qs}function f0(i){return(i&i-1)===0&&i!==0}function d0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function p0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function g0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),A=o(t/2),c=r((e+n)/2),l=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),u=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*l,A*h,A*d,a*c);break;case"YZY":i.set(A*d,a*l,A*h,a*c);break;case"ZXZ":i.set(A*h,A*d,a*l,a*c);break;case"XZX":i.set(a*l,A*m,A*u,a*c);break;case"YXY":i.set(A*u,a*l,A*m,a*c);break;case"ZYZ":i.set(A*m,A*u,a*l,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Br(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ko={DEG2RAD:lo,RAD2DEG:Qs,generateUUID:zs,clamp:ft,euclideanModulo:Pl,mapLinear:t0,inverseLerp:n0,lerp:ho,damp:i0,pingpong:s0,smoothstep:r0,smootherstep:o0,randInt:a0,randFloat:A0,randFloatSpread:c0,seededRandom:l0,degToRad:h0,radToDeg:u0,isPowerOfTwo:f0,ceilPowerOfTwo:d0,floorPowerOfTwo:p0,setQuaternionFromProperEuler:g0,normalize:bn,denormalize:Br},Ge=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let A=n[s+0],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o+0],u=r[o+1],m=r[o+2],g=r[o+3];if(a===0){e[t+0]=A,e[t+1]=c,e[t+2]=l,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=m,e[t+3]=g;return}if(h!==g||A!==d||c!==u||l!==m){let f=1-a,p=A*d+c*u+l*m+h*g,E=p>=0?1:-1,C=1-p*p;if(C>Number.EPSILON){let M=Math.sqrt(C),b=Math.atan2(M,p*E);f=Math.sin(f*b)/M,a=Math.sin(a*b)/M}let B=a*E;if(A=A*f+d*B,c=c*f+u*B,l=l*f+m*B,h=h*f+g*B,f===1-a){let M=1/Math.sqrt(A*A+c*c+l*l+h*h);A*=M,c*=M,l*=M,h*=M}}e[t]=A,e[t+1]=c,e[t+2]=l,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],A=n[s+1],c=n[s+2],l=n[s+3],h=r[o],d=r[o+1],u=r[o+2],m=r[o+3];return e[t]=a*m+l*h+A*u-c*d,e[t+1]=A*m+l*d+c*h-a*u,e[t+2]=c*m+l*u+a*d-A*h,e[t+3]=l*m-a*h-A*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,A=Math.sin,c=a(n/2),l=a(s/2),h=a(r/2),d=A(n/2),u=A(s/2),m=A(r/2);switch(o){case"XYZ":this._x=d*l*h+c*u*m,this._y=c*u*h-d*l*m,this._z=c*l*m+d*u*h,this._w=c*l*h-d*u*m;break;case"YXZ":this._x=d*l*h+c*u*m,this._y=c*u*h-d*l*m,this._z=c*l*m-d*u*h,this._w=c*l*h+d*u*m;break;case"ZXY":this._x=d*l*h-c*u*m,this._y=c*u*h+d*l*m,this._z=c*l*m+d*u*h,this._w=c*l*h-d*u*m;break;case"ZYX":this._x=d*l*h-c*u*m,this._y=c*u*h+d*l*m,this._z=c*l*m-d*u*h,this._w=c*l*h+d*u*m;break;case"YZX":this._x=d*l*h+c*u*m,this._y=c*u*h+d*l*m,this._z=c*l*m-d*u*h,this._w=c*l*h-d*u*m;break;case"XZY":this._x=d*l*h-c*u*m,this._y=c*u*h-d*l*m,this._z=c*l*m+d*u*h,this._w=c*l*h+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],A=t[9],c=t[2],l=t[6],h=t[10],d=n+a+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(l-A)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(l-A)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(A+l)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(A+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,A=t._y,c=t._z,l=t._w;return this._x=n*l+o*a+s*c-r*A,this._y=s*l+o*A+r*a-n*c,this._z=r*l+o*c+n*A-s*a,this._w=o*l-n*a-s*A-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let A=1-a*a;if(A<=Number.EPSILON){let u=1-t;return this._w=u*o+t*this._w,this._x=u*n+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let c=Math.sqrt(A),l=Math.atan2(c,a),h=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,A=e.w,c=2*(o*s-a*n),l=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+A*c+o*h-a*l,this.y=n+A*l+a*c-r*h,this.z=s+A*h+r*l-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,A=t.z;return this.x=s*A-r*a,this.y=r*o-n*A,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fc.copy(this).projectOnVector(e),this.sub(Fc)}reflect(e){return this.sub(Fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fc=new j,Lh=new ln,ut=class i{constructor(e,t,n,s,r,o,a,A,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,A,c)}set(e,t,n,s,r,o,a,A,c){let l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=A,l[6]=n,l[7]=o,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],A=n[6],c=n[1],l=n[4],h=n[7],d=n[2],u=n[5],m=n[8],g=s[0],f=s[3],p=s[6],E=s[1],C=s[4],B=s[7],M=s[2],b=s[5],T=s[8];return r[0]=o*g+a*E+A*M,r[3]=o*f+a*C+A*b,r[6]=o*p+a*B+A*T,r[1]=c*g+l*E+h*M,r[4]=c*f+l*C+h*b,r[7]=c*p+l*B+h*T,r[2]=d*g+u*E+m*M,r[5]=d*f+u*C+m*b,r[8]=d*p+u*B+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],A=e[6],c=e[7],l=e[8];return t*o*l-t*a*c-n*r*l+n*a*A+s*r*c-s*o*A}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],A=e[6],c=e[7],l=e[8],h=l*o-a*c,d=a*A-l*r,u=c*r-o*A,m=t*h+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=h*g,e[1]=(s*c-l*n)*g,e[2]=(a*n-s*o)*g,e[3]=d*g,e[4]=(l*t-s*A)*g,e[5]=(s*r-a*t)*g,e[6]=u*g,e[7]=(n*A-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let A=Math.cos(r),c=Math.sin(r);return this.set(n*A,n*c,-n*(A*o+c*a)+o+e,-s*c,s*A,-s*(-c*o+A*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Pc.makeScale(e,t)),this}rotate(e){return this.premultiply(Pc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pc=new ut;function Ll(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qu(){let i=wr("canvas");return i.style.display="block",i}var Nh={};function vr(i){i in Nh||(Nh[i]=!0,console.warn(i))}function Zu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Gh=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oh=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m0(){let i={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ss]:{primaries:e,whitePoint:n,transfer:go,toXYZ:Gh,fromXYZ:Oh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Gh,fromXYZ:Oh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var dt=m0();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rr,Wa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=wr("canvas")),rr.width=e.width,rr.height=e.height;let s=rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},E0=0,yi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lc(s[o].image)):r.push(Lc(s[o]))}else r=Lc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var B0=0,Nc=new j,$t=class i extends Mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ss,s=ss,r=Wt,o=Ln,a=vn,A=Jn,c=i.DEFAULT_ANISOTROPY,l=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=zs(),this.name="",this.source=new yi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=A,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Nc).x}get height(){return this.source.getSize(Nc).y}get depth(){return this.source.getSize(Nc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ml)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cn:e.x=e.x-Math.floor(e.x);break;case ss:e.x=e.x<0?0:1;break;case Va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cn:e.y=e.y-Math.floor(e.y);break;case ss:e.y=e.y<0?0:1;break;case Va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=Ml;$t.DEFAULT_ANISOTROPY=1;var gt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,A=e.elements,c=A[0],l=A[4],h=A[8],d=A[1],u=A[5],m=A[9],g=A[2],f=A[6],p=A[10];if(Math.abs(l-d)<.01&&Math.abs(h-g)<.01&&Math.abs(m-f)<.01){if(Math.abs(l+d)<.1&&Math.abs(h+g)<.1&&Math.abs(m+f)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,B=(u+1)/2,M=(p+1)/2,b=(l+d)/4,T=(h+g)/4,L=(m+f)/4;return C>B&&C>M?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=b/n,r=T/n):B>M?B<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(B),n=b/s,r=L/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=T/r,s=L/r),this.set(n,s,r,t),this}let E=Math.sqrt((f-m)*(f-m)+(h-g)*(h-g)+(d-l)*(d-l));return Math.abs(E)<.001&&(E=1),this.x=(f-m)/E,this.y=(h-g)/E,this.z=(d-l)/E,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends Mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new $t(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new yi(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ts=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ds=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(no),ma.subVectors(this.max,no),or.subVectors(e.a,no),ar.subVectors(e.b,no),Ar.subVectors(e.c,no),Zi.subVectors(ar,or),ji.subVectors(Ar,ar),vs.subVectors(or,Ar);let t=[0,-Zi.z,Zi.y,0,-ji.z,ji.y,0,-vs.z,vs.y,Zi.z,0,-Zi.x,ji.z,0,-ji.x,vs.z,0,-vs.x,-Zi.y,Zi.x,0,-ji.y,ji.x,0,-vs.y,vs.x,0];return!Gc(t,or,ar,Ar,ma)||(t=[1,0,0,0,1,0,0,0,1],!Gc(t,or,ar,Ar,ma))?!1:(Ea.crossVectors(Zi,ji),t=[Ea.x,Ea.y,Ea.z],Gc(t,or,ar,Ar,ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new j,new j,new j,new j,new j,new j,new j,new j],hi=new j,ga=new ni,or=new j,ar=new j,Ar=new j,Zi=new j,ji=new j,vs=new j,no=new j,ma=new j,Ea=new j,Ms=new j;function Gc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ms.fromArray(i,r);let a=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),A=e.dot(Ms),c=t.dot(Ms),l=n.dot(Ms);if(Math.max(-Math.max(A,c,l),Math.min(A,c,l))>a)return!1}return!0}var x0=new ni,io=new j,Oc=new j,Vn=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):x0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);let t=io.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(io,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(Oc)),this.expandByPoint(io.copy(e.center).sub(Oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fi=new j,kc=new j,Ba=new j,$i=new j,zc=new j,xa=new j,Hc=new j,Rs=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){kc.copy(e).add(t).multiplyScalar(.5),Ba.copy(t).sub(e).normalize(),$i.copy(this.origin).sub(kc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ba),a=$i.dot(this.direction),A=-$i.dot(Ba),c=$i.lengthSq(),l=Math.abs(1-o*o),h,d,u,m;if(l>0)if(h=o*A-a,d=o*a-A,m=r*l,h>=0)if(d>=-m)if(d<=m){let g=1/l;h*=g,d*=g,u=h*(h+o*d+2*a)+d*(o*h+d+2*A)+c}else d=r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*A)+c;else d=-r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*A)+c;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-A),r),u=-h*h+d*(d+2*A)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-A),r),u=d*(d+2*A)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-A),r),u=-h*h+d*(d+2*A)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*A)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(kc).addScaledVector(Ba,d),u}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,A=n+o;return A<0?null:a<0?this.at(A,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,A,c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),l>=0?(r=(e.min.y-d.y)*l,o=(e.max.y-d.y)*l):(r=(e.max.y-d.y)*l,o=(e.min.y-d.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,A=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,A=(e.min.z-d.z)*h),n>A||a>s)||((a>n||n!==n)&&(n=a),(A<s||s!==s)&&(s=A),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,s,r){zc.subVectors(t,e),xa.subVectors(n,e),Hc.crossVectors(zc,xa);let o=this.direction.dot(Hc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$i.subVectors(this.origin,e);let A=a*this.direction.dot(xa.crossVectors($i,xa));if(A<0)return null;let c=a*this.direction.dot(zc.cross($i));if(c<0||A+c>o)return null;let l=-a*$i.dot(Hc);return l<0?null:this.at(l/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class i{constructor(e,t,n,s,r,o,a,A,c,l,h,d,u,m,g,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,A,c,l,h,d,u,m,g,f)}set(e,t,n,s,r,o,a,A,c,l,h,d,u,m,g,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=A,p[2]=c,p[6]=l,p[10]=h,p[14]=d,p[3]=u,p[7]=m,p[11]=g,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/cr.setFromMatrixColumn(e,0).length(),r=1/cr.setFromMatrixColumn(e,1).length(),o=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),A=Math.cos(s),c=Math.sin(s),l=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*l,u=o*h,m=a*l,g=a*h;t[0]=A*l,t[4]=-A*h,t[8]=c,t[1]=u+m*c,t[5]=d-g*c,t[9]=-a*A,t[2]=g-d*c,t[6]=m+u*c,t[10]=o*A}else if(e.order==="YXZ"){let d=A*l,u=A*h,m=c*l,g=c*h;t[0]=d+g*a,t[4]=m*a-u,t[8]=o*c,t[1]=o*h,t[5]=o*l,t[9]=-a,t[2]=u*a-m,t[6]=g+d*a,t[10]=o*A}else if(e.order==="ZXY"){let d=A*l,u=A*h,m=c*l,g=c*h;t[0]=d-g*a,t[4]=-o*h,t[8]=m+u*a,t[1]=u+m*a,t[5]=o*l,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*A}else if(e.order==="ZYX"){let d=o*l,u=o*h,m=a*l,g=a*h;t[0]=A*l,t[4]=m*c-u,t[8]=d*c+g,t[1]=A*h,t[5]=g*c+d,t[9]=u*c-m,t[2]=-c,t[6]=a*A,t[10]=o*A}else if(e.order==="YZX"){let d=o*A,u=o*c,m=a*A,g=a*c;t[0]=A*l,t[4]=g-d*h,t[8]=m*h+u,t[1]=h,t[5]=o*l,t[9]=-a*l,t[2]=-c*l,t[6]=u*h+m,t[10]=d-g*h}else if(e.order==="XZY"){let d=o*A,u=o*c,m=a*A,g=a*c;t[0]=A*l,t[4]=-h,t[8]=c*l,t[1]=d*h+g,t[5]=o*l,t[9]=u*h-m,t[2]=m*h-u,t[6]=a*l,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(C0,e,w0)}lookAt(e,t,n){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),es.crossVectors(n,zn),es.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),es.crossVectors(n,zn)),es.normalize(),Ca.crossVectors(zn,es),s[0]=es.x,s[4]=Ca.x,s[8]=zn.x,s[1]=es.y,s[5]=Ca.y,s[9]=zn.y,s[2]=es.z,s[6]=Ca.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],A=n[8],c=n[12],l=n[1],h=n[5],d=n[9],u=n[13],m=n[2],g=n[6],f=n[10],p=n[14],E=n[3],C=n[7],B=n[11],M=n[15],b=s[0],T=s[4],L=s[8],_=s[12],w=s[1],U=s[5],X=s[9],N=s[13],F=s[2],J=s[6],te=s[10],ne=s[14],se=s[3],re=s[7],ge=s[11],$=s[15];return r[0]=o*b+a*w+A*F+c*se,r[4]=o*T+a*U+A*J+c*re,r[8]=o*L+a*X+A*te+c*ge,r[12]=o*_+a*N+A*ne+c*$,r[1]=l*b+h*w+d*F+u*se,r[5]=l*T+h*U+d*J+u*re,r[9]=l*L+h*X+d*te+u*ge,r[13]=l*_+h*N+d*ne+u*$,r[2]=m*b+g*w+f*F+p*se,r[6]=m*T+g*U+f*J+p*re,r[10]=m*L+g*X+f*te+p*ge,r[14]=m*_+g*N+f*ne+p*$,r[3]=E*b+C*w+B*F+M*se,r[7]=E*T+C*U+B*J+M*re,r[11]=E*L+C*X+B*te+M*ge,r[15]=E*_+C*N+B*ne+M*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],A=e[9],c=e[13],l=e[2],h=e[6],d=e[10],u=e[14],m=e[3],g=e[7],f=e[11],p=e[15];return m*(+r*A*h-s*c*h-r*a*d+n*c*d+s*a*u-n*A*u)+g*(+t*A*u-t*c*d+r*o*d-s*o*u+s*c*l-r*A*l)+f*(+t*c*h-t*a*u-r*o*h+n*o*u+r*a*l-n*c*l)+p*(-s*a*l-t*A*h+t*a*d+s*o*h-n*o*d+n*A*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],A=e[6],c=e[7],l=e[8],h=e[9],d=e[10],u=e[11],m=e[12],g=e[13],f=e[14],p=e[15],E=h*f*c-g*d*c+g*A*u-a*f*u-h*A*p+a*d*p,C=m*d*c-l*f*c-m*A*u+o*f*u+l*A*p-o*d*p,B=l*g*c-m*h*c+m*a*u-o*g*u-l*a*p+o*h*p,M=m*h*A-l*g*A-m*a*d+o*g*d+l*a*f-o*h*f,b=t*E+n*C+s*B+r*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return e[0]=E*T,e[1]=(g*d*r-h*f*r-g*s*u+n*f*u+h*s*p-n*d*p)*T,e[2]=(a*f*r-g*A*r+g*s*c-n*f*c-a*s*p+n*A*p)*T,e[3]=(h*A*r-a*d*r-h*s*c+n*d*c+a*s*u-n*A*u)*T,e[4]=C*T,e[5]=(l*f*r-m*d*r+m*s*u-t*f*u-l*s*p+t*d*p)*T,e[6]=(m*A*r-o*f*r-m*s*c+t*f*c+o*s*p-t*A*p)*T,e[7]=(o*d*r-l*A*r+l*s*c-t*d*c-o*s*u+t*A*u)*T,e[8]=B*T,e[9]=(m*h*r-l*g*r-m*n*u+t*g*u+l*n*p-t*h*p)*T,e[10]=(o*g*r-m*a*r+m*n*c-t*g*c-o*n*p+t*a*p)*T,e[11]=(l*a*r-o*h*r-l*n*c+t*h*c+o*n*u-t*a*u)*T,e[12]=M*T,e[13]=(l*g*s-m*h*s+m*n*d-t*g*d-l*n*f+t*h*f)*T,e[14]=(m*a*s-o*g*s-m*n*A+t*g*A+o*n*f-t*a*f)*T,e[15]=(o*h*s-l*a*s+l*n*A-t*h*A-o*n*d+t*a*d)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,A=e.z,c=r*o,l=r*a;return this.set(c*o+n,c*a-s*A,c*A+s*a,0,c*a+s*A,l*a+n,l*A-s*o,0,c*A-s*a,l*A+s*o,r*A*A+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,A=t._w,c=r+r,l=o+o,h=a+a,d=r*c,u=r*l,m=r*h,g=o*l,f=o*h,p=a*h,E=A*c,C=A*l,B=A*h,M=n.x,b=n.y,T=n.z;return s[0]=(1-(g+p))*M,s[1]=(u+B)*M,s[2]=(m-C)*M,s[3]=0,s[4]=(u-B)*b,s[5]=(1-(d+p))*b,s[6]=(f+E)*b,s[7]=0,s[8]=(m+C)*T,s[9]=(f-E)*T,s[10]=(1-(d+g))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=cr.set(s[0],s[1],s[2]).length(),o=cr.set(s[4],s[5],s[6]).length(),a=cr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ui.copy(this);let c=1/r,l=1/o,h=1/a;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=l,ui.elements[5]*=l,ui.elements[6]*=l,ui.elements[8]*=h,ui.elements[9]*=h,ui.elements[10]*=h,t.setFromRotationMatrix(ui),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=di,A=!1){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),m,g;if(A)m=r/(o-r),g=o*r/(o-r);else if(a===di)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===mo)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=di,A=!1){let c=this.elements,l=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),m,g;if(A)m=1/(o-r),g=o/(o-r);else if(a===di)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===mo)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new j,ui=new At,C0=new j(0,0,0),w0=new j(1,1,1),es=new j,Ca=new j,zn=new j,kh=new At,zh=new ln,ii=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],A=s[1],c=s[5],l=s[9],h=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(A,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zh.setFromEuler(this),this.setFromQuaternion(zh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Eo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},v0=0,Hh=new j,lr=new ln,Pi=new At,wa=new j,so=new j,M0=new j,y0=new ln,Vh=new j(1,0,0),Yh=new j(0,1,0),Wh=new j(0,0,1),Xh={type:"added"},_0={type:"removed"},hr={type:"childadded",child:null},Vc={type:"childremoved",child:null},xt=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new j,t=new ii,n=new ln,s=new j(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new ut}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.multiply(lr),this}rotateOnWorldAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.premultiply(lr),this}rotateX(e){return this.rotateOnAxis(Vh,e)}rotateY(e){return this.rotateOnAxis(Yh,e)}rotateZ(e){return this.rotateOnAxis(Wh,e)}translateOnAxis(e,t){return Hh.copy(e).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vh,e)}translateY(e){return this.translateOnAxis(Yh,e)}translateZ(e){return this.translateOnAxis(Wh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wa.copy(e):wa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(so,wa,this.up):Pi.lookAt(wa,so,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Pi),this.quaternion.premultiply(lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xh),hr.child=e,this.dispatchEvent(hr),hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_0),Vc.child=e,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xh),hr.child=e,this.dispatchEvent(hr),hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,e,M0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,y0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,A){return a[A.uuid]===void 0&&(a[A.uuid]=A.toJSON(e)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let A=a.shapes;if(Array.isArray(A))for(let c=0,l=A.length;c<l;c++){let h=A[c];r(e.shapes,h)}else r(e.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let A=0,c=this.material.length;A<c;A++)a.push(r(e.materials,this.material[A]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let A=this.animations[a];s.animations.push(r(e.animations,A))}}if(t){let a=o(e.geometries),A=o(e.materials),c=o(e.textures),l=o(e.images),h=o(e.shapes),d=o(e.skeletons),u=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),A.length>0&&(n.materials=A),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let A=[];for(let c in a){let l=a[c];delete l.metadata,A.push(l)}return A}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};xt.DEFAULT_UP=new j(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new j,Li=new j,Yc=new j,Ni=new j,ur=new j,fr=new j,Jh=new j,Wc=new j,Xc=new j,Jc=new j,Kc=new gt,qc=new gt,Zc=new gt,is=class i{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fi.subVectors(e,t),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fi.subVectors(s,t),Li.subVectors(n,t),Yc.subVectors(e,t);let o=fi.dot(fi),a=fi.dot(Li),A=fi.dot(Yc),c=Li.dot(Li),l=Li.dot(Yc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,u=(c*A-a*l)*d,m=(o*l-a*A)*d;return r.set(1-u-m,m,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,s,r,o,a,A){return this.getBarycoord(e,t,n,s,Ni)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,Ni.x),A.addScaledVector(o,Ni.y),A.addScaledVector(a,Ni.z),A)}static getInterpolatedAttribute(e,t,n,s,r,o){return Kc.setScalar(0),qc.setScalar(0),Zc.setScalar(0),Kc.fromBufferAttribute(e,t),qc.fromBufferAttribute(e,n),Zc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Kc,r.x),o.addScaledVector(qc,r.y),o.addScaledVector(Zc,r.z),o}static isFrontFacing(e,t,n,s){return fi.subVectors(n,t),Li.subVectors(e,t),fi.cross(Li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),fi.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ur.subVectors(s,n),fr.subVectors(r,n),Wc.subVectors(e,n);let A=ur.dot(Wc),c=fr.dot(Wc);if(A<=0&&c<=0)return t.copy(n);Xc.subVectors(e,s);let l=ur.dot(Xc),h=fr.dot(Xc);if(l>=0&&h<=l)return t.copy(s);let d=A*h-l*c;if(d<=0&&A>=0&&l<=0)return o=A/(A-l),t.copy(n).addScaledVector(ur,o);Jc.subVectors(e,r);let u=ur.dot(Jc),m=fr.dot(Jc);if(m>=0&&u<=m)return t.copy(r);let g=u*c-A*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(fr,a);let f=l*m-u*h;if(f<=0&&h-l>=0&&u-m>=0)return Jh.subVectors(r,s),a=(h-l)/(h-l+(u-m)),t.copy(s).addScaledVector(Jh,a);let p=1/(f+g+d);return o=g*p,a=d*p,t.copy(n).addScaledVector(ur,o).addScaledVector(fr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},va={h:0,s:0,l:0};function jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=Pl(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=jc(o,r,e+1/3),this.g=jc(o,r,e),this.b=jc(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=ju[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return dt.workingToColorSpace(Bn.copy(this),e),Math.round(ft(Bn.r*255,0,255))*65536+Math.round(ft(Bn.g*255,0,255))*256+Math.round(ft(Bn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Bn.copy(this),t);let n=Bn.r,s=Bn.g,r=Bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),A,c,l=(a+o)/2;if(a===o)A=0,c=0;else{let h=o-a;switch(c=l<=.5?h/(o+a):h/(2-o-a),o){case n:A=(s-r)/h+(s<r?6:0);break;case s:A=(r-n)/h+2;break;case r:A=(n-s)/h+4;break}A/=6}return e.h=A,e.s=c,e.l=l,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=Ut){dt.workingToColorSpace(Bn.copy(this),e);let t=Bn.r,n=Bn.g,s=Bn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(va);let n=ho(ts.h,va.h,t),s=ho(ts.s,va.s,t),r=ho(ts.l,va.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new We;We.NAMES=ju;var I0=0,_i=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=bs,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=Ha,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(n.blending=this.blending),this.side!==Oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==za&&(n.blendSrc=this.blendSrc),this.blendDst!==Ha&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let A=r[a];delete A.metadata,o.push(A)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},un=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=EA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var jt=new j,Ma=new Ge,b0=0,ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:b0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hl,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ma.fromBufferAttribute(this,t),Ma.applyMatrix3(e),this.setXY(t,Ma.x,Ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Br(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Br(t,this.array)),t}setX(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Br(t,this.array)),t}setY(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Br(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Br(t,this.array)),t}setW(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),s=bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),s=bn(s,this.array),r=bn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hl&&(e.usage=this.usage),e}};var Bo=class extends ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xo=class extends ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},S0=0,ti=new At,$c=new xt,dr=new j,Hn=new ni,ro=new ni,cn=new j,tt=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ll(e)?xo:Bo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return $c.lookAt(e),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(Hn.min,ro.min),Hn.expandByPoint(cn),cn.addVectors(Hn.max,ro.max),Hn.expandByPoint(cn)):(Hn.expandByPoint(ro.min),Hn.expandByPoint(ro.max))}Hn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(cn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],A=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++)cn.fromBufferAttribute(a,c),A&&(dr.fromBufferAttribute(e,c),cn.add(dr)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ct(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],A=[];for(let L=0;L<n.count;L++)a[L]=new j,A[L]=new j;let c=new j,l=new j,h=new j,d=new Ge,u=new Ge,m=new Ge,g=new j,f=new j;function p(L,_,w){c.fromBufferAttribute(n,L),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,w),d.fromBufferAttribute(r,L),u.fromBufferAttribute(r,_),m.fromBufferAttribute(r,w),l.sub(c),h.sub(c),u.sub(d),m.sub(d);let U=1/(u.x*m.y-m.x*u.y);isFinite(U)&&(g.copy(l).multiplyScalar(m.y).addScaledVector(h,-u.y).multiplyScalar(U),f.copy(h).multiplyScalar(u.x).addScaledVector(l,-m.x).multiplyScalar(U),a[L].add(g),a[_].add(g),a[w].add(g),A[L].add(f),A[_].add(f),A[w].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,_=E.length;L<_;++L){let w=E[L],U=w.start,X=w.count;for(let N=U,F=U+X;N<F;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let C=new j,B=new j,M=new j,b=new j;function T(L){M.fromBufferAttribute(s,L),b.copy(M);let _=a[L];C.copy(_),C.sub(M.multiplyScalar(M.dot(_))).normalize(),B.crossVectors(b,_);let U=B.dot(A[L])<0?-1:1;o.setXYZW(L,C.x,C.y,C.z,U)}for(let L=0,_=E.length;L<_;++L){let w=E[L],U=w.start,X=w.count;for(let N=U,F=U+X;N<F;N+=3)T(e.getX(N+0)),T(e.getX(N+1)),T(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new j,r=new j,o=new j,a=new j,A=new j,c=new j,l=new j,h=new j;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),g=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,f),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),a.fromBufferAttribute(n,m),A.fromBufferAttribute(n,g),c.fromBufferAttribute(n,f),a.add(l),A.add(l),c.add(l),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,A.x,A.y,A.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(a,A){let c=a.array,l=a.itemSize,h=a.normalized,d=new c.constructor(A.length*l),u=0,m=0;for(let g=0,f=A.length;g<f;g++){a.isInterleavedBufferAttribute?u=A[g]*a.data.stride+a.offset:u=A[g]*l;for(let p=0;p<l;p++)d[m++]=c[u++]}return new ct(d,l,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let A=s[a],c=e(A,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let A=[],c=r[a];for(let l=0,h=c.length;l<h;l++){let d=c[l],u=e(d,n);A.push(u)}t.morphAttributes[a]=A}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,A=o.length;a<A;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let A=this.parameters;for(let c in A)A[c]!==void 0&&(e[c]=A[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let A in n){let c=n[A];e.data.attributes[A]=c.toJSON(e.data)}let s={},r=!1;for(let A in this.morphAttributes){let c=this.morphAttributes[A],l=[];for(let h=0,d=c.length;h<d;h++){let u=c[h];l.push(u.toJSON(e.data))}l.length>0&&(s[A]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let l=s[c];this.setAttribute(c,l.clone(t))}let r=e.morphAttributes;for(let c in r){let l=[],h=r[c];for(let d=0,u=h.length;d<u;d++)l.push(h[d].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,l=o.length;c<l;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let A=e.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kh=new At,ys=new Rs,ya=new Vn,qh=new j,_a=new j,Ia=new j,ba=new j,el=new j,Sa=new j,Zh=new j,Qa=new j,lt=class extends xt{constructor(e=new tt,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Sa.set(0,0,0);for(let A=0,c=r.length;A<c;A++){let l=a[A],h=r[A];l!==0&&(el.fromBufferAttribute(h,e),o?Sa.addScaledVector(el,l):Sa.addScaledVector(el.sub(t),l))}t.add(Sa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!(ya.containsPoint(ys.origin)===!1&&(ys.intersectSphere(ya,qh)===null||ys.origin.distanceToSquared(qh)>(e.far-e.near)**2))&&(Kh.copy(r).invert(),ys.copy(e.ray).applyMatrix4(Kh),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,A=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let f=d[m],p=o[f.materialIndex],E=Math.max(f.start,u.start),C=Math.min(a.count,Math.min(f.start+f.count,u.start+u.count));for(let B=E,M=C;B<M;B+=3){let b=a.getX(B),T=a.getX(B+1),L=a.getX(B+2);s=Ta(this,p,e,n,c,l,h,b,T,L),s&&(s.faceIndex=Math.floor(B/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let f=m,p=g;f<p;f+=3){let E=a.getX(f),C=a.getX(f+1),B=a.getX(f+2);s=Ta(this,o,e,n,c,l,h,E,C,B),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(A!==void 0)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let f=d[m],p=o[f.materialIndex],E=Math.max(f.start,u.start),C=Math.min(A.count,Math.min(f.start+f.count,u.start+u.count));for(let B=E,M=C;B<M;B+=3){let b=B,T=B+1,L=B+2;s=Ta(this,p,e,n,c,l,h,b,T,L),s&&(s.faceIndex=Math.floor(B/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),g=Math.min(A.count,u.start+u.count);for(let f=m,p=g;f<p;f+=3){let E=f,C=f+1,B=f+2;s=Ta(this,o,e,n,c,l,h,E,C,B),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Q0(i,e,t,n,s,r,o,a){let A;if(e.side===sn?A=n.intersectTriangle(o,r,s,!0,a):A=n.intersectTriangle(s,r,o,e.side===Oi,a),A===null)return null;Qa.copy(a),Qa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Qa);return c<t.near||c>t.far?null:{distance:c,point:Qa.clone(),object:i}}function Ta(i,e,t,n,s,r,o,a,A,c){i.getVertexPosition(a,_a),i.getVertexPosition(A,Ia),i.getVertexPosition(c,ba);let l=Q0(i,e,t,n,_a,Ia,ba,Zh);if(l){let h=new j;is.getBarycoord(Zh,_a,Ia,ba,h),s&&(l.uv=is.getInterpolatedAttribute(s,a,A,c,h,new Ge)),r&&(l.uv1=is.getInterpolatedAttribute(r,a,A,c,h,new Ge)),o&&(l.normal=is.getInterpolatedAttribute(o,a,A,c,h,new j),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let d={a,b:A,c,normal:new j,materialIndex:0};is.getNormal(_a,Ia,ba,d.normal),l.face=d,l.barycoord=h}return l}var Nt=class i extends tt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let A=[],c=[],l=[],h=[],d=0,u=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(A),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(h,2));function m(g,f,p,E,C,B,M,b,T,L,_){let w=B/T,U=M/L,X=B/2,N=M/2,F=b/2,J=T+1,te=L+1,ne=0,se=0,re=new j;for(let ge=0;ge<te;ge++){let $=ge*U-N;for(let ue=0;ue<J;ue++){let Ee=ue*w-X;re[g]=Ee*E,re[f]=$*C,re[p]=F,c.push(re.x,re.y,re.z),re[g]=0,re[f]=0,re[p]=b>0?1:-1,l.push(re.x,re.y,re.z),h.push(ue/T),h.push(1-ge/L),ne+=1}}for(let ge=0;ge<L;ge++)for(let $=0;$<T;$++){let ue=d+$+J*ge,Ee=d+$+J*(ge+1),Ce=d+($+1)+J*(ge+1),we=d+($+1)+J*ge;A.push(ue,Ee,we),A.push(Ee,Ce,we),se+=6}a.addGroup(u,se,_),u+=se,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Hs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=Hs(i[t]);for(let s in n)e[s]=n[s]}return e}function T0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var sc={clone:Hs,merge:Mn},D0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D0,this.fragmentShader=R0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=T0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Co=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new j,jh=new Ge,$h=new Ge,Ft=class extends Co{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,jh,$h),t.subVectors($h,jh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let A=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/A,t-=o.offsetY*n/c,s*=o.width/A,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pr=-90,gr=1,os=class extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(pr,gr,e,t);s.layers=this.layers,this.add(s);let r=new Ft(pr,gr,e,t);r.layers=this.layers,this.add(r);let o=new Ft(pr,gr,e,t);o.layers=this.layers,this.add(o);let a=new Ft(pr,gr,e,t);a.layers=this.layers,this.add(a);let A=new Ft(pr,gr,e,t);A.layers=this.layers,this.add(A);let c=new Ft(pr,gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,A]=t;for(let c of t)this.remove(c);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(e===mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,A,c,l]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,A),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,l),e.setRenderTarget(h,d,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},wo=class extends $t{constructor(e=[],t=Os,n,s,r,o,a,A,c,l){super(e,t,n,s,r,o,a,A,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},as=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nt(5,5,5),r=new Pt({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Yi});r.uniforms.tEquirect.value=t;let o=new lt(s,r),a=t.minFilter;return t.minFilter===Ln&&(t.minFilter=Wt),new os(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},xn=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},U0={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,A=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let f=t.getJointPose(g,n),p=this._getHandJoint(c,g);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let l=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=l.position.distanceTo(h.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else A!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.rotation,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(U0)))}return a!==null&&(a.visible=s!==null),A!==null&&(A.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},zi=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Un=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Fn=class extends $t{constructor(e=null,t=1,n=1,s,r,o,a,A,c=tn,l=tn,h,d){super(null,o,a,A,c,l,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yr=class extends ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mr=new At,eu=new At,Da=[],tu=new ni,F0=new At,oo=new lt,ao=new Vn,nn=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,F0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),tu.copy(e.boundingBox).applyMatrix4(mr),this.boundingBox.union(tu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),ao.copy(e.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(n),e.ray.intersectsSphere(ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),eu.multiplyMatrices(n,mr),oo.matrixWorld=eu,oo.raycast(e,Da);for(let o=0,a=Da.length;o<a;o++){let A=Da[o];A.instanceId=r,A.object=this,t.push(A)}Da.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fn(new Float32Array(s*this.count),s,this.count,fs,Ei));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,A=s*e;r[A]=a,r.set(n,A+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},tl=new j,P0=new j,L0=new ut,Rn=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=tl.subVectors(n,t).cross(P0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(tl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||L0.getNormalMatrix(e),s=this.coplanarPoint(tl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_s=new Vn,N0=new Ge(.5,.5),Ra=new j,_r=class{constructor(e=new Rn,t=new Rn,n=new Rn,s=new Rn,r=new Rn,o=new Rn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],A=r[2],c=r[3],l=r[4],h=r[5],d=r[6],u=r[7],m=r[8],g=r[9],f=r[10],p=r[11],E=r[12],C=r[13],B=r[14],M=r[15];if(s[0].setComponents(c-o,u-l,p-m,M-E).normalize(),s[1].setComponents(c+o,u+l,p+m,M+E).normalize(),s[2].setComponents(c+a,u+h,p+g,M+C).normalize(),s[3].setComponents(c-a,u-h,p-g,M-C).normalize(),n)s[4].setComponents(A,d,f,B).normalize(),s[5].setComponents(c-A,u-d,p-f,M-B).normalize();else if(s[4].setComponents(c-A,u-d,p-f,M-B).normalize(),t===di)s[5].setComponents(c+A,u+d,p+f,M+B).normalize();else if(t===mo)s[5].setComponents(A,d,f,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);let t=N0.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ra.x=s.normal.x>0?e.max.x:e.min.x,Ra.y=s.normal.y>0?e.max.y:e.min.y,Ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ir=class extends _i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nu=new At,ul=new Rs,Ua=new Vn,Fa=new j,vo=class extends xt{constructor(e=new tt,t=new Ir){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,e.ray.intersectsSphere(Ua)===!1)return;nu.copy(s).invert(),ul.copy(e.ray).applyMatrix4(nu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),A=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let m=d,g=u;m<g;m++){let f=c.getX(m);Fa.fromBufferAttribute(h,f),iu(Fa,f,A,s,e,t,this)}}else{let d=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let m=d,g=u;m<g;m++)Fa.fromBufferAttribute(h,m),iu(Fa,m,A,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function iu(i,e,t,n,s,r,o){let a=ul.distanceSqToPoint(i);if(a<t){let A=new j;ul.closestPointToPoint(i,A),A.applyMatrix4(n);let c=s.ray.origin.distanceTo(A);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:A,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var pi=class extends $t{constructor(e,t,n,s,r,o,a,A,c){super(e,t,n,s,r,o,a,A,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hi=class extends $t{constructor(e,t,n=si,s,r,o,a=tn,A=tn,c,l=Cr,h=1){if(l!==Cr&&l!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,A,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mo=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var yo=class i extends tt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],A=[],c=new j,l=new Ge;o.push(0,0,0),a.push(0,0,1),A.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let u=n+h/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),l.x=(o[d]/e+1)/2,l.y=(o[d+1]/e+1)/2,A.push(l.x,l.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(a,3)),this.setAttribute("uv",new qe(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pn=class i extends tt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:A};let c=this;s=Math.floor(s),r=Math.floor(r);let l=[],h=[],d=[],u=[],m=0,g=[],f=n/2,p=0;E(),o===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(l),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(u,2));function E(){let B=new j,M=new j,b=0,T=(t-e)/n;for(let L=0;L<=r;L++){let _=[],w=L/r,U=w*(t-e)+e;for(let X=0;X<=s;X++){let N=X/s,F=N*A+a,J=Math.sin(F),te=Math.cos(F);M.x=U*J,M.y=-w*n+f,M.z=U*te,h.push(M.x,M.y,M.z),B.set(J,T,te).normalize(),d.push(B.x,B.y,B.z),u.push(N,1-w),_.push(m++)}g.push(_)}for(let L=0;L<s;L++)for(let _=0;_<r;_++){let w=g[_][L],U=g[_+1][L],X=g[_+1][L+1],N=g[_][L+1];(e>0||_!==0)&&(l.push(w,U,N),b+=3),(t>0||_!==r-1)&&(l.push(U,X,N),b+=3)}c.addGroup(p,b,0),p+=b}function C(B){let M=m,b=new Ge,T=new j,L=0,_=B===!0?e:t,w=B===!0?1:-1;for(let X=1;X<=s;X++)h.push(0,f*w,0),d.push(0,w,0),u.push(.5,.5),m++;let U=m;for(let X=0;X<=s;X++){let F=X/s*A+a,J=Math.cos(F),te=Math.sin(F);T.x=_*te,T.y=f*w,T.z=_*J,h.push(T.x,T.y,T.z),d.push(0,w,0),b.x=J*.5+.5,b.y=te*.5*w+.5,u.push(b.x,b.y),m++}for(let X=0;X<s;X++){let N=M+X,F=U+X;B===!0?l.push(F,F+1,N):l.push(F+1,F,N),L+=3}c.addGroup(p,L,B===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var _o=class i extends tt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),l(),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(r.slice(),3)),this.setAttribute("uv",new qe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let C=new j,B=new j,M=new j;for(let b=0;b<t.length;b+=3)u(t[b+0],C),u(t[b+1],B),u(t[b+2],M),A(C,B,M,E)}function A(E,C,B,M){let b=M+1,T=[];for(let L=0;L<=b;L++){T[L]=[];let _=E.clone().lerp(B,L/b),w=C.clone().lerp(B,L/b),U=b-L;for(let X=0;X<=U;X++)X===0&&L===b?T[L][X]=_:T[L][X]=_.clone().lerp(w,X/U)}for(let L=0;L<b;L++)for(let _=0;_<2*(b-L)-1;_++){let w=Math.floor(_/2);_%2===0?(d(T[L][w+1]),d(T[L+1][w]),d(T[L][w])):(d(T[L][w+1]),d(T[L+1][w+1]),d(T[L+1][w]))}}function c(E){let C=new j;for(let B=0;B<r.length;B+=3)C.x=r[B+0],C.y=r[B+1],C.z=r[B+2],C.normalize().multiplyScalar(E),r[B+0]=C.x,r[B+1]=C.y,r[B+2]=C.z}function l(){let E=new j;for(let C=0;C<r.length;C+=3){E.x=r[C+0],E.y=r[C+1],E.z=r[C+2];let B=f(E)/2/Math.PI+.5,M=p(E)/Math.PI+.5;o.push(B,1-M)}m(),h()}function h(){for(let E=0;E<o.length;E+=6){let C=o[E+0],B=o[E+2],M=o[E+4],b=Math.max(C,B,M),T=Math.min(C,B,M);b>.9&&T<.1&&(C<.2&&(o[E+0]+=1),B<.2&&(o[E+2]+=1),M<.2&&(o[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function u(E,C){let B=E*3;C.x=e[B+0],C.y=e[B+1],C.z=e[B+2]}function m(){let E=new j,C=new j,B=new j,M=new j,b=new Ge,T=new Ge,L=new Ge;for(let _=0,w=0;_<r.length;_+=9,w+=6){E.set(r[_+0],r[_+1],r[_+2]),C.set(r[_+3],r[_+4],r[_+5]),B.set(r[_+6],r[_+7],r[_+8]),b.set(o[w+0],o[w+1]),T.set(o[w+2],o[w+3]),L.set(o[w+4],o[w+5]),M.copy(E).add(C).add(B).divideScalar(3);let U=f(M);g(b,w+0,E,U),g(T,w+2,C,U),g(L,w+4,B,U)}}function g(E,C,B,M){M<0&&E.x===1&&(o[C]=E.x-1),B.x===0&&B.z===0&&(o[C]=M/2/Math.PI+.5)}function f(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Us=class i extends _o{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,A=r-1,c;for(;a<=A;)if(s=Math.floor(a+(A-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)A=s-1;else{A=s;break}if(s=A,n[s]===o)return s/(r-1);let l=n[s],d=n[s+1]-l,u=(o-l)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),A=t||(o.isVector2?new Ge:new j);return A.copy(a).sub(o).normalize(),A}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new j,s=[],r=[],o=[],a=new j,A=new At;for(let u=0;u<=e;u++){let m=u/e;s[u]=this.getTangentAt(m,new j)}r[0]=new j,o[0]=new j;let c=Number.MAX_VALUE,l=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);l<=c&&(c=l,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ft(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(A.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(ft(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let m=1;m<=e;m++)r[m].applyMatrix4(A.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},br=class extends Yn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,A=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=A}getPoint(e,t=new Ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,A=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=A-this.aX,u=c-this.aY;A=d*l-u*h+this.aX,c=d*h+u*l+this.aY}return n.set(A,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ja=class extends br{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gl(){let i=0,e=0,t=0,n=0;function s(r,o,a,A){i=r,e=a,t=-3*r+3*o-2*a-A,n=2*r-2*o+a+A}return{initCatmullRom:function(r,o,a,A,c){s(o,a,c*(a-r),c*(A-o))},initNonuniformCatmullRom:function(r,o,a,A,c,l,h){let d=(o-r)/c-(a-r)/(c+l)+(a-o)/l,u=(a-o)/l-(A-o)/(l+h)+(A-a)/h;d*=l,u*=l,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Pa=new j,nl=new Gl,il=new Gl,sl=new Gl,en=class extends Yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new j){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),A=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:A===0&&a===r-1&&(a=r-2,A=1);let c,l;this.closed||a>0?c=s[(a-1)%r]:(Pa.subVectors(s[0],s[1]).add(s[0]),c=Pa);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(Pa.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Pa),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),u),g=Math.pow(h.distanceToSquared(d),u),f=Math.pow(d.distanceToSquared(l),u);g<1e-4&&(g=1),m<1e-4&&(m=g),f<1e-4&&(f=g),nl.initNonuniformCatmullRom(c.x,h.x,d.x,l.x,m,g,f),il.initNonuniformCatmullRom(c.y,h.y,d.y,l.y,m,g,f),sl.initNonuniformCatmullRom(c.z,h.z,d.z,l.z,m,g,f)}else this.curveType==="catmullrom"&&(nl.initCatmullRom(c.x,h.x,d.x,l.x,this.tension),il.initCatmullRom(c.y,h.y,d.y,l.y,this.tension),sl.initCatmullRom(c.z,h.z,d.z,l.z,this.tension));return n.set(nl.calc(A),il.calc(A),sl.calc(A)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new j().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function su(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,A=i*a;return(2*t-2*n+r+o)*A+(-3*t+3*n-2*r-o)*a+r*i+t}function G0(i,e){let t=1-i;return t*t*e}function O0(i,e){return 2*(1-i)*i*e}function k0(i,e){return i*i*e}function uo(i,e,t,n){return G0(i,e)+O0(i,t)+k0(i,n)}function z0(i,e){let t=1-i;return t*t*t*e}function H0(i,e){let t=1-i;return 3*t*t*i*e}function V0(i,e){return 3*(1-i)*i*i*e}function Y0(i,e){return i*i*i*e}function fo(i,e,t,n,s){return z0(i,e)+H0(i,t)+V0(i,n)+Y0(i,s)}var Io=class extends Yn{constructor(e=new Ge,t=new Ge,n=new Ge,s=new Ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ge){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(e,s.x,r.x,o.x,a.x),fo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends Yn{constructor(e=new j,t=new j,n=new j,s=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new j){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(e,s.x,r.x,o.x,a.x),fo(e,s.y,r.y,o.y,a.y),fo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bo=class extends Yn{constructor(e=new Ge,t=new Ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends Yn{constructor(e=new j,t=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new j){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=class extends Yn{constructor(e=new Ge,t=new Ge,n=new Ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ge){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(uo(e,s.x,r.x,o.x),uo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends Yn{constructor(e=new j,t=new j,n=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new j){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(uo(e,s.x,r.x,o.x),uo(e,s.y,r.y,o.y),uo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ge){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,A=s[o===0?o:o-1],c=s[o],l=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(su(a,A.x,c.x,l.x,h.x),su(a,A.y,c.y,l.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ge().fromArray(s))}return this}},Za=Object.freeze({__proto__:null,ArcCurve:Ja,CatmullRomCurve3:en,CubicBezierCurve:Io,CubicBezierCurve3:Ka,EllipseCurve:br,LineCurve:bo,LineCurve3:qa,QuadraticBezierCurve:So,QuadraticBezierCurve3:Qo,SplineCurve:To}),ja=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Za[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],A=a.getLength(),c=A===0?0:1-o/A;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,A=o.getPoints(a);for(let c=0;c<A.length;c++){let l=A[c];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Za[s.type]().fromJSON(s))}return this}},Do=class extends ja{constructor(e){super(),this.type="Path",this.currentPoint=new Ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new bo(this.currentPoint.clone(),new Ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new So(this.currentPoint.clone(),new Ge(e,t),new Ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Io(this.currentPoint.clone(),new Ge(e,t),new Ge(n,s),new Ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new To(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,A=this.currentPoint.y;return this.absarc(e+a,t+A,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,A){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,s,r,o,a,A),this}absellipse(e,t,n,s,r,o,a,A){let c=new br(e,t,n,s,r,o,a,A);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vi=class extends Do{constructor(e){super(e),this.uuid=zs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Do().fromJSON(s))}return this}};function W0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=$u(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,A,c;if(n&&(r=Z0(i,e,r,t)),i.length>80*t){a=1/0,A=1/0;let l=-1/0,h=-1/0;for(let d=t;d<s;d+=t){let u=i[d],m=i[d+1];u<a&&(a=u),m<A&&(A=m),u>l&&(l=u),m>h&&(h=m)}c=Math.max(l-a,h-A),c=c!==0?32767/c:0}return Ro(r,o,t,a,A,c,0),o}function $u(i,e,t,n,s){let r;if(s===Ap(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ru(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ru(o/n|0,i[o],i[o+1],r);return r&&Sr(r,r.next)&&(Fo(r),r=r.next),r}function Fs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Sr(t,t.next)||kt(t.prev,t,t.next)===0)){if(Fo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ro(i,e,t,n,s,r,o){if(!i)return;!o&&r&&np(i,n,s,r);let a=i;for(;i.prev!==i.next;){let A=i.prev,c=i.next;if(r?J0(i,n,s,r):X0(i)){e.push(A.i,i.i,c.i),Fo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=K0(Fs(i),e),Ro(i,e,t,n,s,r,2)):o===2&&q0(i,e,t,n,s,r):Ro(Fs(i),e,t,n,s,r,1);break}}}function X0(i){let e=i.prev,t=i,n=i.next;if(kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,A=t.y,c=n.y,l=Math.min(s,r,o),h=Math.min(a,A,c),d=Math.max(s,r,o),u=Math.max(a,A,c),m=n.next;for(;m!==e;){if(m.x>=l&&m.x<=d&&m.y>=h&&m.y<=u&&co(s,a,r,A,o,c,m.x,m.y)&&kt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function J0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(kt(s,r,o)>=0)return!1;let a=s.x,A=r.x,c=o.x,l=s.y,h=r.y,d=o.y,u=Math.min(a,A,c),m=Math.min(l,h,d),g=Math.max(a,A,c),f=Math.max(l,h,d),p=fl(u,m,e,t,n),E=fl(g,f,e,t,n),C=i.prevZ,B=i.nextZ;for(;C&&C.z>=p&&B&&B.z<=E;){if(C.x>=u&&C.x<=g&&C.y>=m&&C.y<=f&&C!==s&&C!==o&&co(a,l,A,h,c,d,C.x,C.y)&&kt(C.prev,C,C.next)>=0||(C=C.prevZ,B.x>=u&&B.x<=g&&B.y>=m&&B.y<=f&&B!==s&&B!==o&&co(a,l,A,h,c,d,B.x,B.y)&&kt(B.prev,B,B.next)>=0))return!1;B=B.nextZ}for(;C&&C.z>=p;){if(C.x>=u&&C.x<=g&&C.y>=m&&C.y<=f&&C!==s&&C!==o&&co(a,l,A,h,c,d,C.x,C.y)&&kt(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;B&&B.z<=E;){if(B.x>=u&&B.x<=g&&B.y>=m&&B.y<=f&&B!==s&&B!==o&&co(a,l,A,h,c,d,B.x,B.y)&&kt(B.prev,B,B.next)>=0)return!1;B=B.nextZ}return!0}function K0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Sr(n,s)&&tf(n,t,t.next,s)&&Uo(n,s)&&Uo(s,n)&&(e.push(n.i,t.i,s.i),Fo(t),Fo(t.next),t=i=s),t=t.next}while(t!==i);return Fs(t)}function q0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&rp(o,a)){let A=nf(o,a);o=Fs(o,o.next),A=Fs(A,A.next),Ro(o,e,t,n,s,r,0),Ro(A,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Z0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,A=r<o-1?e[r+1]*n:i.length,c=$u(i,a,A,n,!1);c===c.next&&(c.steiner=!0),s.push(sp(c))}s.sort(j0);for(let r=0;r<s.length;r++)t=$0(s[r],t);return t}function j0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function $0(i,e){let t=ep(i,e);if(!t)return e;let n=nf(t,i);return Fs(n,n.next),Fs(t,t.next)}function ep(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Sr(i,t))return t;do{if(Sr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,A=o.x,c=o.y,l=1/0;t=o;do{if(n>=t.x&&t.x>=A&&n!==t.x&&ef(s<c?n:r,s,A,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Uo(t,i)&&(h<l||h===l&&(t.x>o.x||t.x===o.x&&tp(o,t)))&&(o=t,l=h)}t=t.next}while(t!==a);return o}function tp(i,e){return kt(i.prev,i,e.prev)<0&&kt(e.next,i,i.next)<0}function np(i,e,t,n){let s=i;do s.z===0&&(s.z=fl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ip(s)}function ip(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let A=t;for(;a>0||A>0&&o;)a!==0&&(A===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,A--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function fl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function sp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ef(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function co(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&ef(i,e,t,n,s,r,o,a)}function rp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!op(i,e)&&(Uo(i,e)&&Uo(e,i)&&ap(i,e)&&(kt(i.prev,i,e.prev)||kt(i,e.prev,e))||Sr(i,e)&&kt(i.prev,i,i.next)>0&&kt(e.prev,e,e.next)>0)}function kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Sr(i,e){return i.x===e.x&&i.y===e.y}function tf(i,e,t,n){let s=Na(kt(i,e,t)),r=Na(kt(i,e,n)),o=Na(kt(t,n,i)),a=Na(kt(t,n,e));return!!(s!==r&&o!==a||s===0&&La(i,t,e)||r===0&&La(i,n,e)||o===0&&La(t,i,n)||a===0&&La(t,e,n))}function La(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Na(i){return i>0?1:i<0?-1:0}function op(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&tf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Uo(i,e){return kt(i.prev,i,i.next)<0?kt(i,e,i.next)>=0&&kt(i,i.prev,e)>=0:kt(i,e,i.prev)<0||kt(i,i.next,e)<0}function ap(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function nf(i,e){let t=dl(i.i,i.x,i.y),n=dl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ru(i,e,t,n){let s=dl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ap(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var pl=class{static triangulate(e,t,n=2){return W0(e,t,n)}},vi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ou(e),au(n,e);let o=e.length;t.forEach(ou);for(let A=0;A<t.length;A++)s.push(o),o+=t[A].length,au(n,t[A]);let a=pl.triangulate(n,s);for(let A=0;A<a.length;A+=3)r.push(a.slice(A,A+3));return r}};function ou(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function au(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Qr=class i extends tt{constructor(e=new Vi([new Ge(.5,.5),new Ge(-.5,.5),new Ge(-.5,-.5),new Ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,A=e.length;a<A;a++){let c=e[a];o(c)}this.setAttribute("position",new qe(s,3)),this.setAttribute("uv",new qe(r,2)),this.computeVertexNormals();function o(a){let A=[],c=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:u-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:cp,C,B=!1,M,b,T,L;p&&(C=p.getSpacedPoints(l),B=!0,d=!1,M=p.computeFrenetFrames(l,!1),b=new j,T=new j,L=new j),d||(f=0,u=0,m=0,g=0);let _=a.extractPoints(c),w=_.shape,U=_.holes;if(!vi.isClockWise(w)){w=w.reverse();for(let O=0,q=U.length;O<q;O++){let Q=U[O];vi.isClockWise(Q)&&(U[O]=Q.reverse())}}function N(O){let Q=10000000000000001e-36,R=O[0];for(let ee=1;ee<=O.length;ee++){let ae=ee%O.length,de=O[ae],Ie=de.x-R.x,Ue=de.y-R.y,G=Ie*Ie+Ue*Ue,v=Math.max(Math.abs(de.x),Math.abs(de.y),Math.abs(R.x),Math.abs(R.y)),D=Q*v*v;if(G<=D){O.splice(ae,1),ee--;continue}R=de}}N(w),U.forEach(N);let F=U.length,J=w;for(let O=0;O<F;O++){let q=U[O];w=w.concat(q)}function te(O,q,Q){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(q,Q)}let ne=w.length;function se(O,q,Q){let R,ee,ae,de=O.x-q.x,Ie=O.y-q.y,Ue=Q.x-O.x,G=Q.y-O.y,v=de*de+Ie*Ie,D=de*G-Ie*Ue;if(Math.abs(D)>Number.EPSILON){let K=Math.sqrt(v),le=Math.sqrt(Ue*Ue+G*G),I=q.x-Ie/K,Ae=q.y+de/K,fe=Q.x-G/le,he=Q.y+Ue/le,oe=((fe-I)*G-(he-Ae)*Ue)/(de*G-Ie*Ue);R=I+de*oe-O.x,ee=Ae+Ie*oe-O.y;let Be=R*R+ee*ee;if(Be<=2)return new Ge(R,ee);ae=Math.sqrt(Be/2)}else{let K=!1;de>Number.EPSILON?Ue>Number.EPSILON&&(K=!0):de<-Number.EPSILON?Ue<-Number.EPSILON&&(K=!0):Math.sign(Ie)===Math.sign(G)&&(K=!0),K?(R=-Ie,ee=de,ae=Math.sqrt(v)):(R=de,ee=Ie,ae=Math.sqrt(v/2))}return new Ge(R/ae,ee/ae)}let re=[];for(let O=0,q=J.length,Q=q-1,R=O+1;O<q;O++,Q++,R++)Q===q&&(Q=0),R===q&&(R=0),re[O]=se(J[O],J[Q],J[R]);let ge=[],$,ue=re.concat();for(let O=0,q=F;O<q;O++){let Q=U[O];$=[];for(let R=0,ee=Q.length,ae=ee-1,de=R+1;R<ee;R++,ae++,de++)ae===ee&&(ae=0),de===ee&&(de=0),$[R]=se(Q[R],Q[ae],Q[de]);ge.push($),ue=ue.concat($)}let Ee;if(f===0)Ee=vi.triangulateShape(J,U);else{let O=[],q=[];for(let Q=0;Q<f;Q++){let R=Q/f,ee=u*Math.cos(R*Math.PI/2),ae=m*Math.sin(R*Math.PI/2)+g;for(let de=0,Ie=J.length;de<Ie;de++){let Ue=te(J[de],re[de],ae);ce(Ue.x,Ue.y,-ee),R===0&&O.push(Ue)}for(let de=0,Ie=F;de<Ie;de++){let Ue=U[de];$=ge[de];let G=[];for(let v=0,D=Ue.length;v<D;v++){let K=te(Ue[v],$[v],ae);ce(K.x,K.y,-ee),R===0&&G.push(K)}R===0&&q.push(G)}}Ee=vi.triangulateShape(O,q)}let Ce=Ee.length,we=m+g;for(let O=0;O<ne;O++){let q=d?te(w[O],ue[O],we):w[O];B?(T.copy(M.normals[0]).multiplyScalar(q.x),b.copy(M.binormals[0]).multiplyScalar(q.y),L.copy(C[0]).add(T).add(b),ce(L.x,L.y,L.z)):ce(q.x,q.y,0)}for(let O=1;O<=l;O++)for(let q=0;q<ne;q++){let Q=d?te(w[q],ue[q],we):w[q];B?(T.copy(M.normals[O]).multiplyScalar(Q.x),b.copy(M.binormals[O]).multiplyScalar(Q.y),L.copy(C[O]).add(T).add(b),ce(L.x,L.y,L.z)):ce(Q.x,Q.y,h/l*O)}for(let O=f-1;O>=0;O--){let q=O/f,Q=u*Math.cos(q*Math.PI/2),R=m*Math.sin(q*Math.PI/2)+g;for(let ee=0,ae=J.length;ee<ae;ee++){let de=te(J[ee],re[ee],R);ce(de.x,de.y,h+Q)}for(let ee=0,ae=U.length;ee<ae;ee++){let de=U[ee];$=ge[ee];for(let Ie=0,Ue=de.length;Ie<Ue;Ie++){let G=te(de[Ie],$[Ie],R);B?ce(G.x,G.y+C[l-1].y,C[l-1].x+Q):ce(G.x,G.y,h+Q)}}}W(),P();function W(){let O=s.length/3;if(d){let q=0,Q=ne*q;for(let R=0;R<Ce;R++){let ee=Ee[R];k(ee[2]+Q,ee[1]+Q,ee[0]+Q)}q=l+f*2,Q=ne*q;for(let R=0;R<Ce;R++){let ee=Ee[R];k(ee[0]+Q,ee[1]+Q,ee[2]+Q)}}else{for(let q=0;q<Ce;q++){let Q=Ee[q];k(Q[2],Q[1],Q[0])}for(let q=0;q<Ce;q++){let Q=Ee[q];k(Q[0]+ne*l,Q[1]+ne*l,Q[2]+ne*l)}}n.addGroup(O,s.length/3-O,0)}function P(){let O=s.length/3,q=0;H(J,q),q+=J.length;for(let Q=0,R=U.length;Q<R;Q++){let ee=U[Q];H(ee,q),q+=ee.length}n.addGroup(O,s.length/3-O,1)}function H(O,q){let Q=O.length;for(;--Q>=0;){let R=Q,ee=Q-1;ee<0&&(ee=O.length-1);for(let ae=0,de=l+f*2;ae<de;ae++){let Ie=ne*ae,Ue=ne*(ae+1),G=q+R+Ie,v=q+ee+Ie,D=q+ee+Ue,K=q+R+Ue;Y(G,v,D,K)}}}function ce(O,q,Q){A.push(O),A.push(q),A.push(Q)}function k(O,q,Q){pe(O),pe(q),pe(Q);let R=s.length/3,ee=E.generateTopUV(n,s,R-3,R-2,R-1);S(ee[0]),S(ee[1]),S(ee[2])}function Y(O,q,Q,R){pe(O),pe(q),pe(R),pe(q),pe(Q),pe(R);let ee=s.length/3,ae=E.generateSideWallUV(n,s,ee-6,ee-3,ee-2,ee-1);S(ae[0]),S(ae[1]),S(ae[3]),S(ae[1]),S(ae[2]),S(ae[3])}function pe(O){s.push(A[O*3+0]),s.push(A[O*3+1]),s.push(A[O*3+2])}function S(O){r.push(O.x),r.push(O.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return lp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Za[s.type]().fromJSON(s)),new i(n,e.options)}},cp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],A=e[n*3+1],c=e[s*3],l=e[s*3+1];return[new Ge(r,o),new Ge(a,A),new Ge(c,l)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],A=e[t*3+2],c=e[n*3],l=e[n*3+1],h=e[n*3+2],d=e[s*3],u=e[s*3+1],m=e[s*3+2],g=e[r*3],f=e[r*3+1],p=e[r*3+2];return Math.abs(a-l)<Math.abs(o-c)?[new Ge(o,1-A),new Ge(c,1-h),new Ge(d,1-m),new Ge(g,1-p)]:[new Ge(a,1-A),new Ge(l,1-h),new Ge(u,1-m),new Ge(f,1-p)]}};function lp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Po=class i extends _o{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ii=class i extends tt{constructor(e=[new Ge(0,-.5),new Ge(.5,0),new Ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ft(s,0,Math.PI*2);let r=[],o=[],a=[],A=[],c=[],l=1/t,h=new j,d=new Ge,u=new j,m=new j,g=new j,f=0,p=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:f=e[E+1].x-e[E].x,p=e[E+1].y-e[E].y,u.x=p*1,u.y=-f,u.z=p*0,g.copy(u),u.normalize(),A.push(u.x,u.y,u.z);break;case e.length-1:A.push(g.x,g.y,g.z);break;default:f=e[E+1].x-e[E].x,p=e[E+1].y-e[E].y,u.x=p*1,u.y=-f,u.z=p*0,m.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),A.push(u.x,u.y,u.z),g.copy(m)}for(let E=0;E<=t;E++){let C=n+E*l*s,B=Math.sin(C),M=Math.cos(C);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*B,h.y=e[b].y,h.z=e[b].x*M,o.push(h.x,h.y,h.z),d.x=E/t,d.y=b/(e.length-1),a.push(d.x,d.y);let T=A[3*b+0]*B,L=A[3*b+1],_=A[3*b+0]*M;c.push(T,L,_)}}for(let E=0;E<t;E++)for(let C=0;C<e.length-1;C++){let B=C+E*e.length,M=B,b=B+e.length,T=B+e.length+1,L=B+1;r.push(M,b,L),r.push(T,L,b)}this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("uv",new qe(a,2)),this.setAttribute("normal",new qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Xt=class i extends tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),A=Math.floor(s),c=a+1,l=A+1,h=e/a,d=t/A,u=[],m=[],g=[],f=[];for(let p=0;p<l;p++){let E=p*d-o;for(let C=0;C<c;C++){let B=C*h-r;m.push(B,-E,0),g.push(0,0,1),f.push(C/a),f.push(1-p/A)}}for(let p=0;p<A;p++)for(let E=0;E<a;E++){let C=E+c*p,B=E+c*(p+1),M=E+1+c*(p+1),b=E+1+c*p;u.push(C,B,b),u.push(B,M,b)}this.setIndex(u),this.setAttribute("position",new qe(m,3)),this.setAttribute("normal",new qe(g,3)),this.setAttribute("uv",new qe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Lo=class i extends tt{constructor(e=new Vi([new Ge(0,.5),new Ge(-.5,-.5),new Ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,A=0;if(Array.isArray(e)===!1)c(e);else for(let l=0;l<e.length;l++)c(e[l]),this.addGroup(a,A,l),a+=A,A=0;this.setIndex(n),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(r,3)),this.setAttribute("uv",new qe(o,2));function c(l){let h=s.length/3,d=l.extractPoints(t),u=d.shape,m=d.holes;vi.isClockWise(u)===!1&&(u=u.reverse());for(let f=0,p=m.length;f<p;f++){let E=m[f];vi.isClockWise(E)===!0&&(m[f]=E.reverse())}let g=vi.triangulateShape(u,m);for(let f=0,p=m.length;f<p;f++){let E=m[f];u=u.concat(E)}for(let f=0,p=u.length;f<p;f++){let E=u[f];s.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let f=0,p=g.length;f<p;f++){let E=g[f],C=E[0]+h,B=E[1]+h,M=E[2]+h;n.push(C,B,M),A+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return hp(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function hp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var St=class i extends tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let A=Math.min(o+a,Math.PI),c=0,l=[],h=new j,d=new j,u=[],m=[],g=[],f=[];for(let p=0;p<=n;p++){let E=[],C=p/n,B=0;p===0&&o===0?B=.5/t:p===n&&A===Math.PI&&(B=-.5/t);for(let M=0;M<=t;M++){let b=M/t;h.x=-e*Math.cos(s+b*r)*Math.sin(o+C*a),h.y=e*Math.cos(o+C*a),h.z=e*Math.sin(s+b*r)*Math.sin(o+C*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),f.push(b+B,1-C),E.push(c++)}l.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){let C=l[p][E+1],B=l[p][E],M=l[p+1][E],b=l[p+1][E+1];(p!==0||o>0)&&u.push(C,B,b),(p!==n-1||A<Math.PI)&&u.push(B,M,b)}this.setIndex(u),this.setAttribute("position",new qe(m,3)),this.setAttribute("normal",new qe(g,3)),this.setAttribute("uv",new qe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var pn=class i extends tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],A=[],c=[],l=new j,h=new j,d=new j;for(let u=0;u<=n;u++)for(let m=0;m<=s;m++){let g=m/s*r,f=u/n*Math.PI*2;h.x=(e+t*Math.cos(f))*Math.cos(g),h.y=(e+t*Math.cos(f))*Math.sin(g),h.z=t*Math.sin(f),a.push(h.x,h.y,h.z),l.x=e*Math.cos(g),l.y=e*Math.sin(g),d.subVectors(h,l).normalize(),A.push(d.x,d.y,d.z),c.push(m/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=s;m++){let g=(s+1)*u+m-1,f=(s+1)*(u-1)+m-1,p=(s+1)*(u-1)+m,E=(s+1)*u+m;o.push(g,f,E),o.push(f,p,E)}this.setIndex(o),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(A,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var gi=class i extends tt{constructor(e=new Qo(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new j,A=new j,c=new Ge,l=new j,h=[],d=[],u=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(u,2));function g(){for(let C=0;C<t;C++)f(C);f(r===!1?t:0),E(),p()}function f(C){l=e.getPointAt(C/t,l);let B=o.normals[C],M=o.binormals[C];for(let b=0;b<=s;b++){let T=b/s*Math.PI*2,L=Math.sin(T),_=-Math.cos(T);A.x=_*B.x+L*M.x,A.y=_*B.y+L*M.y,A.z=_*B.z+L*M.z,A.normalize(),d.push(A.x,A.y,A.z),a.x=l.x+n*A.x,a.y=l.y+n*A.y,a.z=l.z+n*A.z,h.push(a.x,a.y,a.z)}}function p(){for(let C=1;C<=t;C++)for(let B=1;B<=s;B++){let M=(s+1)*(C-1)+(B-1),b=(s+1)*C+(B-1),T=(s+1)*C+B,L=(s+1)*(C-1)+B;m.push(M,b,L),m.push(b,T,L)}}function E(){for(let C=0;C<=t;C++)for(let B=0;B<=s;B++)c.x=C/t,c.y=B/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Za[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var wn=class extends _i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var mi=class extends _i{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=EA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$a=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eA=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ga(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function up(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ps=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let A=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tA=class extends Ps{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:al,endingEnd:al}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],A=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Al:r=e,a=2*t-n;break;case cl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(A===void 0)switch(this.getSettings_().endingEnd){case Al:o=e,A=2*n-t;break;case cl:o=1,A=n+s[1]-s[0];break;default:o=e-1,A=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(A-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=e*a,c=A-a,l=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-t)/(s-t),g=m*m,f=g*m,p=-d*f+2*d*g-d*m,E=(1+d)*f+(-1.5-2*d)*g+(-.5+d)*m+1,C=(-1-u)*f+(1.5+u)*g+.5*m,B=u*f-u*g;for(let M=0;M!==a;++M)r[M]=p*o[l+M]+E*o[c+M]+C*o[A+M]+B*o[h+M];return r}},nA=class extends Ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=e*a,c=A-a,l=(n-t)/(s-t),h=1-l;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[A+d]*l;return r}},iA=class extends Ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ga(t,this.TimeBufferType),this.values=Ga(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ga(e.times,Array),values:Ga(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new iA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tA(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case po:t=this.InterpolantFactoryMethodDiscrete;break;case Ya:t=this.InterpolantFactoryMethodLinear;break;case Oa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Oa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let A=n[a];if(typeof A=="number"&&isNaN(A)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,A),e=!1;break}if(o!==null&&o>A){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,A,o),e=!1;break}o=A}if(s!==void 0&&up(s))for(let a=0,A=s.length;a!==A;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oa,r=e.length-1,o=1;for(let a=1;a<r;++a){let A=!1,c=e[a],l=e[a+1];if(c!==l&&(a!==1||c!==e[0]))if(s)A=!0;else{let h=a*n,d=h-n,u=h+n;for(let m=0;m!==n;++m){let g=t[h+m];if(g!==t[d+m]||g!==t[u+m]){A=!0;break}}}if(A){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,A=o*n,c=0;c!==n;++c)t[A+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Ya;var As=class extends Wn{constructor(e,t,n){super(e,t,n)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=po;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var sA=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};sA.prototype.ValueTypeName="color";var rA=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};rA.prototype.ValueTypeName="number";var oA=class extends Ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=(n-t)/(s-t),c=e*a;for(let l=c+a;c!==l;c+=4)ln.slerpFlat(r,0,o,c-a,o,c,A);return r}},No=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new oA(this.times,this.values,this.getValueSize(),e)}};No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Wn{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=po;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var aA=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};aA.prototype.ValueTypeName="vector";var ka={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},AA=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,A,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return A?A(l):l},this.setURLModifier=function(l){return A=l,this},this.addHandler=function(l,h){return c.push(l,h),this},this.removeHandler=function(l){let h=c.indexOf(l);return h!==-1&&c.splice(h,2),this},this.getHandler=function(l){for(let h=0,d=c.length;h<d;h+=2){let u=c[h],m=c[h+1];if(u.global&&(u.lastIndex=0),u.test(l))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},sf=new AA,Tr=class{constructor(e){this.manager=e!==void 0?e:sf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Tr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=new WeakMap,Dr=class extends Tr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ka.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Er.get(o);h===void 0&&(h=[],Er.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=wr("img");function A(){l(),t&&t(this);let h=Er.get(this)||[];for(let d=0;d<h.length;d++){let u=h[d];u.onLoad&&u.onLoad(this)}Er.delete(this),r.manager.itemEnd(e)}function c(h){l(),s&&s(h),ka.remove(`image:${e}`);let d=Er.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];m.onError&&m.onError(h)}Er.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function l(){a.removeEventListener("load",A,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",A,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ka.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Go=class extends Tr{constructor(e){super(e)}load(e,t,n,s){let r=new $t,o=new Dr(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ls=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Xn=class extends Ls{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},rl=new At,Au=new j,cu=new j,Oo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Au.setFromMatrixPosition(e.matrixWorld),t.position.copy(Au),cu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cu),t.updateMatrixWorld(),rl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gl=class extends Oo{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Qs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ns=class extends Ls{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new gl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},lu=new At,Ao=new j,ol=new j,ml=class extends Oo{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ge(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new j(1,0,0),new j(-1,0,0),new j(0,0,1),new j(0,0,-1),new j(0,1,0),new j(0,-1,0)],this._cubeUps=[new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,0,1),new j(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ao.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ao),ol.copy(n.position),ol.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ol),n.updateMatrixWorld(),s.makeTranslation(-Ao.x,-Ao.y,-Ao.z),lu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lu,n.coordinateSystem,n.reversedDepth)}},ls=class extends Ls{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ml}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Gs=class extends Co{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,A=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=l*this.view.offsetY,A=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},El=class extends Oo{constructor(){super(new Gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sn=class extends Ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new El}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var cA=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ol="\\[\\]\\.:\\/",fp=new RegExp("["+Ol+"]","g"),kl="[^"+Ol+"]",dp="[^"+Ol.replace("\\.","")+"]",pp=/((?:WC+[\/:])*)/.source.replace("WC",kl),gp=/(WCOD+)?/.source.replace("WCOD",dp),mp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kl),Ep=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kl),Bp=new RegExp("^"+pp+gp+mp+Ep+"$"),xp=["material","materials","bones","map"],Bl=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fp,"")}static parseTrackName(e){let t=Bp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let A=n(a.children);if(A)return A}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}A=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(A=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Bl;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lB=new Float32Array(1);var Rr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ft(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ft(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ko=class extends Mi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function zl(i,e,t,n){let s=Cp(n);switch(t){case Ql:return i*e;case fs:return i*e/s.components*s.byteLength;case _A:return i*e/s.components*s.byteLength;case Dl:return i*e*2/s.components*s.byteLength;case IA:return i*e*2/s.components*s.byteLength;case Tl:return i*e*3/s.components*s.byteLength;case vn:return i*e*4/s.components*s.byteLength;case bA:return i*e*4/s.components*s.byteLength;case Yo:case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xo:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case QA:case DA:return Math.max(i,16)*Math.max(e,8)/4;case SA:case TA:return Math.max(i,8)*Math.max(e,8)/2;case RA:case UA:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case FA:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case PA:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case LA:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case NA:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case GA:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case OA:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case kA:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zA:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case HA:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case VA:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case YA:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case WA:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case XA:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case JA:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case KA:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qA:case ZA:case jA:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $A:case ec:return Math.ceil(i/4)*Math.ceil(e/4)*8;case tc:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cp(i){switch(i){case Jn:case _l:return{byteLength:1,components:1};case Ur:case Il:case rn:return{byteLength:2,components:1};case MA:case yA:return{byteLength:2,components:4};case si:case vA:case Ei:return{byteLength:4,components:1};case bl:case Sl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function bf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function bp(i){let e=new WeakMap;function t(a,A){let c=a.array,l=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(A,d),i.bufferData(A,c,l),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,A,c){let l=A.array,h=A.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,l);else{h.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<h.length;u++){let m=h[d],g=h[u];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++d,h[d]=g)}h.length=d+1;for(let u=0,m=h.length;u<m;u++){let g=h[u];i.bufferSubData(c,g.start*l.BYTES_PER_ELEMENT,l,g.start,g.count)}A.clearUpdateRanges()}A.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let A=e.get(a);A&&(i.deleteBuffer(A.buffer),e.delete(a))}function o(a,A){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=e.get(a);(!l||l.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,A));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,A),c.version=a.version}}return{get:s,remove:r,update:o}}var Sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qp=`#ifdef USE_ALPHAHASH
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
#endif`,Tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fp=`#ifdef USE_AOMAP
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
#endif`,Pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lp=`#ifdef USE_BATCHING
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
#endif`,Np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zp=`#ifdef USE_IRIDESCENCE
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
#endif`,Hp=`#ifdef USE_BUMPMAP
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jp=`#define PI 3.141592653589793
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
} // validated`,$p=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,eg=`vec3 transformedNormal = objectNormal;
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
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ag=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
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
}`,mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xg=`uniform bool receiveShadow;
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
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_g=`PhysicalMaterial material;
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
#endif`,Ig=`struct PhysicalMaterial {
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
}`,bg=`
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ng=`#if defined( USE_POINTS_UV )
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
#endif`,Gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`#ifdef USE_MORPHTARGETS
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
#endif`,Yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zg=`#ifdef USE_NORMALMAP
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
#endif`,jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fm=`float getShadowMask() {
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
}`,dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mm=`#ifdef USE_SKINNING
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
#endif`,Em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wm=`#ifdef USE_TRANSMISSION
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sm=`uniform sampler2D t2D;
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`#include <common>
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
}`,Fm=`#if DEPTH_PACKING == 3200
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
}`,Pm=`#define DISTANCE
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
}`,Lm=`#define DISTANCE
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`uniform float scale;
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
}`,km=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Vm=`#define LAMBERT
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
}`,Ym=`#define LAMBERT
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
}`,Wm=`#define MATCAP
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
}`,Xm=`#define MATCAP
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
}`,Jm=`#define NORMAL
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
}`,Km=`#define NORMAL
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
}`,Zm=`#define PHONG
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
}`,jm=`#define STANDARD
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
}`,e1=`#define TOON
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
}`,t1=`#define TOON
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
}`,n1=`uniform float size;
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,r1=`uniform vec3 color;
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
}`,o1=`uniform float rotation;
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
}`,a1=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Sp,alphahash_pars_fragment:Qp,alphamap_fragment:Tp,alphamap_pars_fragment:Dp,alphatest_fragment:Rp,alphatest_pars_fragment:Up,aomap_fragment:Fp,aomap_pars_fragment:Pp,batching_pars_vertex:Lp,batching_vertex:Np,begin_vertex:Gp,beginnormal_vertex:Op,bsdfs:kp,iridescence_fragment:zp,bumpmap_pars_fragment:Hp,clipping_planes_fragment:Vp,clipping_planes_pars_fragment:Yp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:Xp,color_fragment:Jp,color_pars_fragment:Kp,color_pars_vertex:qp,color_vertex:Zp,common:jp,cube_uv_reflection_fragment:$p,defaultnormal_vertex:eg,displacementmap_pars_vertex:tg,displacementmap_vertex:ng,emissivemap_fragment:ig,emissivemap_pars_fragment:sg,colorspace_fragment:rg,colorspace_pars_fragment:og,envmap_fragment:ag,envmap_common_pars_fragment:Ag,envmap_pars_fragment:cg,envmap_pars_vertex:lg,envmap_physical_pars_fragment:Cg,envmap_vertex:hg,fog_vertex:ug,fog_pars_vertex:fg,fog_fragment:dg,fog_pars_fragment:pg,gradientmap_pars_fragment:gg,lightmap_pars_fragment:mg,lights_lambert_fragment:Eg,lights_lambert_pars_fragment:Bg,lights_pars_begin:xg,lights_toon_fragment:wg,lights_toon_pars_fragment:vg,lights_phong_fragment:Mg,lights_phong_pars_fragment:yg,lights_physical_fragment:_g,lights_physical_pars_fragment:Ig,lights_fragment_begin:bg,lights_fragment_maps:Sg,lights_fragment_end:Qg,logdepthbuf_fragment:Tg,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:Rg,logdepthbuf_vertex:Ug,map_fragment:Fg,map_pars_fragment:Pg,map_particle_fragment:Lg,map_particle_pars_fragment:Ng,metalnessmap_fragment:Gg,metalnessmap_pars_fragment:Og,morphinstance_vertex:kg,morphcolor_vertex:zg,morphnormal_vertex:Hg,morphtarget_pars_vertex:Vg,morphtarget_vertex:Yg,normal_fragment_begin:Wg,normal_fragment_maps:Xg,normal_pars_fragment:Jg,normal_pars_vertex:Kg,normal_vertex:qg,normalmap_pars_fragment:Zg,clearcoat_normal_fragment_begin:jg,clearcoat_normal_fragment_maps:$g,clearcoat_pars_fragment:em,iridescence_pars_fragment:tm,opaque_fragment:nm,packing:im,premultiplied_alpha_fragment:sm,project_vertex:rm,dithering_fragment:om,dithering_pars_fragment:am,roughnessmap_fragment:Am,roughnessmap_pars_fragment:cm,shadowmap_pars_fragment:lm,shadowmap_pars_vertex:hm,shadowmap_vertex:um,shadowmask_pars_fragment:fm,skinbase_vertex:dm,skinning_pars_vertex:pm,skinning_vertex:gm,skinnormal_vertex:mm,specularmap_fragment:Em,specularmap_pars_fragment:Bm,tonemapping_fragment:xm,tonemapping_pars_fragment:Cm,transmission_fragment:wm,transmission_pars_fragment:vm,uv_pars_fragment:Mm,uv_pars_vertex:ym,uv_vertex:_m,worldpos_vertex:Im,background_vert:bm,background_frag:Sm,backgroundCube_vert:Qm,backgroundCube_frag:Tm,cube_vert:Dm,cube_frag:Rm,depth_vert:Um,depth_frag:Fm,distanceRGBA_vert:Pm,distanceRGBA_frag:Lm,equirect_vert:Nm,equirect_frag:Gm,linedashed_vert:Om,linedashed_frag:km,meshbasic_vert:zm,meshbasic_frag:Hm,meshlambert_vert:Vm,meshlambert_frag:Ym,meshmatcap_vert:Wm,meshmatcap_frag:Xm,meshnormal_vert:Jm,meshnormal_frag:Km,meshphong_vert:qm,meshphong_frag:Zm,meshphysical_vert:jm,meshphysical_frag:$m,meshtoon_vert:e1,meshtoon_frag:t1,points_vert:n1,points_frag:i1,shadow_vert:s1,shadow_frag:r1,sprite_vert:o1,sprite_frag:a1},Je={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Si={basic:{uniforms:Mn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Mn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new We(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Mn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Mn([Je.common,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.roughnessmap,Je.metalnessmap,Je.fog,Je.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Mn([Je.common,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.gradientmap,Je.fog,Je.lights,{emissive:{value:new We(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Mn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Mn([Je.points,Je.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Mn([Je.common,Je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Mn([Je.common,Je.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Mn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Mn([Je.sprite,Je.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:Mn([Je.common,Je.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:Mn([Je.lights,Je.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Si.physical={uniforms:Mn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var rc={r:0,b:0,g:0},Vs=new ii,A1=new At;function c1(i,e,t,n,s,r,o){let a=new We(0),A=r===!0?0:1,c,l,h=null,d=0,u=null;function m(C){let B=C.isScene===!0?C.background:null;return B&&B.isTexture&&(B=(C.backgroundBlurriness>0?t:e).get(B)),B}function g(C){let B=!1,M=m(C);M===null?p(a,A):M&&M.isColor&&(p(M,1),B=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||B)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(C,B){let M=m(B);M&&(M.isCubeTexture||M.mapping===Ho)?(l===void 0&&(l=new lt(new Nt(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:Hs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,T,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Vs.copy(B.backgroundRotation),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),l.material.uniforms.envMap.value=M,l.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(A1.makeRotationFromEuler(Vs)),l.material.toneMapped=dt.getTransfer(M.colorSpace)!==wt,(h!==M||d!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new lt(new Xt(2,2),new Pt({name:"BackgroundMaterial",uniforms:Hs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,c.material.toneMapped=dt.getTransfer(M.colorSpace)!==wt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function p(C,B){C.getRGB(rc,Nl(i)),n.buffers.color.setClear(rc.r,rc.g,rc.b,B,o)}function E(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(C,B=1){a.set(C),A=B,p(a,A)},getClearAlpha:function(){return A},setClearAlpha:function(C){A=C,p(a,A)},render:g,addToRenderList:f,dispose:E}}function l1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(w,U,X,N,F){let J=!1,te=h(N,X,U);r!==te&&(r=te,c(r.object)),J=u(w,N,X,F),J&&m(w,N,X,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,B(w,U,X,N),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function A(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function l(w){return i.deleteVertexArray(w)}function h(w,U,X){let N=X.wireframe===!0,F=n[w.id];F===void 0&&(F={},n[w.id]=F);let J=F[U.id];J===void 0&&(J={},F[U.id]=J);let te=J[N];return te===void 0&&(te=d(A()),J[N]=te),te}function d(w){let U=[],X=[],N=[];for(let F=0;F<t;F++)U[F]=0,X[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:X,attributeDivisors:N,object:w,attributes:{},index:null}}function u(w,U,X,N){let F=r.attributes,J=U.attributes,te=0,ne=X.getAttributes();for(let se in ne)if(ne[se].location>=0){let ge=F[se],$=J[se];if($===void 0&&(se==="instanceMatrix"&&w.instanceMatrix&&($=w.instanceMatrix),se==="instanceColor"&&w.instanceColor&&($=w.instanceColor)),ge===void 0||ge.attribute!==$||$&&ge.data!==$.data)return!0;te++}return r.attributesNum!==te||r.index!==N}function m(w,U,X,N){let F={},J=U.attributes,te=0,ne=X.getAttributes();for(let se in ne)if(ne[se].location>=0){let ge=J[se];ge===void 0&&(se==="instanceMatrix"&&w.instanceMatrix&&(ge=w.instanceMatrix),se==="instanceColor"&&w.instanceColor&&(ge=w.instanceColor));let $={};$.attribute=ge,ge&&ge.data&&($.data=ge.data),F[se]=$,te++}r.attributes=F,r.attributesNum=te,r.index=N}function g(){let w=r.newAttributes;for(let U=0,X=w.length;U<X;U++)w[U]=0}function f(w){p(w,0)}function p(w,U){let X=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;X[w]=1,N[w]===0&&(i.enableVertexAttribArray(w),N[w]=1),F[w]!==U&&(i.vertexAttribDivisor(w,U),F[w]=U)}function E(){let w=r.newAttributes,U=r.enabledAttributes;for(let X=0,N=U.length;X<N;X++)U[X]!==w[X]&&(i.disableVertexAttribArray(X),U[X]=0)}function C(w,U,X,N,F,J,te){te===!0?i.vertexAttribIPointer(w,U,X,F,J):i.vertexAttribPointer(w,U,X,N,F,J)}function B(w,U,X,N){g();let F=N.attributes,J=X.getAttributes(),te=U.defaultAttributeValues;for(let ne in J){let se=J[ne];if(se.location>=0){let re=F[ne];if(re===void 0&&(ne==="instanceMatrix"&&w.instanceMatrix&&(re=w.instanceMatrix),ne==="instanceColor"&&w.instanceColor&&(re=w.instanceColor)),re!==void 0){let ge=re.normalized,$=re.itemSize,ue=e.get(re);if(ue===void 0)continue;let Ee=ue.buffer,Ce=ue.type,we=ue.bytesPerElement,W=Ce===i.INT||Ce===i.UNSIGNED_INT||re.gpuType===vA;if(re.isInterleavedBufferAttribute){let P=re.data,H=P.stride,ce=re.offset;if(P.isInstancedInterleavedBuffer){for(let k=0;k<se.locationSize;k++)p(se.location+k,P.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let k=0;k<se.locationSize;k++)f(se.location+k);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let k=0;k<se.locationSize;k++)C(se.location+k,$/se.locationSize,Ce,ge,H*we,(ce+$/se.locationSize*k)*we,W)}else{if(re.isInstancedBufferAttribute){for(let P=0;P<se.locationSize;P++)p(se.location+P,re.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let P=0;P<se.locationSize;P++)f(se.location+P);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let P=0;P<se.locationSize;P++)C(se.location+P,$/se.locationSize,Ce,ge,$*we,$/se.locationSize*P*we,W)}}else if(te!==void 0){let ge=te[ne];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(se.location,ge);break;case 3:i.vertexAttrib3fv(se.location,ge);break;case 4:i.vertexAttrib4fv(se.location,ge);break;default:i.vertexAttrib1fv(se.location,ge)}}}}E()}function M(){L();for(let w in n){let U=n[w];for(let X in U){let N=U[X];for(let F in N)l(N[F].object),delete N[F];delete U[X]}delete n[w]}}function b(w){if(n[w.id]===void 0)return;let U=n[w.id];for(let X in U){let N=U[X];for(let F in N)l(N[F].object),delete N[F];delete U[X]}delete n[w.id]}function T(w){for(let U in n){let X=n[U];if(X[w.id]===void 0)continue;let N=X[w.id];for(let F in N)l(N[F].object),delete N[F];delete X[w.id]}}function L(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:_,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:f,disableUnusedAttributes:E}}function h1(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let m=0;m<h;m++)u+=l[m];t.update(u,n,1)}function A(c,l,h,d){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)o(c[m],l[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,l,0,d,0,h);let m=0;for(let g=0;g<h;g++)m+=l[g]*d[g];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=A}function u1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==vn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let L=T===rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Jn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ei&&!L)}function A(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",l=A(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),B=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:E,maxVaryings:C,maxFragmentUniforms:B,vertexTextures:M,maxSamples:b}}function f1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Rn,a=new ut,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||s;return s=d,n=h.length,u},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=l(h,d,0)},this.setState=function(h,d,u){let m=h.clippingPlanes,g=h.clipIntersection,f=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!f)r?l(null):c();else{let E=r?0:n,C=E*4,B=p.clippingState||null;A.value=B,B=l(m,d,C,u);for(let M=0;M!==C;++M)B[M]=t[M];p.clippingState=B,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=E}};function c(){A.value!==t&&(A.value=t,A.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(h,d,u,m){let g=h!==null?h.length:0,f=null;if(g!==0){if(f=A.value,m!==!0||f===null){let p=u+g*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(f===null||f.length<p)&&(f=new Float32Array(p));for(let C=0,B=u;C!==g;++C,B+=4)o.copy(h[C]).applyMatrix4(E,a),o.normal.toArray(f,B),f[B+3]=o.constant}A.value=f,A.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,f}}function d1(i){let e=new WeakMap;function t(o,a){return a===xA?o.mapping=Os:a===CA&&(o.mapping=ks),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===xA||a===CA)if(e.has(o)){let A=e.get(o).texture;return t(A,o.mapping)}else{let A=o.image;if(A&&A.height>0){let c=new as(A.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let A=e.get(a);A!==void 0&&(e.delete(a),A.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Nr=4,rf=[.125,.215,.35,.446,.526,.582],Xs=20,Hl=new Gs,of=new We,Vl=null,Yl=0,Wl=0,Xl=!1,Ws=(1+Math.sqrt(5))/2,Lr=1/Ws,af=[new j(-Ws,Lr,0),new j(Ws,Lr,0),new j(-Lr,0,Ws),new j(Lr,0,Ws),new j(0,Ws,-Lr),new j(0,Ws,Lr),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],p1=new j,Or=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=p1}=r;Vl=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let A=this._allocateTargets();return A.depthBuffer=!0,this._sceneToCubeUV(e,n,s,A,a),t>0&&this._blur(A,0,0,t),this._applyPMREM(A),this._cleanup(A),A}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vl,Yl,Wl),this._renderer.xr.enabled=Xl,e.scissorTest=!1,oc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Os||e.mapping===ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vl=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:rn,format:vn,colorSpace:Ss,depthBuffer:!1},s=Af(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Af(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=g1(r)),this._blurMaterial=m1(r,e,t)}return s}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Hl)}_sceneToCubeUV(e,t,n,s,r){let A=new Ft(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(of),h.toneMapping=Wi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let g=new un({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),f=new lt(new Nt,g),p=!1,E=e.background;E?E.isColor&&(g.color.copy(E),e.background=null,p=!0):(g.color.copy(of),p=!0);for(let C=0;C<6;C++){let B=C%3;B===0?(A.up.set(0,c[C],0),A.position.set(r.x,r.y,r.z),A.lookAt(r.x+l[C],r.y,r.z)):B===1?(A.up.set(0,0,c[C]),A.position.set(r.x,r.y,r.z),A.lookAt(r.x,r.y+l[C],r.z)):(A.up.set(0,c[C],0),A.position.set(r.x,r.y,r.z),A.lookAt(r.x,r.y,r.z+l[C]));let M=this._cubeSize;oc(s,B*M,C>2?M:0,M,M),h.setRenderTarget(s),p&&h.render(f,A),h.render(e,A)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Os||e.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let A=this._cubeSize;oc(t,0,0,3*A,2*A),n.setRenderTarget(t),n.render(o,Hl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=af[(s-r-1)%af.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let A=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,h=new lt(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Xs-1),g=r/m,f=isFinite(r)?1+Math.floor(l*g):Xs;f>Xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Xs}`);let p=[],E=0;for(let T=0;T<Xs;++T){let L=T/g,_=Math.exp(-L*L/2);p.push(_),T===0?E+=_:T<f&&(E+=2*_)}for(let T=0;T<p.length;T++)p[T]=p[T]/E;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:C}=this;d.dTheta.value=m,d.mipInt.value=C-n;let B=this._sizeLods[s],M=3*B*(s>C-Nr?s-C+Nr:0),b=4*(this._cubeSize-B);oc(t,M,b,3*B,2*B),A.setRenderTarget(t),A.render(h,Hl)}};function g1(i){let e=[],t=[],n=[],s=i,r=i-Nr+1+rf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let A=1/a;o>i-Nr?A=rf[o-i+Nr-1]:o===0&&(A=0),n.push(A);let c=1/(a-2),l=-c,h=1+c,d=[l,l,h,l,h,h,l,l,h,h,l,h],u=6,m=6,g=3,f=2,p=1,E=new Float32Array(g*m*u),C=new Float32Array(f*m*u),B=new Float32Array(p*m*u);for(let b=0;b<u;b++){let T=b%3*2/3-1,L=b>2?0:-1,_=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];E.set(_,g*m*b),C.set(d,f*m*b);let w=[b,b,b,b,b,b];B.set(w,p*m*b)}let M=new tt;M.setAttribute("position",new ct(E,g)),M.setAttribute("uv",new ct(C,f)),M.setAttribute("faceIndex",new ct(B,p)),e.push(M),s>Nr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Af(i,e,t){let n=new hn(i,e,t);return n.texture.mapping=Ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function m1(i,e,t){let n=new Float32Array(Xs),s=new j(0,1,0);return new Pt({name:"SphericalGaussianBlur",defines:{n:Xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ih(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function cf(){return new Pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ih(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function lf(){return new Pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function ih(){return`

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
	`}function E1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let A=a.mapping,c=A===xA||A===CA,l=A===Os||A===ks;if(c||l){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Or(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let u=a.image;return c&&u&&u.height>0||l&&u&&s(u)?(t===null&&(t=new Or(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let A=0,c=6;for(let l=0;l<c;l++)a[l]!==void 0&&A++;return A===c}function r(a){let A=a.target;A.removeEventListener("dispose",r);let c=e.get(A);c!==void 0&&(e.delete(A),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function B1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&vr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function x1(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(e.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function A(h){let d=h.attributes;for(let u in d)e.update(d[u],i.ARRAY_BUFFER)}function c(h){let d=[],u=h.index,m=h.attributes.position,g=0;if(u!==null){let E=u.array;g=u.version;for(let C=0,B=E.length;C<B;C+=3){let M=E[C+0],b=E[C+1],T=E[C+2];d.push(M,b,b,T,T,M)}}else if(m!==void 0){let E=m.array;g=m.version;for(let C=0,B=E.length/3-1;C<B;C+=3){let M=C+0,b=C+1,T=C+2;d.push(M,b,b,T,T,M)}}else return;let f=new(Ll(d)?xo:Bo)(d,1);f.version=g;let p=r.get(h);p&&e.remove(p),r.set(h,f)}function l(h){let d=r.get(h);if(d){let u=h.index;u!==null&&d.version<u.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:A,getWireframeAttribute:l}}function C1(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function A(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function c(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*o,m),t.update(u,n,m))}function l(d,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let f=0;for(let p=0;p<m;p++)f+=u[p];t.update(f,n,1)}function h(d,u,m,g){if(m===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<d.length;p++)c(d[p]/o,u[p],g[p]);else{f.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,g,0,m);let p=0;for(let E=0;E<m;E++)p+=u[E]*g[E];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=A,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=h}function w1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function v1(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,A){let c=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,d=n.get(a);if(d===void 0||d.count!==h){let _=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],C=0;u===!0&&(C=1),m===!0&&(C=2),g===!0&&(C=3);let B=a.attributes.position.count*C,M=1;B>e.maxTextureSize&&(M=Math.ceil(B/e.maxTextureSize),B=e.maxTextureSize);let b=new Float32Array(B*M*4*h),T=new Ts(b,B,M,h);T.type=Ei,T.needsUpdate=!0;let L=C*4;for(let w=0;w<h;w++){let U=f[w],X=p[w],N=E[w],F=B*M*4*w;for(let J=0;J<U.count;J++){let te=J*L;u===!0&&(s.fromBufferAttribute(U,J),b[F+te+0]=s.x,b[F+te+1]=s.y,b[F+te+2]=s.z,b[F+te+3]=0),m===!0&&(s.fromBufferAttribute(X,J),b[F+te+4]=s.x,b[F+te+5]=s.y,b[F+te+6]=s.z,b[F+te+7]=0),g===!0&&(s.fromBufferAttribute(N,J),b[F+te+8]=s.x,b[F+te+9]=s.y,b[F+te+10]=s.z,b[F+te+11]=N.itemSize===4?s.w:1)}}d={count:h,texture:T,size:new Ge(B,M)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)A.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let g=0;g<c.length;g++)u+=c[g];let m=a.morphTargetsRelative?1:1-u;A.getUniforms().setValue(i,"morphTargetBaseInfluence",m),A.getUniforms().setValue(i,"morphTargetInfluences",c)}A.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),A.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function M1(i,e,t,n){let s=new WeakMap;function r(A){let c=n.render.frame,l=A.geometry,h=e.get(A,l);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),A.isInstancedMesh&&(A.hasEventListener("dispose",a)===!1&&A.addEventListener("dispose",a),s.get(A)!==c&&(t.update(A.instanceMatrix,i.ARRAY_BUFFER),A.instanceColor!==null&&t.update(A.instanceColor,i.ARRAY_BUFFER),s.set(A,c))),A.isSkinnedMesh){let d=A.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(A){let c=A.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Sf=new $t,hf=new Hi(1,1),Qf=new Ts,Tf=new Ds,Df=new wo,uf=[],ff=[],df=new Float32Array(16),pf=new Float32Array(9),gf=new Float32Array(4);function kr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=uf[s];if(r===void 0&&(r=new Float32Array(s),uf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function cc(i,e){let t=ff[e];t===void 0&&(t=new Int32Array(e),ff[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function y1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function I1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function b1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function S1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;gf.set(n),i.uniformMatrix2fv(this.addr,!1,gf),an(t,n)}}function Q1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;pf.set(n),i.uniformMatrix3fv(this.addr,!1,pf),an(t,n)}}function T1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;df.set(n),i.uniformMatrix4fv(this.addr,!1,df),an(t,n)}}function D1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function R1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function U1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function F1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function P1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function L1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function N1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function O1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hf.compareFunction=Rl,r=hf):r=Sf,t.setTexture2D(e||r,s)}function k1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Tf,s)}function z1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Df,s)}function H1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qf,s)}function V1(i){switch(i){case 5126:return y1;case 35664:return _1;case 35665:return I1;case 35666:return b1;case 35674:return S1;case 35675:return Q1;case 35676:return T1;case 5124:case 35670:return D1;case 35667:case 35671:return R1;case 35668:case 35672:return U1;case 35669:case 35673:return F1;case 5125:return P1;case 36294:return L1;case 36295:return N1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return O1;case 35679:case 36299:case 36307:return k1;case 35680:case 36300:case 36308:case 36293:return z1;case 36289:case 36303:case 36311:case 36292:return H1}}function Y1(i,e){i.uniform1fv(this.addr,e)}function W1(i,e){let t=kr(e,this.size,2);i.uniform2fv(this.addr,t)}function X1(i,e){let t=kr(e,this.size,3);i.uniform3fv(this.addr,t)}function J1(i,e){let t=kr(e,this.size,4);i.uniform4fv(this.addr,t)}function K1(i,e){let t=kr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function q1(i,e){let t=kr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Z1(i,e){let t=kr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function j1(i,e){i.uniform1iv(this.addr,e)}function $1(i,e){i.uniform2iv(this.addr,e)}function eE(i,e){i.uniform3iv(this.addr,e)}function tE(i,e){i.uniform4iv(this.addr,e)}function nE(i,e){i.uniform1uiv(this.addr,e)}function iE(i,e){i.uniform2uiv(this.addr,e)}function sE(i,e){i.uniform3uiv(this.addr,e)}function rE(i,e){i.uniform4uiv(this.addr,e)}function oE(i,e,t){let n=this.cache,s=e.length,r=cc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Sf,r[o])}function aE(i,e,t){let n=this.cache,s=e.length,r=cc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Tf,r[o])}function AE(i,e,t){let n=this.cache,s=e.length,r=cc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Df,r[o])}function cE(i,e,t){let n=this.cache,s=e.length,r=cc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Qf,r[o])}function lE(i){switch(i){case 5126:return Y1;case 35664:return W1;case 35665:return X1;case 35666:return J1;case 35674:return K1;case 35675:return q1;case 35676:return Z1;case 5124:case 35670:return j1;case 35667:case 35671:return $1;case 35668:case 35672:return eE;case 35669:case 35673:return tE;case 5125:return nE;case 36294:return iE;case 36295:return sE;case 36296:return rE;case 35678:case 36198:case 36298:case 36306:case 35682:return oE;case 35679:case 36299:case 36307:return aE;case 35680:case 36300:case 36308:case 36293:return AE;case 36289:case 36303:case 36311:case 36292:return cE}}var Kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=V1(t.type)}},ql=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lE(t.type)}},Zl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Jl=/(\w+)(\])?(\[|\.)?/g;function mf(i,e){i.seq.push(e),i.map[e.id]=e}function hE(i,e,t){let n=i.name,s=n.length;for(Jl.lastIndex=0;;){let r=Jl.exec(n),o=Jl.lastIndex,a=r[1],A=r[2]==="]",c=r[3];if(A&&(a=a|0),c===void 0||c==="["&&o+2===s){mf(t,c===void 0?new Kl(a,i,e):new ql(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Zl(a),mf(t,h)),t=h}}}var Gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);hE(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],A=n[a.id];A.needsUpdate!==!1&&a.setValue(e,A.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ef(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var uE=37297,fE=0;function dE(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Bf=new ut;function pE(i){dt._getMatrix(Bf,dt.workingColorSpace,i);let e=`mat3( ${Bf.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case go:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+dE(i.getShaderSource(e),a)}else return r}function gE(i,e){let t=pE(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function mE(i,e){let t;switch(e){case Ru:t="Linear";break;case Uu:t="Reinhard";break;case Fu:t="Cineon";break;case BA:t="ACESFilmic";break;case Lu:t="AgX";break;case Nu:t="Neutral";break;case Pu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ac=new j;function EE(){dt.getLuminanceCoefficients(ac);let i=ac.x.toFixed(4),e=ac.y.toFixed(4),t=ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function BE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function xE(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function CE(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function qo(i){return i!==""}function Cf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wE=/^[ \t]*#include +<([\w\d./]+)>/gm;function jl(i){return i.replace(wE,ME)}var vE=new Map;function ME(i,e){let t=ht[e];if(t===void 0){let n=vE.get(e);if(n!==void 0)t=ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return jl(t)}var yE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vf(i){return i.replace(yE,_E)}function _E(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function IE(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===lA?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function bE(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Os:case ks:e="ENVMAP_TYPE_CUBE";break;case Ho:e="ENVMAP_TYPE_CUBE_UV";break}return e}function SE(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ks&&(e="ENVMAP_MODE_REFRACTION"),e}function QE(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case EA:e="ENVMAP_BLENDING_MULTIPLY";break;case Tu:e="ENVMAP_BLENDING_MIX";break;case Du:e="ENVMAP_BLENDING_ADD";break}return e}function TE(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function DE(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,A=IE(t),c=bE(t),l=SE(t),h=QE(t),d=TE(t),u=BE(t),m=xE(r),g=s.createProgram(),f,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(qo).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(qo).join(`
`),p.length>0&&(p+=`
`)):(f=[Mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),p=[Mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?ht.tonemapping_pars_fragment:"",t.toneMapping!==Wi?mE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,gE("linearToOutputTexel",t.outputColorSpace),EE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qo).join(`
`)),o=jl(o),o=Cf(o,t),o=wf(o,t),a=jl(a),a=Cf(a,t),a=wf(a,t),o=vf(o),a=vf(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,f=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",t.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let C=E+f+o,B=E+p+a,M=Ef(s,s.VERTEX_SHADER,C),b=Ef(s,s.FRAGMENT_SHADER,B);s.attachShader(g,M),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(U){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(b)||"",J=X.trim(),te=N.trim(),ne=F.trim(),se=!0,re=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(se=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,b);else{let ge=xf(s,M,"vertex"),$=xf(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+J+`
`+ge+`
`+$)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(te===""||ne==="")&&(re=!1);re&&(U.diagnostics={runnable:se,programLog:J,vertexShader:{log:te,prefix:f},fragmentShader:{log:ne,prefix:p}})}s.deleteShader(M),s.deleteShader(b),L=new Gr(s,g),_=CE(s,g)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(g,uE)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fE++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=b,this}var RE=0,$l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new eh(e),t.set(e,n)),n}},eh=class{constructor(e){this.id=RE++,this.code=e,this.usedTimes=0}};function UE(i,e,t,n,s,r,o){let a=new Eo,A=new $l,c=new Set,l=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return c.add(_),_===0?"uv":`uv${_}`}function f(_,w,U,X,N){let F=X.fog,J=N.geometry,te=_.isMeshStandardMaterial?X.environment:null,ne=(_.isMeshStandardMaterial?t:e).get(_.envMap||te),se=ne&&ne.mapping===Ho?ne.image.height:null,re=m[_.type];_.precision!==null&&(u=s.getMaxPrecision(_.precision),u!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let ge=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,$=ge!==void 0?ge.length:0,ue=0;J.morphAttributes.position!==void 0&&(ue=1),J.morphAttributes.normal!==void 0&&(ue=2),J.morphAttributes.color!==void 0&&(ue=3);let Ee,Ce,we,W;if(re){let _e=Si[re];Ee=_e.vertexShader,Ce=_e.fragmentShader}else Ee=_.vertexShader,Ce=_.fragmentShader,A.update(_),we=A.getVertexShaderID(_),W=A.getFragmentShaderID(_);let P=i.getRenderTarget(),H=i.state.buffers.depth.getReversed(),ce=N.isInstancedMesh===!0,k=N.isBatchedMesh===!0,Y=!!_.map,pe=!!_.matcap,S=!!ne,O=!!_.aoMap,q=!!_.lightMap,Q=!!_.bumpMap,R=!!_.normalMap,ee=!!_.displacementMap,ae=!!_.emissiveMap,de=!!_.metalnessMap,Ie=!!_.roughnessMap,Ue=_.anisotropy>0,G=_.clearcoat>0,v=_.dispersion>0,D=_.iridescence>0,K=_.sheen>0,le=_.transmission>0,I=Ue&&!!_.anisotropyMap,Ae=G&&!!_.clearcoatMap,fe=G&&!!_.clearcoatNormalMap,he=G&&!!_.clearcoatRoughnessMap,oe=D&&!!_.iridescenceMap,Be=D&&!!_.iridescenceThicknessMap,Se=K&&!!_.sheenColorMap,me=K&&!!_.sheenRoughnessMap,ye=!!_.specularMap,xe=!!_.specularColorMap,Fe=!!_.specularIntensityMap,Z=le&&!!_.transmissionMap,be=le&&!!_.thicknessMap,De=!!_.gradientMap,Ne=!!_.alphaMap,Le=_.alphaTest>0,Pe=!!_.alphaHash,Ve=!!_.extensions,V=Wi;_.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(V=i.toneMapping);let ie={shaderID:re,shaderType:_.type,shaderName:_.name,vertexShader:Ee,fragmentShader:Ce,defines:_.defines,customVertexShaderID:we,customFragmentShaderID:W,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:k,batchingColor:k&&N._colorsTexture!==null,instancing:ce,instancingColor:ce&&N.instanceColor!==null,instancingMorph:ce&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:P===null?i.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ss,alphaToCoverage:!!_.alphaToCoverage,map:Y,matcap:pe,envMap:S,envMapMode:S&&ne.mapping,envMapCubeUVHeight:se,aoMap:O,lightMap:q,bumpMap:Q,normalMap:R,displacementMap:d&&ee,emissiveMap:ae,normalMapObjectSpace:R&&_.normalMapType===zu,normalMapTangentSpace:R&&_.normalMapType===ic,metalnessMap:de,roughnessMap:Ie,anisotropy:Ue,anisotropyMap:I,clearcoat:G,clearcoatMap:Ae,clearcoatNormalMap:fe,clearcoatRoughnessMap:he,dispersion:v,iridescence:D,iridescenceMap:oe,iridescenceThicknessMap:Be,sheen:K,sheenColorMap:Se,sheenRoughnessMap:me,specularMap:ye,specularColorMap:xe,specularIntensityMap:Fe,transmission:le,transmissionMap:Z,thicknessMap:be,gradientMap:De,opaque:_.transparent===!1&&_.blending===bs&&_.alphaToCoverage===!1,alphaMap:Ne,alphaTest:Le,alphaHash:Pe,combine:_.combine,mapUv:Y&&g(_.map.channel),aoMapUv:O&&g(_.aoMap.channel),lightMapUv:q&&g(_.lightMap.channel),bumpMapUv:Q&&g(_.bumpMap.channel),normalMapUv:R&&g(_.normalMap.channel),displacementMapUv:ee&&g(_.displacementMap.channel),emissiveMapUv:ae&&g(_.emissiveMap.channel),metalnessMapUv:de&&g(_.metalnessMap.channel),roughnessMapUv:Ie&&g(_.roughnessMap.channel),anisotropyMapUv:I&&g(_.anisotropyMap.channel),clearcoatMapUv:Ae&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:fe&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:me&&g(_.sheenRoughnessMap.channel),specularMapUv:ye&&g(_.specularMap.channel),specularColorMapUv:xe&&g(_.specularColorMap.channel),specularIntensityMapUv:Fe&&g(_.specularIntensityMap.channel),transmissionMapUv:Z&&g(_.transmissionMap.channel),thicknessMapUv:be&&g(_.thicknessMap.channel),alphaMapUv:Ne&&g(_.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(R||Ue),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!J.attributes.uv&&(Y||Ne),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:H,skinning:N.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ue,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:V,decodeVideoTexture:Y&&_.map.isVideoTexture===!0&&dt.getTransfer(_.map.colorSpace)===wt,decodeVideoTextureEmissive:ae&&_.emissiveMap.isVideoTexture===!0&&dt.getTransfer(_.emissiveMap.colorSpace)===wt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===mt,flipSided:_.side===sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ve&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&_.extensions.multiDraw===!0||k)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ie.vertexUv1s=c.has(1),ie.vertexUv2s=c.has(2),ie.vertexUv3s=c.has(3),c.clear(),ie}function p(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)w.push(U),w.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(E(w,_),C(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function E(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function C(_,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),_.push(a.mask)}function B(_){let w=m[_.type],U;if(w){let X=Si[w];U=sc.clone(X.uniforms)}else U=_.uniforms;return U}function M(_,w){let U;for(let X=0,N=l.length;X<N;X++){let F=l[X];if(F.cacheKey===w){U=F,++U.usedTimes;break}}return U===void 0&&(U=new DE(i,w,_,r),l.push(U)),U}function b(_){if(--_.usedTimes===0){let w=l.indexOf(_);l[w]=l[l.length-1],l.pop(),_.destroy()}}function T(_){A.remove(_)}function L(){A.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:B,acquireProgram:M,releaseProgram:b,releaseShaderCache:T,programs:l,dispose:L}}function FE(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,A){i.get(o)[a]=A}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function PE(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _f(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,u,m,g,f){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:u,groupOrder:m,renderOrder:h.renderOrder,z:g,group:f},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=u,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=g,p.group=f),e++,p}function a(h,d,u,m,g,f){let p=o(h,d,u,m,g,f);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):t.push(p)}function A(h,d,u,m,g,f){let p=o(h,d,u,m,g,f);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||PE),n.length>1&&n.sort(d||yf),s.length>1&&s.sort(d||yf)}function l(){for(let h=e,d=i.length;h<d;h++){let u=i[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:A,finish:l,sort:c}}function LE(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new _f,i.set(n,[o])):s>=r.length?(o=new _f,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function NE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new j,color:new We};break;case"SpotLight":t={position:new j,direction:new j,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new j,halfWidth:new j,halfHeight:new j};break}return i[e.id]=t,t}}}function GE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var OE=0;function kE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zE(i){let e=new NE,t=GE(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new j);let s=new j,r=new At,o=new At;function a(c){let l=0,h=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let u=0,m=0,g=0,f=0,p=0,E=0,C=0,B=0,M=0,b=0,T=0;c.sort(kE);for(let _=0,w=c.length;_<w;_++){let U=c[_],X=U.color,N=U.intensity,F=U.distance,J=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)l+=X.r*N,h+=X.g*N,d+=X.b*N;else if(U.isLightProbe){for(let te=0;te<9;te++)n.probe[te].addScaledVector(U.sh.coefficients[te],N);T++}else if(U.isDirectionalLight){let te=e.get(U);if(te.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ne=U.shadow,se=t.get(U);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,n.directionalShadow[u]=se,n.directionalShadowMap[u]=J,n.directionalShadowMatrix[u]=U.shadow.matrix,E++}n.directional[u]=te,u++}else if(U.isSpotLight){let te=e.get(U);te.position.setFromMatrixPosition(U.matrixWorld),te.color.copy(X).multiplyScalar(N),te.distance=F,te.coneCos=Math.cos(U.angle),te.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),te.decay=U.decay,n.spot[g]=te;let ne=U.shadow;if(U.map&&(n.spotLightMap[M]=U.map,M++,ne.updateMatrices(U),U.castShadow&&b++),n.spotLightMatrix[g]=ne.matrix,U.castShadow){let se=t.get(U);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,n.spotShadow[g]=se,n.spotShadowMap[g]=J,B++}g++}else if(U.isRectAreaLight){let te=e.get(U);te.color.copy(X).multiplyScalar(N),te.halfWidth.set(U.width*.5,0,0),te.halfHeight.set(0,U.height*.5,0),n.rectArea[f]=te,f++}else if(U.isPointLight){let te=e.get(U);if(te.color.copy(U.color).multiplyScalar(U.intensity),te.distance=U.distance,te.decay=U.decay,U.castShadow){let ne=U.shadow,se=t.get(U);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,se.shadowCameraNear=ne.camera.near,se.shadowCameraFar=ne.camera.far,n.pointShadow[m]=se,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=U.shadow.matrix,C++}n.point[m]=te,m++}else if(U.isHemisphereLight){let te=e.get(U);te.skyColor.copy(U.color).multiplyScalar(N),te.groundColor.copy(U.groundColor).multiplyScalar(N),n.hemi[p]=te,p++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Je.LTC_FLOAT_1,n.rectAreaLTC2=Je.LTC_FLOAT_2):(n.rectAreaLTC1=Je.LTC_HALF_1,n.rectAreaLTC2=Je.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=h,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==u||L.pointLength!==m||L.spotLength!==g||L.rectAreaLength!==f||L.hemiLength!==p||L.numDirectionalShadows!==E||L.numPointShadows!==C||L.numSpotShadows!==B||L.numSpotMaps!==M||L.numLightProbes!==T)&&(n.directional.length=u,n.spot.length=g,n.rectArea.length=f,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=B,n.spotShadowMap.length=B,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=B+M-b,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,L.directionalLength=u,L.pointLength=m,L.spotLength=g,L.rectAreaLength=f,L.hemiLength=p,L.numDirectionalShadows=E,L.numPointShadows=C,L.numSpotShadows=B,L.numSpotMaps=M,L.numLightProbes=T,n.version=OE++)}function A(c,l){let h=0,d=0,u=0,m=0,g=0,f=l.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){let C=c[p];if(C.isDirectionalLight){let B=n.directional[h];B.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(f),h++}else if(C.isSpotLight){let B=n.spot[u];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(f),B.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(f),u++}else if(C.isRectAreaLight){let B=n.rectArea[m];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(f),o.identity(),r.copy(C.matrixWorld),r.premultiply(f),o.extractRotation(r),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),B.halfWidth.applyMatrix4(o),B.halfHeight.applyMatrix4(o),m++}else if(C.isPointLight){let B=n.point[d];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(f),d++}else if(C.isHemisphereLight){let B=n.hemi[g];B.direction.setFromMatrixPosition(C.matrixWorld),B.direction.transformDirection(f),g++}}}return{setup:a,setupView:A,state:n}}function If(i){let e=new zE(i),t=[],n=[];function s(l){c.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function o(l){n.push(l)}function a(){e.setup(t)}function A(l){e.setupView(t,l)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:A,pushLight:r,pushShadow:o}}function HE(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new If(i),e.set(s,[a])):r>=o.length?(a=new If(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var VE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YE=`uniform sampler2D shadow_pass;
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
}`;function WE(i,e,t){let n=new _r,s=new Ge,r=new Ge,o=new gt,a=new $a({depthPacking:ku}),A=new eA,c={},l=t.maxTextureSize,h={[Oi]:sn,[sn]:Oi,[mt]:mt},d=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:VE,fragmentShader:YE}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new tt;m.setAttribute("position",new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new lt(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cl;let p=this.type;this.render=function(b,T,L){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;let _=i.getRenderTarget(),w=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Yi),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let N=p!==bi&&this.type===bi,F=p===bi&&this.type!==bi;for(let J=0,te=b.length;J<te;J++){let ne=b[J],se=ne.shadow;if(se===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(se.autoUpdate===!1&&se.needsUpdate===!1)continue;s.copy(se.mapSize);let re=se.getFrameExtents();if(s.multiply(re),r.copy(se.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/re.x),s.x=r.x*re.x,se.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/re.y),s.y=r.y*re.y,se.mapSize.y=r.y)),se.map===null||N===!0||F===!0){let $=this.type!==bi?{minFilter:tn,magFilter:tn}:{};se.map!==null&&se.map.dispose(),se.map=new hn(s.x,s.y,$),se.map.texture.name=ne.name+".shadowMap",se.camera.updateProjectionMatrix()}i.setRenderTarget(se.map),i.clear();let ge=se.getViewportCount();for(let $=0;$<ge;$++){let ue=se.getViewport($);o.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),X.viewport(o),se.updateMatrices(ne,$),n=se.getFrustum(),B(T,L,se.camera,ne,this.type)}se.isPointLightShadow!==!0&&this.type===bi&&E(se,L),se.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(_,w,U)};function E(b,T){let L=e.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new hn(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,L,d,g,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,L,u,g,null)}function C(b,T,L,_){let w=null,U=L.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)w=U;else if(w=L.isPointLight===!0?A:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let X=w.uuid,N=T.uuid,F=c[X];F===void 0&&(F={},c[X]=F);let J=F[N];J===void 0&&(J=w.clone(),F[N]=J,T.addEventListener("dispose",M)),w=J}if(w.visible=T.visible,w.wireframe=T.wireframe,_===bi?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:h[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,L.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let X=i.properties.get(w);X.light=L}return w}function B(b,T,L,_,w){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===bi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,b.matrixWorld);let N=e.update(b),F=b.material;if(Array.isArray(F)){let J=N.groups;for(let te=0,ne=J.length;te<ne;te++){let se=J[te],re=F[se.materialIndex];if(re&&re.visible){let ge=C(b,re,_,w);b.onBeforeShadow(i,b,T,L,N,ge,se),i.renderBufferDirect(L,null,N,ge,b,se),b.onAfterShadow(i,b,T,L,N,ge,se)}}}else if(F.visible){let J=C(b,F,_,w);b.onBeforeShadow(i,b,T,L,N,J,null),i.renderBufferDirect(L,null,N,J,b,null),b.onAfterShadow(i,b,T,L,N,J,null)}}let X=b.children;for(let N=0,F=X.length;N<F;N++)B(X[N],T,L,_,w)}function M(b){b.target.removeEventListener("dispose",M);for(let L in c){let _=c[L],w=b.target.uuid;w in _&&(_[w].dispose(),delete _[w])}}}var XE={[hA]:uA,[fA]:gA,[dA]:mA,[ki]:pA,[uA]:hA,[gA]:fA,[mA]:dA,[pA]:ki};function JE(i,e){function t(){let Z=!1,be=new gt,De=null,Ne=new gt(0,0,0,0);return{setMask:function(Le){De!==Le&&!Z&&(i.colorMask(Le,Le,Le,Le),De=Le)},setLocked:function(Le){Z=Le},setClear:function(Le,Pe,Ve,V,ie){ie===!0&&(Le*=V,Pe*=V,Ve*=V),be.set(Le,Pe,Ve,V),Ne.equals(be)===!1&&(i.clearColor(Le,Pe,Ve,V),Ne.copy(be))},reset:function(){Z=!1,De=null,Ne.set(-1,0,0,0)}}}function n(){let Z=!1,be=!1,De=null,Ne=null,Le=null;return{setReversed:function(Pe){if(be!==Pe){let Ve=e.get("EXT_clip_control");Pe?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),be=Pe;let V=Le;Le=null,this.setClear(V)}},getReversed:function(){return be},setTest:function(Pe){Pe?P(i.DEPTH_TEST):H(i.DEPTH_TEST)},setMask:function(Pe){De!==Pe&&!Z&&(i.depthMask(Pe),De=Pe)},setFunc:function(Pe){if(be&&(Pe=XE[Pe]),Ne!==Pe){switch(Pe){case hA:i.depthFunc(i.NEVER);break;case uA:i.depthFunc(i.ALWAYS);break;case fA:i.depthFunc(i.LESS);break;case ki:i.depthFunc(i.LEQUAL);break;case dA:i.depthFunc(i.EQUAL);break;case pA:i.depthFunc(i.GEQUAL);break;case gA:i.depthFunc(i.GREATER);break;case mA:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=Pe}},setLocked:function(Pe){Z=Pe},setClear:function(Pe){Le!==Pe&&(be&&(Pe=1-Pe),i.clearDepth(Pe),Le=Pe)},reset:function(){Z=!1,De=null,Ne=null,Le=null,be=!1}}}function s(){let Z=!1,be=null,De=null,Ne=null,Le=null,Pe=null,Ve=null,V=null,ie=null;return{setTest:function(_e){Z||(_e?P(i.STENCIL_TEST):H(i.STENCIL_TEST))},setMask:function(_e){be!==_e&&!Z&&(i.stencilMask(_e),be=_e)},setFunc:function(_e,Oe,Qe){(De!==_e||Ne!==Oe||Le!==Qe)&&(i.stencilFunc(_e,Oe,Qe),De=_e,Ne=Oe,Le=Qe)},setOp:function(_e,Oe,Qe){(Pe!==_e||Ve!==Oe||V!==Qe)&&(i.stencilOp(_e,Oe,Qe),Pe=_e,Ve=Oe,V=Qe)},setLocked:function(_e){Z=_e},setClear:function(_e){ie!==_e&&(i.clearStencil(_e),ie=_e)},reset:function(){Z=!1,be=null,De=null,Ne=null,Le=null,Pe=null,Ve=null,V=null,ie=null}}}let r=new t,o=new n,a=new s,A=new WeakMap,c=new WeakMap,l={},h={},d=new WeakMap,u=[],m=null,g=!1,f=null,p=null,E=null,C=null,B=null,M=null,b=null,T=new We(0,0,0),L=0,_=!1,w=null,U=null,X=null,N=null,F=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,ne=0,se=i.getParameter(i.VERSION);se.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(se)[1]),te=ne>=1):se.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),te=ne>=2);let re=null,ge={},$=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),Ee=new gt().fromArray($),Ce=new gt().fromArray(ue);function we(Z,be,De,Ne){let Le=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(Z,Pe),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<De;Ve++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(be,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(be+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return Pe}let W={};W[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),P(i.DEPTH_TEST),o.setFunc(ki),Q(!1),R(xl),P(i.CULL_FACE),O(Yi);function P(Z){l[Z]!==!0&&(i.enable(Z),l[Z]=!0)}function H(Z){l[Z]!==!1&&(i.disable(Z),l[Z]=!1)}function ce(Z,be){return h[Z]!==be?(i.bindFramebuffer(Z,be),h[Z]=be,Z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=be),Z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=be),!0):!1}function k(Z,be){let De=u,Ne=!1;if(Z){De=d.get(be),De===void 0&&(De=[],d.set(be,De));let Le=Z.textures;if(De.length!==Le.length||De[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,Ve=Le.length;Pe<Ve;Pe++)De[Pe]=i.COLOR_ATTACHMENT0+Pe;De.length=Le.length,Ne=!0}}else De[0]!==i.BACK&&(De[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(De)}function Y(Z){return m!==Z?(i.useProgram(Z),m=Z,!0):!1}let pe={[rs]:i.FUNC_ADD,[du]:i.FUNC_SUBTRACT,[pu]:i.FUNC_REVERSE_SUBTRACT};pe[gu]=i.MIN,pe[mu]=i.MAX;let S={[Eu]:i.ZERO,[Bu]:i.ONE,[xu]:i.SRC_COLOR,[za]:i.SRC_ALPHA,[_u]:i.SRC_ALPHA_SATURATE,[Mu]:i.DST_COLOR,[wu]:i.DST_ALPHA,[Cu]:i.ONE_MINUS_SRC_COLOR,[Ha]:i.ONE_MINUS_SRC_ALPHA,[yu]:i.ONE_MINUS_DST_COLOR,[vu]:i.ONE_MINUS_DST_ALPHA,[Iu]:i.CONSTANT_COLOR,[bu]:i.ONE_MINUS_CONSTANT_COLOR,[Su]:i.CONSTANT_ALPHA,[Qu]:i.ONE_MINUS_CONSTANT_ALPHA};function O(Z,be,De,Ne,Le,Pe,Ve,V,ie,_e){if(Z===Yi){g===!0&&(H(i.BLEND),g=!1);return}if(g===!1&&(P(i.BLEND),g=!0),Z!==fu){if(Z!==f||_e!==_){if((p!==rs||B!==rs)&&(i.blendEquation(i.FUNC_ADD),p=rs,B=rs),_e)switch(Z){case bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zo:i.blendFunc(i.ONE,i.ONE);break;case wl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}E=null,C=null,M=null,b=null,T.set(0,0,0),L=0,f=Z,_=_e}return}Le=Le||be,Pe=Pe||De,Ve=Ve||Ne,(be!==p||Le!==B)&&(i.blendEquationSeparate(pe[be],pe[Le]),p=be,B=Le),(De!==E||Ne!==C||Pe!==M||Ve!==b)&&(i.blendFuncSeparate(S[De],S[Ne],S[Pe],S[Ve]),E=De,C=Ne,M=Pe,b=Ve),(V.equals(T)===!1||ie!==L)&&(i.blendColor(V.r,V.g,V.b,ie),T.copy(V),L=ie),f=Z,_=!1}function q(Z,be){Z.side===mt?H(i.CULL_FACE):P(i.CULL_FACE);let De=Z.side===sn;be&&(De=!De),Q(De),Z.blending===bs&&Z.transparent===!1?O(Yi):O(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let Ne=Z.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),ae(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?P(i.SAMPLE_ALPHA_TO_COVERAGE):H(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(Z){w!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),w=Z)}function R(Z){Z!==hu?(P(i.CULL_FACE),Z!==U&&(Z===xl?i.cullFace(i.BACK):Z===uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):H(i.CULL_FACE),U=Z}function ee(Z){Z!==X&&(te&&i.lineWidth(Z),X=Z)}function ae(Z,be,De){Z?(P(i.POLYGON_OFFSET_FILL),(N!==be||F!==De)&&(i.polygonOffset(be,De),N=be,F=De)):H(i.POLYGON_OFFSET_FILL)}function de(Z){Z?P(i.SCISSOR_TEST):H(i.SCISSOR_TEST)}function Ie(Z){Z===void 0&&(Z=i.TEXTURE0+J-1),re!==Z&&(i.activeTexture(Z),re=Z)}function Ue(Z,be,De){De===void 0&&(re===null?De=i.TEXTURE0+J-1:De=re);let Ne=ge[De];Ne===void 0&&(Ne={type:void 0,texture:void 0},ge[De]=Ne),(Ne.type!==Z||Ne.texture!==be)&&(re!==De&&(i.activeTexture(De),re=De),i.bindTexture(Z,be||W[Z]),Ne.type=Z,Ne.texture=be)}function G(){let Z=ge[re];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function D(){try{i.compressedTexImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function K(){try{i.texSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function le(){try{i.texSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function I(){try{i.compressedTexSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function fe(){try{i.texStorage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function he(){try{i.texStorage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function oe(){try{i.texImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Be(){try{i.texImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Se(Z){Ee.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),Ee.copy(Z))}function me(Z){Ce.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),Ce.copy(Z))}function ye(Z,be){let De=c.get(be);De===void 0&&(De=new WeakMap,c.set(be,De));let Ne=De.get(Z);Ne===void 0&&(Ne=i.getUniformBlockIndex(be,Z.name),De.set(Z,Ne))}function xe(Z,be){let Ne=c.get(be).get(Z);A.get(be)!==Ne&&(i.uniformBlockBinding(be,Ne,Z.__bindingPointIndex),A.set(be,Ne))}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},re=null,ge={},h={},d=new WeakMap,u=[],m=null,g=!1,f=null,p=null,E=null,C=null,B=null,M=null,b=null,T=new We(0,0,0),L=0,_=!1,w=null,U=null,X=null,N=null,F=null,Ee.set(0,0,i.canvas.width,i.canvas.height),Ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:P,disable:H,bindFramebuffer:ce,drawBuffers:k,useProgram:Y,setBlending:O,setMaterial:q,setFlipSided:Q,setCullFace:R,setLineWidth:ee,setPolygonOffset:ae,setScissorTest:de,activeTexture:Ie,bindTexture:Ue,unbindTexture:G,compressedTexImage2D:v,compressedTexImage3D:D,texImage2D:oe,texImage3D:Be,updateUBOMapping:ye,uniformBlockBinding:xe,texStorage2D:fe,texStorage3D:he,texSubImage2D:K,texSubImage3D:le,compressedTexSubImage2D:I,compressedTexSubImage3D:Ae,scissor:Se,viewport:me,reset:Fe}}function KE(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,l=new WeakMap,h,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(G,v){return u?new OffscreenCanvas(G,v):wr("canvas")}function g(G,v,D){let K=1,le=Ue(G);if((le.width>D||le.height>D)&&(K=D/Math.max(le.width,le.height)),K<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let I=Math.floor(K*le.width),Ae=Math.floor(K*le.height);h===void 0&&(h=m(I,Ae));let fe=v?m(I,Ae):h;return fe.width=I,fe.height=Ae,fe.getContext("2d").drawImage(G,0,0,I,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+I+"x"+Ae+")."),fe}else return"data"in G&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),G;return G}function f(G){return G.generateMipmaps}function p(G){i.generateMipmap(G)}function E(G){return G.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?i.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(G,v,D,K,le=!1){if(G!==null){if(i[G]!==void 0)return i[G];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let I=v;if(v===i.RED&&(D===i.FLOAT&&(I=i.R32F),D===i.HALF_FLOAT&&(I=i.R16F),D===i.UNSIGNED_BYTE&&(I=i.R8)),v===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(I=i.R8UI),D===i.UNSIGNED_SHORT&&(I=i.R16UI),D===i.UNSIGNED_INT&&(I=i.R32UI),D===i.BYTE&&(I=i.R8I),D===i.SHORT&&(I=i.R16I),D===i.INT&&(I=i.R32I)),v===i.RG&&(D===i.FLOAT&&(I=i.RG32F),D===i.HALF_FLOAT&&(I=i.RG16F),D===i.UNSIGNED_BYTE&&(I=i.RG8)),v===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(I=i.RG8UI),D===i.UNSIGNED_SHORT&&(I=i.RG16UI),D===i.UNSIGNED_INT&&(I=i.RG32UI),D===i.BYTE&&(I=i.RG8I),D===i.SHORT&&(I=i.RG16I),D===i.INT&&(I=i.RG32I)),v===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(I=i.RGB8UI),D===i.UNSIGNED_SHORT&&(I=i.RGB16UI),D===i.UNSIGNED_INT&&(I=i.RGB32UI),D===i.BYTE&&(I=i.RGB8I),D===i.SHORT&&(I=i.RGB16I),D===i.INT&&(I=i.RGB32I)),v===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(I=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(I=i.RGBA16UI),D===i.UNSIGNED_INT&&(I=i.RGBA32UI),D===i.BYTE&&(I=i.RGBA8I),D===i.SHORT&&(I=i.RGBA16I),D===i.INT&&(I=i.RGBA32I)),v===i.RGB&&(D===i.UNSIGNED_INT_5_9_9_9_REV&&(I=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(I=i.R11F_G11F_B10F)),v===i.RGBA){let Ae=le?go:dt.getTransfer(K);D===i.FLOAT&&(I=i.RGBA32F),D===i.HALF_FLOAT&&(I=i.RGBA16F),D===i.UNSIGNED_BYTE&&(I=Ae===wt?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(I=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(I=i.RGB5_A1)}return(I===i.R16F||I===i.R32F||I===i.RG16F||I===i.RG32F||I===i.RGBA16F||I===i.RGBA32F)&&e.get("EXT_color_buffer_float"),I}function B(G,v){let D;return G?v===null||v===si||v===Fr?D=i.DEPTH24_STENCIL8:v===Ei?D=i.DEPTH32F_STENCIL8:v===Ur&&(D=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===si||v===Fr?D=i.DEPTH_COMPONENT24:v===Ei?D=i.DEPTH_COMPONENT32F:v===Ur&&(D=i.DEPTH_COMPONENT16),D}function M(G,v){return f(G)===!0||G.isFramebufferTexture&&G.minFilter!==tn&&G.minFilter!==Wt?Math.log2(Math.max(v.width,v.height))+1:G.mipmaps!==void 0&&G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?v.mipmaps.length:1}function b(G){let v=G.target;v.removeEventListener("dispose",b),L(v),v.isVideoTexture&&l.delete(v)}function T(G){let v=G.target;v.removeEventListener("dispose",T),w(v)}function L(G){let v=n.get(G);if(v.__webglInit===void 0)return;let D=G.source,K=d.get(D);if(K){let le=K[v.__cacheKey];le.usedTimes--,le.usedTimes===0&&_(G),Object.keys(K).length===0&&d.delete(D)}n.remove(G)}function _(G){let v=n.get(G);i.deleteTexture(v.__webglTexture);let D=G.source,K=d.get(D);delete K[v.__cacheKey],o.memory.textures--}function w(G){let v=n.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),n.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let le=0;le<v.__webglFramebuffer[K].length;le++)i.deleteFramebuffer(v.__webglFramebuffer[K][le]);else i.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)i.deleteFramebuffer(v.__webglFramebuffer[K]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let D=G.textures;for(let K=0,le=D.length;K<le;K++){let I=n.get(D[K]);I.__webglTexture&&(i.deleteTexture(I.__webglTexture),o.memory.textures--),n.remove(D[K])}n.remove(G)}let U=0;function X(){U=0}function N(){let G=U;return G>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+G+" texture units while this GPU supports only "+s.maxTextures),U+=1,G}function F(G){let v=[];return v.push(G.wrapS),v.push(G.wrapT),v.push(G.wrapR||0),v.push(G.magFilter),v.push(G.minFilter),v.push(G.anisotropy),v.push(G.internalFormat),v.push(G.format),v.push(G.type),v.push(G.generateMipmaps),v.push(G.premultiplyAlpha),v.push(G.flipY),v.push(G.unpackAlignment),v.push(G.colorSpace),v.join()}function J(G,v){let D=n.get(G);if(G.isVideoTexture&&de(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&D.__version!==G.version){let K=G.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(D,G,v);return}}else G.isExternalTexture&&(D.__webglTexture=G.sourceTexture?G.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+v)}function te(G,v){let D=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&D.__version!==G.version){W(D,G,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+v)}function ne(G,v){let D=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&D.__version!==G.version){W(D,G,v);return}t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+v)}function se(G,v){let D=n.get(G);if(G.version>0&&D.__version!==G.version){P(D,G,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+v)}let re={[Cn]:i.REPEAT,[ss]:i.CLAMP_TO_EDGE,[Va]:i.MIRRORED_REPEAT},ge={[tn]:i.NEAREST,[Gu]:i.NEAREST_MIPMAP_NEAREST,[Vo]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[wA]:i.LINEAR_MIPMAP_NEAREST,[Ln]:i.LINEAR_MIPMAP_LINEAR},$={[Hu]:i.NEVER,[Ku]:i.ALWAYS,[Vu]:i.LESS,[Rl]:i.LEQUAL,[Yu]:i.EQUAL,[Ju]:i.GEQUAL,[Wu]:i.GREATER,[Xu]:i.NOTEQUAL};function ue(G,v){if(v.type===Ei&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Wt||v.magFilter===wA||v.magFilter===Vo||v.magFilter===Ln||v.minFilter===Wt||v.minFilter===wA||v.minFilter===Vo||v.minFilter===Ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(G,i.TEXTURE_WRAP_S,re[v.wrapS]),i.texParameteri(G,i.TEXTURE_WRAP_T,re[v.wrapT]),(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)&&i.texParameteri(G,i.TEXTURE_WRAP_R,re[v.wrapR]),i.texParameteri(G,i.TEXTURE_MAG_FILTER,ge[v.magFilter]),i.texParameteri(G,i.TEXTURE_MIN_FILTER,ge[v.minFilter]),v.compareFunction&&(i.texParameteri(G,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(G,i.TEXTURE_COMPARE_FUNC,$[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===tn||v.minFilter!==Vo&&v.minFilter!==Ln||v.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");i.texParameterf(G,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ee(G,v){let D=!1;G.__webglInit===void 0&&(G.__webglInit=!0,v.addEventListener("dispose",b));let K=v.source,le=d.get(K);le===void 0&&(le={},d.set(K,le));let I=F(v);if(I!==G.__cacheKey){le[I]===void 0&&(le[I]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,D=!0),le[I].usedTimes++;let Ae=le[G.__cacheKey];Ae!==void 0&&(le[G.__cacheKey].usedTimes--,Ae.usedTimes===0&&_(v)),G.__cacheKey=I,G.__webglTexture=le[I].texture}return D}function Ce(G,v,D){return Math.floor(Math.floor(G/D)/v)}function we(G,v,D,K){let I=G.updateRanges;if(I.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,D,K,v.data);else{I.sort((Be,Se)=>Be.start-Se.start);let Ae=0;for(let Be=1;Be<I.length;Be++){let Se=I[Ae],me=I[Be],ye=Se.start+Se.count,xe=Ce(me.start,v.width,4),Fe=Ce(Se.start,v.width,4);me.start<=ye+1&&xe===Fe&&Ce(me.start+me.count-1,v.width,4)===xe?Se.count=Math.max(Se.count,me.start+me.count-Se.start):(++Ae,I[Ae]=me)}I.length=Ae+1;let fe=i.getParameter(i.UNPACK_ROW_LENGTH),he=i.getParameter(i.UNPACK_SKIP_PIXELS),oe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Be=0,Se=I.length;Be<Se;Be++){let me=I[Be],ye=Math.floor(me.start/4),xe=Math.ceil(me.count/4),Fe=ye%v.width,Z=Math.floor(ye/v.width),be=xe,De=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(i.TEXTURE_2D,0,Fe,Z,be,De,D,K,v.data)}G.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,fe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,he),i.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function W(G,v,D){let K=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(K=i.TEXTURE_3D);let le=Ee(G,v),I=v.source;t.bindTexture(K,G.__webglTexture,i.TEXTURE0+D);let Ae=n.get(I);if(I.version!==Ae.__version||le===!0){t.activeTexture(i.TEXTURE0+D);let fe=dt.getPrimaries(dt.workingColorSpace),he=v.colorSpace===Xi?null:dt.getPrimaries(v.colorSpace),oe=v.colorSpace===Xi||fe===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Be=g(v.image,!1,s.maxTextureSize);Be=Ie(v,Be);let Se=r.convert(v.format,v.colorSpace),me=r.convert(v.type),ye=C(v.internalFormat,Se,me,v.colorSpace,v.isVideoTexture);ue(K,v);let xe,Fe=v.mipmaps,Z=v.isVideoTexture!==!0,be=Ae.__version===void 0||le===!0,De=I.dataReady,Ne=M(v,Be);if(v.isDepthTexture)ye=B(v.format===Pr,v.type),be&&(Z?t.texStorage2D(i.TEXTURE_2D,1,ye,Be.width,Be.height):t.texImage2D(i.TEXTURE_2D,0,ye,Be.width,Be.height,0,Se,me,null));else if(v.isDataTexture)if(Fe.length>0){Z&&be&&t.texStorage2D(i.TEXTURE_2D,Ne,ye,Fe[0].width,Fe[0].height);for(let Le=0,Pe=Fe.length;Le<Pe;Le++)xe=Fe[Le],Z?De&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,xe.width,xe.height,Se,me,xe.data):t.texImage2D(i.TEXTURE_2D,Le,ye,xe.width,xe.height,0,Se,me,xe.data);v.generateMipmaps=!1}else Z?(be&&t.texStorage2D(i.TEXTURE_2D,Ne,ye,Be.width,Be.height),De&&we(v,Be,Se,me)):t.texImage2D(i.TEXTURE_2D,0,ye,Be.width,Be.height,0,Se,me,Be.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Z&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,ye,Fe[0].width,Fe[0].height,Be.depth);for(let Le=0,Pe=Fe.length;Le<Pe;Le++)if(xe=Fe[Le],v.format!==vn)if(Se!==null)if(Z){if(De)if(v.layerUpdates.size>0){let Ve=zl(xe.width,xe.height,v.format,v.type);for(let V of v.layerUpdates){let ie=xe.data.subarray(V*Ve/xe.data.BYTES_PER_ELEMENT,(V+1)*Ve/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,V,xe.width,xe.height,1,Se,ie)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,xe.width,xe.height,Be.depth,Se,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,ye,xe.width,xe.height,Be.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,xe.width,xe.height,Be.depth,Se,me,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,ye,xe.width,xe.height,Be.depth,0,Se,me,xe.data)}else{Z&&be&&t.texStorage2D(i.TEXTURE_2D,Ne,ye,Fe[0].width,Fe[0].height);for(let Le=0,Pe=Fe.length;Le<Pe;Le++)xe=Fe[Le],v.format!==vn?Se!==null?Z?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,xe.width,xe.height,Se,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,ye,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?De&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,xe.width,xe.height,Se,me,xe.data):t.texImage2D(i.TEXTURE_2D,Le,ye,xe.width,xe.height,0,Se,me,xe.data)}else if(v.isDataArrayTexture)if(Z){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,ye,Be.width,Be.height,Be.depth),De)if(v.layerUpdates.size>0){let Le=zl(Be.width,Be.height,v.format,v.type);for(let Pe of v.layerUpdates){let Ve=Be.data.subarray(Pe*Le/Be.data.BYTES_PER_ELEMENT,(Pe+1)*Le/Be.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pe,Be.width,Be.height,1,Se,me,Ve)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Be.width,Be.height,Be.depth,Se,me,Be.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,Be.width,Be.height,Be.depth,0,Se,me,Be.data);else if(v.isData3DTexture)Z?(be&&t.texStorage3D(i.TEXTURE_3D,Ne,ye,Be.width,Be.height,Be.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Be.width,Be.height,Be.depth,Se,me,Be.data)):t.texImage3D(i.TEXTURE_3D,0,ye,Be.width,Be.height,Be.depth,0,Se,me,Be.data);else if(v.isFramebufferTexture){if(be)if(Z)t.texStorage2D(i.TEXTURE_2D,Ne,ye,Be.width,Be.height);else{let Le=Be.width,Pe=Be.height;for(let Ve=0;Ve<Ne;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,ye,Le,Pe,0,Se,me,null),Le>>=1,Pe>>=1}}else if(Fe.length>0){if(Z&&be){let Le=Ue(Fe[0]);t.texStorage2D(i.TEXTURE_2D,Ne,ye,Le.width,Le.height)}for(let Le=0,Pe=Fe.length;Le<Pe;Le++)xe=Fe[Le],Z?De&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Se,me,xe):t.texImage2D(i.TEXTURE_2D,Le,ye,Se,me,xe);v.generateMipmaps=!1}else if(Z){if(be){let Le=Ue(Be);t.texStorage2D(i.TEXTURE_2D,Ne,ye,Le.width,Le.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,me,Be)}else t.texImage2D(i.TEXTURE_2D,0,ye,Se,me,Be);f(v)&&p(K),Ae.__version=I.version,v.onUpdate&&v.onUpdate(v)}G.__version=v.version}function P(G,v,D){if(v.image.length!==6)return;let K=Ee(G,v),le=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+D);let I=n.get(le);if(le.version!==I.__version||K===!0){t.activeTexture(i.TEXTURE0+D);let Ae=dt.getPrimaries(dt.workingColorSpace),fe=v.colorSpace===Xi?null:dt.getPrimaries(v.colorSpace),he=v.colorSpace===Xi||Ae===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let oe=v.isCompressedTexture||v.image[0].isCompressedTexture,Be=v.image[0]&&v.image[0].isDataTexture,Se=[];for(let Pe=0;Pe<6;Pe++)!oe&&!Be?Se[Pe]=g(v.image[Pe],!0,s.maxCubemapSize):Se[Pe]=Be?v.image[Pe].image:v.image[Pe],Se[Pe]=Ie(v,Se[Pe]);let me=Se[0],ye=r.convert(v.format,v.colorSpace),xe=r.convert(v.type),Fe=C(v.internalFormat,ye,xe,v.colorSpace),Z=v.isVideoTexture!==!0,be=I.__version===void 0||K===!0,De=le.dataReady,Ne=M(v,me);ue(i.TEXTURE_CUBE_MAP,v);let Le;if(oe){Z&&be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,Fe,me.width,me.height);for(let Pe=0;Pe<6;Pe++){Le=Se[Pe].mipmaps;for(let Ve=0;Ve<Le.length;Ve++){let V=Le[Ve];v.format!==vn?ye!==null?Z?De&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ve,0,0,V.width,V.height,ye,V.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ve,Fe,V.width,V.height,0,V.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ve,0,0,V.width,V.height,ye,xe,V.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ve,Fe,V.width,V.height,0,ye,xe,V.data)}}}else{if(Le=v.mipmaps,Z&&be){Le.length>0&&Ne++;let Pe=Ue(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,Fe,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(Be){Z?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Se[Pe].width,Se[Pe].height,ye,xe,Se[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Fe,Se[Pe].width,Se[Pe].height,0,ye,xe,Se[Pe].data);for(let Ve=0;Ve<Le.length;Ve++){let ie=Le[Ve].image[Pe].image;Z?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ve+1,0,0,ie.width,ie.height,ye,xe,ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ve+1,Fe,ie.width,ie.height,0,ye,xe,ie.data)}}else{Z?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ye,xe,Se[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Fe,ye,xe,Se[Pe]);for(let Ve=0;Ve<Le.length;Ve++){let V=Le[Ve];Z?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ve+1,0,0,ye,xe,V.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ve+1,Fe,ye,xe,V.image[Pe])}}}f(v)&&p(i.TEXTURE_CUBE_MAP),I.__version=le.version,v.onUpdate&&v.onUpdate(v)}G.__version=v.version}function H(G,v,D,K,le,I){let Ae=r.convert(D.format,D.colorSpace),fe=r.convert(D.type),he=C(D.internalFormat,Ae,fe,D.colorSpace),oe=n.get(v),Be=n.get(D);if(Be.__renderTarget=v,!oe.__hasExternalTextures){let Se=Math.max(1,v.width>>I),me=Math.max(1,v.height>>I);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,I,he,Se,me,v.depth,0,Ae,fe,null):t.texImage2D(le,I,he,Se,me,0,Ae,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,G),ae(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,le,Be.__webglTexture,0,ee(v)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,le,Be.__webglTexture,I),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(G,v,D){if(i.bindRenderbuffer(i.RENDERBUFFER,G),v.depthBuffer){let K=v.depthTexture,le=K&&K.isDepthTexture?K.type:null,I=B(v.stencilBuffer,le),Ae=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=ee(v);ae(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,I,v.width,v.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,I,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,I,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,G)}else{let K=v.textures;for(let le=0;le<K.length;le++){let I=K[le],Ae=r.convert(I.format,I.colorSpace),fe=r.convert(I.type),he=C(I.internalFormat,Ae,fe,I.colorSpace),oe=ee(v);D&&ae(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,he,v.width,v.height):ae(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,he,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,he,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function k(G,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,G),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(v.depthTexture);K.__renderTarget=v,(!K.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),J(v.depthTexture,0);let le=K.__webglTexture,I=ee(v);if(v.depthTexture.format===Cr)ae(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(v.depthTexture.format===Pr)ae(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Y(G){let v=n.get(G),D=G.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==G.depthTexture){let K=G.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),K){let le=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,K.removeEventListener("dispose",le)};K.addEventListener("dispose",le),v.__depthDisposeCallback=le}v.__boundDepthTexture=K}if(G.depthTexture&&!v.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");let K=G.texture.mipmaps;K&&K.length>0?k(v.__webglFramebuffer[0],G):k(v.__webglFramebuffer,G)}else if(D){v.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[K]),v.__webglDepthbuffer[K]===void 0)v.__webglDepthbuffer[K]=i.createRenderbuffer(),ce(v.__webglDepthbuffer[K],G,!1);else{let le=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=v.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,I),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,I)}}else{let K=G.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ce(v.__webglDepthbuffer,G,!1);else{let le=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,I),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,I)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(G,v,D){let K=n.get(G);v!==void 0&&H(K.__webglFramebuffer,G,G.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Y(G)}function S(G){let v=G.texture,D=n.get(G),K=n.get(v);G.addEventListener("dispose",T);let le=G.textures,I=G.isWebGLCubeRenderTarget===!0,Ae=le.length>1;if(Ae||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=v.version,o.memory.textures++),I){D.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(v.mipmaps&&v.mipmaps.length>0){D.__webglFramebuffer[fe]=[];for(let he=0;he<v.mipmaps.length;he++)D.__webglFramebuffer[fe][he]=i.createFramebuffer()}else D.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){D.__webglFramebuffer=[];for(let fe=0;fe<v.mipmaps.length;fe++)D.__webglFramebuffer[fe]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let fe=0,he=le.length;fe<he;fe++){let oe=n.get(le[fe]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(G.samples>0&&ae(G)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let fe=0;fe<le.length;fe++){let he=le[fe];D.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[fe]);let oe=r.convert(he.format,he.colorSpace),Be=r.convert(he.type),Se=C(he.internalFormat,oe,Be,he.colorSpace,G.isXRRenderTarget===!0),me=ee(G);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,Se,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,D.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),G.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(D.__webglDepthRenderbuffer,G,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(I){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),ue(i.TEXTURE_CUBE_MAP,v);for(let fe=0;fe<6;fe++)if(v.mipmaps&&v.mipmaps.length>0)for(let he=0;he<v.mipmaps.length;he++)H(D.__webglFramebuffer[fe][he],G,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,he);else H(D.__webglFramebuffer[fe],G,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);f(v)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let fe=0,he=le.length;fe<he;fe++){let oe=le[fe],Be=n.get(oe),Se=i.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(Se=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,Be.__webglTexture),ue(Se,oe),H(D.__webglFramebuffer,G,oe,i.COLOR_ATTACHMENT0+fe,Se,0),f(oe)&&p(Se)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(fe=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,K.__webglTexture),ue(fe,v),v.mipmaps&&v.mipmaps.length>0)for(let he=0;he<v.mipmaps.length;he++)H(D.__webglFramebuffer[he],G,v,i.COLOR_ATTACHMENT0,fe,he);else H(D.__webglFramebuffer,G,v,i.COLOR_ATTACHMENT0,fe,0);f(v)&&p(fe),t.unbindTexture()}G.depthBuffer&&Y(G)}function O(G){let v=G.textures;for(let D=0,K=v.length;D<K;D++){let le=v[D];if(f(le)){let I=E(G),Ae=n.get(le).__webglTexture;t.bindTexture(I,Ae),p(I),t.unbindTexture()}}}let q=[],Q=[];function R(G){if(G.samples>0){if(ae(G)===!1){let v=G.textures,D=G.width,K=G.height,le=i.COLOR_BUFFER_BIT,I=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(G),fe=v.length>1;if(fe)for(let oe=0;oe<v.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let he=G.texture.mipmaps;he&&he.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let oe=0;oe<v.length;oe++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[oe]);let Be=n.get(v[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,D,K,0,0,D,K,le,i.NEAREST),A===!0&&(q.length=0,Q.length=0,q.push(i.COLOR_ATTACHMENT0+oe),G.depthBuffer&&G.resolveDepthBuffer===!1&&(q.push(I),Q.push(I),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let oe=0;oe<v.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[oe]);let Be=n.get(v[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,Be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.resolveDepthBuffer===!1&&A){let v=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ee(G){return Math.min(s.maxSamples,G.samples)}function ae(G){let v=n.get(G);return G.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function de(G){let v=o.render.frame;l.get(G)!==v&&(l.set(G,v),G.update())}function Ie(G,v){let D=G.colorSpace,K=G.format,le=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||D!==Ss&&D!==Xi&&(dt.getTransfer(D)===wt?(K!==vn||le!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),v}function Ue(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(c.width=G.naturalWidth||G.width,c.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(c.width=G.displayWidth,c.height=G.displayHeight):(c.width=G.width,c.height=G.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=X,this.setTexture2D=J,this.setTexture2DArray=te,this.setTexture3D=ne,this.setTextureCube=se,this.rebindTextures=pe,this.setupRenderTarget=S,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=R,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=H,this.useMultisampledRTT=ae}function qE(i,e){function t(n,s=Xi){let r,o=dt.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===MA)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yA)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_l)return i.BYTE;if(n===Il)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===vA)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===Ei)return i.FLOAT;if(n===rn)return i.HALF_FLOAT;if(n===Ql)return i.ALPHA;if(n===Tl)return i.RGB;if(n===vn)return i.RGBA;if(n===Cr)return i.DEPTH_COMPONENT;if(n===Pr)return i.DEPTH_STENCIL;if(n===fs)return i.RED;if(n===_A)return i.RED_INTEGER;if(n===Dl)return i.RG;if(n===IA)return i.RG_INTEGER;if(n===bA)return i.RGBA_INTEGER;if(n===Yo||n===Wo||n===Xo||n===Jo)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===SA||n===QA||n===TA||n===DA)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===SA)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===QA)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===TA)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===DA)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===RA||n===UA||n===FA)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===RA||n===UA)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===FA)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===PA||n===LA||n===NA||n===GA||n===OA||n===kA||n===zA||n===HA||n===VA||n===YA||n===WA||n===XA||n===JA||n===KA)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===PA)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===LA)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===NA)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===GA)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===OA)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kA)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zA)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===HA)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===VA)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===YA)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===WA)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===XA)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===JA)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===KA)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qA||n===ZA||n===jA)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===qA)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ZA)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jA)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$A||n===ec||n===tc||n===nc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$A)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ZE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jE=`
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

}`,th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:ZE,fragmentShader:jE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nh=class extends Mi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",A=1,c=null,l=null,h=null,d=null,u=null,m=null,g=typeof XRWebGLBinding<"u",f=new th,p={},E=t.getContextAttributes(),C=null,B=null,M=[],b=[],T=new Ge,L=null,_=new Ft;_.viewport=new gt;let w=new Ft;w.viewport=new gt;let U=[_,w],X=new cA,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let P=M[W];return P===void 0&&(P=new Mr,M[W]=P),P.getTargetRaySpace()},this.getControllerGrip=function(W){let P=M[W];return P===void 0&&(P=new Mr,M[W]=P),P.getGripSpace()},this.getHand=function(W){let P=M[W];return P===void 0&&(P=new Mr,M[W]=P),P.getHandSpace()};function J(W){let P=b.indexOf(W.inputSource);if(P===-1)return;let H=M[P];H!==void 0&&(H.update(W.inputSource,W.frame,c||o),H.dispatchEvent({type:W.type,data:W.inputSource}))}function te(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",te),s.removeEventListener("inputsourceschange",ne);for(let W=0;W<M.length;W++){let P=b[W];P!==null&&(b[W]=null,M[W].disconnect(P))}N=null,F=null,f.reset();for(let W in p)delete p[W];e.setRenderTarget(C),u=null,d=null,h=null,s=null,B=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",te),s.addEventListener("inputsourceschange",ne),E.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,ce=null,k=null;E.depth&&(k=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=E.stencil?Pr:Cr,ce=E.stencil?Fr:si);let Y={colorFormat:t.RGBA8,depthFormat:k,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Y),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),B=new hn(d.textureWidth,d.textureHeight,{format:vn,type:Jn,depthTexture:new Hi(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let H={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,H),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),B=new hn(u.framebufferWidth,u.framebufferHeight,{format:vn,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(A),c=null,o=await s.requestReferenceSpace(a),we.setContext(s),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ne(W){for(let P=0;P<W.removed.length;P++){let H=W.removed[P],ce=b.indexOf(H);ce>=0&&(b[ce]=null,M[ce].disconnect(H))}for(let P=0;P<W.added.length;P++){let H=W.added[P],ce=b.indexOf(H);if(ce===-1){for(let Y=0;Y<M.length;Y++)if(Y>=b.length){b.push(H),ce=Y;break}else if(b[Y]===null){b[Y]=H,ce=Y;break}if(ce===-1)break}let k=M[ce];k&&k.connect(H)}}let se=new j,re=new j;function ge(W,P,H){se.setFromMatrixPosition(P.matrixWorld),re.setFromMatrixPosition(H.matrixWorld);let ce=se.distanceTo(re),k=P.projectionMatrix.elements,Y=H.projectionMatrix.elements,pe=k[14]/(k[10]-1),S=k[14]/(k[10]+1),O=(k[9]+1)/k[5],q=(k[9]-1)/k[5],Q=(k[8]-1)/k[0],R=(Y[8]+1)/Y[0],ee=pe*Q,ae=pe*R,de=ce/(-Q+R),Ie=de*-Q;if(P.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Ie),W.translateZ(de),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),k[10]===-1)W.projectionMatrix.copy(P.projectionMatrix),W.projectionMatrixInverse.copy(P.projectionMatrixInverse);else{let Ue=pe+de,G=S+de,v=ee-Ie,D=ae+(ce-Ie),K=O*S/G*Ue,le=q*S/G*Ue;W.projectionMatrix.makePerspective(v,D,K,le,Ue,G),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function $(W,P){P===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(P.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let P=W.near,H=W.far;f.texture!==null&&(f.depthNear>0&&(P=f.depthNear),f.depthFar>0&&(H=f.depthFar)),X.near=w.near=_.near=P,X.far=w.far=_.far=H,(N!==X.near||F!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),N=X.near,F=X.far),X.layers.mask=W.layers.mask|6,_.layers.mask=X.layers.mask&3,w.layers.mask=X.layers.mask&5;let ce=W.parent,k=X.cameras;$(X,ce);for(let Y=0;Y<k.length;Y++)$(k[Y],ce);k.length===2?ge(X,_,w):X.projectionMatrix.copy(_.projectionMatrix),ue(W,X,ce)};function ue(W,P,H){H===null?W.matrix.copy(P.matrixWorld):(W.matrix.copy(H.matrixWorld),W.matrix.invert(),W.matrix.multiply(P.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(P.projectionMatrix),W.projectionMatrixInverse.copy(P.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Qs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&u===null))return A},this.setFoveation=function(W){A=W,d!==null&&(d.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(X)},this.getCameraTexture=function(W){return p[W]};let Ee=null;function Ce(W,P){if(l=P.getViewerPose(c||o),m=P,l!==null){let H=l.views;u!==null&&(e.setRenderTargetFramebuffer(B,u.framebuffer),e.setRenderTarget(B));let ce=!1;H.length!==X.cameras.length&&(X.cameras.length=0,ce=!0);for(let S=0;S<H.length;S++){let O=H[S],q=null;if(u!==null)q=u.getViewport(O);else{let R=h.getViewSubImage(d,O);q=R.viewport,S===0&&(e.setRenderTargetTextures(B,R.colorTexture,R.depthStencilTexture),e.setRenderTarget(B))}let Q=U[S];Q===void 0&&(Q=new Ft,Q.layers.enable(S),Q.viewport=new gt,U[S]=Q),Q.matrix.fromArray(O.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(O.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(q.x,q.y,q.width,q.height),S===0&&(X.matrix.copy(Q.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),ce===!0&&X.cameras.push(Q)}let k=s.enabledFeatures;if(k&&k.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let S=h.getDepthInformation(H[0]);S&&S.isValid&&S.texture&&f.init(S,s.renderState)}if(k&&k.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let S=0;S<H.length;S++){let O=H[S].camera;if(O){let q=p[O];q||(q=new Mo,p[O]=q);let Q=h.getCameraImage(O);q.sourceTexture=Q}}}}for(let H=0;H<M.length;H++){let ce=b[H],k=M[H];ce!==null&&k!==void 0&&k.update(ce,P,c||o)}Ee&&Ee(W,P),P.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:P}),m=null}let we=new bf;we.setAnimationLoop(Ce),this.setAnimationLoop=function(W){Ee=W},this.dispose=function(){}}},Ys=new ii,$E=new At;function e2(i,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,Nl(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,E,C,B){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(f,p):p.isMeshToonMaterial?(r(f,p),h(f,p)):p.isMeshPhongMaterial?(r(f,p),l(f,p)):p.isMeshStandardMaterial?(r(f,p),d(f,p),p.isMeshPhysicalMaterial&&u(f,p,B)):p.isMeshMatcapMaterial?(r(f,p),m(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),g(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(o(f,p),p.isLineDashedMaterial&&a(f,p)):p.isPointsMaterial?A(f,p,E,C):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===sn&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===sn&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let E=e.get(p),C=E.envMap,B=E.envMapRotation;C&&(f.envMap.value=C,Ys.copy(B),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),f.envMapRotation.value.setFromMatrix4($E.makeRotationFromEuler(Ys)),f.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function o(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function a(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function A(f,p,E,C){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*E,f.scale.value=C*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function h(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function u(f,p,E){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=E.texture,f.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,p){p.matcap&&(f.matcap.value=p.matcap)}function g(f,p){let E=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(E.matrixWorld),f.nearDistance.value=E.shadow.camera.near,f.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t2(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function A(E,C){let B=C.program;n.uniformBlockBinding(E,B)}function c(E,C){let B=s[E.id];B===void 0&&(m(E),B=l(E),s[E.id]=B,E.addEventListener("dispose",f));let M=C.program;n.updateUBOMapping(E,M);let b=e.render.frame;r[E.id]!==b&&(d(E),r[E.id]=b)}function l(E){let C=h();E.__bindingPointIndex=C;let B=i.createBuffer(),M=E.__size,b=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,B),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,B),B}function h(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let C=s[E.id],B=E.uniforms,M=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let b=0,T=B.length;b<T;b++){let L=Array.isArray(B[b])?B[b]:[B[b]];for(let _=0,w=L.length;_<w;_++){let U=L[_];if(u(U,b,_,M)===!0){let X=U.__offset,N=Array.isArray(U.value)?U.value:[U.value],F=0;for(let J=0;J<N.length;J++){let te=N[J],ne=g(te);typeof te=="number"||typeof te=="boolean"?(U.__data[0]=te,i.bufferSubData(i.UNIFORM_BUFFER,X+F,U.__data)):te.isMatrix3?(U.__data[0]=te.elements[0],U.__data[1]=te.elements[1],U.__data[2]=te.elements[2],U.__data[3]=0,U.__data[4]=te.elements[3],U.__data[5]=te.elements[4],U.__data[6]=te.elements[5],U.__data[7]=0,U.__data[8]=te.elements[6],U.__data[9]=te.elements[7],U.__data[10]=te.elements[8],U.__data[11]=0):(te.toArray(U.__data,F),F+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(E,C,B,M){let b=E.value,T=C+"_"+B;if(M[T]===void 0)return typeof b=="number"||typeof b=="boolean"?M[T]=b:M[T]=b.clone(),!0;{let L=M[T];if(typeof b=="number"||typeof b=="boolean"){if(L!==b)return M[T]=b,!0}else if(L.equals(b)===!1)return L.copy(b),!0}return!1}function m(E){let C=E.uniforms,B=0,M=16;for(let T=0,L=C.length;T<L;T++){let _=Array.isArray(C[T])?C[T]:[C[T]];for(let w=0,U=_.length;w<U;w++){let X=_[w],N=Array.isArray(X.value)?X.value:[X.value];for(let F=0,J=N.length;F<J;F++){let te=N[F],ne=g(te),se=B%M,re=se%ne.boundary,ge=se+re;B+=re,ge!==0&&M-ge<ne.storage&&(B+=M-ge),X.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=B,B+=ne.storage}}}let b=B%M;return b>0&&(B+=M-b),E.__size=B,E.__cache={},this}function g(E){let C={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(C.boundary=4,C.storage=4):E.isVector2?(C.boundary=8,C.storage=8):E.isVector3||E.isColor?(C.boundary=16,C.storage=12):E.isVector4?(C.boundary=16,C.storage=16):E.isMatrix3?(C.boundary=48,C.storage=48):E.isMatrix4?(C.boundary=64,C.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),C}function f(E){let C=E.target;C.removeEventListener("dispose",f);let B=o.indexOf(C.__bindingPointIndex);o.splice(B,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:A,update:c,dispose:p}}var Ac=class{constructor(e={}){let{canvas:t=qu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let m=new Uint32Array(4),g=new Int32Array(4),f=null,p=null,E=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,M=!1;this._outputColorSpace=Ut;let b=0,T=0,L=null,_=-1,w=null,U=new gt,X=new gt,N=null,F=new We(0),J=0,te=t.width,ne=t.height,se=1,re=null,ge=null,$=new gt(0,0,te,ne),ue=new gt(0,0,te,ne),Ee=!1,Ce=new _r,we=!1,W=!1,P=new At,H=new j,ce=new gt,k={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Y=!1;function pe(){return L===null?se:1}let S=n;function O(z,ve){return t.getContext(z,ve)}try{let z={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:A,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",Le,!1),S===null){let ve="webgl2";if(S=O(ve,z),S===null)throw O(ve)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let q,Q,R,ee,ae,de,Ie,Ue,G,v,D,K,le,I,Ae,fe,he,oe,Be,Se,me,ye,xe,Fe;function Z(){q=new B1(S),q.init(),ye=new qE(S,q),Q=new u1(S,q,e,ye),R=new JE(S,q),Q.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),ee=new w1(S),ae=new FE,de=new KE(S,q,R,ae,Q,ye,ee),Ie=new d1(B),Ue=new E1(B),G=new bp(S),xe=new l1(S,G),v=new x1(S,G,ee,xe),D=new M1(S,v,G,ee),Be=new v1(S,Q,de),fe=new f1(ae),K=new UE(B,Ie,Ue,q,Q,xe,fe),le=new e2(B,ae),I=new LE,Ae=new HE(q),oe=new c1(B,Ie,Ue,R,D,u,A),he=new WE(B,D,Q),Fe=new t2(S,ee,Q,R),Se=new h1(S,q,ee),me=new C1(S,q,ee),ee.programs=K.programs,B.capabilities=Q,B.extensions=q,B.properties=ae,B.renderLists=I,B.shadowMap=he,B.state=R,B.info=ee}Z();let be=new nh(B,S);this.xr=be,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let z=q.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=q.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(z){z!==void 0&&(se=z,this.setSize(te,ne,!1))},this.getSize=function(z){return z.set(te,ne)},this.setSize=function(z,ve,Te=!0){if(be.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}te=z,ne=ve,t.width=Math.floor(z*se),t.height=Math.floor(ve*se),Te===!0&&(t.style.width=z+"px",t.style.height=ve+"px"),this.setViewport(0,0,z,ve)},this.getDrawingBufferSize=function(z){return z.set(te*se,ne*se).floor()},this.setDrawingBufferSize=function(z,ve,Te){te=z,ne=ve,se=Te,t.width=Math.floor(z*Te),t.height=Math.floor(ve*Te),this.setViewport(0,0,z,ve)},this.getCurrentViewport=function(z){return z.copy(U)},this.getViewport=function(z){return z.copy($)},this.setViewport=function(z,ve,Te,Re){z.isVector4?$.set(z.x,z.y,z.z,z.w):$.set(z,ve,Te,Re),R.viewport(U.copy($).multiplyScalar(se).round())},this.getScissor=function(z){return z.copy(ue)},this.setScissor=function(z,ve,Te,Re){z.isVector4?ue.set(z.x,z.y,z.z,z.w):ue.set(z,ve,Te,Re),R.scissor(X.copy(ue).multiplyScalar(se).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(z){R.setScissorTest(Ee=z)},this.setOpaqueSort=function(z){re=z},this.setTransparentSort=function(z){ge=z},this.getClearColor=function(z){return z.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(z=!0,ve=!0,Te=!0){let Re=0;if(z){let Me=!1;if(L!==null){let ze=L.texture.format;Me=ze===bA||ze===IA||ze===_A}if(Me){let ze=L.texture.type,Ke=ze===Jn||ze===si||ze===Ur||ze===Fr||ze===MA||ze===yA,$e=oe.getClearColor(),je=oe.getClearAlpha(),it=$e.r,st=$e.g,et=$e.b;Ke?(m[0]=it,m[1]=st,m[2]=et,m[3]=je,S.clearBufferuiv(S.COLOR,0,m)):(g[0]=it,g[1]=st,g[2]=et,g[3]=je,S.clearBufferiv(S.COLOR,0,g))}else Re|=S.COLOR_BUFFER_BIT}ve&&(Re|=S.DEPTH_BUFFER_BIT),Te&&(Re|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear(Re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),oe.dispose(),I.dispose(),Ae.dispose(),ae.dispose(),Ie.dispose(),Ue.dispose(),D.dispose(),xe.dispose(),Fe.dispose(),K.dispose(),be.dispose(),be.removeEventListener("sessionstart",Qe),be.removeEventListener("sessionend",ke),He.stop()};function De(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let z=ee.autoReset,ve=he.enabled,Te=he.autoUpdate,Re=he.needsUpdate,Me=he.type;Z(),ee.autoReset=z,he.enabled=ve,he.autoUpdate=Te,he.needsUpdate=Re,he.type=Me}function Le(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function Pe(z){let ve=z.target;ve.removeEventListener("dispose",Pe),Ve(ve)}function Ve(z){V(z),ae.remove(z)}function V(z){let ve=ae.get(z).programs;ve!==void 0&&(ve.forEach(function(Te){K.releaseProgram(Te)}),z.isShaderMaterial&&K.releaseShaderCache(z))}this.renderBufferDirect=function(z,ve,Te,Re,Me,ze){ve===null&&(ve=k);let Ke=Me.isMesh&&Me.matrixWorld.determinant()<0,$e=Jd(z,ve,Te,Re,Me);R.setMaterial(Re,Ke);let je=Te.index,it=1;if(Re.wireframe===!0){if(je=v.getWireframeAttribute(Te),je===void 0)return;it=2}let st=Te.drawRange,et=Te.attributes.position,pt=st.start*it,yt=(st.start+st.count)*it;ze!==null&&(pt=Math.max(pt,ze.start*it),yt=Math.min(yt,(ze.start+ze.count)*it)),je!==null?(pt=Math.max(pt,0),yt=Math.min(yt,je.count)):et!=null&&(pt=Math.max(pt,0),yt=Math.min(yt,et.count));let Ht=yt-pt;if(Ht<0||Ht===1/0)return;xe.setup(Me,Re,$e,Te,je);let Dt,bt=Se;if(je!==null&&(Dt=G.get(je),bt=me,bt.setIndex(Dt)),Me.isMesh)Re.wireframe===!0?(R.setLineWidth(Re.wireframeLinewidth*pe()),bt.setMode(S.LINES)):bt.setMode(S.TRIANGLES);else if(Me.isLine){let nt=Re.linewidth;nt===void 0&&(nt=1),R.setLineWidth(nt*pe()),Me.isLineSegments?bt.setMode(S.LINES):Me.isLineLoop?bt.setMode(S.LINE_LOOP):bt.setMode(S.LINE_STRIP)}else Me.isPoints?bt.setMode(S.POINTS):Me.isSprite&&bt.setMode(S.TRIANGLES);if(Me.isBatchedMesh)if(Me._multiDrawInstances!==null)vr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(Me._multiDrawStarts,Me._multiDrawCounts,Me._multiDrawCount,Me._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))bt.renderMultiDraw(Me._multiDrawStarts,Me._multiDrawCounts,Me._multiDrawCount);else{let nt=Me._multiDrawStarts,Gt=Me._multiDrawCounts,Bt=Me._multiDrawCount,On=je?G.get(je).bytesPerElement:1,sr=ae.get(Re).currentProgram.getUniforms();for(let kn=0;kn<Bt;kn++)sr.setValue(S,"_gl_DrawID",kn),bt.render(nt[kn]/On,Gt[kn])}else if(Me.isInstancedMesh)bt.renderInstances(pt,Ht,Me.count);else if(Te.isInstancedBufferGeometry){let nt=Te._maxInstanceCount!==void 0?Te._maxInstanceCount:1/0,Gt=Math.min(Te.instanceCount,nt);bt.renderInstances(pt,Ht,Gt)}else bt.render(pt,Ht)};function ie(z,ve,Te){z.transparent===!0&&z.side===mt&&z.forceSinglePass===!1?(z.side=sn,z.needsUpdate=!0,ir(z,ve,Te),z.side=Oi,z.needsUpdate=!0,ir(z,ve,Te),z.side=mt):ir(z,ve,Te)}this.compile=function(z,ve,Te=null){Te===null&&(Te=z),p=Ae.get(Te),p.init(ve),C.push(p),Te.traverseVisible(function(Me){Me.isLight&&Me.layers.test(ve.layers)&&(p.pushLight(Me),Me.castShadow&&p.pushShadow(Me))}),z!==Te&&z.traverseVisible(function(Me){Me.isLight&&Me.layers.test(ve.layers)&&(p.pushLight(Me),Me.castShadow&&p.pushShadow(Me))}),p.setupLights();let Re=new Set;return z.traverse(function(Me){if(!(Me.isMesh||Me.isPoints||Me.isLine||Me.isSprite))return;let ze=Me.material;if(ze)if(Array.isArray(ze))for(let Ke=0;Ke<ze.length;Ke++){let $e=ze[Ke];ie($e,Te,Me),Re.add($e)}else ie(ze,Te,Me),Re.add(ze)}),p=C.pop(),Re},this.compileAsync=function(z,ve,Te=null){let Re=this.compile(z,ve,Te);return new Promise(Me=>{function ze(){if(Re.forEach(function(Ke){ae.get(Ke).currentProgram.isReady()&&Re.delete(Ke)}),Re.size===0){Me(z);return}setTimeout(ze,10)}q.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let _e=null;function Oe(z){_e&&_e(z)}function Qe(){He.stop()}function ke(){He.start()}let He=new bf;He.setAnimationLoop(Oe),typeof self<"u"&&He.setContext(self),this.setAnimationLoop=function(z){_e=z,be.setAnimationLoop(z),z===null?He.stop():He.start()},be.addEventListener("sessionstart",Qe),be.addEventListener("sessionend",ke),this.render=function(z,ve){if(ve!==void 0&&ve.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ve.parent===null&&ve.matrixWorldAutoUpdate===!0&&ve.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(be.cameraAutoUpdate===!0&&be.updateCamera(ve),ve=be.getCamera()),z.isScene===!0&&z.onBeforeRender(B,z,ve,L),p=Ae.get(z,C.length),p.init(ve),C.push(p),P.multiplyMatrices(ve.projectionMatrix,ve.matrixWorldInverse),Ce.setFromProjectionMatrix(P,di,ve.reversedDepth),W=this.localClippingEnabled,we=fe.init(this.clippingPlanes,W),f=I.get(z,E.length),f.init(),E.push(f),be.enabled===!0&&be.isPresenting===!0){let ze=B.xr.getDepthSensingMesh();ze!==null&&ot(ze,ve,-1/0,B.sortObjects)}ot(z,ve,0,B.sortObjects),f.finish(),B.sortObjects===!0&&f.sort(re,ge),Y=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Y&&oe.addToRenderList(f,z),this.info.render.frame++,we===!0&&fe.beginShadows();let Te=p.state.shadowsArray;he.render(Te,z,ve),we===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Re=f.opaque,Me=f.transmissive;if(p.setupLights(),ve.isArrayCamera){let ze=ve.cameras;if(Me.length>0)for(let Ke=0,$e=ze.length;Ke<$e;Ke++){let je=ze[Ke];Zt(Re,Me,z,je)}Y&&oe.render(z);for(let Ke=0,$e=ze.length;Ke<$e;Ke++){let je=ze[Ke];at(f,z,je,je.viewport)}}else Me.length>0&&Zt(Re,Me,z,ve),Y&&oe.render(z),at(f,z,ve);L!==null&&T===0&&(de.updateMultisampleRenderTarget(L),de.updateRenderTargetMipmap(L)),z.isScene===!0&&z.onAfterRender(B,z,ve),xe.resetDefaultState(),_=-1,w=null,C.pop(),C.length>0?(p=C[C.length-1],we===!0&&fe.setGlobalState(B.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?f=E[E.length-1]:f=null};function ot(z,ve,Te,Re){if(z.visible===!1)return;if(z.layers.test(ve.layers)){if(z.isGroup)Te=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(ve);else if(z.isLight)p.pushLight(z),z.castShadow&&p.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||Ce.intersectsSprite(z)){Re&&ce.setFromMatrixPosition(z.matrixWorld).applyMatrix4(P);let Ke=D.update(z),$e=z.material;$e.visible&&f.push(z,Ke,$e,Te,ce.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||Ce.intersectsObject(z))){let Ke=D.update(z),$e=z.material;if(Re&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),ce.copy(z.boundingSphere.center)):(Ke.boundingSphere===null&&Ke.computeBoundingSphere(),ce.copy(Ke.boundingSphere.center)),ce.applyMatrix4(z.matrixWorld).applyMatrix4(P)),Array.isArray($e)){let je=Ke.groups;for(let it=0,st=je.length;it<st;it++){let et=je[it],pt=$e[et.materialIndex];pt&&pt.visible&&f.push(z,Ke,pt,Te,ce.z,et)}}else $e.visible&&f.push(z,Ke,$e,Te,ce.z,null)}}let ze=z.children;for(let Ke=0,$e=ze.length;Ke<$e;Ke++)ot(ze[Ke],ve,Te,Re)}function at(z,ve,Te,Re){let Me=z.opaque,ze=z.transmissive,Ke=z.transparent;p.setupLightsView(Te),we===!0&&fe.setGlobalState(B.clippingPlanes,Te),Re&&R.viewport(U.copy(Re)),Me.length>0&&qi(Me,ve,Te),ze.length>0&&qi(ze,ve,Te),Ke.length>0&&qi(Ke,ve,Te),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function Zt(z,ve,Te,Re){if((Te.isScene===!0?Te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Re.id]===void 0&&(p.state.transmissionRenderTarget[Re.id]=new hn(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?rn:Jn,minFilter:Ln,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let ze=p.state.transmissionRenderTarget[Re.id],Ke=Re.viewport||U;ze.setSize(Ke.z*B.transmissionResolutionScale,Ke.w*B.transmissionResolutionScale);let $e=B.getRenderTarget(),je=B.getActiveCubeFace(),it=B.getActiveMipmapLevel();B.setRenderTarget(ze),B.getClearColor(F),J=B.getClearAlpha(),J<1&&B.setClearColor(16777215,.5),B.clear(),Y&&oe.render(Te);let st=B.toneMapping;B.toneMapping=Wi;let et=Re.viewport;if(Re.viewport!==void 0&&(Re.viewport=void 0),p.setupLightsView(Re),we===!0&&fe.setGlobalState(B.clippingPlanes,Re),qi(z,Te,Re),de.updateMultisampleRenderTarget(ze),de.updateRenderTargetMipmap(ze),q.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let yt=0,Ht=ve.length;yt<Ht;yt++){let Dt=ve[yt],bt=Dt.object,nt=Dt.geometry,Gt=Dt.material,Bt=Dt.group;if(Gt.side===mt&&bt.layers.test(Re.layers)){let On=Gt.side;Gt.side=sn,Gt.needsUpdate=!0,Ri(bt,Te,Re,nt,Gt,Bt),Gt.side=On,Gt.needsUpdate=!0,pt=!0}}pt===!0&&(de.updateMultisampleRenderTarget(ze),de.updateRenderTargetMipmap(ze))}B.setRenderTarget($e,je,it),B.setClearColor(F,J),et!==void 0&&(Re.viewport=et),B.toneMapping=st}function qi(z,ve,Te){let Re=ve.isScene===!0?ve.overrideMaterial:null;for(let Me=0,ze=z.length;Me<ze;Me++){let Ke=z[Me],$e=Ke.object,je=Ke.geometry,it=Ke.group,st=Ke.material;st.allowOverride===!0&&Re!==null&&(st=Re),$e.layers.test(Te.layers)&&Ri($e,ve,Te,je,st,it)}}function Ri(z,ve,Te,Re,Me,ze){z.onBeforeRender(B,ve,Te,Re,Me,ze),z.modelViewMatrix.multiplyMatrices(Te.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),Me.onBeforeRender(B,ve,Te,Re,z,ze),Me.transparent===!0&&Me.side===mt&&Me.forceSinglePass===!1?(Me.side=sn,Me.needsUpdate=!0,B.renderBufferDirect(Te,ve,Re,Me,z,ze),Me.side=Oi,Me.needsUpdate=!0,B.renderBufferDirect(Te,ve,Re,Me,z,ze),Me.side=mt):B.renderBufferDirect(Te,ve,Re,Me,z,ze),z.onAfterRender(B,ve,Te,Re,Me,ze)}function ir(z,ve,Te){ve.isScene!==!0&&(ve=k);let Re=ae.get(z),Me=p.state.lights,ze=p.state.shadowsArray,Ke=Me.state.version,$e=K.getParameters(z,Me.state,ze,ve,Te),je=K.getProgramCacheKey($e),it=Re.programs;Re.environment=z.isMeshStandardMaterial?ve.environment:null,Re.fog=ve.fog,Re.envMap=(z.isMeshStandardMaterial?Ue:Ie).get(z.envMap||Re.environment),Re.envMapRotation=Re.environment!==null&&z.envMap===null?ve.environmentRotation:z.envMapRotation,it===void 0&&(z.addEventListener("dispose",Pe),it=new Map,Re.programs=it);let st=it.get(je);if(st!==void 0){if(Re.currentProgram===st&&Re.lightsStateVersion===Ke)return pa(z,$e),st}else $e.uniforms=K.getUniforms(z),z.onBeforeCompile($e,B),st=K.acquireProgram($e,je),it.set(je,st),Re.uniforms=$e.uniforms;let et=Re.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(et.clippingPlanes=fe.uniform),pa(z,$e),Re.needsLights=qd(z),Re.lightsStateVersion=Ke,Re.needsLights&&(et.ambientLightColor.value=Me.state.ambient,et.lightProbe.value=Me.state.probe,et.directionalLights.value=Me.state.directional,et.directionalLightShadows.value=Me.state.directionalShadow,et.spotLights.value=Me.state.spot,et.spotLightShadows.value=Me.state.spotShadow,et.rectAreaLights.value=Me.state.rectArea,et.ltc_1.value=Me.state.rectAreaLTC1,et.ltc_2.value=Me.state.rectAreaLTC2,et.pointLights.value=Me.state.point,et.pointLightShadows.value=Me.state.pointShadow,et.hemisphereLights.value=Me.state.hemi,et.directionalShadowMap.value=Me.state.directionalShadowMap,et.directionalShadowMatrix.value=Me.state.directionalShadowMatrix,et.spotShadowMap.value=Me.state.spotShadowMap,et.spotLightMatrix.value=Me.state.spotLightMatrix,et.spotLightMap.value=Me.state.spotLightMap,et.pointShadowMap.value=Me.state.pointShadowMap,et.pointShadowMatrix.value=Me.state.pointShadowMatrix),Re.currentProgram=st,Re.uniformsList=null,st}function da(z){if(z.uniformsList===null){let ve=z.currentProgram.getUniforms();z.uniformsList=Gr.seqWithValue(ve.seq,z.uniforms)}return z.uniformsList}function pa(z,ve){let Te=ae.get(z);Te.outputColorSpace=ve.outputColorSpace,Te.batching=ve.batching,Te.batchingColor=ve.batchingColor,Te.instancing=ve.instancing,Te.instancingColor=ve.instancingColor,Te.instancingMorph=ve.instancingMorph,Te.skinning=ve.skinning,Te.morphTargets=ve.morphTargets,Te.morphNormals=ve.morphNormals,Te.morphColors=ve.morphColors,Te.morphTargetsCount=ve.morphTargetsCount,Te.numClippingPlanes=ve.numClippingPlanes,Te.numIntersection=ve.numClipIntersection,Te.vertexAlphas=ve.vertexAlphas,Te.vertexTangents=ve.vertexTangents,Te.toneMapping=ve.toneMapping}function Jd(z,ve,Te,Re,Me){ve.isScene!==!0&&(ve=k),de.resetTextureUnits();let ze=ve.fog,Ke=Re.isMeshStandardMaterial?ve.environment:null,$e=L===null?B.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ss,je=(Re.isMeshStandardMaterial?Ue:Ie).get(Re.envMap||Ke),it=Re.vertexColors===!0&&!!Te.attributes.color&&Te.attributes.color.itemSize===4,st=!!Te.attributes.tangent&&(!!Re.normalMap||Re.anisotropy>0),et=!!Te.morphAttributes.position,pt=!!Te.morphAttributes.normal,yt=!!Te.morphAttributes.color,Ht=Wi;Re.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ht=B.toneMapping);let Dt=Te.morphAttributes.position||Te.morphAttributes.normal||Te.morphAttributes.color,bt=Dt!==void 0?Dt.length:0,nt=ae.get(Re),Gt=p.state.lights;if(we===!0&&(W===!0||z!==w)){let In=z===w&&Re.id===_;fe.setState(Re,z,In)}let Bt=!1;Re.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==Gt.state.version||nt.outputColorSpace!==$e||Me.isBatchedMesh&&nt.batching===!1||!Me.isBatchedMesh&&nt.batching===!0||Me.isBatchedMesh&&nt.batchingColor===!0&&Me.colorTexture===null||Me.isBatchedMesh&&nt.batchingColor===!1&&Me.colorTexture!==null||Me.isInstancedMesh&&nt.instancing===!1||!Me.isInstancedMesh&&nt.instancing===!0||Me.isSkinnedMesh&&nt.skinning===!1||!Me.isSkinnedMesh&&nt.skinning===!0||Me.isInstancedMesh&&nt.instancingColor===!0&&Me.instanceColor===null||Me.isInstancedMesh&&nt.instancingColor===!1&&Me.instanceColor!==null||Me.isInstancedMesh&&nt.instancingMorph===!0&&Me.morphTexture===null||Me.isInstancedMesh&&nt.instancingMorph===!1&&Me.morphTexture!==null||nt.envMap!==je||Re.fog===!0&&nt.fog!==ze||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==fe.numPlanes||nt.numIntersection!==fe.numIntersection)||nt.vertexAlphas!==it||nt.vertexTangents!==st||nt.morphTargets!==et||nt.morphNormals!==pt||nt.morphColors!==yt||nt.toneMapping!==Ht||nt.morphTargetsCount!==bt)&&(Bt=!0):(Bt=!0,nt.__version=Re.version);let On=nt.currentProgram;Bt===!0&&(On=ir(Re,ve,Me));let sr=!1,kn=!1,to=!1,Ot=On.getUniforms(),$n=nt.uniforms;if(R.useProgram(On.program)&&(sr=!0,kn=!0,to=!0),Re.id!==_&&(_=Re.id,kn=!0),sr||w!==z){R.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),Ot.setValue(S,"projectionMatrix",z.projectionMatrix),Ot.setValue(S,"viewMatrix",z.matrixWorldInverse);let Dn=Ot.map.cameraPosition;Dn!==void 0&&Dn.setValue(S,H.setFromMatrixPosition(z.matrixWorld)),Q.logarithmicDepthBuffer&&Ot.setValue(S,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(Re.isMeshPhongMaterial||Re.isMeshToonMaterial||Re.isMeshLambertMaterial||Re.isMeshBasicMaterial||Re.isMeshStandardMaterial||Re.isShaderMaterial)&&Ot.setValue(S,"isOrthographic",z.isOrthographicCamera===!0),w!==z&&(w=z,kn=!0,to=!0)}if(Me.isSkinnedMesh){Ot.setOptional(S,Me,"bindMatrix"),Ot.setOptional(S,Me,"bindMatrixInverse");let In=Me.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),Ot.setValue(S,"boneTexture",In.boneTexture,de))}Me.isBatchedMesh&&(Ot.setOptional(S,Me,"batchingTexture"),Ot.setValue(S,"batchingTexture",Me._matricesTexture,de),Ot.setOptional(S,Me,"batchingIdTexture"),Ot.setValue(S,"batchingIdTexture",Me._indirectTexture,de),Ot.setOptional(S,Me,"batchingColorTexture"),Me._colorsTexture!==null&&Ot.setValue(S,"batchingColorTexture",Me._colorsTexture,de));let ei=Te.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&Be.update(Me,Te,On),(kn||nt.receiveShadow!==Me.receiveShadow)&&(nt.receiveShadow=Me.receiveShadow,Ot.setValue(S,"receiveShadow",Me.receiveShadow)),Re.isMeshGouraudMaterial&&Re.envMap!==null&&($n.envMap.value=je,$n.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),Re.isMeshStandardMaterial&&Re.envMap===null&&ve.environment!==null&&($n.envMapIntensity.value=ve.environmentIntensity),kn&&(Ot.setValue(S,"toneMappingExposure",B.toneMappingExposure),nt.needsLights&&Kd($n,to),ze&&Re.fog===!0&&le.refreshFogUniforms($n,ze),le.refreshMaterialUniforms($n,Re,se,ne,p.state.transmissionRenderTarget[z.id]),Gr.upload(S,da(nt),$n,de)),Re.isShaderMaterial&&Re.uniformsNeedUpdate===!0&&(Gr.upload(S,da(nt),$n,de),Re.uniformsNeedUpdate=!1),Re.isSpriteMaterial&&Ot.setValue(S,"center",Me.center),Ot.setValue(S,"modelViewMatrix",Me.modelViewMatrix),Ot.setValue(S,"normalMatrix",Me.normalMatrix),Ot.setValue(S,"modelMatrix",Me.matrixWorld),Re.isShaderMaterial||Re.isRawShaderMaterial){let In=Re.uniformsGroups;for(let Dn=0,Uc=In.length;Dn<Uc;Dn++){let ws=In[Dn];Fe.update(ws,On),Fe.bind(ws,On)}}return On}function Kd(z,ve){z.ambientLightColor.needsUpdate=ve,z.lightProbe.needsUpdate=ve,z.directionalLights.needsUpdate=ve,z.directionalLightShadows.needsUpdate=ve,z.pointLights.needsUpdate=ve,z.pointLightShadows.needsUpdate=ve,z.spotLights.needsUpdate=ve,z.spotLightShadows.needsUpdate=ve,z.rectAreaLights.needsUpdate=ve,z.hemisphereLights.needsUpdate=ve}function qd(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(z,ve,Te){let Re=ae.get(z);Re.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,Re.__autoAllocateDepthBuffer===!1&&(Re.__useRenderToTexture=!1),ae.get(z.texture).__webglTexture=ve,ae.get(z.depthTexture).__webglTexture=Re.__autoAllocateDepthBuffer?void 0:Te,Re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,ve){let Te=ae.get(z);Te.__webglFramebuffer=ve,Te.__useDefaultFramebuffer=ve===void 0};let Zd=S.createFramebuffer();this.setRenderTarget=function(z,ve=0,Te=0){L=z,b=ve,T=Te;let Re=!0,Me=null,ze=!1,Ke=!1;if(z){let je=ae.get(z);if(je.__useDefaultFramebuffer!==void 0)R.bindFramebuffer(S.FRAMEBUFFER,null),Re=!1;else if(je.__webglFramebuffer===void 0)de.setupRenderTarget(z);else if(je.__hasExternalTextures)de.rebindTextures(z,ae.get(z.texture).__webglTexture,ae.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let et=z.depthTexture;if(je.__boundDepthTexture!==et){if(et!==null&&ae.has(et)&&(z.width!==et.image.width||z.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(z)}}let it=z.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(Ke=!0);let st=ae.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(st[ve])?Me=st[ve][Te]:Me=st[ve],ze=!0):z.samples>0&&de.useMultisampledRTT(z)===!1?Me=ae.get(z).__webglMultisampledFramebuffer:Array.isArray(st)?Me=st[Te]:Me=st,U.copy(z.viewport),X.copy(z.scissor),N=z.scissorTest}else U.copy($).multiplyScalar(se).floor(),X.copy(ue).multiplyScalar(se).floor(),N=Ee;if(Te!==0&&(Me=Zd),R.bindFramebuffer(S.FRAMEBUFFER,Me)&&Re&&R.drawBuffers(z,Me),R.viewport(U),R.scissor(X),R.setScissorTest(N),ze){let je=ae.get(z.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+ve,je.__webglTexture,Te)}else if(Ke){let je=ve;for(let it=0;it<z.textures.length;it++){let st=ae.get(z.textures[it]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+it,st.__webglTexture,Te,je)}}else if(z!==null&&Te!==0){let je=ae.get(z.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,je.__webglTexture,Te)}_=-1},this.readRenderTargetPixels=function(z,ve,Te,Re,Me,ze,Ke,$e=0){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=ae.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Ke!==void 0&&(je=je[Ke]),je){R.bindFramebuffer(S.FRAMEBUFFER,je);try{let it=z.textures[$e],st=it.format,et=it.type;if(!Q.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ve>=0&&ve<=z.width-Re&&Te>=0&&Te<=z.height-Me&&(z.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+$e),S.readPixels(ve,Te,Re,Me,ye.convert(st),ye.convert(et),ze))}finally{let it=L!==null?ae.get(L).__webglFramebuffer:null;R.bindFramebuffer(S.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(z,ve,Te,Re,Me,ze,Ke,$e=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=ae.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Ke!==void 0&&(je=je[Ke]),je)if(ve>=0&&ve<=z.width-Re&&Te>=0&&Te<=z.height-Me){R.bindFramebuffer(S.FRAMEBUFFER,je);let it=z.textures[$e],st=it.format,et=it.type;if(!Q.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,pt),S.bufferData(S.PIXEL_PACK_BUFFER,ze.byteLength,S.STREAM_READ),z.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+$e),S.readPixels(ve,Te,Re,Me,ye.convert(st),ye.convert(et),0);let yt=L!==null?ae.get(L).__webglFramebuffer:null;R.bindFramebuffer(S.FRAMEBUFFER,yt);let Ht=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await Zu(S,Ht,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,pt),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,ze),S.deleteBuffer(pt),S.deleteSync(Ht),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,ve=null,Te=0){let Re=Math.pow(2,-Te),Me=Math.floor(z.image.width*Re),ze=Math.floor(z.image.height*Re),Ke=ve!==null?ve.x:0,$e=ve!==null?ve.y:0;de.setTexture2D(z,0),S.copyTexSubImage2D(S.TEXTURE_2D,Te,0,0,Ke,$e,Me,ze),R.unbindTexture()};let jd=S.createFramebuffer(),$d=S.createFramebuffer();this.copyTextureToTexture=function(z,ve,Te=null,Re=null,Me=0,ze=null){ze===null&&(Me!==0?(vr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ze=Me,Me=0):ze=0);let Ke,$e,je,it,st,et,pt,yt,Ht,Dt=z.isCompressedTexture?z.mipmaps[ze]:z.image;if(Te!==null)Ke=Te.max.x-Te.min.x,$e=Te.max.y-Te.min.y,je=Te.isBox3?Te.max.z-Te.min.z:1,it=Te.min.x,st=Te.min.y,et=Te.isBox3?Te.min.z:0;else{let ei=Math.pow(2,-Me);Ke=Math.floor(Dt.width*ei),$e=Math.floor(Dt.height*ei),z.isDataArrayTexture?je=Dt.depth:z.isData3DTexture?je=Math.floor(Dt.depth*ei):je=1,it=0,st=0,et=0}Re!==null?(pt=Re.x,yt=Re.y,Ht=Re.z):(pt=0,yt=0,Ht=0);let bt=ye.convert(ve.format),nt=ye.convert(ve.type),Gt;ve.isData3DTexture?(de.setTexture3D(ve,0),Gt=S.TEXTURE_3D):ve.isDataArrayTexture||ve.isCompressedArrayTexture?(de.setTexture2DArray(ve,0),Gt=S.TEXTURE_2D_ARRAY):(de.setTexture2D(ve,0),Gt=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,ve.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ve.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,ve.unpackAlignment);let Bt=S.getParameter(S.UNPACK_ROW_LENGTH),On=S.getParameter(S.UNPACK_IMAGE_HEIGHT),sr=S.getParameter(S.UNPACK_SKIP_PIXELS),kn=S.getParameter(S.UNPACK_SKIP_ROWS),to=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,Dt.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Dt.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,it),S.pixelStorei(S.UNPACK_SKIP_ROWS,st),S.pixelStorei(S.UNPACK_SKIP_IMAGES,et);let Ot=z.isDataArrayTexture||z.isData3DTexture,$n=ve.isDataArrayTexture||ve.isData3DTexture;if(z.isDepthTexture){let ei=ae.get(z),In=ae.get(ve),Dn=ae.get(ei.__renderTarget),Uc=ae.get(In.__renderTarget);R.bindFramebuffer(S.READ_FRAMEBUFFER,Dn.__webglFramebuffer),R.bindFramebuffer(S.DRAW_FRAMEBUFFER,Uc.__webglFramebuffer);for(let ws=0;ws<je;ws++)Ot&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ae.get(z).__webglTexture,Me,et+ws),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ae.get(ve).__webglTexture,ze,Ht+ws)),S.blitFramebuffer(it,st,Ke,$e,pt,yt,Ke,$e,S.DEPTH_BUFFER_BIT,S.NEAREST);R.bindFramebuffer(S.READ_FRAMEBUFFER,null),R.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(Me!==0||z.isRenderTargetTexture||ae.has(z)){let ei=ae.get(z),In=ae.get(ve);R.bindFramebuffer(S.READ_FRAMEBUFFER,jd),R.bindFramebuffer(S.DRAW_FRAMEBUFFER,$d);for(let Dn=0;Dn<je;Dn++)Ot?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ei.__webglTexture,Me,et+Dn):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,ei.__webglTexture,Me),$n?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,In.__webglTexture,ze,Ht+Dn):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,In.__webglTexture,ze),Me!==0?S.blitFramebuffer(it,st,Ke,$e,pt,yt,Ke,$e,S.COLOR_BUFFER_BIT,S.NEAREST):$n?S.copyTexSubImage3D(Gt,ze,pt,yt,Ht+Dn,it,st,Ke,$e):S.copyTexSubImage2D(Gt,ze,pt,yt,it,st,Ke,$e);R.bindFramebuffer(S.READ_FRAMEBUFFER,null),R.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else $n?z.isDataTexture||z.isData3DTexture?S.texSubImage3D(Gt,ze,pt,yt,Ht,Ke,$e,je,bt,nt,Dt.data):ve.isCompressedArrayTexture?S.compressedTexSubImage3D(Gt,ze,pt,yt,Ht,Ke,$e,je,bt,Dt.data):S.texSubImage3D(Gt,ze,pt,yt,Ht,Ke,$e,je,bt,nt,Dt):z.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,ze,pt,yt,Ke,$e,bt,nt,Dt.data):z.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,ze,pt,yt,Dt.width,Dt.height,bt,Dt.data):S.texSubImage2D(S.TEXTURE_2D,ze,pt,yt,Ke,$e,bt,nt,Dt);S.pixelStorei(S.UNPACK_ROW_LENGTH,Bt),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,On),S.pixelStorei(S.UNPACK_SKIP_PIXELS,sr),S.pixelStorei(S.UNPACK_SKIP_ROWS,kn),S.pixelStorei(S.UNPACK_SKIP_IMAGES,to),ze===0&&ve.generateMipmaps&&S.generateMipmap(Gt),R.unbindTexture()},this.initRenderTarget=function(z){ae.get(z).__webglFramebuffer===void 0&&de.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?de.setTextureCube(z,0):z.isData3DTexture?de.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?de.setTexture2DArray(z,0):de.setTexture2D(z,0),R.unbindTexture()},this.resetState=function(){b=0,T=0,L=null,R.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function Rf(i,e,t){let n=new Ns(16768425,0,14,1.05,.96,1.78);n.name="\u968F\u8EAB\u63D0\u706F",n.castShadow=!0,n.shadow.mapSize.setScalar(innerWidth<720?512:1024),n.shadow.camera.near=.09,n.shadow.normalBias=.009,n.shadow.bias=-22e-5,n.shadow.focus=1,n.shadow.radius=2,n.position.set(0,2,20),n.target.position.set(0,1,16),t.shadow.autoUpdate=!1,t.shadow.needsUpdate=!0,i.add(n,n.target);let s=new At;return(r,o)=>{if(r.shadowMap.needsUpdate&&(t.shadow.needsUpdate=!0),!e.lantern){n.intensity=0;return}o.updateMatrixWorld(),(!n.intensity||!s.equals(o.matrixWorld))&&(s.copy(o.matrixWorld),n.position.set(-.38,-.29,-.04).applyMatrix4(s),n.target.position.set(.02,0,-3.8).applyMatrix4(s),r.shadowMap.needsUpdate=!0),n.intensity=28}}function Uf(i){let e=g=>document.getElementById(g),t=e("lightPanel"),n=e("bLight"),s=e("exposure"),r=e("lightEV"),o=[...t.querySelectorAll("[data-effect]")],a=[...t.querySelectorAll("[data-quality]")],A=i.extensions.has("EXT_color_buffer_float"),c,l;function h(){t.hidden=!0,n.setAttribute("aria-expanded","false")}function d(){if(c){if(!t.hidden)return h();t.hidden=!1,n.setAttribute("aria-expanded","true"),u()}}function u(){if(!c)return;let g=c.settings;r.value=(g.ev>0?"+":"")+g.ev.toFixed(1)+" EV",s.value=g.ev;for(let f of o){let p=f.dataset.effect,E=p==="air"||p==="bounce";f.disabled=!A&&(p==="air"||p==="reflection")||p==="reflection"&&g.quality==="fast"||E&&c.hasField===!1,f.setAttribute("aria-pressed",String(!f.disabled&&g[p]))}for(let f of a)f.setAttribute("aria-pressed",String(g.quality===f.dataset.quality));e("qChoices").hidden=!A,n.classList.toggle("lit",g.lantern),n.title=g.lantern?"\u5149\u5F71\u8BBE\u7F6E \xB7 \u968F\u8EAB\u63D0\u706F\u5DF2\u5F00\u542F":"\u5149\u5F71\u8BBE\u7F6E"}function m(g){c&&(c.settings[g]=!c.settings[g],c.refreshLight(),u())}return n.onclick=d,e("lightClose").onclick=()=>{h(),n.focus()},e("lightReset").onclick=()=>{Object.assign(c.settings,l),c.refreshLight(),u()},s.oninput=()=>{c.settings.ev=Number(s.value),u()},o.forEach(g=>g.onclick=()=>m(g.dataset.effect)),a.forEach(g=>g.onclick=()=>{c.settings.quality=g.dataset.quality,u()}),document.addEventListener("pointerdown",g=>{!t.hidden&&!t.contains(g.target)&&!n.contains(g.target)&&h()},!0),document.addEventListener("keydown",g=>{if(!(!c||e("below").hidden||g.altKey||g.ctrlKey||g.metaKey||document.querySelector("dialog[open]"))){if(g.key==="Escape"&&!t.hidden){h(),g.preventDefault(),g.stopPropagation(),n.focus();return}g.code==="KeyF"&&!g.repeat&&(m("lantern"),g.preventDefault()),g.code==="KeyL"&&!g.repeat&&!e("below").classList.contains("clean")&&(d(),g.preventDefault()),!t.hidden&&t.contains(g.target)&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(g.code)&&g.stopPropagation()}},!0),{close:h,open(g){h(),c=g.settings?g:null,n.hidden=!c,c&&(l??={...c.settings},u(),c.lightReady.then(u))}}}var{PI:fc,sin:Qt,cos:Lt,abs:n2,sign:i2,pow:s2}=Math,_t=2*fc,lc=10978900,hc=7300430,sh=12884828,Ff=5268566,rh=-1.06,dc=(i,e,t)=>[Qt(i)*e,t,Lt(i)*e],uc=(i,e)=>i2(i)*s2(n2(i),e);function r2(){let i=[],e=[],t=[],n=new We(4814693);function s(l,h,d,u,m=!1,g=!1){let f=i.length/3,p=m?l:l+1,E=g?h:h+1,C=new We(d);for(let B=0;B<E;B++)for(let M=0;M<p;M++){let[b,T,L,_=1]=u(M/l,B/h,M,B),w=.5*Qt(19*b+7*L+8*T)*Lt(12*b+21*T)+.38*Qt(31*T+11*b)*Lt(29*L-4*T)+.19*Qt(88*b+156*T+91*L),U=C.clone().lerp(n,Math.max(0,w-.2)*.87).multiplyScalar(_*(.93-.17*w));if(i.push(b,T,L),t.push(U.r,U.g,U.b),M<l&&B<h){let X=f+B*p+M,N=f+B*p+(M+1)%p,F=f+(B+1)%E*p+M,J=f+(B+1)%E*p+(M+1)%p;e.push(X,N,F,N,J,F)}}}function r(l,h,d,u=12,m=5){let g=new en(h.map(p=>new j(...p))),f=g.computeFrenetFrames(u,!1);s(m,u,l,(p,E,C,B)=>{let M=_t*p,b=typeof d=="number"?d:d(E);return g.getPointAt(E).addScaledVector(f.normals[B],b*Lt(M)).addScaledVector(f.binormals[B],b*Qt(M)).toArray()},!0)}let o=[[5e-4,.236],[.126,.239],[.227,.253],[.307,.277],[.362,.309],[.402,.347],[.431,.384],[.454,.425],[.474,.467],[.491,.51],[.503,.55],[.511,.586],[.517,.625],[.521,.666],[.522,.703],[.521,.74],[.52,.756],[.51,.769],[.488,.775],[.484,.779],[.485,.798],[.481,.806],[.474,.808],[.466,.806],[.462,.8],[.462,.775],[.465,.761],[.478,.75],[.483,.738],[.484,.686],[.479,.627],[.464,.557],[.438,.486],[.407,.431],[.357,.368],[.285,.32],[.216,.293],[.126,.278],[5e-4,.274]];s(112,o.length-1,lc,(l,h,d,u)=>{let m=l*_t,[g,f]=o[u],p=u>=18&&u<=25,E=8e-4*Qt(7*m+.4)+4e-4*Qt(19*m+6*f);return[...dc(m,g*(1+E*3),f+E*g*2),p?1.22:u>25?.71:u>6&&u<16?.62:1]},!0);function a(l){let h=o.findIndex(f=>f[1]>=l),[d,u]=o[h-1],[m,g]=o[h];return d+(m-d)*(l-u)/(g-u)}for(let l of[.434,.455,.586,.608,.626,.739,.754]){let h=l===.608?.009:.005;s(104,6,l===.608?sh:lc,(d,u)=>{let m=l+h*Qt(_t*u);return dc(_t*d,a(m)+h*Lt(_t*u)+.0015,m)},!0,!0)}for(let[l,h,d]of[[.68,.045,16],[.52,.054,14]]){let u=(m,g,f)=>dc(_t*m/d,a(f)+g,f);for(let m=0;m<d;m++){let g=m+(d===16?0:.5);for(let f of[-1,1]){let p=C=>l+f*h*(.64*Lt(C*_t)+.21*Lt(2*C*_t)),E=[-.03,.08,.17,.25,.34,.42,.5,.58,.66,.75,.83,.92,1.03];r(f<0?11177566:11767638,E.map(C=>u(g+C,.005+.005*f*Qt(C*_t),p(C))),C=>.0085+.0025*Lt(C*_t),18,6),r(hc,Array.from({length:10},(C,B)=>{let M=B*.602,b=.025-B*.00175;return u(g+.5+f*b*Qt(M)*4.6,.008,l+f*(.015+b*Lt(M)))}),.0043,10,5)}s(15,5,sh,(f,p)=>{let E=.019+.005*Lt(_t*p);return u(g+E*4.7*Lt(_t*f),.007+.005*Qt(_t*p),l+E*Qt(_t*f))},!0,!0),s(8,4,Ff,(f,p)=>u(g+.056*Lt(_t*f)*Lt(p*1.55),.009*Qt(p*1.55),l+.012*Qt(_t*f)*Lt(p*1.55)),!0)}}let A=[[.001,.001,.339,0],[.065,.074,.341,0],[.078,.087,.34,.011],[.079,.084,.337,.022],[.067,.067,.323,.069],[.063,.064,.31,.126],[.071,.072,.305,.19],[.088,.089,.309,.244],[.104,.102,.316,.29],[.1,.101,.322,.336],[.079,.086,.326,.378],[.055,.061,.326,.399]];for(let l=0;l<3;l++){let h=rh+l*_t/3,d=(m,g,f)=>[Qt(h)*f+Lt(h)*m,g,Lt(h)*f-Qt(h)*m];s(28,A.length-1,lc,(m,g,f,p)=>{let[E,C,B,M]=A[p];return d(E*uc(Qt(_t*m),.84),M,B+C*uc(Lt(_t*m),.84))},!0);let u=(m,g,f=0)=>d(m,g,.422+f-4.31*m*m-5.9*(g-.33)**2);for(let m of[-1,1]){for(let g of[.024,.038])s(18,6,g>.03?hc:sh,(f,p)=>{let E=g+.006*Lt(p*_t);return u(m*.045+E*Lt(_t*f),.308+E*Qt(_t*f),.013+.006*Qt(_t*p))},!0,!0);s(12,6,Ff,(g,f)=>u(m*.045+.018*Lt(_t*g)*Lt(1.56*f),.308+.018*Qt(_t*g)*Lt(1.56*f),.013+.017*Qt(1.56*f)),!0),r(9926472,[[0,.319],[.023,.348],[.063,.357],[.091,.373],[.083,.34],[.074,.328]].map(([g,f])=>u(m*g,f,.012)),.009,12,6),r(hc,[[.075,.293],[.069,.263],[.04,.246],[.024,.226],[.028,.212]].map(([g,f])=>u(m*g,f,.003)),.006,10)}r(9926472,[u(0,.337,.019),u(0,.304,.029),u(0,.282,.035),u(0,.246,.002)],m=>.009+.014*Qt(m*fc),9,8)}for(let l of[-1,1]){let h=rh+l*fc/2,d=[[-.099,.701,.495],[-.108,.75,.511],[-.114,.816,.533],[-.118,.936,.55],[-.111,.969,.555],[-.084,.983,.555],[0,.986,.555],[.084,.983,.555],[.111,.969,.555],[.118,.936,.55],[.114,.816,.533],[.108,.75,.511],[.099,.701,.495]],u=new en(d.map(g=>new j(...g))),m=(g,f,p)=>{let E=u.getPoint(g),C=u.getTangent(g),B=E.x-f*C.y,M=E.z+p;return[Qt(h)*M+Lt(h)*B,E.y+f*C.x,Lt(h)*M-Qt(h)*B]};s(16,48,lc,(g,f)=>m(f,.037*uc(Lt(_t*g),.48),.029*uc(Qt(_t*g),.48)),!0);for(let g of[-1,1]){for(let f of[-.023,.023])r(11638374,Array.from({length:33},(p,E)=>m(E/32,f,g*.028)),.003,42);r(hc,Array.from({length:79},(f,p)=>m(p/78,.012*Qt(20*fc*p/78),g*.029)),.004,82)}}let c=new tt;return c.setAttribute("position",new qe(i,3)),c.setAttribute("color",new qe(t,3)),c.setIndex(e),c.computeVertexNormals(),c}function Pf({add:i,material:e,contact:t}){let n=r2(),s=e(16777215,{vertexColors:!0,side:mt},"bronze");return(r,o,a)=>{t(r,.786,o,1.45*a);for(let A=0;A<3;A++){let[c,,l]=dc(rh+A*_t/3,.34*a,0);t(r+c,.789,o+l,.39*a)}i(n,s,r,.782,o,a,a,a)}}var Zo=new j;function ri(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),A=Math.PI/4;Zo.copy(e),Zo[n]=0,Zo.normalize();let c=.5*o/(o+a),l=1-Zo.angleTo(i)/A;return Math.sign(Zo[t])===1?l*c:a/(o+a)+c+c*(1-l)}var Ji=class i extends Nt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let A=new j,c=new j,l=new j(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=h.length/6,g=new j,f=.5/o;for(let p=0,E=0;p<h.length;p+=3,E+=2)switch(A.fromArray(h,p),c.copy(A),c.x-=Math.sign(c.x)*f,c.y-=Math.sign(c.y)*f,c.z-=Math.sign(c.z)*f,c.normalize(),h[p+0]=l.x*Math.sign(A.x)+c.x*r,h[p+1]=l.y*Math.sign(A.y)+c.y*r,h[p+2]=l.z*Math.sign(A.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:g.set(1,0,0),u[E+0]=ri(g,c,"z","y",r,n),u[E+1]=1-ri(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),u[E+0]=1-ri(g,c,"z","y",r,n),u[E+1]=1-ri(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),u[E+0]=1-ri(g,c,"x","z",r,e),u[E+1]=ri(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),u[E+0]=1-ri(g,c,"x","z",r,e),u[E+1]=1-ri(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),u[E+0]=1-ri(g,c,"x","y",r,e),u[E+1]=1-ri(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),u[E+0]=ri(g,c,"x","y",r,e),u[E+1]=1-ri(g,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Qi(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,A=new tt,c=0;for(let l=0;l<i.length;++l){let h=i[l],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in h.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(h.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in h.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(h.morphAttributes[u])}if(e){let u;if(t)u=h.index.count;else if(h.attributes.position!==void 0)u=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;A.addGroup(c,u,l),c+=u}}if(t){let l=0,h=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let m=0;m<u.count;++m)h.push(u.getX(m)+l);l+=i[d].attributes.position.count}A.setIndex(h)}for(let l in r){let h=Lf(r[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;A.setAttribute(l,h)}for(let l in o){let h=o[l][0].length;if(h===0)break;A.morphAttributes=A.morphAttributes||{},A.morphAttributes[l]=[];for(let d=0;d<h;++d){let u=[];for(let g=0;g<o[l].length;++g)u.push(o[l][g][d]);let m=Lf(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;A.morphAttributes[l].push(m)}}return A}function Lf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let l=i[c];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=l.gpuType),s!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*t}let o=new e(r),a=new ct(o,t,n),A=0;for(let c=0;c<i.length;++c){let l=i[c];if(l.isInterleavedBufferAttribute){let h=A/t;for(let d=0,u=l.count;d<u;d++)for(let m=0;m<t;m++){let g=l.getComponent(d,m);a.setComponent(d+h,m,g)}}else o.set(l.array,A);A+=l.count*t}return s!==void 0&&(a.gpuType=s),a}function o2(){let i=[],{PI:r,sin:o,cos:a}=Math;function A(u,m,g=0,f=0,p=0){u.index&&(u=u.toNonIndexed());let E=u.attributes.position,C=new Float32Array(E.count*3),B=new We(m);for(let M=0;M<E.count;M++)B.toArray(C,M*3);u.setAttribute("color",new ct(C,3)),i.push(u.translate(g,f,p))}function c(u,m,g,f,p,E,C,B){A(new St(1,16,9).scale(f,p,E).rotateZ(C),B,u,m,g)}function l(u,m,g){let f=new en(u.map(p=>new j(...p)));A(new gi(f,u.length*3,m,7,!1),g)}let h=[[0,.309],[.076,.277],[.148,.302],[.191,.252],[.303,.262],[.326,.186],[.281,.144],[.331,.043],[.285,-.033],[.29,-.116],[.196,-.124],[.159,-.202],[.055,-.177],[0,-.221]],d=new Vi(h.concat(h.slice(1,-1).reverse().map(([u,m])=>[-u,m])).map(u=>new Ge(...u)));A(new Qr(d,{depth:.065,bevelThickness:.012,bevelSize:.012,bevelSegments:2}),5268572),A(new Qr(d,{depth:.021,bevelThickness:.01,bevelSize:.008,bevelSegments:2}).scale(.935,.924,1),9073488,0,0,.063);for(let u of[-1,1]){let m=(g,f,p)=>l(g.map(([E,C,B])=>[E*u,C,B]),f,p);m([[.01,.143,.105],[.101,.214,.105],[.186,.193,.106],[.258,.209,.113],[.26,.241,.115],[.217,.234,.112]],.026,5268572),m([[.02,.15,.13],[.105,.221,.13],[.179,.202,.13],[.255,.213,.139],[.259,.239,.138]],.006,12359254),c(u*.138,.041,.093,.122,.089,.032,u*.24,3946801),c(u*.136,.049,.118,.078,.053,.022,u*.27,9073488),c(u*.127,.046,.137,.039,.037,.018,0,3946801),c(u*.127,.046,.144,.022,.023,.017,0,12359254),m([[.018,.074,.133],[.083,.132,.143],[.158,.148,.14],[.23,.131,.126],[.28,.104,.094]],.032,9073488),m([[.025,.078,.167],[.087,.132,.174],[.162,.143,.17],[.23,.131,.155],[.267,.119,.124]],.006,12359254),m([[.053,.04,.123],[.099,-.017,.132],[.172,-.027,.127],[.243,.013,.108],[.247,.067,.114]],.012,12359254),m([[.063,-.037,.117],[.139,-.094,.129],[.211,-.087,.11],[.218,-.057,.12],[.185,-.06,.126]],.017,5268572),m([[.032,.108,.112],[.046,.172,.123],[.123,.269,.104]],.011,12359254);for(let[g,f]of[[.153,.243],[.278,.043],[.118,-.132]])c(u*g,f,.098,.016,.016,.013,0,12359254)}c(0,.056,.118,.048,.185,.064,0,9073488);for(let u=0;u<6;u++)c(0,.196-.041*u,.157+.02*o(r*u/6),.049,.01,.013,0,12359254);A(new pn(.103,.032,10,40).rotateY(r/2),9073488,0,-.098,.17),c(0,-.048,.177,.073,.064,.062,0,9073488);for(let u of[-1,1])c(u*.033,-.059,.228,.019,.011,.009,u*.32,3946801);A(new pn(.258,.041,14,72).scale(1,1.04,.92),12359254,0,-.366,.186);for(let u of[-1,1]){let m=u*.53,g=[.258*o(m),-.366-.268*a(m),.186];A(new pn(.041,.007,8,22).rotateY(r/2).rotateZ(m),9073488,...g)}return Qi(i)}function Nf({material:i,add:e,joinery:t,box:n,trim:s,copper:r,ash:o,black:a,red:A,gold:c}){let l=o2(),h=i(16314330,{vertexColors:!0},"bronze"),d=new Pn(1,.91,1,16).rotateX(Math.PI/2),u=new St(1,12,7),m=Math.atan(.16/.428),g=[[6.12,7.73],[9.79,10.29]].map(([f,p])=>{let E=(p-f)/Math.cos(m);return{z:(f+p)/2,stone:new Ji(.272,.197,E,1,.024),edge:new Ji(.228,.06,E+.012,1,.014)}});for(let f of[-1,1]){let p=f*.493;e(l,h,p,2.906,-35.976);for(let E=0;E<6;E++)for(let C=0;C<4;C++){let B=f*(.23+.48*E),M=.32+C*1.52;e(d,r,B,M,-35.802,.086,.086,.026),e(u,c,B,M,-35.782,.058,.058,.033)}t(a,f*3.006,2.651,-35.873,.24,5.34,.309,.024);for(let E=0;E<4;E++){let C=.32+E*1.52;t(r,2.748*f,C,-35.766,.467,.218,.109,.027),e(d,r,2.997*f,C,-35.688,.141,.141,.38,0,0,Math.PI/2);for(let B of[-1,1])e(d,c,2.997*f,C+B*.193,-35.688,.148,.148,.034,0,0,Math.PI/2)}for(let E of[-1,1]){let C=2.215*f;for(let{z:B,stone:M,edge:b}of g){let T=.945+(8.2-B)*.16/.428;e(M,o,C,T,B*E,1,1,1,0,0,m*E),e(b,a,C,T+.12,B*E,1,1,1,0,0,m*E)}for(let B=0;B<10;B++){let M=.094+B*.16,b=E*(10.13-B*.428);Math.abs(Math.abs(b)-8.76)>1.05&&n(o,C,M-.036,b,.258,.235,.433);for(let T=0;T<2;T++)e(u,r,f*(2.018-.12*T),M+.055,b+.194*E,.021,.018,.016)}for(let[B,M]of[[10.237,0],[6.163,1.58]])t(o,C,M+.096,B*E,.407,.187,.397,.015),t(a,C,M+.222,B*E,.357,.079,.352),t(A,C,M+.409,B*E,.267,.359,.265),n(s,C,M+.444,B*E,.281,.094,.279),t(r,C,M+.608,B*E,.336,.083,.334,.019),t(a,C,M+.676,B*E,.295,.061,.294,.018),t(r,C,M+.716,B*E,.231,.044,.23,.016)}}}function a2(i){let e=new Set;return i.traverseVisible(t=>{t.isMesh&&t.material.vertexColors&&t.material.side===mt&&t.geometry.attributes.color&&e.add(t.geometry)}),[...e]}function A2(i){let e=2166136261,t=i.attributes.position.array;for(let n=0;n<t.length;n+=11)e=Math.imul(e^Math.round(t[n]*1e5),16777619);return e>>>0}function Gf(i,e){let t=a2(i);for(let n of t){let s=new Int8Array(4*n.attributes.position.count);n.setAttribute("shelter",new ct(s,4,!0))}e.ready.then(()=>{let n=e.takeDetail();if(!n)return;let s=new DataView(n.buffer,n.byteOffset,n.byteLength),r=0;for(let o of t){let a=o.attributes.shelter;if(r+8+a.array.length>s.byteLength||s.getUint32(r,!0)!==A2(o)||s.getUint32(r+4,!0)!==a.count){console.warn("\u8FD1\u666F\u906E\u6321\u6570\u636E\u4E0E\u6A21\u578B\u7248\u672C\u4E0D\u4E00\u81F4");break}r+=8,a.array.set(n.subarray(r,r+a.array.length)),a.needsUpdate=!0,r+=a.array.length}})}async function pc(i){for(let e of[800,2600])try{return await i()}catch{await new Promise(t=>setTimeout(t,e+Math.random()*450))}return i()}function Of({add:i,box:e,material:t,floor:n,ash:s,copper:r,gold:o,black:a,red:A,coal:c}){let l=70832,h=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296,{cos:d,sin:u,PI:m}=Math;function g(){let _=[],w=()=>.018+h()**4*.032,U=[[-.5+w(),-.5],[-.5,-.5+w()],[-.5,.5-w()],[-.5+w(),.5],[.5-w(),.5],[.5,.5-w()],[.5,-.5+w()],[.5-w(),-.5]],X=U.map(([J,te])=>[J,-.007-h()*.01,te]),N=U.map(([J,te])=>[J*(.976+h()*.014),0,te*(.976+h()*.014)]);for(let J=0;J<8;J++){let te=(J+1)%8;_.push(...N[J],...X[J],...X[te],...N[J],...X[te],...N[te]),J>0&&te>0&&_.push(...N[0],...N[J],...N[te])}let F=new tt;return F.setAttribute("position",new qe(_,3)),F.setAttribute("uv",new qe(new Float32Array(_.length/3*2),2)),F.computeVertexNormals(),F}let f=Array.from({length:5},g);e(c,0,-.193,0,50,.36,80);for(let _ of[-1,0,1]){let w=_===0?4.2:22.9,U=_===0?6:25,X=w/U,N=_===0?-2.1:_===1?2.1:-25,F=_===0?112:93,J=80/F;for(let te=0;te<F;te++){let ne=-40+J*(te+.5);for(let se=0;se<U;se++){let re=N+(se+.5)*X;if(Math.abs(re)<11.5&&Math.abs(re)>4.75&&Math.abs(ne)>22.9&&Math.abs(ne)<32.1||Math.abs(re)<3.85&&Math.abs(ne)<5.43)continue;let ge=f[Math.floor(h()*f.length)];i(ge,n,re,-.0033+h()*.0017,ne,X-.004-h()*.003,1,J-.005-h()*.002,m*Math.floor(h()*2),.0027*(h()-.5),.003*(h()-.5))}}}let p=new Us(1),E=t(8413256,{roughness:.91},"stone");function C(_,w,U,X=0,N=-.001){for(let F=0;F<10;F++){let J=(h()-.5)*U,te=.004+.024*h()**3;i(p,h()>.55?E:s,_+X*(.05+.46*h()**3),N,w+J,te,te*(.14+.31*h()),te*.62,h()*6.27)}}for(let _ of[-1,1]){for(let w=0;w<22;w++)C(2.02*_,(w%2?1:-1)*(11+26*h()),.5+h(),-_);for(let w=-34;w<35;w+=2.46)C(_*17.94,w+h(),1.7,-_)}let B=new Po(1),M=new Ii([[1.305,0],[1.32,.034],[1.318,.079],[1.278,.108],[1.269,.132],[1.21,.136],[1.194,.171],[1.187,.345],[1.21,.369],[1.212,.391],[1.146,.419],[1.135,.443],[1.126,.484]].map(_=>new Ge(..._)),8);function b(_,w){i(M,s,_,0,w);for(let U=0;U<8;U++){let X=(U+.5)*m/4,N=u(X),F=d(X);i(B,r,_+.97*N,.913,w+.97*F,.037,.039,.037),h()>.41&&C(_+N*1.32,w+F*1.32,.59,N)}}let T=new Nt;function L(_,w){for(let U of[-1,1]){let X=4.228*U,N=2.678*U;e(a,_+X,.115,w,.057,.191,5.378),e(a,_,.115,w+N,8.501,.191,.057),e(r,_+X,.183,w,.073,.029,5.395),e(r,_,.183,w+N,8.529,.029,.073),e(r,_+X,.743,w,.079,.034,5.405),e(r,_,.743,w+N,8.537,.034,.079);for(let F=0;F<2;F++){let J=.334+F*.264;for(let te=0;te<7;te++)i(T,s,_+X,J,w+(te-3)*.753,.041+h()*.014,.256,.74);for(let te=0;te<11;te++)i(T,s,_+(te-5)*.762,J,w+N,.75,.256,.041+h()*.014)}for(let F of[-1,1]){e(A,_+X,.463,w+F*2.593,.096,.557,.138),e(A,_+4.169*F,.463,w+N,.133,.557,.098);for(let J of[.29,.631])i(B,o,_+4.28*U,J,w+F*2.593,.021,.034,.034),i(B,o,_+4.169*F,J,w+2.728*U,.034,.034,.021)}}}return{footing:b,socle:L}}function kf({paint:i,material:e,add:t,contact:n,coal:s,gold:r,embers:o}){let{PI:a,sin:A,cos:c}=Math,l=(w,U)=>new Ii(w.map(X=>new Ge(...X)),U),h=l([[.002,0],[.252,0],[.261,.005],[.265,.014],[.265,.034],[.261,.042],[.254,.044],[.252,.052],[.224,.057],[.196,.087],[.144,.102],[.106,.139],[.088,.16],[.08,.177],[.078,.201],[.057,.213],[.051,.238],[.058,.245],[.058,.255],[.051,.259],[.042,.316],[.036,.576],[.043,.657],[.052,.677],[.053,.693],[.049,.704],[.055,.73],[.084,.749],[.094,.766],[.096,.789],[.091,.797],[.092,.807],[.125,.821],[.147,.834],[.184,.842],[.231,.857],[.248,.873],[.265,.899],[.287,.975],[.295,.997],[.302,1.002],[.302,1.013],[.298,1.017],[.3,1.026],[.305,1.031],[.303,1.038],[.293,1.042],[.281,1.041],[.275,1.034],[.269,1.006],[.254,.957],[.247,.949],[.214,.933],[.168,.925],[.106,.918],[.001,.915]],32),d=h.attributes.uv,u=h.attributes.position;for(let w=0;w<u.count;w++)d.setY(w,u.getY(w)/1.042);let m=i(2048,1024,(w,U,X)=>{let N=w.createLinearGradient(0,0,0,X);for(let[F,J]of[[0,"#f9f5de"],[.042,"#a09686"],[.138,"#a6a596"],[.198,"#766856"],[.245,"#c2c2b8"],[.36,"#e7dfcb"],[.72,"#cfc9b9"],[.83,"#88897e"],[.981,"#ded8bc"],[1,"#99927f"]])N.addColorStop(F,J);w.fillStyle=N,w.fillRect(0,0,U,X);for(let F of[21,36,48,55,126,130,157,167,207,297,332,733,767,844,949,990,1010])w.fillStyle="#564839",w.fillRect(0,F,U,2.4),w.fillStyle="#fbefce",w.fillRect(0,F+2.4,U,1);for(let[F,J,te]of[[32,90,29],[18,956,22],[8,276,16]])for(let ne=0;ne<F;ne++){w.save(),w.translate(U*(ne+.5)/F,J),w.scale(U/(64*F),te/32);for(let se=0;se<2;se++)w.rotate(a),w.beginPath(),w.moveTo(-33,3),w.bezierCurveTo(-26,-28,13,-33,19,-12),w.bezierCurveTo(23,6,-9,7,-9,-8),w.bezierCurveTo(-9,-17,6,-15,4,-9),w.lineWidth=6,w.strokeStyle="#584e3e",w.stroke(),w.lineWidth=2,w.strokeStyle="#e2d5ab",w.stroke();w.restore()}for(let F=0;F<16;F++){w.strokeStyle="#7d8076",w.lineWidth=9,w.beginPath();let J=U/16*F;w.moveTo(J,355),w.quadraticCurveTo(J+63,388,J+60,672),w.quadraticCurveTo(J+67,386,J+128,355),w.stroke()}}),g=e(9338973,{map:m,roughness:.45},"bronze"),f=l([[.261,.033],[.268,.035],[.266,.04],[.26,.043]],32),p=l([[.286,.976],[.292,.979],[.292,.983],[.287,.984]],32),E=l([[.001,.953],[.233,.953],[.241,.9535],[.246,.955],[.255,.959]].reverse(),36),C=new wn({color:1708040,metalness:.05,roughness:.15});C.onBeforeCompile=w=>{w.vertexShader=`varying vec3 basin;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 basin=position;`),w.fragmentShader=`varying vec3 basin;
`+w.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 V=inverseTransformDirection(geometryViewDir,viewMatrix);
     vec3 ray=reflect(-V,vec3(0.,1.,0.));
     float r=length(basin.xz);
     vec2 sampleRay=ray.xz/max(.05,ray.y);
     float h=clamp(-dot(basin.xz,sampleRay)/(.0001+dot(sampleRay,sampleRay)),.077,.25);
     vec2 delta=basin.xz+h*sampleRay;
     float glint=exp(-dot(delta,delta)*1360.);
     outgoingLight+=vec3(1.,.44,.072)*(.041*exp(-10.*r)+glint*2.2+.12*smoothstep(.219,.25,r));
     #include <opaque_fragment>
   `)};let B=l([[.024,.94],[.023,.968],[.018,.975],[.012,1.007],[.011,1.042],[.006,1.064],[.001,1.07]],12),M=new un({color:16777215}),b={value:0};M.onBeforeCompile=w=>{w.uniforms.clock=b,w.vertexShader=`uniform float clock; varying float tip,aspect;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     tip=position.y*3.97;
     float phase=dot(instanceMatrix[3].xz,vec2(6.21,15.77));
     transformed.x+=tip*tip*(.027*sin(4.7*clock+phase)+.011*sin(10.6*clock+phase));
     transformed.z+=tip*.019*sin(6.04*clock-phase);
     transformed.y*=1.+tip*.078*sin(9.54*clock+phase);
   `).replace("#include <project_vertex>",`#include <project_vertex>
     aspect=abs(dot(normalize(normalMatrix*mat3(instanceMatrix)*normal),normalize(mvPosition.xyz)));
   `),w.fragmentShader=`varying float tip,aspect;
`+w.fragmentShader.replace("#include <opaque_fragment>",`
     float core=smoothstep(.01,.38,tip)*(1.-smoothstep(.39,.92,tip));
     vec3 colour=mix(vec3(.11,.138,.372),vec3(2.93,.80,.068),smoothstep(.036,.155,tip));
     colour+=vec3(5.2,2.14,.47)*core*aspect;
     colour*=1.-.72*smoothstep(.62,1.,tip);
     outgoingLight=colour*(.5+.58*aspect);
     #include <opaque_fragment>
   `)};let T=l([[.001,0],[.022,.016],[.032,.045],[.035,.063],[.03,.092],[.013,.156],[.008,.189],[.001,.252]],14),L=T.attributes.position;for(let w=0;w<L.count;w++)L.setX(w,L.getX(w)+.027*Math.pow(L.getY(w)*4,2));function _(w,U,X=0,N=1){let F=w*.6+U;for(let[te,ne]of[[h,g],[f,r],[p,r],[B,s],[E,C]])t(te,ne,w,X,U,N,N,N,F);n(w,X+.024,U,1.08*N);let J=.85+.12*A(15.61*F);t(T,M,w,X+1.027*N,U,N*J,N*J,N*J,F),o.push([w,X+1.125*N,U,N*2.75])}return{lamp:_,wick:M,flicker:b}}var{PI:oi,cos:Js,sin:Ks,hypot:c2,abs:Hr,min:zr,max:zf,round:Hf}=Math,ds=[-1,1];function l2(){let i=[],e=[],t=[];function n(r,o,a){let A;for(let c=0;c<=o;c++){let l=[];for(let h=0;h<=r;h++){let[d,u,m,g]=a(h/r,c/o,h,c),f=p=>Hr(i[3*p]-d)+Hr(i[3*p+1]-u)+Hr(i[3*p+2]-m)<1e-8;h&&f(l[h-1])?l.push(l[h-1]):h===r&&f(l[0])?l.push(l[0]):(l.push(i.length/3),i.push(d,u,m),e.push(g,g,g)),h&&c&&(A[h-1]!==A[h]&&t.push(A[h-1],A[h],l[h]),l[h-1]!==l[h]&&t.push(A[h-1],l[h],l[h-1]))}A=l}}function s(){let r=new tt;return r.setAttribute("position",new qe(i,3)),r.setAttribute("color",new qe(e,3)),r.setAttribute("uv",new qe(new Float32Array(2*i.length/3),2)),r.setIndex(t),r.computeVertexNormals(),r}return{rows:n,mesh:s}}function h2(i,e,t,n,s){let r=zf(i,e)-zr(i,e)*.68,o=i>e?r:0,a=e>i?r:0,{rows:A,mesh:c}=l2(),l=f=>t*f*(.82+.18*f),h=8376,d=()=>(h=Math.imul(1664525,h)+1013904223>>>0)/4294967296;function u(f,p,E,C,B,M,b,T){let L=(w,U,X,N)=>[f+M*(C*X+B*w),p+M*U,E+M*(B*X-C*w),N*T],_=b&&s?[[1,-.52,.51],[1,.03,.79],[.95,.1,1.18],[.83,.1,1.2],[.79,0,.58],[.22,0,.64],[.18,.1,1.15],[.11,.15,1.23],[0,.16,1.08]]:s||b?[[1,-.32,.55],[1,.04,1.16],[.77,-.02,.63],[.23,-.02,.89],[0,.235,1.78]]:[[1,-.33,.55],[1,.04,1.12],[0,.01,.72]];if(A(b?s?26:12:s?10:7,_.length-1,(w,U,X,N)=>{let[F,J,te]=_[N];return L(Js(2*oi*w)*F,Ks(2*oi*w)*F,J,te)}),!(!b||!s))for(let w=0;w<4;w++){let U=oi*.5*w;A(14,2,(X,N,F,J)=>{let te=U-1.3+6.1*X,ne=.342-.258*X+.042*(2*N-1);return L(.459*Js(U)+ne*Js(te),.459*Ks(U)+ne*Ks(te),J===1?.094:-.003,J===1?1.72:.57)})}}for(let f of ds)for(let p=0;p<2;p++){let[E,C,B,M]=p?[e,i,a,o]:[i,e,o,a],b=(w,U,X,N)=>{let F=f*(C-(C-M)*w);return p?[F,l(w)+X,U,N]:[U,l(w)+X,F,N]},T=Hf(2*E/n),L=(2*E-.052)/T,_=s?6:3;A(1,_,(w,U)=>b(U,(w*2-1)*(E-(E-B)*U),s?-.006:.003,s?.42:.73));for(let w=0;w<T;w++){let U=(w+.5)*L-E+.026,X=zr(1,(E-Hr(U))/(E-B)),N=-.021/(C-M),F=n*(.217+d()*.015),J=.9+.21*d(),[te,ne,se]=b(N,U,.002);u(te,ne,se,p?f:0,p?0:f,F*1.16,!1,J);for(let $=0;$<_;$++){let ue=$?$/_:N,Ee=zr(X,($+1)/_);if(Ee<=ue)break;let Ce=J*(.83+.32*d());if(!s){A(4,1,(we,W)=>b(W?Ee:ue,U+F*Js(oi*we),.001+F*(1.09-W*.14)*Ks(oi*we),Ce*(W?.7:1.1)));continue}A(6,2,(we,W,P,H)=>{let ce=H===2?Ee:ue,k=F*(H===1?1.12:.96);return b(ce,U+k*Js(oi*we),.001+k*Ks(oi*we),Ce*(H===0?.47:H===1?1.16:.84))})}if(w===T-1||!s)continue;let re=U+L*.5,ge=zr(1,(E-Hr(re))/(E-B));for(let $=0;$<_;$++){let ue=$/_,Ee=zr(ge,($+1)/_);if(Ee<=ue)break;let Ce=.78+.2*d();A(2,2,(we,W,P,H)=>{let ce=H===2?Ee:ue,k=E-(E-B)*ce;return b(ce,zf(-k,zr(k,re+(we-.5)*L)),(P===1?0:F*.52)+(H===1?.007:0),Ce*(H===0?.41:H===1?1:.76))})}}}for(let f of ds)for(let p of ds){let E=c2(i-o,e-a),C=f*(i-o)/E,B=p*(e-a)/E,M=n*.42,b=-.032/E;u(i*f+.032*C,l(b)+.016,e*p+.032*B,C,B,M*1.12,!0,1.18);for(let T of ds)A(1,7,(L,_)=>{let w=_||.065/E,U=T*M*.93;return[i*f-w*C*E+U*B,l(w)+.026-(_?.094:.047)*L,e*p-w*B*E-U*C,.55]});for(let T=0;T<7;T++)A(s?8:5,2,(L,_,w,U)=>{let X=U===2?(T+1)/7:T?T/7:b,N=M*(U===1?1.09:1),F=N*Js(oi*L);return[i*f-X*C*E+F*B,l(X)+.016+N*Ks(oi*L),e*p-X*B*E-F*C,U===0?.6:U===1?1.27:1.02]})}let m=o+a,g=n*.46;for(let f of ds)u(f*o,t+.015,f*a,o?f:0,a?f:0,g,!0,1.1);for(let f of ds)A(1,1,(p,E)=>{let C=m*(2*p-1),B=f*g*.93;return[o?C:B,t+.02-.095*E,a?C:B,.55]});for(let f=0;f<8;f++)A(s?8:5,2,(p,E,C,B)=>{let M=m*((f+(B===2?1:0))/4-1),b=g*(B===1?1.05:.97),T=b*Js(oi*p);return[o?M:T,t+.015+b*Ks(oi*p),a?M:T,B===0?.5:B===1?1.3:1.08]});return c()}function Vf({material:i,add:e,box:t,black:n,copper:s}){let r=i(7761762,{vertexColors:!0,side:mt,roughness:.62},"stone"),o=i(9589562,{},"wood"),a=i(8073249),A=new Map,c=new Nt;return(l,h,d,u=!1)=>{let[m,g,f,p]=u?[2.625,2.175,.728,.205]:[1.34,1.945,.545,.148],E=!u&&Hr(l)<6,C=u?"gate":E?"inner":"outer";A.has(C)||A.set(C,h2(m,g,f,p,E)),e(A.get(C),r,l,h,d),t(n,l,h-.036,d,2*m-.055,.06,2*g-.055);let B=u?1.38:1;for(let M=0;M<2;M++)for(let b of ds){let _=function(F,J,te,ne,se,re,ge){t(F,l+(M?b*ne:J),h+te*B,d+(M?J:b*ne),M?ge*B:se,re*B,M?se:ge*B)},T=M?g:m,L=M?m:g;_(o,0,-.051,L-.024,2*T-.042,.068,.047),_(s,0,-.071,L+(u?.008:0),2*T-.045,.009,.006),_(a,0,-.117,L-.152*B,2*T-.18*B,.069,.078);let w=Hf(2*T/p);for(let F=1;F<w;F+=E?1:2)_(o,F*2*T/w-T,-.086,L-.119*B,.05*B,.048,.204);if(u&&M)continue;let U=u?3:M?2:1,X=u?.56:M?.78:1.05,N=u?1.62:M?1.05:1.56;for(let F=-U;F<=U;F++){let J=F*X;!M&&!u&&!F&&_(a,J,-.44,N,.109,.6,.111);let te=!u&&!M&&F!==0;if(te||(_(n,J,-.236,N,.142*B,.048,.134),_(o,J,-.198,N,.175*B,.055,.157)),_(a,J,te?-.168:-.16,N,.415*B,.06,.132),_(o,J,-.177,(N+L-.084*B)*.5,.085*B,.068,(L-N)/B),E)for(let ne of ds){let se=J+ne*.142*B;e(c,o,l+(M?b*N:se),h-.194*B,d+(M?se:b*N),.153*B,.052*B,.103*B,M?-oi/2:0,ne*.46),_(n,J+ne*.18*B,-.119,N,.084*B,.056,.123)}}}}}var{PI:fn,cos:oh,sin:Vr,hypot:u2}=Math,ah=fn*2;function Jt(i,e,t,n=0){let s=new Path2D(e);n?(i.strokeStyle=t,i.lineWidth=n,i.stroke(s)):(i.fillStyle=t,i.fill(s))}function Nn(i,e,t,n,s){i.beginPath(),i.arc(e,t,n,0,ah),i.fillStyle=s,i.fill()}function qs(i,e,t,n,s,r=1){i.save(),i.translate(e,t),i.rotate(n),i.scale(s,r*s);let o="M-133 10 C-80 -13 -88 -79 -11 -79 C60 -79 94 -32 67 11 C47 45 -6 49 -22 17 C-41 -19 1 -44 22 -27 C42 -5 10 15 4 -4 Q22 1 14 -11 C0 -32 -24 5 3 12 C45 26 76 -43 4 -53 C-33 -58 -54 -17 -45 18 C-28 93 74 42 102 72 Q69 68 43 78 C-39 107 -79 63 -74 -9 Q-105 16 -177 32Z";Jt(i,o,"#050c13",11),Jt(i,o,"#8a6139",6),Jt(i,o,"#2d494a"),Jt(i,"M-145 23 C-59 -1 -99 -39 -13 -68 C34 -78 88 -22 47 17 C19 45 -19 28 -15 0 M-59 -2 Q-70 82 44 68","#c09258",3),Jt(i,"M-212 39 Q-126 6 -94 -52 Q-113 -5 -212 39","#c08048"),Jt(i,"M-191 59 Q-126 41 -85 5 Q-101 51 -191 59","#92351e"),i.restore()}function Yf(i,e,t,n,s){i.fillStyle="#0b1726",i.fillRect(0,0,e,t);let r=384,o=document.createElement("canvas");o.width=o.height=r;let a=o.getContext("2d"),A=a.createImageData(r,r),c=new Float32Array(256*256);for(let h=0;h<c.length;h++)c[h]=n();function l(h,d){let u=Math.floor(h),m=Math.floor(d);h-=u,d-=m,h=h*h*(3-2*h),d=d*d*(3-2*d);let g=u+m*256&65535;return(1-d)*(c[g]*(1-h)+c[g+1&65535]*h)+d*(c[g+256&65535]*(1-h)+c[g+257&65535]*h)}for(let h=0;h<r;h++)for(let d=0;d<r;d++){let u=d/r-.5,m=h/r-.5,g=4*(h*r+d),f=l(u*5,m*5)*.51+l(u*14,m*14)*.25+l(u*39,m*39)*.135+l(u*105,m*105)*.105,p=u+.31*Vr(m*3)+.31*(f-.51)+.042*Vr(m*20),E=(s?1:.63)*Math.max(0,1.09-1.55*(u*u+m*m)),C=E*(.1+f)*(.38+1.47*Math.exp(-32*p*p))*(f+.1),B=E*Math.exp(-140*(p+.09)**2)*Math.max(0,f-.39);A.data.set([6+18*C+93*B,12+41*C+81*B,20+50*C+49*B,255],g)}a.putImageData(A,0,0),i.drawImage(o,0,0,e,t);for(let h=0;h<2e4;h++){let d=n(),u=h<8e3,m=u?.48-.31*Vr((d-.5)*3)+(n()+n()+n()-1.5)*.113:n(),g=.27+Math.pow(n(),6)*(u?1.11:2.14);Nn(i,m*e,d*t,g,n()<.64?"#d4edebcc":"#edc683be")}for(let h=0;h<30;h++){let d=e*h/29;i.fillStyle="#04090d5f",i.fillRect(d,0,2,t),i.fillStyle="#aca8911b",i.fillRect(d+2,0,1,t)}}function f2(i,e,t){i.fillStyle="#2a1e18",i.fillRect(0,0,e,t);for(let n=0;n<8;n++)i.save(),i.translate(n*256+125,128),i.scale(1,n%2?1:-1),Jt(i,"M-128 0 C-56 14 -43 -99 25 -78 C108 -54 67 43 21 24 C-8 12 -9 -32 24 -24 C41 -18 37 2 20 -4","#bd8b50",30),Jt(i,"M-128 0 C-56 14 -43 -99 25 -78 C108 -54 67 43 21 24 C-8 12 -9 -32 24 -24 C41 -18 37 2 20 -4","#752a17",22),Jt(i,"M-108 28 C-16 -32 -19 77 31 53 Q77 21 128 0","#b18b54",23),Jt(i,"M-108 28 C-16 -32 -19 77 31 53 Q77 21 128 0","#2f5348",15),Jt(i,"M-118 43 Q-75 82 -11 84 Q-95 101 -118 43","#c9864d"),i.restore();for(let n of[4,17,231,244])i.fillStyle="#bf8850",i.fillRect(0,n,e,5)}function Wf(i,{material:e,paint:t,black:n,red:s,gold:r,copper:o}){let a=1679,A=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,c=new xn;c.name="\u5929\u6587 \xB7 \u9AF9\u6F06\u5D4C\u73E0\u85FB\u4E95",i.add(c);let l=new Nt,h=new St(1,12,8),d=new pn(1,.035,8,60).rotateX(fn/2),u=new Pn(1,1,1,64),m=new Xt().rotateX(fn/2),g=new Map,f=new xt;function p($,ue,Ee,Ce,we,W,P,H,ce=0){g.has($)||g.set($,new Map),g.get($).has(ue)||g.get($).set(ue,[]),f.position.set(Ee,Ce,we),f.scale.set(W,P,H),f.rotation.y=ce,f.updateMatrix(),g.get($).get(ue).push(f.matrix.clone())}function E($,ue,Ee,Ce,we,W,P,H=0){p($,l,ue,Ee,Ce,we,W,P,H)}let C=e(15516032,{emissive:10379303,emissiveIntensity:.32},"gilt"),B=e(14658414,{emissive:11236654,emissiveIntensity:.52},"bronze"),M=e(16775392,{emissive:new We(2.91,1.96,.79)},"jade"),b=e(11853275,{emissive:new We(.51,.667,.764)},"jade"),T=t(2048,256,f2),L=e(16510434,{map:T,emissiveMap:T,emissive:9138004,emissiveIntensity:.58,roughness:.41}),_=e(5447961,{},"wood"),w=Math.tan(fn/8),U=new Map;function X($,ue,Ee,Ce,we){let W=new Nt(1,we,Ce),P=W.attributes.position;for(let H=0;H<P.count;H++)P.setX(H,P.getX(H)*2*w*(ue+P.getZ(H)));U.has($)||U.set($,[]),U.get($).push(W.translate(0,Ee,ue))}for(let[$,ue,Ee,Ce,we]of[[n,12.39,14.69,1.05,.54],[_,12.59,14.38,.61,.21],[o,12.84,14.26,.086,.055],[C,12.35,14.26,.057,.06],[s,11.95,14.6,.48,.36],[B,11.83,14.38,.057,.087],[n,11.66,14.81,.44,.7],[C,11.49,14.46,.076,.078],[_,11.38,15.14,.36,.52],[o,11.32,14.87,.12,.091],[n,10.95,15.39,.68,.57],[C,10.7,15.1,.082,.07],[s,10.57,15.77,.39,.73],[B,10.39,15.42,.098,.06],[n,10.25,16.09,.57,.59],[r,10.18,15.79,.078,.063],[_,9.85,16.34,.33,.6],[C,9.71,16.06,.092,.085],[n,9.55,16.68,.4,.55],[o,9.48,16.38,.085,.07],[C,9.33,16.66,.059,.042]])X($,ue,Ee,Ce,we);for(let[$,ue]of U){let Ee=Qi(ue);for(let Ce=0;Ce<8;Ce++)p($,Ee,0,0,0,1,1,1,Ce*fn/4)}for(let $=0;$<8;$++){let ue=$*fn/4,Ee=oh(ue),Ce=Vr(ue);for(let[we,W,P]of[[11.99,14.41,.42],[10.97,15.098,.49],[9.827,16.03,.26]])p(L,m,we*Ce,W,we*Ee,2*w*(we-P*.5),1,P,ue);for(let we=-5;we<=5;we++){let W=we*.795,P=(H,ce,k,Y,pe,S)=>E(H,Ce*ce+W*Ee,k,Ee*ce-W*Ce,Y,pe,S,ue);P(n,11.565,14.934,.392,.431,.707),P(_,11.328,14.942,.273,.269,.75),P(r,11.04,14.798,.28,.032,.136),P(s,10.448,15.775,.314,.428,.812),P(o,10.188,15.55,.311,.041,.095),p(C,h,12.584*Ce+W*Ee,14.267,12.584*Ee-W*Ce,.066,.045,.066)}}let N=16.89;function F($,ue=1){return e(12111070,{map:$,emissiveMap:$,emissive:14543090,emissiveIntensity:ue,roughness:.66},"mural")}let J=t(2048,2048,($,ue,Ee)=>{Yf($,ue,Ee,A,!0),$.save(),$.translate(ue*.5,Ee*.5);for(let Ce=0;Ce<8;Ce++){$.save(),$.rotate(Ce*fn/4);for(let we of[-1,1])$.save(),$.scale(we,1),Jt($,"M42 895 Q206 789 390 889 M12 861 Q169 745 367 850","#a28250",3),Jt($,"M12 874 Q169 762 367 854","#8a371e",7),qs($,295,791,.03,.8,-1),qs($,358,868,.32,.47),qs($,111,830,-.47,.484),$.restore();$.restore()}$.restore()});p(F(J,.87),m,0,N,0,20.5,1,20.5);let te=t(1536,1536,($,ue,Ee)=>{Yf($,ue,Ee,A,!1);for(let Ce=0;Ce<4;Ce++){$.save(),$.translate(ue/2,Ee/2),$.rotate(Ce*fn/2);for(let we=-3;we<=3;we++)qs($,we*202,689,-.25,.674,we%2?1:-1);$.restore()}}),ne=F(te,.8),se=new Vi;se.moveTo(13.52,13.49),se.lineTo(4.41,13.49),se.lineTo(13.52,4.38),se.closePath();let re=new Lo(se).rotateX(fn/2);for(let $=0;$<4;$++)p(_,re,0,14.74,0,1,1,1,$*fn/2);E(n,0,17.122,0,27.2,.28,80);for(let $ of[-1,1])E(n,13.223*$,14.83,0,.78,.39,79.93);for(let $ of[-1,1]){p(ne,m,0,14.84,$*26.49,27.1,1,27.1,$<0?fn:0),E(n,0,14.39,$*13.04,27,.29,.58),E(s,0,14.31,$*13.38,27,.34,.24),E(C,0,14.144,$*13.285,27,.06,.046);for(let ue of[-1,1]){for(let Ee=0;Ee<5;Ee++){let Ce=12.61-.768*Ee,we=1.19+2.011*Ee;E(Ee%2?s:n,$*Ce,14.615,ue*Ce,we,.28,.448,$*ue*fn/4),E(o,$*Ce,14.451,ue*Ce,we+.037,.055,.085,$*ue*fn/4)}E(n,11.276*$,14.462,11.276*ue,5.143,.266,.694,-$*ue*fn/4),E(s,11.276*$,14.306,11.276*ue,5.143,.079,.51,-$*ue*fn/4),p(L,m,11.276*$,14.262,11.276*ue,5.126,1,.49,-$*ue*fn/4)}}function ge($,ue=!1,Ee=N){let Ce;for(let[we,W,P=1]of $){let H=P*(ue?.165:.057);if(Ce){let ce=Ce[0]-we,k=Ce[1]-W;E(ue?B:C,we+ce/2,Ee-.022,W+k/2,u2(ce,k),.036,ue?.038:.019,-Math.atan2(k,ce))}(!Ce||we!==$[0][0]||W!==$[0][1])&&(ue&&(p(o,u,we,Ee-.048,W,H*1.63,.086,H*1.63),p(C,d,we,Ee-.102,W,H*1.48,.957,H*1.48),p(n,u,we,Ee-.094,W,H*1.25,.046,H*1.25)),p(ue?M:b,h,we,Ee-(ue?.119:.039),W,H,H*.81,H)),Ce=[we,W]}}ge([[-4.24,2.69,1.04],[-2.89,1.22,.94],[-1.21,.81,.92],[.24,-.48,1.07],[-.13,-2.72,.84],[2.45,-3.37,1.12],[3.5,-1.02,1.19],[.24,-.48]],!0);for(let $ of[[[-5.65,4.82],[-4.69,5.56],[-4.12,5.25],[-3.4,6.32]],[[-.99,4.7],[.41,5.28],[1.02,4.92],[1.6,5.61],[1.73,6.28]],[[2.23,2.27],[2.98,2.39],[3.38,3.01],[4.13,3.17],[4.28,2.69]],[[-5.55,-3.39],[-4.18,-3.64],[-3.71,-2.43],[-2.87,-2.51],[-2.44,-1.81]],[[-2.39,-6.8],[-2.08,-6.07],[-.82,-6.25],[.15,-5.95],[.68,-6.4]],[[3.31,-6.15],[4.28,-5.91],[4.64,-4.92],[5.51,-4.53]]])ge($.map(([ue,Ee])=>[ue,Ee,.69+.66*A()]));for(let $ of[-1,1])for(let ue=0;ue<4;ue++)for(let Ee=0;Ee<4;Ee++){let Ce=-10.6+5.23*ue+A()*2,we=$*(16.22+Ee*5.83+A()*2),W=[];for(let P=0;P<3+(ue+Ee)%4;P++)W.push([Ce,we,.62+.83*A()]),Ce+=.42+A()*.84,we+=A()*2.01-1.005;ge(W,!1,14.84)}for(let $ of[-1,1]){let ue=$<0,Ee=6.51*$,Ce=-.58*$,we=t(768,768,(H,ce,k)=>{H.translate(ce/2,k/2),H.fillStyle="#231613",H.fillRect(-384,-384,768,768),Nn(H,0,0,376,ue?"#d58438":"#a4aca1"),Nn(H,0,0,366,"#141719");for(let Y=0;Y<24;Y++)H.rotate(fn/12),Jt(H,"M-31 350 Q-8 325 31 358 Q-20 348 -31 350",ue?"#e5b465":"#ccd5be"),Nn(H,25,337,4,"#c6834e");if(Nn(H,0,0,324,"#b9793d"),Nn(H,0,0,319,"#42251b"),Nn(H,0,0,313,ue?"#9e3723":"#223947"),Nn(H,0,0,288,ue?"#f5a847":"#b6d4d7"),Nn(H,0,0,274,ue?"#aa4a23":"#4f696f"),Nn(H,0,0,262,ue?"#ef8932":"#ccdeda"),ue){let Y="#381d16";for(let pe of[-1,1]){H.save(),H.scale(pe,1),Jt(H,"M-33 8 C41 -106 133 31 226 -145 C213 -13 123 32 68 53 L20 85Z",Y);for(let S=0;S<3;S++)H.rotate(.135),Jt(H,"M15 12 C97 -10 171 -50 210 -113 Q165 -11 21 24","#d58944",6);Jt(H,"M74 62 Q134 37 198 -85 Q176 69 40 85",Y),H.restore()}Jt(H,"M-72 -73 C-80 -152 51 -160 121 -117 Q43 -115 35 -96 C12 -37 95 -12 43 73 L14 112 L6 195 L-44 166 L-22 112 C-135 -9 8 -66 -72 -73",Y),Jt(H,"M-55 -75 Q-163 -110 -122 -151 Q-128 -112 -55 -109 M-29 -89 Q-112 -152 -42 -205 Q-76 -165 5 -117",Y),Jt(H,"M-29 60 L-91 112 L-76 154 L-104 167 M25 68 L70 102 L66 144 L116 149 M-8 86 L-8 187 L17 203",Y,12),Nn(H,16,-104,10,"#ecb664"),Nn(H,18,-104,5,"#271512"),Jt(H,"M-28 18 C-11 -23 54 17 17 47 C-10 69 -28 18 7 26","#b25929",7)}else{Nn(H,-85,-53,245,"#162735");for(let Y=0;Y<26;Y++){let pe=A()*ah,S=187*A();Nn(H,S*oh(pe)-43,S*Vr(pe)-39,1+4*A(),"#e0d0a8")}qs(H,-88,36,-.55,.49,-1),qs(H,6,-81,-.24,.31,1),qs(H,-118,-122,.1,.23,-1)}for(let Y=0;Y<42e3;Y++)H.fillStyle=A()<.42?"#27141253":"#d794511f",H.fillRect(A()*768-384,A()*768-384,.8+5*A()**3,.8+6*A()**5)}),W=e(16637103,{map:we,emissiveMap:we,emissive:ue?16765314:11915999,emissiveIntensity:ue?.91:.69,metalness:.49},"gilt");p(n,u,Ee,N-.091,Ce,1.618,.174,1.618),p(o,d,Ee,N-.153,Ce,1.59,1.83,1.59),p(C,d,Ee,N-.183,Ce,1.408,.911,1.408);let P=new yo(1,96).rotateX(fn/2);p(W,P,Ee,N-.192,Ce,1.391,1,1.391);for(let H=0;H<28;H++){let ce=ah*H/28;p(C,h,Ee+1.495*Vr(ce),N-.18,Ce+1.495*oh(ce),.048,.062,.048)}}for(let[$,ue]of g)for(let[Ee,Ce]of ue){let we=new nn(Ee,$,Ce.length);Ce.forEach((W,P)=>we.setMatrixAt(P,W)),c.add(we)}}var Yr=[[0,3.45,6.25,8,6,7],[0,3.45,-6.25,8,6,7],[0,4.65,.12,5,6,7],[0,1.64,25.5,5,5,9],[0,1.64,-25.5,5,5,9],[0,2.45,-32,11,6,7],[0,1.6,15,6,6,7],[0,1.6,-15,6,6,7]];for(let i of[-1,1]){for(let e of[-28,-14,0,14,28])Yr.push([i*16.55,1.87,e,8.2,6,9.6]);for(let e of[-8.76,8.76])Yr.push([i*7.52,2.45,e,6,6,9])}function Xf(){return{chamberLocal:{value:null},localOrigin:{value:new j},localSpan:{value:new j(1,1,1)},localBlend:{value:0}}}var Jf=`
 uniform sampler2D chamberLocal;
 uniform vec3 localOrigin,localSpan;
 uniform float localBlend;
`,Kf=`
   if(localBlend>0. && roughnessFactor<.69){
      vec3 q=site-localOrigin;
      vec3 dist=abs(q/localSpan);
      float weight=localBlend*(1.-smoothstep(.62,1.,max(max(dist.x,dist.y),dist.z)));
      vec3 wall=sign(rayWorld)*localSpan;
      vec3 t=(wall-q)/(rayWorld+vec3(.000001));
      float reach=max(.0,min(t.x,min(t.y,t.z)));
      vec3 corrected=normalize(q+reach*rayWorld);
      vec3 local=textureCubeUV(chamberLocal,envMapRotation*corrected,roughnessFactor).rgb;
      radiance=mix(radiance,local*envMapIntensity,weight*(1.-smoothstep(.33,.69,roughnessFactor)));
   }
`;function qf(i,e,t){let n=new Map,s=new Or(e),r=new as(128,{type:rn}),o=new os(.055,64,r),a=i.getObjectByName("\u6C5F\u6D77\u955C\u9762"),A=i.getObjectByName("\u968F\u8EAB\u63D0\u706F"),c=t.reflections,l=-1,h=-1,d=0,u=navigator.maxTouchPoints>1?2:5;o.coordinateSystem=e.coordinateSystem,o.updateCoordinateSystem();function m(g){let f=Yr[g];h!==g&&(o.position.set(...f.slice(0,3)),o.updateMatrixWorld(),d=0,h=g);let p=e.getRenderTarget(),E=c.localBlend.value,C=A?.intensity;c.localBlend.value=0,A&&(A.intensity=0),a.visible=!1;try{e.setRenderTarget(r,d),e.render(i,o.children[d])}finally{e.setRenderTarget(p),A&&(A.intensity=C),a.visible=!0,c.localBlend.value=E}if(++d===6){if(n.size>=u){let B=n.keys().next().value;n.get(B).dispose(),n.delete(B)}n.set(g,s.fromCubemap(r.texture)),h=-1}}return g=>{let{x:f,z:p}=g.position,E=1.35,C=-1;if(t.settings.quality!=="fast")if(t.lamps.uniforms.liftLid.value)C=2;else for(let B=0;B<Yr.length;B++){if(B===2)continue;let M=Yr[B],b=((f-M[0])/M[3])**2+((p-M[2])/M[5])**2;b<E&&(E=b,C=B)}if(C!==l&&(c.localBlend.value=Math.max(0,c.localBlend.value-.14),c.localBlend.value===0&&(l=C,c.chamberLocal.value=null)),!(l===-1||l!==C)&&(n.has(C)||m(C),n.has(C))){let B=Yr[C];c.chamberLocal.value=n.get(C).texture,c.localOrigin.value.fromArray(B),c.localSpan.value.fromArray(B,3),c.localBlend.value=Math.min(.79,c.localBlend.value+.083)}}}function Zf(i){let n=new Ts(new Uint16Array([0]),1,1,1);n.type=rn,n.format=fs,n.needsUpdate=!0;let s=Array.from({length:84},()=>new gt),r=new Uint8Array(256*200*4),o=new Fn(r,256,200);o.needsUpdate=!0;let a={lampDepth:{value:n},fixtureIndex:{value:o},sources:{value:s},shadowDetail:{value:0},liftLid:{value:!1},fixtureTime:{value:0}},A=!1,c,l=i?.("lamps").then(u=>{let m=new Uint8Array(u),g=576*384*94;if(m.length!==2*g)throw Error("lamp depth dimensions");let f=new Uint16Array(u),p=m.slice(g);for(let E=g-1;E>=0;E--)f[E]=m[E]+p[E]*256;for(let E=0;E<94;E++){let C=0;for(let B=E*576*384,M=B+576*384;B<M;B++)f[B]=C=C+f[B]&65535}n.dispose(),n.source=new yi({data:f,width:576,height:384,depth:94}),n.needsUpdate=!0,A=!0}).catch(u=>console.warn("\u706F\u5F71\u91C7\u7528\u7B80\u5316\u6A21\u5F0F",u));function h(u,m){if(u.length!==s.length)throw Error("Rebuild the oil lamp index");c=m;let g=u.map(([p,E,C,B],M)=>{let b=B/2.75,T=b*b*(3.22+.42*Math.cos(M*13.45)+.39*Math.sin(M*8.39));return s[M].set(p,E,C,T),M}),f=new Float32Array(84);for(let p=0;p<200;p++)for(let E=0;E<128;E++){let C=8*(128*p+E),B=(E+.5)*50/128-25,M=(p+.5)*.4-40,b=0;for(let T of g){let L=s[T],_=(B-L.x)**2+(M-L.z)**2;if(f[T]=_,b===8&&_>=f[r[C+7]])continue;let w=Math.min(7,b);for(;w>0&&f[r[C+w-1]]>_;)r[C+w]=r[C+w-1],w--;r[C+w]=T,b++}}o.needsUpdate=!0}let d=typeof navigator<"u"&&navigator.maxTouchPoints>1;return{uniforms:a,set:h,ready:l,get active(){return A},update(u,m){a.liftLid.value=!!c&&!c.visible,a.fixtureTime.value=u,a.shadowDetail.value=A?m.quality==="fast"?1:m.quality==="fine"?3:d?1:2:0}}}var gc=`
 uniform highp sampler2DArray lampDepth;
 uniform highp sampler2D fixtureIndex;
 uniform vec4 sources[84];
 uniform int shadowDetail;
 uniform bool liftLid;
 uniform float fixtureTime;

 // Slope-aware receiver-plane comparison. Estimate penumbra width from
 // separation between the blocker and this receiver, in light space.
 float fixtureMask(vec3 ray,vec3 N,int id,float distanceToEye){
   if(shadowDetail==0)return smoothstep(-.37,-.16,-ray.y/length(ray));
   if(liftLid&&id>=66&&id<76)id+=18;
   vec3 b=-ray+N*(.002+.0022*length(ray));
   vec3 a=abs(b);
   int axis=a.x>a.y&&a.x>a.z?0:a.y>a.z?1:2;
   vec3 p=axis==0?b.yzx:axis==1?b.zxy:b;
   vec3 n=axis==0?N.yzx:axis==1?N.zxy:N;
   float z=abs(p.z);
   vec2 r=p.xy/max(.001,z);
   ivec3 tile=ivec3(192*axis,p.z<0.?192:0,id);
   vec2 uv=(r+1.)*96.;
   float slope=dot(n,p);
   vec2 grad=-n.xy*z*z/((slope>0.?1.:-1.)*max(.24*z,abs(slope))*96.);
   float depth=z-.0018-.0023*z;
   ivec2 pixel=clamp(ivec2(uv),ivec2(0),ivec2(191));
   float occ=texelFetch(lampDepth,tile+ivec3(pixel,0),0).r;
   float root=depth+dot(grad,vec2(pixel)+.5-uv);
   float clear=step(root,occ);
   if(shadowDetail==1||distanceToEye>20.)return clear;
   // Integrate a small disk on a light-facing plane; never cross atlas tiles.
   float blockers=1.-clear,sum=blockers*occ;
   vec2 k=vec2(.97,.21);
   const mat2 spin=mat2(-.73737,-.67549,.67549,-.73737);
   for(int i=0;i<4;i++){
     ivec2 m=clamp(ivec2(uv+2.1*k),ivec2(0),ivec2(191));
     float v=texelFetch(lampDepth,tile+ivec3(m,0),0).r;
     float blocked=step(v,depth+dot(grad,vec2(m)+.5-uv)-.008);
     blockers+=blocked;sum+=v*blocked;k=spin*k;
   }
   if(blockers<.5)return 1.;
   float blocker=max(.08,sum/blockers);
   float radius=clamp(2.83*(z-blocker)/max(.001,blocker*z),1.,5.);
   if(blockers>4.5&&radius<2.15)return 0.;
   int taps=shadowDetail==3?13:7;
   for(int i=0;i<13;i++){
     if(i>=taps)break;
     float d=sqrt((float(i)+.4)/float(taps));
     ivec2 m=clamp(ivec2(uv+radius*d*k),ivec2(0),ivec2(191));
     float v=texelFetch(lampDepth,tile+ivec3(m,0),0).r;
     clear+=step(depth+dot(grad,vec2(m)+.5-uv),v);k=spin*k;
   }
   return clear/(1.+float(taps));
 }
 vec3 fixtureLight(vec3 site,vec3 N,vec3 geometric,vec3 eye,vec3 albedo,vec3 spec,float rough){
   if(site.y>11.)return vec3(0.);
   ivec2 cell=clamp(ivec2((site.xz+vec2(25.,40.))*vec2(2.56,2.5)),ivec2(0),ivec2(127,199));
   cell.x*=2;
   ivec4 nearby=ivec4(texelFetch(fixtureIndex,cell,0)*255.+.5);
   ivec4 other=ivec4(texelFetch(fixtureIndex,cell+ivec2(1,0),0)*255.+.5);
   vec3 total=vec3(0.);
   float viewDistance=length(site-cameraPosition);
   float alpha=rough*rough;
   float nv=max(.04,dot(N,eye));
   for(int i=0;i<8;i++){
      int id=i<4?nearby[i]:other[i-4];
      vec4 source=sources[id];
      vec3 ray=source.xyz-site;
      float d2=dot(ray,ray);
      if(d2>63.5)continue;
      vec3 L=normalize(mat3(viewMatrix)*ray);
      float nl=max(0.,dot(N,L));
      float phase=dot(source.xz,vec2(6.21,15.77));
      float flame=1.+.047*sin(fixtureTime*9.54+phase)+.028*sin(fixtureTime*4.7+phase);
      float power=source.w*flame*(1.-smoothstep(16.,63.5,d2));
      vec3 radiance=vec3(1.,.492+.014*sin(phase),.186)*power/(.18+d2);
      if(nl>.001&&dot(geometric,ray)>-.012){
        float mask=fixtureMask(ray,geometric,id,viewDistance);
        vec3 halfDir=normalize(L+eye);
        float nh=max(0.,dot(halfDir,N));
        float area=clamp(alpha+.039/(.16+d2),.077,1.);
        float denom=nh*nh*(area*area-1.)+1.;
        float visibility=.5/max(.07,mix(2.*nl*nv,nl+nv,area));
        float fresnel=pow(clamp(1.-dot(halfDir,L),0.,1.),5.);
        vec3 F=mix(spec,vec3(1.),fresnel);
        vec3 reflection=F*(area*area*visibility/(denom*denom));
        total+=mask*nl*radiance*(albedo+.56*reflection);
      }
      // Allow a soft contribution from the bowl interior near the wick.
      total+=albedo*radiance*.014*(1.-smoothstep(.09,2.1,d2));
   }
   return total;
 }
`,jf=`
 vec3 solidN=inverseTransformDirection(nonPerturbedNormal,viewMatrix);
 outgoingLight+=fixtureLight(site,normal,solidN,geometryViewDir,material.diffuseColor,material.specularColor,roughnessFactor);
`;function $f(i){let e=Zf(i),t=new Ds(new Uint8Array([0,0,0,255]),1,1,1);t.needsUpdate=!0;let n={value:t},s={value:0},r={value:0},o={ev:0,lantern:!1,bounce:!0,air:!0,reflection:!0,quality:"auto"},a=!1,A=null,c=i?.("irradiance").then(l=>{if(l.byteLength<4300800)throw new Error("Unexpected irradiance dimensions");A=new Uint8Array(l,4300800);let d=new Ds(new Uint8Array(l,0,4300800),64,168,100);d.minFilter=d.magFilter=Wt,d.needsUpdate=!0,n.value=d,t.dispose(),a=!0,s.value=o.bounce?1:0}).catch(l=>console.warn("\u95F4\u63A5\u5149\u6570\u636E\u6682\u4E0D\u53EF\u7528",l));return{takeDetail(){let l=A;return A=null,l},reflections:Xf(),grid:n,strength:s,settings:o,time:r,lamps:e,ready:Promise.all([c,e.ready]),hdr:{value:!1},get active(){return a},update(l){e.update(l,o),r.value=l,s.value=a&&o.bounce?1:0}}}var Wr=Jf+`
 uniform highp sampler3D roomField;
 uniform float bounce;
 vec3 fieldPos(vec3 P){
    vec3 bounds=vec3(.5/64.,.5/24.,.5/100.);
    // Inverse of y=18*t*(.45+.55*t) in the irradiance bake.
    float h=(sqrt(.2025+2.2*max(0.,P.y+.025)/18.)-.45)/1.1;
    vec3 q=clamp(vec3(P.x/50.+.5,h,P.z/80.+.5),bounds,1.-bounds);
    q.y/=7.;
    return q;
 }
 vec4 ambientCube(vec3 p,vec3 n){
    vec3 f=(vec3(.0,2.,4.)+step(vec3(.0),n))*(1./7.);
    vec4 a=texture(roomField,p+vec3(0.,f.x,0.));
    vec4 b=texture(roomField,p+vec3(0.,f.y,0.));
    vec4 c=texture(roomField,p+vec3(0.,f.z,0.));
    // Decode the three directional lobes before integrating them.
    a.rgb*=a.rgb;b.rgb*=b.rgb;c.rgb*=c.rgb;
    vec4 result=a*n.x*n.x+b*n.y*n.y+c*n.z*n.z;
    return result;
 }`,ed=`
 vec3 worldN=inverseTransformDirection(normal,viewMatrix);
 vec3 samplePos=fieldPos(site+basisN*vec3(.279,.16,.279));
 vec3 gatherNormal=worldN;
 float openFraction=1.;
 #ifdef LOCAL_APERTURE
    gatherNormal=normalize(worldN+.69*aperture.xyz);
    openFraction=1.-.82*aperture.w;
 #endif
 vec4 bounced=ambientCube(samplePos,gatherNormal);
 bounced.rgb*=openFraction;
 float localAO=mix(1.,openFraction*smoothstep(.09,.96,bounced.w),bounce);
 // Receive coloured light from the facing hemisphere, including the underside
 // of beams, where the indirect component is normally the most apparent.
 irradiance*=mix(1.,.16+.39*localAO,bounce);
 irradiance+=bounce*PI*bounced.rgb*vec3(1.83,2.04,2.23);
 #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
   iblIrradiance*=mix(1.,.12+.16*localAO,bounce);
   vec3 rayWorld=normalize(mix(reflect(normalize(site-cameraPosition),worldN),worldN,roughnessFactor*roughnessFactor));
   ${Kf}
   vec4 localSpec=ambientCube(samplePos,rayWorld);
   float blend=smoothstep(.16,.74,roughnessFactor);
   radiance=mix(radiance,(radiance*(1.-.6*blend)+localSpec.rgb*(.65+blend))*openFraction,bounce);
 #endif
 reflectedLight.directDiffuse*=.43+.57*localAO;
 reflectedLight.directSpecular*=.67+.33*localAO;
`,td=`
   vec3 edge=mix(vec3(-24.5,.0,-39.5),vec3(24.5,17.5,39.5),step(vec3(0.),reflectVec));
   vec3 reach=(edge-site)/(reflectVec+vec3(.00001));
   float travel=max(0.,min(min(reach.x,reach.y),reach.z));
   vec3 hit=site+travel*reflectVec-vec3(0.,4.93,5.4);
   reflectVec=normalize(mix(reflectVec,normalize(hit),.89));
`;var jo=class i extends lt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ft;let n=this,s=t.color!==void 0?new We(t.color):new We(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,A=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,l=new Rn,h=new j,d=new j,u=new j,m=new At,g=new j(0,0,-1),f=new gt,p=new j,E=new j,C=new gt,B=new At,M=this.camera,b=new hn(r,o,{samples:c,type:rn}),T=new Pt({name:A.name!==void 0?A.name:"unspecified",uniforms:sc.clone(A.uniforms),fragmentShader:A.fragmentShader,vertexShader:A.vertexShader});T.uniforms.tDiffuse.value=b.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=B,this.material=T,this.onBeforeRender=function(L,_,w){if(d.setFromMatrixPosition(n.matrixWorld),u.setFromMatrixPosition(w.matrixWorld),m.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(m),p.subVectors(d,u),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(d),m.extractRotation(w.matrixWorld),g.set(0,0,-1),g.applyMatrix4(m),g.add(u),E.subVectors(d,g),E.reflect(h).negate(),E.add(d),M.position.copy(p),M.up.set(0,1,0),M.up.applyMatrix4(m),M.up.reflect(h),M.lookAt(E),M.far=w.far,M.updateMatrixWorld(),M.projectionMatrix.copy(w.projectionMatrix),B.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),B.multiply(M.projectionMatrix),B.multiply(M.matrixWorldInverse),B.multiply(n.matrixWorld),l.setFromNormalAndCoplanarPoint(h,d),l.applyMatrix4(M.matrixWorldInverse),f.set(l.normal.x,l.normal.y,l.normal.z,l.constant);let X=M.projectionMatrix;C.x=(Math.sign(f.x)+X.elements[8])/X.elements[0],C.y=(Math.sign(f.y)+X.elements[9])/X.elements[5],C.z=-1,C.w=(1+X.elements[10])/X.elements[14],f.multiplyScalar(2/f.dot(C)),X.elements[2]=f.x,X.elements[6]=f.y,X.elements[10]=f.z+1-a,X.elements[14]=f.w,n.visible=!1;let N=L.getRenderTarget(),F=L.xr.enabled,J=L.shadowMap.autoUpdate;L.xr.enabled=!1,L.shadowMap.autoUpdate=!1,L.setRenderTarget(b),L.state.buffers.depth.setMask(!0),L.autoClear===!1&&L.clear(),L.render(_,M),L.xr.enabled=F,L.shadowMap.autoUpdate=J,L.setRenderTarget(N);let te=w.viewport;te!==void 0&&L.state.viewport(te),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()}}};jo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Zs=.454,{abs:Tt,cos:nd,sin:Xr,floor:mc,max:js,min:Kn,sqrt:d2}=Math,ch=i=>Kn(1,js(0,i)),lh=i=>i*i*(3-2*i),yn=(i,e,t)=>lh(ch((t-i)/(e-i))),Jr=(i,e,t)=>i+(e-i)*t,Ah=[-1,1];function id(i){return Kn(.675,.64+js(0,i-2.24)*.029,.155+js(0,12.07-i)*.307)}function p2(){let i=92774,e=Float32Array.from({length:65536},()=>(i=Math.imul(i,1664525)+1013904223>>>0)/2147483648-1);return function(n,s){let r=mc(n),o=mc(s),a=lh(n-r),A=lh(s-o),c=r&255,l=r+1&255,h=(o&255)<<8,d=(o+1&255)<<8;return Jr(Jr(e[c+h],e[l+h],a),Jr(e[c+d],e[l+d],a),A)}}function g2(i){let t=new Uint8Array(1048576);for(let s=0;s<512*512;s++){let r=s%512*.5,o=mc(s/512)*.5,a=i(r,o),A=i(r*2,o*2),c=i(r*3,o*3),l=i(r*5+2*a,o*6+1.2*A);t[s*4]=127+126*(.52*a+.21*A+.18*c+.09*l),t[s*4+1]=127+127*l,t[s*4+2]=127+127*a,t[s*4+3]=127+127*A}let n=new Fn(t,512,512);return n.wrapS=n.wrapT=Cn,n.minFilter=Ln,n.magFilter=Wt,n.generateMipmaps=!0,n.needsUpdate=!0,n}function m2(i,e){let t=new wn({vertexColors:!0,roughness:.77,metalness:.13});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,e.lamps.uniforms,{roomField:e.grid,bounce:e.strength}),n.uniforms.grit={value:i},n.vertexShader=`varying vec3 relPos,relNormal;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       relPos=position;
       relNormal=normal;
       #ifdef USE_INSTANCING
         relPos=(instanceMatrix*vec4(position,1.)).xyz;
         relNormal=normalize(mat3(instanceMatrix)*normal);
       #endif
     `),n.fragmentShader=gc+Wr+`uniform sampler2D grit; varying vec3 relPos,relNormal;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
       vec3 solidN=inverseTransformDirection(nonPerturbedNormal,viewMatrix);
       vec3 light=fixtureLight(U,normal,solidN,geometryViewDir,material.diffuseColor,material.specularColor,roughnessFactor);
       vec4 rockLight=ambientCube(fieldPos(U+solidN*.18),inverseTransformDirection(normal,viewMatrix));
       outgoingLight*=mix(1.,.49+.34*rockLight.w,bounce);
       vec3 fill=mix(vec3(.108,.072,.051),rockLight.rgb*vec3(1.95,2.12,2.24),bounce);
       outgoingLight+=light*1.14+diffuseColor.rgb*fill;
       // Fine ochre mineral veins and glints on exposed facets.
       float rim=pow(max(0.,1.-max(0.,dot(normal,geometryViewDir))),3.);
       float mica=min(1.,length(light))*flake;
       outgoingLight+=vec3(.98,.61,.227)*(.172*breccia*max(0.,A.g)+mica*.55);
       outgoingLight+=vec3(.039,.057,.059)*rim*max(.0,normal.y+.23);
       outgoingLight*=1.-.12*cut;
       #include <opaque_fragment>
     `)},t}function E2(){return{name:"Liquid silver",uniforms:{tDiffuse:{value:null},textureMatrix:{value:null},color:{value:null},clock:{value:0},micro:{value:null},reflectedDepth:{value:null},mirrorClip:{value:new At}},vertexShader:`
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
    uniform sampler2D tDiffuse,micro,reflectedDepth;
    uniform mat4 mirrorClip;
    uniform float clock;
    varying vec3 positionWorld;
    varying float depth;
    varying vec2 grad;
    varying vec4 projected;
    // An outgoing train of capillary waves dies off around each inlet.
    vec2 wake(vec2 offset,float tick){
      float r=max(.005,length(offset));
      float phase=r*25.-tick*5.4+offset.x*offset.y*2.3;
      float d=fract(phase*.026+.5)-.5;
      float pulse=(.13+.87*exp(-d*d*37.))*(1.-smoothstep(.13,1.04,r));
      pulse*=1.-smoothstep(.035,.17,fwidth(r));
      return offset/r*pulse*(.073*cos(phase)+.018*cos(phase*2.));
    }
    // The small flames are subpixel in the planar capture. Integrate their
    // specular lobes analytically against the moving surface normals.
    vec3 wick(vec3 light,vec3 R){
      vec3 delta=light-positionWorld;
      float dist2=dot(delta,delta);
      float mismatch=max(0.,1.-dot(normalize(delta),R));
      float spec=1./(1.+mismatch*574.);
      return vec3(1.,.59,.251)*(spec*spec*4.1+.38*spec)/(.87+.039*dist2);
    }
    // Reflector uses the river itself as an oblique near plane. At its
    // surface clip.z == -clip.w, so a displacement along the outgoing ray
    // projects to a UV offset proportional to the *stored* depth. Rocks
    // touching the meniscus barely move, unlike the distant ceiling.
    vec2 bounded(vec2 uv,vec2 delta){
      vec2 span=max(vec2(.00001),mix(uv,1.-uv,step(0.,delta))-.003);
      vec2 ratio=abs(delta)/span;
      float s=max(ratio.x,ratio.y);
      return uv+delta*inversesqrt(1.+s*s);
    }
    vec2 reflectionUV(vec2 uv,vec3 R,float edge,out float range){
      vec4 ray=mirrorClip*vec4(R,0.);
      vec2 tangent=(ray.xy+(1.-2.*uv)*ray.w)/max(.15,ray.w+ray.z);
      float d=texture2D(reflectedDepth,uv).r;
      // Compress very steep wave slopes before tracing across a silhouette.
      vec2 stepUV=tangent*inversesqrt(1.+dot(tangent,tangent)*d*d*134.);
      stepUV*=mix(.78,.24,edge)*smoothstep(.01,.17,R.y);
      vec2 aim=bounded(uv,stepUV*d);
      float hit=texture2D(reflectedDepth,aim).r;
      // A foreground ridge can intercept the perturbed ray before its
      // initial depth estimate. One extra lookup resolves the shorter path.
      float closer=min(d,hit);
      vec2 nearUV=bounded(uv,stepUV*closer);
      float mid=texture2D(reflectedDepth,nearUV).r;
      float finalDepth=mix(closer,d,smoothstep(.02,.18,mid-closer)*.34);
      range=projected.w*2.*finalDepth/max(.01,ray.w+ray.z-2.*finalDepth*ray.w);
      return bounded(uv,stepUV*finalDepth);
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
      vec2 slope=.083*a+.033*b;
      slope+=wake(vec2(abs(p.x)-(dir>0.?7.38:5.63),p.y*dir-11.84)+.082*a,t);
      slope+=wake(vec2(abs(p.x)-8.89,p.y*dir+2.85),t+8.);
      slope+=wake(vec2(abs(p.x)-(dir>0.?7.27:5.65),p.y*dir+13.74),t+2.);
      slope+=.015*vec2(.51,-1.)*sin(12.1*p.y-3.12*p.x+2.11*clock*dir+4.2*a.x);
      slope+=.011*vec2(1.,.6)*sin(21.*p.y+16.*p.x-2.3*clock+2.85*b.y);
      // Mercury beads away from stone: a convex meniscus turns the
      // reflected ceiling into a narrow, moving roll of light.
      slope*=1.-.76*edge;
      slope-=inward*edge*.69;
      vec3 N=normalize(vec3(slope.x,1.,slope.y));
      vec3 R=reflect(-E,N);
      float travel;
      vec2 st=reflectionUV(uv,R,edge,travel);
      vec3 refl=texture2D(tDiffuse,st).rgb;
      vec2 blur=mix(.28,1.03,smoothstep(.0,4.,travel))/vec2(textureSize(tDiffuse,0));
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
      vec3 soft=vec3(1.,.944,.868)*(.126*sheen+.016*glint+.71*sheen*glint);
      soft+=vec3(.84,.94,1.)*.117/(1.+370.*pow(abs(up-.82),2.));
      float under=1.-smoothstep(.78,1.62,abs(abs(p.y)-8.76));
      float openSky=smoothstep(.24,2.4,travel)*(1.-under*.92);
      float grazing=pow(1.-clamp(dot(E,N),0.,1.),5.);
      vec3 lit=refl*mix(vec3(.91,.886,.862),vec3(.994),grazing);
      lit+=(soft+lamp)*openSky+vec3(.017,.018,.019);
      // In the narrow rolled edge the reflection turns down into rock.
      // Preserve a glint on the shoulder, then occlude the actual seam.
      lit*=1.-.52*smoothstep(.32,.92,edge);
      lit+=vec3(.09,.084,.075)*edge*(1.-edge)*smoothstep(.0,.34,R.y);
      gl_FragColor=vec4(lit,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}}function sd(i,{box:e,ash:t,gold:n,black:s,field:r}){let o=innerWidth<840,a=p2(),A=g2(a),c=m2(A,r),l=[],h=[],d=[],u=[],m=[],g=[],f=new xt,p=939150,E=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296;function C(ne){let se=o?88:128,re=o?366:536,ge=se+1,$=ge*(re+1),ue=new Xt(1,1,se,re),Ee=ue.attributes.position,Ce=new Float32Array($*3),we=new Float32Array($),W=h.length;for(let O=0;O<=re;O++){let q=42*(O/re-.5),Q=2.94+3.31*(1-yn(7,10,Tt(q))),R=11.65-Q,ee=Kn(Tt(q+17.7),Tt(q+14.6),Tt(q-13.41),Tt(q-18.15)),ae=.49+.143*Xr(.53*q+ne*1.4)+.089*nd(.778*q+ne*.64)+.062*a(q*.88,23*ne),de=yn(-.2,.93,a(q*.257,12*ne));for(let Ie=0;Ie<=se;Ie++){let Ue=Ie+O*ge,G=Ie/se,v=Q+G*R,D=v*ne,K=a(D*.68,q*.68),le=a(D*1.78,q*1.78),I=a(D*4.81,q*4.81),Ae=a(D*10.5,q*10.5),fe=K*.24+le*.13+I*.059+Ae*.018,he=Tt((G-ae)*R+fe)-(.087+de*.088)*R,oe=Tt(q-14.6*ne+.96*Xr(.88*D)+.41*Xr(1.74*D)+fe)-.33,Be=Tt(q+4.1*ne+Xr(1.42*v)+.4*(v-8)+fe)-.29,Se=Tt(q+15.6*ne+1.32*nd(1.04*v)+fe)-.43,me=Kn(he,oe,Be,Se),ye=D*.83+q*.48+.44*K+.12*le,xe=.6+.21*Xr(1.64*ye)+.26*a(D*.43,q*.49),Z=.35+.45*Kn(1,Tt(Xr(3.07*ye+.35*a(D,q)*ne)))+.2*Tt(a(6.82*D+q*2.3,q*1.17)),be=js(0,1-Tt(v-Q-R*(G<ae?.205:.817)-K*.51-le*.24)*.58),De=yn(0,1.31,me),Ne=(.36+be*.73)*(.32+xe)*(.29+.82*Z),Le=.451+.2*Kn(.57,me)+De*Ne;Le+=yn(0,.45,me)*(.094*le+.059*I+.031*Ae);let Pe=(Le+.16*D+.09*q+.14*K+.036*I)/.154,Ve=Pe-mc(Pe);Le+=yn(.02,.33,me)*(.053+.036*K)*(yn(.32,.47,Ve)-Ve);let V=yn(0,.85,Kn(G*R,(1-G)*R,21-Tt(q)));Le=Jr(.497,Le,V);let ie=d2((v-3.54)**2+ee**2);Le=Jr(.472,Le,yn(.66,1.72,ie));let _e=Kn(v-4.1,10.2-v),Oe=Tt(Tt(q)-8.76);Le=js(Le,.537-.245*yn(1.55,2.24,Oe)-.27*yn(-.15,.33,_e)),Le=Jr(.081+.27*yn(-.33,.3,_e),Le,yn(.974,1.47,Oe));let Qe=V*yn(1.76,2.23,Oe),ke=D+Qe*R*.215/se*a(D*37,q*19),He=q+Qe*42*.215/re*a(D*32,q*41);Ee.setXYZ(Ue,ke,Le,He),we[Ue]=Le,l.push(ke,-He,0),h.push(Zs-Le)}}let P=ue.index.array;for(let O=0;O<P.length;O+=6)Tt(we[P[O]]-we[P[O+4]])<Tt(we[P[O+1]]-we[P[O+2]])&&(P[O+2]=P[O+4],P[O+3]=P[O]);if(ne<0)for(let O=0;O<P.length;O+=3){let q=P[O];P[O]=P[O+2],P[O+2]=q}for(let O=0;O<P.length;O+=3){let q=P[O],Q=P[O+1],R=P[O+2];Kn(we[q],we[Q],we[R])<Zs&&u.push(q+W,Q+W,R+W)}ue.computeVertexNormals();let H=new We,ce=new We(4349787),k=new We(6839886),Y=new We(8086090),pe=new We(11312503);for(let O=0;O<=re;O++)for(let q=0;q<=se;q++){let Q=q+O*ge,R=Ee.getX(Q),ee=Ee.getZ(Q),ae=we[Q],de=1-ue.attributes.normal.getY(Q);d.push(ue.attributes.normal.getX(Q),ue.attributes.normal.getZ(Q));let Ie=0;for(let le of[2,6,15]){let I=we[Q-q+js(0,q-le)]+we[Q-q+Kn(se,q+le)]+we[ge*Kn(re,O+le)+q]+we[ge*js(0,O-le)+q]-4*ae;Ie+=ch(I/(le*.26))}let Ue=.16*a(R*1.38,ee*1.38)+.073*a(R*6,ee*6);if(H.copy(ce).lerp(k,ch(.01+Ue*1.88+de*1.36)).lerp(pe,yn(1.18,1.97,ae+Ue)).lerp(Y,1-yn(.44,.604,ae+Ue*.35)),H.multiplyScalar((1-.214*Ie)*(.96+1.14*Ue)*(.29+.71*yn(.61,1.56,Tt(Tt(ee)-8.76)))),H.toArray(Ce,3*Q),O<4||q<4||O>re-4||q>se-4||Tt(Tt(ee)-8.76)<1.24||Tt(R)<4.26&&Kn(Tt(ee+17.7),Tt(ee+14.6),Tt(ee-13.41),Tt(ee-18.15))<.8)continue;let G=ae>=Zs&&ae<Zs+.047,v=a(R*2.65,ee*2.55);if(G&&v>.08&&E()<(o?.107:.091)){let le=.006+.038*E()**2,I=E()<.63?1:3;for(let Ae=0;Ae<I;Ae++){let fe=le/(1+Ae*.74);g.push([R+le*Ae*1.13,ae+fe*.39,ee-le*Ae*1.18,fe])}}if(ae<Zs-.025||v<-.31)continue;let D=G?.15:de>.24?.059:.018;if(E()>D*(o?1.13:1)*(.52+v))continue;let K=(G?.021:.034)+(G?.087:.154)*E()**1.81;f.position.set(R,ae-K*.24,ee),f.rotation.set(.045+.19*E(),-.74+1.2*E(),-.12+.34*E()),f.scale.set(K*(1+E()*.26),(.41+E()*.46)*K,K*(.7+.68*E())),f.updateMatrix(),m.push([f.matrix.clone(),H.clone().multiplyScalar(.73+1.01*E())])}ue.setAttribute("color",new ct(Ce,3));let S=new lt(ue,c);S.receiveShadow=!0,S.castShadow=!0,S.name="\u5C71\u5DDD\u6D6E\u96D5",i.add(S);for(let O of Ah){e(s,ne*7.29,.183,O*15.45,8.88,.366,11.1),e(s,ne*9.01,.046,O*8.76,5.44,.092,2.82),e(s,ne*4.54,.038,O*9.56,3.32,.076,2.87),e(s,ne*7.29,.38,O*21,8.9,.32,.17),e(n,ne*7.29,.483,O*21.09,8.9,.026,.021),e(s,ne*2.937,.345,O*15.47,.16,.357,11.09),e(n,ne*2.85,.44,O*15.47,.019,.029,11.11);for(let q=0;q<26;q++){let Q=2.334+q*.383,R=id(Q);q===0&&e(s,ne*Q,R*.5-.11,O*8.76,.372,R-.21,1.88),e(t,ne*Q,R-.116,O*8.76,.379,.232,1.905);for(let ee of Ah)e(s,ne*Q,R-.146,O*8.76+ee*.951,.384,.275,.086),e(n,ne*Q,R-.045,O*8.76+ee*.997,.374,.018,.015),e(n,ne*Q,R+.002,O*8.76+ee*.796,.035,.012,.035,.785)}}e(s,ne*9.04,.19,0,5.48,.38,15.46);for(let[O,q]of[[0,15.46],[15.395,11.21],[-15.395,11.21]])e(s,ne*11.65,.266,O,.16,.501,q),e(n,ne*11.738,.448,O,.026,.031,q);e(s,ne*6.25,.338,0,.14,.353,15.47),e(n,ne*6.17,.448,0,.028,.031,15.46)}for(let ne of Ah)C(ne);let B=new Us(1),M=B.attributes.position;for(let ne=0;ne<M.count;ne++){let se=M.getX(ne),re=M.getY(ne),ge=M.getZ(ne);M.setXYZ(ne,se+.21*re,Kn(.52-.15*ge,.19*se+re)+.21*ge,ge+.13*se-.11*re)}B.computeVertexNormals(),B.setAttribute("color",new ct(new Float32Array(3*M.count).fill(1),3));let b=new nn(B,c,m.length);m.forEach(([ne,se],re)=>{b.setMatrixAt(re,ne),b.setColorAt(re,se)}),b.name="\u77F3\u5C51",b.receiveShadow=!0,i.add(b);let T=new wn({color:16777215,roughness:.084,metalness:.97,envMapIntensity:2.4});T.onBeforeCompile=ne=>{ne.fragmentShader=ne.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 r=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);
     float lobe=max(0.,dot(r,normalize(vec3(-.21,.85,.43))));
     outgoingLight*=.47+.4*smoothstep(-.44,.16,r.y);
     outgoingLight+=vec3(.28,.289,.291)*smoothstep(.26,.64,r.y);
     outgoingLight+=vec3(2.8,2.14,1.38)*pow(lobe,15.);
     outgoingLight+=vec3(.096,.083,.070)/(1.+80.*r.y*r.y);
     #include <opaque_fragment>
   `)};let L=new nn(new St(1,o?8:10,o?5:7),T,g.length);g.forEach(([ne,se,re,ge],$)=>{f.position.set(ne,se,re),f.rotation.set(0,E()*3.14,0),f.scale.set(1.21*ge,.89*ge,ge),f.updateMatrix(),L.setMatrixAt($,f.matrix)}),L.name="\u6C5E\u73E0",i.add(L);let _=new tt;_.setAttribute("position",new qe(l,3)),_.setAttribute("bank",new qe(d,2)),_.setAttribute("depthBed",new qe(h,1)),_.setIndex(u);let w=new jo(_,{textureWidth:o?400:768,textureHeight:o?448:480,multisample:0,shader:E2()});w.rotation.x=-Math.PI/2,w.position.y=Zs,w.name="\u6C5F\u6D77\u955C\u9762";let U=w.material.uniforms,X=w.getRenderTarget();X.depthTexture=new Hi(X.width,X.height,si),U.reflectedDepth.value=X.depthTexture,U.micro.value=A;let N=!0,F=w.onBeforeRender,J=new At,te=new At;return w.onBeforeRender=function(ne,se,re,...ge){if(se.overrideMaterial||!re.isPerspectiveCamera||re.position.y<Zs||re.isCubeCamera)return;let $=re.userData.restProjection||re.projectionMatrix;!N&&re.matrixWorld.equals(J)&&$.equals(te)||(ne.extensions.has("EXT_color_buffer_float")||(w.getRenderTarget().texture.type=Jn),J.copy(re.matrixWorld),te.copy($),F.call(this,ne,se,re,...ge),U.mirrorClip.value.multiplyMatrices(w.camera.projectionMatrix,w.camera.matrixWorldInverse),N=!1)},i.add(w),{bridge:id,update(ne){U.clock.value=ne},invalidate(){N=!0}}}function Ec(i,e,t,n){let s=i.createLinearGradient(0,0,0,t);s.addColorStop(0,"#140d0a"),s.addColorStop(.24,n),s.addColorStop(.78,n),s.addColorStop(1,"#100a08"),i.fillStyle=s,i.fillRect(0,0,e,t)}function Bc(i,e,t){let n=76027,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<7800;a++)i.fillStyle=a%2?"rgba(5,2,2,.031)":"rgba(241,185,112,.025)",i.fillRect(s()*e,s()*t,6+s()**4*e*.45,.53+s()**3*2.3);let r=i.getImageData(0,0,e,t),o=r.data;for(let a=0;a<t;a++)for(let A=0;A<e;A++){let c=4*(a*e+A),l=(s()+s()-.92)*13,h=Math.min(A,e-A,a,t-a),d=.63+.37*Math.min(1,h/(t*.115)),u=s()<(h<5?.17:.006)?s()*.77:1;for(let m=c;m<c+3;m++)o[m]=o[m]*d*u+l}i.putImageData(r,0,0)}function B2(i,e,t){Ec(i,e,t,"#241719"),i.save(),i.scale(e/1800,t/648);let n="#903825",s="#ba895b",r="#bd4528",o="#617469",a="#211616",A=(h,d,u=0)=>{let m=new Path2D(h);i.fillStyle=d,i.strokeStyle=d,u?(i.lineWidth=u,i.stroke(m)):i.fill(m)};function c(h,d,u){for(let[m,g]of[[a,u+10],[s,u+4],[a,u],[d,u-5],[a,1.5]])A(h,m,g)}function l(h,d,u,m=1){i.save(),i.translate(h,d),i.scale(u*m,u),c("M-94,48 C-29,43 -31,-79 40,-46 C106,-12 16,62 1,3 C-7,-33 42,-24 29,-3 C20,10 15,-1 19,-7",n,15),A("M-99 45 Q-53 47 -35 -41 Q-52 -8 -109 12 Q-35 -6 -99 45",r),A("M-79 31 Q-52 10 -44 -20",s,2),A("M-76 43 Q-24 20 -19 -15 Q-32 51 -76 43",o),i.restore()}for(let h of[1,-1]){i.save(),i.translate(900,324),i.scale(h,1);for(let d=-1;d<=1;d++){i.save(),i.translate(407,d*184),i.scale(1,d===0?1:.7);for(let u=-2;u<=2;u++)i.save(),i.translate(163*u,0),i.scale(1,u%2?-1:1),A("M-81 0 Q-35 -105 0 -3 Q40 97 81 0",n,6),A("M-83 8 Q-35 -95 0 3 Q40 107 84 8","#995a36",2),i.restore();i.restore()}c("M137 69 C267 181 218 -197 421 -151 C599 -108 566 237 738 133 C814 73 728 -14 677 53 C665 130 763 98 714 65",n,37),c("M132 -96 C342 -284 306 242 534 148 C699 78 676 -224 783 -140 C821 -109 755 -62 751 -103",o,26),c("M323 -102 C308 102 526 124 508 -47 C468 -214 305 16 436 -5 C492 -24 425 -90 419 -46",r,24);for(let d=0;d<4;d++){let u=150-21*d,m=334+9*d;A("M"+m+" "+u+" Q"+(m-41)+" "+(u+37)+" 148 211 Q292 161 "+m+" "+(u-16),d%2?n:s)}l(665,-109,1,-1),l(342,164,.67),l(811,20,.76,-1),l(523,-159,.73),l(534,174,.72,-1),l(295,-141,.76,-1);for(let d=0;d<11;d++)for(let u of[1,-1])i.save(),i.translate(36+d*79,260*u),i.scale(1,u),A("M-40 -22 H18 V7 H-4 V-5 H8 M40 22 H-20 V-6 H-11 V13 H14",s,4),A("M-40 -30 H29 V14 H40",r,6),i.restore();i.restore()}for(let h of[16,29,96,105,543,552,619,632])i.fillStyle=h===96||h===552?r:s,i.fillRect(0,h,1800,4);for(let h of[1,-1]){i.save(),i.translate(h>0?51:1749,324),i.scale(h*.47,.48);for(let d of[-318,-106,106,318])l(0,d,.99);i.restore()}i.restore(),Bc(i,e,t)}function x2(i,e,t){Ec(i,e,t,"#281e1a"),i.save(),i.scale(e/1600,t/884);function n(r,o,a="#cc9e64",A=2){let c=new Path2D(r);o&&(i.fillStyle=o,i.fill(c)),i.strokeStyle=a,i.lineWidth=A,i.stroke(c)}function s(r,o,a,A,c){i.strokeStyle=A,i.lineWidth=c,i.beginPath(),i.arc(r,o,a,0,2*Math.PI),i.stroke()}for(let r of[1,-1]){i.save(),i.translate(800,442),i.scale(r,r);for(let o=0;o<5;o++)for(let a=0;a<7;a++)i.save(),i.translate(77+o*123,a*91-279),i.scale(.67,a%2?-.73:.75),n("M-83 35 C-9 21 -20 -77 41 -46 C119 -10 40 55 6 9 C-8 -12 24 -34 38 -7 C39 7 19 9 20 -3",null,"#6e321d",6),i.restore();for(let o of[350,363,400,417])i.fillStyle=o===400?"#ae4123":"#ac8554",i.fillRect(-787,o,1574,o===400?11:3);for(let o of[708,748])i.fillStyle="#7e5c3e",i.fillRect(o,-360,4,720);for(let o=0;o<33;o++)i.save(),i.translate(-751+47*o,382),i.scale(1,o%2?-1:1),n("M-22 0 L0 -14 L25 0 L0 14Z","#943721"),n("M-8 0 L0 -7 L8 0 L0 7Z","#2c473f"),i.restore();n("M248 86 C476 373 725 167 610 71 C513 -10 480 146 567 138 C621 137 569 63 559 97 Q594 76 586 147 C572 222 447 220 313 18Z","#792519","#bc7849",5),n("M186 124 C372 413 690 321 669 157 Q583 343 285 95Z","#465044","#af7e4f",4),n("M327 189 Q535 351 669 178",null,"#be6942",5),n("M245 41 C350 -70 537 -321 646 -215 C723 -133 616 -79 588 -124 C675 -175 516 -176 390 -20Z","#7a2b1d","#d09558",4),n("M267 -19 Q631 -329 637 -167",null,"#d59852",5);for(let o=0;o<6;o++)i.save(),i.translate(262,57),i.rotate(-.62+o*.174),n("M0 0 C117 -114 259 -40 367 -130 C287 -20 134 -60 0 35Z",o%2?"#922b19":"#526455","#c9965d",3),n("M35 -2 Q205 -57 318 -98",null,"#301512",5),i.restore();n("M114 88 C106 -10 238 -58 174 -153 Q140 -181 39 -133 C86 -190 137 -202 168 -202 C237 -210 265 -164 242 -79 C227 -8 299 15 372 56 C338 117 208 233 114 88Z","#9a301d","#daaa67",5),n("M192 -127 C176 -11 91 15 151 95 C199 157 332 108 280 38 C242 1 188 22 212 56 C227 76 250 65 240 49",null,"#d79650",7);for(let o=0;o<3;o++)i.save(),i.translate(-18*o,-22*o),i.rotate(.025*o),n("M164 -182 Q236 -289 445 -273 C318 -239 281 -174 226 -180 Q286 -209 353 -249 C263 -215 203 -163 164 -182Z",o===1?"#a24320":"#496052","#bf8654",3),i.restore();s(160,-177,12,"#cbb888",10),s(160,-177,4,"#140d0d",7);for(let o=0;o<5;o++)s(121+23*o,218+18*o,7,"#995632",4);i.restore()}for(let[r,o,a]of[[126,"#201515",15],[117,"#9d6538",8],[104,"#633028",10],[89,"#957241",8],[73,"#c3a269",3],[41,"#ac4825",19],[35,"#9b794a",7],[16,"#998a5a",11]])s(800,442,r,o,a);i.restore(),Bc(i,e,t)}function C2(i,e,t){Ec(i,e,t,"#281514"),i.save(),i.scale(e/2048,t/256);for(let n of[1,-1]){i.save(),i.translate(1024,0),i.scale(n,1);for(let s=0;s<7;s++){i.save();let r=140*s+57,o=r/1024;i.translate(r,150+78*o*o),i.rotate(.177*o),i.scale(.93-.28*o,1-.71*o*o);let a=new Path2D("M-112 35 C-31 61 -65 -60 12 -53 C100 -41 69 74 5 47 C-43 27 -9 -32 19 -12 C39 3 21 30 10 16");for(let[A,c]of[["#b48d5c",22],["#281b13",18],[s%2?"#526257":"#b14123",14],["#8d5028",2]])i.strokeStyle=A,i.lineWidth=c,i.stroke(a);i.restore()}i.restore()}for(let[n,s,r]of[[16,"#a8773e",5],[27,"#83291a",9],[41,"#a8773e",3]])i.strokeStyle=s,i.lineWidth=r,i.beginPath(),i.moveTo(0,n+211),i.quadraticCurveTo(1024,n-211,2048,n+211),i.stroke();for(let n of[228,240])i.fillStyle="#b8824c",i.fillRect(0,n,2048,4);i.restore(),Bc(i,e,t)}function w2(i,e,t){Ec(i,e,t,"#581d16"),i.save(),i.scale(e/1024,t/128);for(let n=0;n<16;n++){i.save(),i.translate(n*64,64),i.scale(1,n%2?1:-1),i.beginPath(),i.moveTo(0,-41),i.lineTo(56,0),i.lineTo(0,41),i.lineTo(-56,0),i.closePath(),i.fillStyle=n%2?"#281411":"#341512",i.fill();for(let[s,r]of[["#b68b57",5],["#281511",2]])i.strokeStyle=s,i.lineWidth=r,i.stroke();i.beginPath(),i.moveTo(-9,0),i.lineTo(0,18),i.lineTo(23,0),i.lineTo(0,-18),i.closePath(),i.fillStyle=n%2?"#8b6b42":"#99412b",i.fill(),i.restore()}for(let n of[7,15,112,120])i.fillStyle="#b89163",i.fillRect(0,n,1024,4);i.restore(),Bc(i,e,t)}function $o(i,e,t,n=!1){let s=new Nt(i,e,t,56,1,1),r=s.attributes.position,o=s.attributes.normal,a=s.attributes.uv;for(let A=0;A<r.count;A++){let c=r.getX(A),l=r.getZ(A),h=r.getY(A)/e+.5,d=c*2/i;if(r.setY(A,e*h*(1-.82*d*d)),o.getY(A)>.8){let u=3.28*e*d/i,m=1/Math.hypot(u,1);o.setXYZ(A,m*u,m,0),a.setXY(A,.5+l/t,.5+c/i)}Math.abs(o.getZ(A))>.8&&a.setXY(A,.5+c/i,h*(1-.82*d*d))}if(n){let A=s.groups[4].start,c=s.clone();return c.setIndex(new ct(s.index.array.slice(A),1)),s.setIndex(new ct(s.index.array.slice(0,A),1)),[s,c]}return s}function rd(i,{material:e,paint:t}){let{PI:n,sin:s,cos:r}=Math,o=[-1,1],a=t(1536,576,B2),A=t(1536,864,x2),c=t(1024,128,C2),l=t(768,96,w2),h=e(2496792),d=e(7086358),u=e(9909022),m=e(789258,{},"wood"),g=e(8807490,{},"bronze"),f=e(12687708,{},"gilt"),p=e(9349770,{},"jade"),E=e(4150345,{},"bronze"),C=e(16775407,{map:a}),B=e(16775407,{map:A}),M=e(16775407,{map:c}),b=e(16050646,{map:l},"silk"),T=new xn,L=new xn;T.name="\u6F06\u6901 \xB7 \u53EF\u5206\u79BB\u62F1\u76D6",L.name="\u6F06\u6901 \xB7 \u5185\u5916\u5C42",i.add(L,T);let _=new Map,w=new Map,U=new xt,X=L;function N(P,H){return _.has(P)||_.set(P,H()),_.get(P)}function F(P,H,ce,k,Y,pe=0,S=0,O=0,q=1,Q=1,R=1){w.has(P)||w.set(P,[]),U.position.set(ce,k,Y),U.rotation.set(S,pe,O,"YXZ"),U.scale.set(q,Q,R),U.updateMatrix(),w.get(P).push({g:H,t:U.matrix.clone()})}function J(){for(let[P,H]of w){let ce=H.map(({g:pe,t:S})=>{let O=pe.clone();return O.index||O.setIndex(Array.from({length:O.attributes.position.count},(q,Q)=>Q)),O.applyMatrix4(S)}),k=Qi(ce),Y=new lt(k,P);Y.castShadow=!0,Y.receiveShadow=!0,X.add(Y)}w.clear()}let te=new Nt,ne=new Xt;function se(P,H,ce,k,Y,pe,S,O=0){if(O){let q=N(Y+":"+pe+":"+S+":"+O,()=>new Ji(Y,pe,S,1,O));F(P,q,H,ce,k)}else F(P,te,H,ce,k,0,0,0,Y,pe,S)}function re(P,H,ce,k){let[Y,pe]=$o(P,H,ce,!0);F(B,Y,0,k,0),F(M,pe,0,k,0)}function ge(P,H,ce,k,Y,pe,S=0){for(let O of o)se(P,O*(ce-pe)/2,H,0,pe,k,Y,S),se(P,0,H,O*(Y-pe)/2,ce-2*pe,k,pe,S)}let $=new St(1,8,5),ue=new Pn(1,1,1,64),Ee=new St(1,20,12),Ce=new pn(1,.103,10,48),we=new pn(1,.078,6,36);function W(P,H,ce,k,Y){let pe=(O,q,Q,R,ee,ae,de,Ie,Ue=0,G=0)=>F(O,q,P+Y*(Q*r(ce)+ee*s(ce)),k+Y*R,H+Y*(ee*r(ce)-Q*s(ce)),ce,G,Ue,ae*Y,de*Y,Ie*Y),S=(O,q,Q,R)=>pe(O,ue,0,0,q,Q,R,Q,0,n/2);S(m,.016,.355,.032),S(g,.036,.332,.037),S(h,.057,.278,.012),S(E,.071,.233,.024),pe(g,we,0,0,.075,.216,.216,.155),pe(f,we,0,0,.082,.172,.172,.098),pe(E,we,0,0,.097,.153,.153,.16),pe(f,we,0,0,.059,.285,.285,.13);for(let O=0;O<16;O++){let q=O*n/8;pe(O%2?g:f,$,.315*s(q),.315*r(q),.06,.018,.018,.011),O%2?(pe(g,$,.235*s(q),.235*r(q),.082,.031,.031,.009),pe(h,$,.235*s(q),.235*r(q),.087,.02,.02,.009),pe(f,$,.235*s(q),.235*r(q),.092,.009,.009,.009)):(pe(g,$,.218*s(q),.218*r(q),.082,.038,.077,.017,-q),pe(f,$,.218*s(q),.218*r(q),.092,.022,.062,.014,-q),pe(h,$,.218*s(q),.218*r(q),.103,.009,.041,.006,-q))}pe(g,Ee,0,0,.085,.155,.155,.062),pe(f,we,0,0,.128,.116,.116,.063),pe(h,we,0,0,.136,.095,.095,.102),pe(E,Ee,0,0,.144,.089,.096,.073),pe(p,Ce,0,-.176,.189,.171,.183,.218),pe(g,we,0,-.176,.187,.148,.159,.188),pe(f,Ee,0,.009,.209,.038,.042,.025)}se(h,0,2.193,0,4.045,.18,7.12,.042),se(m,0,2.276,0,3.835,.075,6.856),ge(h,3.05,3.88,1.734,6.94,.19,.021);for(let[P,H,ce,k,Y,pe,S]of[[g,2.201,4.076,.024,7.152,.145,.009],[d,2.312,4.01,.084,7.045,.19,.013],[m,2.378,3.968,.061,7.025,.153,.009],[f,2.414,3.986,.016,7.042,.158,.006],[u,2.454,3.95,.065,7.006,.139,.014],[d,3.767,3.956,.063,7.018,.123,.014],[f,3.813,3.992,.019,7.052,.145,.007],[m,3.855,4.034,.068,7.122,.218,.015],[h,3.918,4.074,.078,7.154,.366,.023],[g,3.961,4.043,.019,7.123,.051,.008],[d,3.962,3.916,.013,6.988,.094,.004],[f,3.958,3.418,.019,6.49,.037,.005]])ge(P,H,ce,k,Y,pe,S);for(let P of o){F(C,ne,0,3.109,3.472*P,P<0?n:0,0,0,3.82,1.279,1),W(0,P*3.47,P<0?n:0,3.159,1);for(let H of o)F(C,ne,P*1.942,3.109,H*1.709,n*P/2,0,0,3.383,1.279,1),W(P*1.94,H*1.709,n*P/2,3.159,.85);for(let H of[-1,0,1]){se(g,P*1.953,3.085,H*3.375,.054,1.457,.129,.011),se(h,P*1.984,3.085,H*3.375,.014,1.287,.063);for(let ce=0;ce<5;ce++)F(f,$,P*1.998,2.543+ce*.28,H*3.375,0,0,0,.013,.019,.019)}for(let H of o){se(g,H*1.831,3.085,P*3.486,.141,1.449,.056,.012),se(h,H*1.831,3.085,P*3.517,.066,1.287,.011);for(let ce=0;ce<5;ce++)F(f,$,H*1.831,2.543+ce*.28,P*3.524,0,0,0,.021,.021,.015);for(let ce of o){let k=3.116+ce*.546;se(g,H*1.824,k,P*3.503,.222,.14,.064,.021),se(E,H*1.824,k,P*3.539,.192,.113,.012,.006);for(let Y of o)F(f,$,H*1.824+Y*.063,k,P*3.541,0,0,0,.017,.017,.01);F(g,$,H*1.824,k,P*3.544,0,0,0,.027,.027,.016)}}}se(m,0,2.368,0,3.596,.22,6.59);for(let P of o){se(b,P*.971,2.485,0,.389,.014,5.101),se(h,0,2.485,P*2.316,1.483,.019,.597);for(let H=0;H<10;H++){let ce=(H-4.5)*.477,k=s(H*8.7+P*5.66);F(H%3?g:p,$,P*(.97+.021*k),2.527,ce,0,0,0,.083,.052,.081),F(f,we,P*(.97+.021*k),2.545,ce,0,n/2,0,.11,.11,.16)}}ge(d,3.011,2.694,1.075,5.544,.134,.022);for(let P of o){F(C,ne,0,3.054,P*2.636,P>0?n:0,0,0,2.376,.691,1),F(C,ne,0,3.171,P*3.277,P>0?n:0,0,0,3.432,.931,1);for(let H of o)F(C,ne,P*1.209,3.054,H*1.311,-P*n/2,0,0,2.597,.691,1),F(C,ne,P*1.747,3.171,H*1.636,-P*n/2,0,0,3.21,.931,1)}ge(g,3.52,2.773,.095,5.606,.19,.018),ge(h,3.586,2.702,.078,5.57,.128,.013),ge(f,3.626,2.656,.012,5.524,.036,.004),ge(d,2.522,3.067,.152,5.949,.191,.017),se(h,0,2.881,0,1.46,.911,3.873,.065),se(b,0,3.227,0,1.491,.179,3.898,.009),se(f,0,3.347,0,1.506,.026,3.915,.01),re(1.516,.258,3.922,3.36);for(let P of[-1,1]){F(g,$o(1.543,.271,.135),0,3.359,P*1.385);for(let H of[-1,1])F(f,$o(1.557,.278,.014),0,3.359,P*1.385+H*.062);se(b,P*1.55,2.597,0,.378,.046,5.859,.009);for(let H=0;H<10;H++){let ce=(H-4.5)*.577;F(H%2?p:g,we,P*1.557,2.635,ce,.12*H,n/2,.06,.146,.146,.204),F(f,$,P*1.557,2.65,ce,0,0,0,.052,.041,.052)}}for(let P of[.207,.169,.127,.071])F(P===.169?p:f,we,0,3.627,0,0,n/2,0,P,P,.298);F(f,$,0,3.642,0,0,0,0,.056,.022,.056),J(),X=T,se(m,0,3.991,0,4.059,.054,7.128,.009),se(h,0,4.065,0,4.198,.137,7.294,.037),se(f,0,4.125,0,4.199,.019,7.295,.007),se(b,0,4.184,0,4.145,.118,7.242,.012),se(d,0,4.257,0,4.161,.052,7.266,.014),re(4.105,.491,7.196,4.28);for(let P of[-1,0,1]){let H=P*3.29,ce=.14;F(h,$o(4.137,.519,ce),0,4.28,H);for(let k of o){se(g,k*2.073,4.193,H,.047,.298,ce+.015,.018);for(let Y of[-.066,.066])F(f,$,k*2.104,4.19+Y,H,0,0,0,.017,.021,.021)}for(let k of o)F(g,$o(4.15,.531,.024),0,4.28,H+k*ce*.467);for(let k=-8;k<=8;k++){let Y=.237*k;F(f,$,Y,4.798-.426*(Y/2.068)**2,H,0,0,0,.025,.022,.025)}}return J(),T}var ea={paving:["smooth_concrete_floor",2.34,.44,.025,2.24,.0929,.68],stone:["sandstone_cracks",2.32,.77,.01,.51,.6425,.908],lacquer:["dark_wood",1.83,.337,.065,2.05,.1143,.628],wood:["dark_wood",2.11,.51,.012,4.12,.1143,.628],bronze:["qin_cast",.78,.401,.81,.93,.498,.41],gilt:["qin_foil",.49,.294,.91,.56,.498,.3],jade:["qin_jade",.43,.238,0,.79,.498,.22],silk:["qin_silk",.095,.595,0,.71,.498,.59],mural:["red_plaster_weathered",2.13,.78,0,2.1,.2995,.845],clay:["clay_plaster",.69,.728,0,1.51,.1693,.923]},od=`
  vec3 basisN=inverseTransformDirection(normalize(vNormal),viewMatrix);
  #ifdef DOUBLE_SIDED
    if(!gl_FrontFacing)basisN=-basisN;
  #endif
  // Convex ridges pick up polish. Deposits favour recessed edges. Use
  // inverse metres, so that a camera zoom won't move the worn regions.
  vec3 dpX=dFdx(site),dpY=dFdy(site);
  float bend=(dot(dpX,dFdx(basisN))+dot(dpY,dFdy(basisN)))/
            max(.00000001,dot(dpX,dpX)+dot(dpY,dpY));
  float raised=smoothstep(2.,21.,bend);
  float inset=smoothstep(1.,13.,-bend);
  float dust=smoothstep(.25,.94,basisN.y);
  vec3 axis=basisN*basisN;
  axis*=axis;
  axis/=max(.00001,axis.x+axis.y+axis.z);
  vec3 loc=site*surf.x;
  #if defined(FINISH_STONE) || defined(FINISH_PAVING)
    // Disturb the repeat without changing the physical size of the grain.
    loc+=.082*sin(1.19*site.yzx+.46*site.zxy)+.045*sin(.94*site.zxy+1.73*site);
  #endif
  vec2 grain=loc.zy,grainY=loc.xz,grainZ=loc.xy;
  #if defined(FINISH_LACQUER) || defined(FINISH_WOOD)
    if(vertical>.5){grain=grain.yx;grainZ=grainZ.yx;}
  #endif
  #ifdef FINISH_PAVING
    // Individual slabs have a continuous mineral surface. The bevelled
    // geometry, not the diffuse texture, is responsible for the grout.
    grain=grainY;
    #define READ_COAT(tex,scale,offset) texture2D(tex,grain*scale+offset).rgb
  #else
    #define READ_COAT(tex,scale,offset) (axis.x*texture2D(tex,grain*scale+offset).rgb + axis.y*texture2D(tex,grainY*scale+offset).rgb + axis.z*texture2D(tex,grainZ*scale+offset).rgb)
  #endif
  const vec2 drift=vec2(.32,.17);
  vec3 pat=READ_COAT(pigment,1.,vec2(0.));
  float fleck=pat.r*surf.y;
  float mottling=READ_COAT(pigment,.337,drift).r*surf.y;
  float detailGain=1.;
  #ifdef CRAFT_MAP
    // Linear packed surface. B is specific to each craft, e.g. verdigris.
    float varyingRough=pat.g-surf.z;
  #else
    vec2 polish=READ_COAT(finish,1.,vec2(0.)).rg;
    float varyingRough=polish.g-surf.z;
  #endif
  float coatRough=roughness;
  float coatMetal=metalness;
  #ifdef FINISH_CLAY
    float deposit=READ_COAT(pigment,2.73,vec2(.1)).r*surf.y;
    float cavity=clamp((.978-polish.x)*12.,-.15,.75);
    float fine=clamp(1.+(fleck-1.)*2.7+(deposit-1.)*1.64-.76*cavity,.33,1.48);
    float edge=1.82*(mottling-1.)+1.21*(fleck-1.)+.60*(deposit-1.)-.24*cavity;
    edge+=.019*raised-.018*inset+.023*dust;
    float loss=smoothstep(.096,.175,edge);
    float rim=smoothstep(.065,.101,edge)*(1.-smoothstep(.105,.133,edge));
    float powder=1.-smoothstep(.33,.72,site.y+(mottling-1.)*.61);
    vec3 layer=mix(diffuseColor.rgb,vec3(.076,.036,.019),.67*rim);
    diffuseColor.rgb=mix(layer,vec3(.135,.106,.08),.105+.696*loss+.10*powder)*fine*(1.-.064*inset);
    coatRough+=-.09+.17*loss+.07*powder+.82*varyingRough;
    detailGain=.79+.42*loss+.38*rim;
  #elif defined(FINISH_BRONZE) || defined(FINISH_GILT)
    // Cool nonmetallic corrosion settles in recesses. Wiped high points
    // expose a warmer substrate and a tighter specular highlight.
    float oxide=smoothstep(.22,.93,pat.b+.40*inset+.083*dust-.24*raised+.19*(1.-mottling));
    #ifdef FINISH_GILT
      oxide*=.18;
    #endif
    float rubbed=raised*(1.-oxide);
    diffuseColor.rgb*=clamp(.71*fleck+.29*mottling+.115*rubbed,.42,1.47);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.048,.126,.097)*(.48+.62*fleck),.88*oxide);
    coatRough+=varyingRough+.21*oxide-.091*rubbed+.025*dust;
    coatMetal*=1.-.945*oxide;
    detailGain=1.+.57*oxide-.36*rubbed;
  #elif defined(FINISH_JADE)
    // Cloudy mineral fibres sit beneath a smooth lapped surface.
    diffuseColor.rgb*=mix(vec3(.66,.79,.74),vec3(1.23,1.17,1.19),clamp(.92*fleck+.28*mottling-.61,0.,1.));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.066,.121,.09),.61*pat.b);
    coatRough+=.59*varyingRough+.066*pat.b-.028*raised;
  #elif defined(FINISH_SILK)
    diffuseColor.rgb*=.34+.66*fleck;
    coatRough+=varyingRough+.037*pat.b;
  #elif defined(FINISH_MURAL)
    float ground=clamp(1.+1.84*(fleck-1.)+.93*(mottling-1.),.29,1.43);
    float chip=smoothstep(.075,.13,1.-polish.r-.18*(fleck-1.));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.148,.081,.039),.42*chip)*ground;
    coatRough+=varyingRough*1.9+.11*chip;
    detailGain+=.39*chip;
  #elif defined(FINISH_PAVING)
    float pit=clamp((.913-polish.r)*5.,0.,.84);
    float track=1.-smoothstep(.49,1.92,abs(site.x)+.36*(mottling-1.));
    diffuseColor.rgb*=clamp(.73*fleck+.27*mottling,.35,1.67)*(.935-.38*pit);
    coatRough+=2.47*varyingRough+.15*pit-.074*track+.106*(1.-mottling);
    detailGain=1.+.32*pit-.31*track;
  #elif defined(FINISH_STONE)
    float fissure=1.-smoothstep(.38,.81,polish.r);
    diffuseColor.rgb*=clamp(1.+1.12*(fleck-1.)+.38*(mottling-1.),.27,1.47)*(.99-.29*fissure);
    coatRough+=1.4*varyingRough+.071*fissure-.055*raised;
    detailGain=1.-.19*raised;
  #else
    // Varnish softens the timber relief. At chipped edges, reveal wood
    // beneath the coloured coat and increase both relief and roughness.
    float spots=READ_COAT(finish,2.09,vec2(.165,.317)).g;
    float wear=clamp(.71*fleck+.29*mottling,.22,2.14);
    float rubbed=smoothstep(.683,.754,spots+.043*raised)*smoothstep(1.,1.53,wear+.38*raised);
    float sill=1.-smoothstep(.06,.51,site.y+.13*(mottling-1.));
    #ifdef FINISH_WOOD
      diffuseColor.rgb*=1.+.89*(wear-1.);
    #else
      diffuseColor.rgb*=1.+.51*(wear-1.);
    #endif
    diffuseColor.rgb*=mix(1.,polish.r,.76);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.137,.053,.023)*min(1.22,fleck),.59*rubbed+.09*sill);
    coatRough+=1.6*varyingRough+.134*rubbed+.074*sill+.045*dust+.062*(1.-wear);
    detailGain=.92+.83*rubbed;
  #endif
  #undef READ_COAT
`,ad=`
  vec3 gain=vec3(normalScale*detailGain,1.);
  vec3 castX=tbn*((texture2D(normalMap,grain).xyz*2.-1.)*gain);
  #ifdef FINISH_PAVING
    normal=normalize(castX);
  #else
    mat3 frameY=getTangentFrame(-vViewPosition,normal,grainY);
    mat3 frameZ=getTangentFrame(-vViewPosition,normal,grainZ);
    #ifdef DOUBLE_SIDED
      frameY[0]*=faceDirection; frameY[1]*=faceDirection;
      frameZ[0]*=faceDirection; frameZ[1]*=faceDirection;
    #endif
    vec3 castY=frameY*((texture2D(normalMap,grainY).xyz*2.-1.)*gain);
    vec3 castZ=frameZ*((texture2D(normalMap,grainZ).xyz*2.-1.)*gain);
    normal=normalize(axis.x*castX+axis.y*castY+axis.z*castZ);
  #endif
`;function Ad(i,e){if(!i)return{material:(a,A,c="lacquer")=>new wn({color:a,metalness:ea[c][3],...A})};let t=new Dr,n=new Map,s=[];function r(a,A,c=!1){let l=document.createElement("canvas");l.width=l.height=1;let h=l.getContext("2d");h.fillStyle=A,h.fillRect(0,0,1,1);let d=new $t(l);c&&(d.colorSpace=Ut),d.wrapS=d.wrapT=Cn,d.anisotropy=4,d.needsUpdate=!0;let u=a.startsWith("qin_")?i(a+".png","image/png"):i(a+".jpg","image/jpeg");return s.push(pc(()=>t.loadAsync(u)).then(m=>(d.dispose(),d.source=new yi(m),d.needsUpdate=!0,!0),()=>(console.warn("\u7EB9\u7406\u52A0\u8F7D\u5931\u8D25",a),!1))),d}for(let a of new Set(Object.values(ea).map(A=>A[0]))){let A=a.startsWith("qin_"),c=Object.values(ea).find(d=>d[0]===a)[5],l=Math.round(255*dt.workingToColorSpace(new We(c,c,c),Ut).r),h=A?r(a+"_surface","#7f7000"):r(a+"_Diffuse","rgb("+[l,l,l]+")",!0);n.set(a,{pigment:h,finish:A?h:r(a+"_arm","#f09900"),normal:r(a+"_nor_gl","#8080ff")})}function o(a,A={},c="lacquer"){let[l,h,d,u,m,g,f]=ea[c],{pigment:p,finish:E,normal:C}=n.get(l),B=new wn({color:a,roughness:d,metalness:u,normalMap:C,normalScale:new Ge(m,m),...A});return B.defines["FINISH_"+c.toUpperCase()]=1,l.startsWith("qin_")&&(B.defines.CRAFT_MAP=1),B.vertexColors&&B.side===mt&&(B.defines.LOCAL_APERTURE=1),B.customProgramCacheKey=()=>"room-pbr",B.onBeforeCompile=M=>{Object.assign(M.uniforms,e.lamps.uniforms,e.reflections),M.uniforms.linearOutput=e.hdr,M.uniforms.roomField=e.grid,M.uniforms.bounce=e.strength,M.uniforms.pigment={value:p},M.uniforms.finish={value:E},M.uniforms.surf={value:new j(1/h,1/g,f)},M.vertexShader=`
       #ifdef LOCAL_APERTURE
         attribute vec4 shelter;
         varying vec4 aperture;
       #endif
       varying vec3 site;varying float vertical;
       `+M.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
       vec4 anchor=vec4(transformed,1.);
       vertical=0.;
       #ifdef USE_INSTANCING
         vertical=step(max(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz)),length(instanceMatrix[1].xyz));
         anchor=instanceMatrix*anchor;
       #endif
       #ifdef LOCAL_APERTURE
         vec3 offsetNormal=shelter.xyz;
         #ifdef USE_INSTANCING
           offsetNormal=mat3(instanceMatrix)*offsetNormal;
         #endif
         aperture=vec4(mat3(modelMatrix)*offsetNormal,shelter.w);
       #endif
       site=(modelMatrix*anchor).xyz;`),M.fragmentShader=gc+Wr+`
       #ifdef LOCAL_APERTURE
         varying vec4 aperture;
       #endif
       uniform bool linearOutput; varying vec3 site;varying float vertical; uniform sampler2D pigment,finish; uniform vec3 surf;
`+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+od).replace("#include <roughnessmap_fragment>",`
          float roughnessFactor=clamp(coatRough,.17,.97);`).replace("#include <metalnessmap_fragment>","float metalnessFactor=clamp(coatMetal,0.,1.);").replace("#include <normal_fragment_begin>",ht.normal_fragment_begin.replaceAll("vNormalMapUv","grain")).replace("#include <normal_fragment_maps>",ad).replace("#include <envmap_physical_pars_fragment>",ht.envmap_physical_pars_fragment.replace("reflectVec = inverseTransformDirection( reflectVec, viewMatrix );","$&"+td)).replace("#include <lights_fragment_end>",ed+`
#include <lights_fragment_end>`).replace("#include <opaque_fragment>",jf+`
#include <opaque_fragment>`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
          // Alpha in the off-screen HDR buffer holds the reflection weight.
          if(linearOutput)gl_FragColor.a=clamp((1.-smoothstep(.22,.72,roughnessFactor))*(.32+.51*metalnessFactor),.0,.92);
       `)},B}return{material:o,pending:s}}var cd=Wr+`
 #include <packing>
 varying vec2 vUv;
 uniform sampler2D distances,color;
 uniform vec2 texel,projection,clipPlanes;
 uniform mat4 eye;
 uniform bool air,reflectSurface;
 uniform float seed;
 uniform bool torch;
 uniform sampler2D lampDepth;
 uniform mat4 lampMatrix;
 uniform vec3 lampColor;
 uniform vec4 lampShape;
 float depthAt(vec2 p){
   return (clipPlanes.x*clipPlanes.y)/mix(clipPlanes.y,clipPlanes.x,texture(distances,p).r);
 }
 vec3 surfaceAt(vec2 uv){
   return vec3((uv*2.-1.)*projection,-1.)*depthAt(uv);
 }
 vec3 reflection(vec2 screen,vec3 p,float strength,float rand){
   if(strength<.026||strength>.94||-p.z>28.)return vec3(0.);
   vec3 a=surfaceAt(screen+vec2(texel.x,0.))-p;
   vec3 b=p-surfaceAt(screen-vec2(texel.x,0.));
   vec3 c=surfaceAt(screen+vec2(0.,texel.y))-p;
   vec3 d=p-surfaceAt(screen-vec2(0.,texel.y));
   vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
   vec3 ray=reflect(normalize(p),N);
   float incidence=dot(ray,N);
   if(incidence<.028)return vec3(0.);
   vec3 start=p+N*(.009-.0011*p.z);
   float t=.035,stepSize=.054+.029*rand;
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
       if(abs(err)<.044+.014*t){
         float fade=smoothstep(.0,.12,min(edge.x,edge.y))*smoothstep(.04,.26,t)*(1.-smoothstep(7.,16.,t));
         float fresnel=.147+1.26*pow(1.-incidence,4.);
         vec3 sampleColor=texture(color,uv).rgb;
         float hot=max(sampleColor.r,max(sampleColor.g,sampleColor.b));
         return sampleColor*(strength*fade*fresnel/(1.+.41*hot));
       }
       break;
     }
     stepSize*=1.197;
   }
   return vec3(0.);
 }
 // Reuse the carried spotlight's actual projection and shadow. March in
 // view space with a quadratic spacing, concentrating samples at arm's
 // length where distance falloff changes most quickly.
 vec3 lampFog(vec3 ray,float distanceToEye,float rand){
   vec4 origin=lampMatrix[3],direction=lampMatrix*vec4(ray,0.);
   float extent=min(lampShape.w,distanceToEye);
   float sum=0.;
   const int taps=AIR_STEPS/2;
   for(int i=0;i<taps;i++){
     float u=(float(i)+rand)/float(taps);
     float t=extent*u*u;
     vec4 q=origin+direction*t;
     if(q.w<=.14)continue;
     vec3 p=q.xyz/q.w;
     vec2 off=(2.*p.xy-1.)*lampShape.x;
     float cosine=inversesqrt(1.+dot(off,off));
     if(cosine<=lampShape.y)continue;
     float z=unpackRGBAToDepth(textureLod(lampDepth,p.xy,0.));
     float clear=smoothstep(-.00034,.00008,z-p.z);
     float r=q.w/cosine;
     float profile=smoothstep(lampShape.y,lampShape.z,cosine);
     float falloff=(1.-smoothstep(.44*lampShape.w,lampShape.w,r))/(1.+r*r);
     sum+=u*clear*profile*falloff*smoothstep(.35,1.32,t);
   }
   return lampColor*(.00074*sum*2.*extent/float(taps));
 }
 void main(){
   vec2 screen=(floor(vUv/texel)+.5)*texel;
   vec3 p=surfaceAt(screen);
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
       float rho=.31+.69*exp(-.36*max(0.,pos.y-1.));
       scatter+=illumination.rgb*illumination.rgb*(rho*illumination.a*exp(-.059*t));
     }
     extra=scatter*stepSize*vec3(.00364,.00355,.00357);
     if(torch)extra+=lampFog(normalize(p),reach,rand);
   }
   if(reflectSurface)extra+=reflection(screen,p,texture(color,screen).a,rand);
   gl_FragColor=vec4(extra,-p.z);
 }`;var v2=new Gs(-1,1,1,-1,0,1),hh=class extends tt{constructor(){super(),this.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qe([0,2,0,0,2,0],2))}},M2=new hh,ps=class{constructor(e){this._mesh=new lt(M2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,v2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ta=`
 varying vec2 vUv;
 void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,y2=`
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
   if(threshold){
      // A smooth shoulder preserves the colour of a very bright wick.
      float peak=max(c.r,max(c.g,c.b));
      c*=smoothstep(.59,1.98,peak)/(1.+max(0.,peak-2.8)*.092);
   }
   gl_FragColor=vec4(c,1.);
 }`,_2=`
 varying vec2 vUv;
 uniform sampler2D distances,color;
 uniform bool localTransport;
 uniform float seed;
 uniform vec2 clipPlanes,projection,texel;
 vec3 positionAt(vec2 uv){
   float d=texture2D(distances,uv).r;
   float z=clipPlanes.x*clipPlanes.y/mix(clipPlanes.y,clipPlanes.x,d);
   return vec3((uv*2.-1.)*projection,-1.)*z;
 }
 // Reconstruct a foreground normal from the more continuous side of each
 // depth discontinuity. Sample a spiral with a radius in view-space metres.
 vec4 gather(vec2 uv,vec3 p,float noise){
   vec3 a=positionAt(uv+vec2(texel.x,0.))-p;
   vec3 b=p-positionAt(uv-vec2(texel.x,0.));
   vec3 c=positionAt(uv+vec2(0.,texel.y))-p;
   vec3 d=p-positionAt(uv-vec2(0.,texel.y));
   vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
   vec2 dir=vec2(cos(noise*6.283),sin(noise*6.283));
   // More taps close to folds and small objects, less distant darkening.
   vec2 reach=.5/projection*min(.31,.63/-p.z);
   float sum=0.,nearby=0.;
   vec3 diffuse=vec3(0.);
   for(int i=0;i<SAMPLES;i++){
     float r=(float(i)+.52)/float(SAMPLES);
     vec2 delta=dir*(reach*r*r+texel*1.25);
     vec2 sampleUV=uv+floor(delta/texel+.5)*texel;
     if(any(greaterThan(abs(sampleUV-.5),vec2(.4999))))continue;
     vec3 q=positionAt(sampleUV)-p;
     float len2=dot(q,q);
     float above=max(0.,(dot(N,q)-.0019)*inversesqrt(.000004+len2)-.076);
     sum+=above*(1.-smoothstep(.0,.50,len2));
     nearby+=above*max(0.,1.-len2*48.);
     // Nearby secondary light at sub-probe scale, including the moving
     // lantern. Reject back-facing emitters and rays behind occluders.
     if(localTransport&&above>.04&&len2>.00016&&len2<.58){
       vec3 center=p+q;
       vec3 sx=positionAt(sampleUV+vec2(texel.x,0.))-center;
       vec3 sy=positionAt(sampleUV+vec2(0.,texel.y))-center;
       vec3 sourceN=cross(sx,sy);
       float facing=max(0.,dot(sourceN,-q)*inversesqrt(max(1e-24,dot(sourceN,sourceN)*len2)));
       vec3 mid=positionAt(.5*(uv+sampleUV));
       float visible=1.-smoothstep(.018,.036+sqrt(len2)*.24,mid.z-(p.z+.5*q.z));
       vec3 source=texture2D(color,sampleUV).rgb;
       float power=above*facing*visible*(1.-smoothstep(.08,.58,len2));
       diffuse+=power*source/(1.+1.8*max(max(source.r,source.g),source.b));
     }
     dir=mat2(-.7374,.6755,-.6755,-.7374)*dir;
   }
   float ao=max(.19,exp(-(4.82*sum+3.85*nearby)/float(SAMPLES)));
   return vec4(ao,diffuse*(3.8/float(SAMPLES)));
 }
 void main(){
   vec2 uv=(floor(vUv/texel)+.5)*texel;
   vec3 p=positionAt(uv);
   float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+seed);
   gl_FragColor=gather(uv,p,noise);
 }`,I2=`
 varying vec2 vUv;
 uniform sampler2D color,distances,glow,glowWide,contacts,airLight;
 uniform sampler2D history;
 uniform float memory;
 uniform vec2 clipPlanes,projection,texel;
 uniform mat4 toPrevious;
 uniform bool moving,torch;
 const vec3 weightsRGB=vec3(.2126,.7152,.0722);

 // History alpha stores axial depth in metres. Test the four neighbours
 // separately so a foreground silhouette cannot bleed into newly exposed
 // surfaces when the camera passes a lamp, a robe or the edge of the lid.
 vec3 validHistory(vec2 uv,float z,out float weight){
   vec2 at=uv/texel-.5;
   vec2 f=fract(at);
   ivec2 size=textureSize(history,0),lo=ivec2(floor(at));
   float band=.004+.009*z;
   vec3 sum=vec3(0.);
   weight=0.;
   for(int y=0;y<2;y++)for(int x=0;x<2;x++){
      ivec2 ij=clamp(lo+ivec2(x,y),ivec2(0),size-1);
      vec4 tap=texelFetch(history,ij,0);
      float w=(x==0?1.-f.x:f.x)*(y==0?1.-f.y:f.y);
      w*=1.-smoothstep(.28*band,band,abs(tap.w-z));
      sum+=w*tap.rgb;weight+=w;
   }
   return sum/max(.0001,weight);
 }

 vec3 temporal(vec3 c,vec3 source,vec3 transfer,float z){
   if(memory<.01)return c;
   vec3 old;
   float keep=memory;
   if(moving){
     // Match pixel centres on the two unjittered projections. A subpixel
     // projection shift is a fresh sample of this pixel, not eye motion.
     vec3 p=vec3((2.*vUv-1.)*projection,-1.)*z;
     vec4 prev=toPrevious*vec4(p,1.);
     if(prev.w<=clipPlanes.x)return c;
     vec2 uv=.5+.5*prev.xy/prev.w;
     if(any(greaterThan(abs(uv-.5),vec2(.5))))return c;
     float valid;
     old=validHistory(uv,prev.w,valid);
     if(valid<.06)return c;
     float pixels=length((uv-vUv)/texel);
     keep*=smoothstep(.06,.83,valid)*(1.-.65*smoothstep(3.,78.,pixels));
     if(torch)keep*=.83;

     // Bound history by the current cross-shaped neighbourhood, using
     // a common local scattering offset. Clip along the colour difference
     // to prevent turning red and gold edges into coloured fringes.
     vec2 dx=vec2(texel.x,0.),dy=vec2(0.,texel.y);
     vec3 a=texture2D(color,vUv-dx).rgb,b=texture2D(color,vUv+dx).rgb;
     vec3 d=texture2D(color,vUv-dy).rgb,e=texture2D(color,vUv+dy).rgb;
     vec3 lo=min(min(a,b),min(d,e)),hi=max(max(a,b),max(d,e));
     vec3 rel=old-c;
     vec3 margin=.0018+.058*c;
     vec3 limit=margin+max(vec3(0.),mix(source-lo,hi-source,step(0.,rel)))*transfer;
     vec3 excess=abs(rel)/limit;
     float reject=max(excess.r,max(excess.g,excess.b));
     old=c+rel/max(1.,reject);
     keep*=1.-.77*smoothstep(1.,4.,reject);
   }else{
     vec4 h=texture2D(history,vUv);
     old=h.rgb;
     keep*=1.-.67*smoothstep(.005+.009*z,.02+.03*z,abs(h.a-z));
   }
   // Keep flickering wicks, water glints and moving shadows responsive.
   float light=max(dot(c,weightsRGB),dot(old,weightsRGB));
   float change=abs(dot(old-c,weightsRGB))/(.014+light);
   keep*=1.-.76*smoothstep(.64,2.45,light);
   keep*=1.-.71*smoothstep(.26,.8,change);
   return mix(c,old,keep);
 }
 void main(){
   float d=texture2D(distances,vUv).r;
   float z=clipPlanes.x*clipPlanes.y/mix(clipPlanes.y,clipPlanes.x,d);
   vec2 size=vec2(textureSize(contacts,0));
   vec2 ij=floor(vUv*size);
   float total=.025,weights=.025;
   vec3 reflected=vec3(0.),bleed=vec3(0.);
   float norm=.001;
   for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
     vec2 uv=(ij+vec2(float(x),float(y))+.5)/size;
     vec4 sampleAO=texture2D(contacts,uv);
     vec4 atmosphere=texture2D(airLight,uv);
     vec2 offset=(uv-vUv)*size;
     float dz=(z-atmosphere.a)/(.012+.009*z);
     float w=1./(1.+1.72*dot(offset,offset)+dz*dz);
     weights+=w;total+=w*sampleAO.r;bleed+=w*sampleAO.gba;
     float edge=(z-atmosphere.a)/(.026+.033*z);
     float weight=1./(1.+1.6*dot(offset,offset)+edge*edge);
     reflected+=weight*atmosphere.rgb;norm+=weight;
   }
   float ao=total/weights;
   vec3 source=texture2D(color,vUv).rgb;
   vec3 response=min(vec3(.56),.048+.69*sqrt(max(vec3(0.),source)));
   vec3 c=source+reflected/norm+response*bleed/weights;
   float visibility=mix(ao,1.,smoothstep(.84,3.,max(c.r,c.g)));
   c*=visibility;
   c+=.106*texture2D(glow,vUv).rgb+.126*texture2D(glowWide,vUv).rgb;
   // A mild cool toe retains detail in the black lacquer and unlit aisles.
   float energy=dot(c,weightsRGB);
   c=mix(vec3(energy),c,.915);
   vec2 q=2.*vUv-1.;
   vec3 grade=mix(vec3(.79,.97,1.16),vec3(1.,.99,.992),smoothstep(.0,.38,energy));
   grade*=1.-.182*smoothstep(.12,1.82,dot(q,q));
   gl_FragColor=vec4(temporal(c*grade,source,visibility*grade,z),z);
 }`,b2=`
 varying vec2 vUv;
 uniform sampler2D image;
 uniform float clarity,focus;
 // Depth aware iris for inspection views only. Protect the whole subject
 // and let distant points spread without pulling sharp edges into them.
 vec3 iris(vec3 c,vec2 pixel){
   float d=texture2D(image,vUv).a;
   float separation=1.-focus/max(.001,d);
   float radius=smoothstep(.22,.87,separation)*min(5.6,.0062/pixel.y);
   if(radius<.49)return c;
   vec3 sum=c;float n=1.;
   vec2 direction=vec2(.81,.586);
   for(int i=0;i<16;i++){
     vec2 offset=pixel*direction*radius*sqrt((float(i)+.7)/16.);
     vec4 tap=texture2D(image,vUv+offset);
     float w=smoothstep(.1,.31,1.-focus/max(tap.a,.001));
     sum+=tap.rgb*w;n+=w;
     direction=mat2(-.73737,-.67549,.67549,-.73737)*direction;
   }
   return sum/n;
 }
 void main(){
    vec3 c=texture2D(image,vUv).rgb;
    // Restore small-scale contrast after temporal sampling without
    // producing bright fringes along high-contrast silhouettes.
    vec2 stepSize=1./vec2(textureSize(image,0));
    vec2 x=vec2(stepSize.x,0.),y=vec2(0.,stepSize.y);
    vec3 blur=.25*(texture2D(image,vUv+x).rgb+texture2D(image,vUv-x).rgb+
                   texture2D(image,vUv+y).rgb+texture2D(image,vUv-y).rgb);
    c+=clarity*clamp(c-blur,-.29*c,.28*c);
    if(focus>0.)c=iris(c,stepSize);
    // Retain detail around hot metal before the final ACES transform.
    float shoulder=max(0.,max(c.r,max(c.g,c.b))-1.1);
    c/=1.+.088*shoulder;
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    gl_FragColor.rgb+=(noise-.5)*.011;
 }`,S2=[[0,0],[.25,-.39],[-.25,.39],[.375,.17],[-.375,-.17],[-.125,.06],[.125,-.28],[0,.22]];function Q2(i,e){let{settings:t}=e,n=new hn(1,1,{type:rn,depthBuffer:!1,minFilter:tn,magFilter:tn}),s=new hn(1,1,{type:rn,depthBuffer:!1}),r=s.clone(),o={image:{value:null},clarity:{value:.2},focus:{value:0}},a=new ps(new Pt({vertexShader:ta,fragmentShader:b2,uniforms:o,depthTest:!1,depthWrite:!1})),A=new At,c=new At,l=new At,h=new j,d=new ln,u=0,m="",g=-1,f,p=new Hi(1,1,si),E=new hn(1,1,{type:rn,depthTexture:p,samples:i?0:2}),C=[4,8,16].map(()=>new hn(1,1,{type:rn,depthBuffer:!1})),B={color:{value:null},threshold:{value:!0},stepSize:{value:new Ge}},M=new ps(new Pt({vertexShader:ta,fragmentShader:y2,uniforms:B,depthTest:!1,depthWrite:!1,toneMapped:!1})),b=new hn(1,1,{type:rn,depthBuffer:!1,minFilter:tn,magFilter:tn}),T={localTransport:{value:!1},memory:{value:0},history:{value:null},airLight:{value:n.texture},roomField:e.grid,bounce:e.strength,air:{value:!0},reflectSurface:{value:!0},seed:{value:0},eye:{value:new At},contacts:{value:b.texture},color:{value:E.texture},distances:{value:p},glow:{value:C[1].texture},glowWide:{value:C[2].texture},texel:{value:new Ge},clipPlanes:{value:new Ge},projection:{value:new Ge},toPrevious:{value:new At},moving:{value:!1},torch:{value:!1},lampDepth:{value:null},lampMatrix:{value:new At},lampColor:{value:new We},lampShape:{value:new gt}},L=new ps(new Pt({vertexShader:ta,fragmentShader:_2,uniforms:T,depthTest:!1,depthWrite:!1,toneMapped:!1,defines:{SAMPLES:i?10:16}})),_=new ps(new Pt({vertexShader:ta,fragmentShader:cd,uniforms:T,depthTest:!1,depthWrite:!1,toneMapped:!1,defines:{AIR_STEPS:i?12:26,RAY_STEPS:i?14:24}})),w=new ps(new Pt({vertexShader:ta,fragmentShader:I2,uniforms:T,toneMapped:!1,depthTest:!1,depthWrite:!1})),U=new Ge;return(X,N,F)=>{X.getDrawingBufferSize(U);let J=t.quality==="fast",te=t.quality==="fine",se=Math.min(J?.78:1,Math.sqrt((J?9e5:te?34e5:i?108e4:236e4)/(U.x*U.y))),re=Math.ceil(U.x*se),ge=Math.ceil(U.y*se),$=[re,ge,t.quality,e.active,t.lantern,t.bounce,t.air,t.reflection,F.environment?.id].join("/");N.updateMatrixWorld();let ue=!N.matrixWorld.equals(A);($!==m||!N.projectionMatrix.equals(c)||e.time.value-g>.17||N.position.distanceToSquared(h)>.31||Math.abs(N.quaternion.dot(d))<.988||X.shadowMap.needsUpdate&&(!ue||!t.lantern))&&(u=0),T.moving.value=ue,T.toPrevious.value.multiplyMatrices(l,N.matrixWorld),l.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),h.copy(N.position),d.copy(N.quaternion),m=$,A.copy(N.matrixWorld),c.copy(N.projectionMatrix),g=e.time.value,N.userData.restProjection=c;let Ee=J?0:u%8,Ce=S2[Ee];T.seed.value=Ee*.618034,T.eye.value.copy(N.matrixWorld),T.air.value=t.air&&e.active,T.reflectSurface.value=t.reflection&&!J,T.localTransport.value=t.bounce&&!J&&(te||!i),N.projectionMatrix.elements[8]+=Ce[0]*2/re,N.projectionMatrix.elements[9]+=Ce[1]*2/ge,N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),E.setSize(re,ge),X.setRenderTarget(E);try{X.render(F,N)}finally{N.projectionMatrix.copy(c),N.projectionMatrixInverse.copy(c).invert()}let we=E;for(let[P,H]of C.entries())H.setSize(Math.ceil(re/(4<<P)),Math.ceil(ge/(4<<P))),B.threshold.value=P===0,B.color.value=we.texture,B.stepSize.value.set(.48/H.width,.48/H.height),X.setRenderTarget(H),M.render(X),we=H;T.clipPlanes.value.set(N.near,N.far),f??=F.getObjectByName("\u968F\u8EAB\u63D0\u706F"),T.torch.value=!!(t.lantern&&f?.intensity&&f.shadow.map),T.torch.value&&(T.lampMatrix.value.multiplyMatrices(f.shadow.matrix,N.matrixWorld),T.lampDepth.value=f.shadow.map.texture,T.lampColor.value.copy(f.color).multiplyScalar(f.intensity),T.lampShape.value.set(Math.tan(f.angle),Math.cos(f.angle),Math.cos(f.angle*(1-f.penumbra)),f.distance)),T.projection.value.set(1/N.projectionMatrix.elements[0],1/N.projectionMatrix.elements[5]),T.texel.value.set(1/re,1/ge);let W=J?.4:te?.75:i?.46:.59;if(b.setSize(Math.ceil(re*W),Math.ceil(ge*W)),X.setRenderTarget(b),L.render(X),n.setSize(b.width,b.height),X.setRenderTarget(n),_.render(X),J&&s.width>1&&s.setSize(1,1),r.setSize(re,ge),T.history.value=J||u===0?E.texture:s.texture,T.memory.value=J?0:Math.min(.84,u/(u+1)),X.setRenderTarget(r),w.render(X),o.focus.value=J?0:N.userData.focus||0,o.image.value=r.texture,o.clarity.value=te?.43:J?.2:ue?.42:.31,!J){let P=s;s=r,r=P,u++}X.setRenderTarget(null),a.render(X)}}function ld(i,e,t,n){let s=!1,r,o,a;return e.then(()=>{s=!0,t.invalidate()}),(A,c)=>{let l=A.extensions.has("EXT_color_buffer_float");if(n.hdr.value=l,s&&!r&&l){let u=new as(128,{type:rn});r=new os(.08,88,u),r.position.set(0,4.93,5.4);let m=i.getObjectByName("\u6C5F\u6D77\u955C\u9762");m.visible=!1;try{r.update(A,i)}finally{m.visible=!0}i.environment=u.texture,i.environmentIntensity=1.08,a=qf(i,A,n)}a?.(c);let h=A.toneMapping,d=A.toneMappingExposure;A.toneMapping=BA,A.toneMappingExposure=1.12*Math.pow(2,n.settings.ev);try{l?(o??=Q2(Math.min(innerWidth,innerHeight)<580||navigator.maxTouchPoints>1,n),o(A,c,i)):A.render(i,c)}finally{A.setRenderTarget(null),A.toneMapping=h,A.toneMappingExposure=d}}}var{sin:Vt,cos:Yt,PI:fh,abs:na,pow:uh}=Math,dn=fh*2,gs=(i,e)=>Math.sign(i)*uh(na(i),e);function ai(){let i=[],e=[],t=[];function n(c,l,h,d,u=!1){let m=i.length/3,g=c+(u?0:1);for(let f=0;f<=l;f++)for(let p=0;p<g;p++){let E=h(p/c,f/l,f,p),C=typeof d=="function"?d(p/c,f/l,f,p):d,B=i.length/3,M=B+1===m+(f+1)*g?B+1-g:B+1;i.push(...E),e.push(...typeof C=="number"?[C,C,C]:C),f<l&&(u||p<c)&&t.push(B,M,B+g,M,M+g,B+g)}}function s(c,l,h=12,d=1,u,m=!0){if(n(h,c.length-1,(g,f,p)=>{let[E,C,B,M=0,b=0]=c[p],T=[M+C*gs(Vt(g*dn),d),E,b+B*gs(Yt(g*dn),d)];return u?u(T,g*dn,p):T},(g,f,p)=>{let E=c[p][5]??1;return typeof l=="number"?E*l:l.map(C=>C*E)},!0),m)for(let g of[0,c.length-1]){let[f,p,E,C=0,B=0]=c[g];n(h,1,(M,b)=>[C+b*p*gs(Vt(M*dn),d)*(g?-1:1),f,B+b*E*gs(Yt(M*dn),d)],l,!0)}}function r(c,l,h,d,u,m,g,f=10,p=6,E=0){n(f,p,(C,B)=>{let M=(B-.5)*fh,b=d*Yt(M)*Vt(C*dn),T=u*Vt(M);return[c+b*Yt(E)-T*Vt(E),l+T*Yt(E)+b*Vt(E),h+m*Yt(M)*Yt(C*dn)]},g,!0)}function o(c,l,h,d=6){let u=c.map(f=>new j(...f)),m=new j(0,0,1),g=u.map((f,p)=>{let E=u[Math.min(p+1,u.length-1)].clone().sub(u[Math.max(p-1,0)]).normalize();na(m.dot(E))>.98&&m.set(0,1,0);let C=new j().crossVectors(E,m).normalize(),B=m=new j().crossVectors(C,E).normalize();return[C,B]});n(d,u.length-1,(f,p,E)=>{let C=c[E][3]??l;return u[E].clone().addScaledVector(g[E][0],C*Vt(f*dn)).addScaledVector(g[E][1],C*Yt(f*dn)).toArray()},h,!0)}function a(c,l,h,d,u,m,g){let f=[[0,1,2],[1,2,0],[2,0,1]];for(let p=0;p<3;p++)for(let E of[-1,1])n(1,1,(C,B)=>{let M=[c,l,h],b=[d,u,m],[T,L,_]=f[p];return M[_]+=E*b[_]/2,M[T]+=(C-.5)*E*b[T],M[L]+=(B-.5)*b[L],M},g)}function A(){let c=new tt;return c.setAttribute("position",new qe(i,3)),c.setAttribute("color",new qe(e,3)),c.setIndex(t),c.computeVertexNormals(),c}return{patch:n,oval:r,loft:s,cord:o,block:a,done:A}}var Bi=(i,e)=>Array.from({length:i+1},(t,n)=>e(n/i));function T2({loft:i,oval:e,cord:t,patch:n,block:s},r,o){let a=[.96,1.06,1,.99,1.04,.97,1.023,.997][r],A=[0,1,2,0,1,2,2,2][r];if(i([[1.37,.078,.074],[1.585,.07,.075]],.8,9),i([[1.433,.095,.093],[1.467,.091,.09],[1.481,.09,.091],[1.485,.086,.089],[1.502,.091,.088],[1.515,.082,.081]],.51,12),o){i([[1.537,.031,.044,.051,.73],[1.545,.045,.058,.05,.88],[1.556,.059,.073,.041,1],[1.565,.065,.077,.033,1],[1.582,.074,.093,.018,.94],[1.602,.082,.099,.011,.96],[1.624,.088,.098,.009,1.04],[1.637,.091,.1,.006,.92],[1.651,.091,.102,0,.76],[1.66,.09,.104,0,.9],[1.67,.089,.106,0,1.03],[1.686,.089,.105],[1.706,.09,.104],[1.73,.086,.1],[1.76,.071,.079],[1.78,.032,.042]].map(([h,d,u,m,g])=>[h,d*a,u,0,m,g]),1,40,.86,([h,d,u],m,g)=>{if(Yt(m)>0){let f=na(h);u+=Math.exp(-(((f-.046)/.024)**2))*([0,0,0,0,0,0,.006,.002,-.005,-.004,.002][g]||0),u+=Math.exp(-((h/.03)**2))*([0,0,.001,.001,.003,.003][g]||0)}return[h,d,u]}),i([[1.601,.006,.007,0,.118,.44],[1.607,.015,.014,0,.118],[1.613,.014,.019,0,.119],[1.628,.011,.015,0,.113],[1.65,.009,.01,0,.105],[1.673,.012,.007,0,.1]],1,12);for(let h of[-1,1]){let d=(f,p,E=.101)=>[h*f*a,p,E];e(...d(.09,1.624,.002),.014,.031,.021,.92,10,7,-h*.21),e(...d(.097,1.626,.013),.008,.019,.011,.48,8,6),e(...d(.097,1.62,.018),.007,.01,.008,.92,8,5),t([[h*.093*a,1.602,.012,.0035],[h*.102*a,1.623,.021,.003],[h*.104*a,1.644,.016,.004],[h*.097*a,1.651,.006,.003],[h*.091*a,1.65,-.004,.002]],.004,1.02),e(h*.012,1.609,.119,.008,.008,.009,.89),e(h*.009,1.604,.124,.004,.0024,.004,.24,8,5);let u=(.035+.0014*Vt(r*1.74))*a,m=1.649+(r%2?0:.002),g=(f,p,E,C=0)=>[h*(u+f*.02),m+p+E*(1-f*f)+f*(r%3===1?.001:.003),.098-.0085*f+.0015*(1-f*f)+C];n(10,4,(f,p)=>g(2*f-1,0,.0054*(p*2-1),.0015*Vt(p*fh)),.88),e(h*u,m,.101,.0047,.0049,.0019,.3,12,6),t(Bi(10,f=>g(2*f-1,0,.0053,7e-4)),.00165,.22),t(Bi(10,f=>g(2*f-1,.0017,.006,5e-4)),.0024,.98),t(Bi(10,f=>g(2*f-1,-5e-4,-.005,-1e-4)),.0017,.73),t(Bi(10,f=>g(2*f-1,.0045,.007,0)),.001,.48),t(Bi(9,f=>[h*(.012+.055*f)*a,1.665+(.005+.003*Yt(r*4))*Vt(f*2.75)+(r%2?.001:-.002),.107-.026*uh(f,1.65),.0045-.004*f*f]),.003,.32),A!==2&&t(Bi(10,f=>[h*(.002+.04*f),1.598-(A===1?.013:.006)*uh(f,1.5),.117-.012*f,.002+.004*Vt(f*3.6)]),.003,.3)}for(let h of[-1,1])t(Bi(12,d=>{let u=d*2-1;return[u*.026,1.583+h*.0026*(1-u*u)+.002*u*u,.116-.005*u*u,.001+.0027*(1-u*u)]}),.002,.83);t(Bi(12,h=>[.052*(h-.5),1.583+.006*(h-.5)**2,.117-.021*(h-.5)**2]),9e-4,.27),A===1&&t([[0,1.568,.112,.006],[0,1.547,.11,.011],[0,1.521,.096,.001]],.004,.33)}else{i([[1.54,.053,.064,0,.029],[1.59,.085,.095,0,.011],[1.698,.093,.103],[1.765,.069,.079]],.98,8,.8),e(0,1.642,.108,.012,.03,.021,.93,5,3);for(let l of[-1,1])e(.037*l,1.648,.099,.024,.005,.007,.36,6,3,l*.07),e(.034*l,1.661,.103,.026,.004,.006,.26,6,3,l*.06),e(.089*l,1.626,.001,.017,.029,.019,.92,6,4),A!==2&&e(.019*l,1.591,.111,.021,.004,.005,.24,6,3,-.19*l);e(0,1.578,.119,.019,.003,.005,.32,5,3)}let c=(l,h)=>[.102*a*gs(Vt(l),.84)*Yt(h*1.55),1.668+.129*Vt(h*1.57)+(.067*Yt(l)-.01)*(1-h),.117*gs(Yt(l),.84)*Yt(h*1.55)-.006];if(r!==4&&n(o?36:8,o?9:3,(l,h)=>c(l*dn,h),.46,!0),o&&r!==4)for(let l=0;l<32;l++)t(Bi(8,h=>c(l*dn/32+h*.4,h)),.00265,.71,4);if(r===4){i([[1.687,.1,.115],[1.714,.101,.117],[1.724,.103,.118],[1.78,.088,.105,0,-.015],[1.805,.078,.092,0,-.039]],.41,14,.63),i([[1.692,.101,.117],[1.7,.105,.12],[1.706,.101,.119]],.57,14,.63,null,!1),s(0,1.825,-.088,.12,.078,.06,.43);for(let l of[-1,1])t([[l*.08,1.72,.035],[l*.092,1.63,.045],[l*.071,1.558,.039],[0,1.53,.079]],.005,.53)}else{let l=r===3||r===7?0:r===6?.039:-.045,h=r===3||r===7?-.084:-.013;if(e(l,1.782,h,.039,.047,.045,.5,o?14:7,o?9:4,.25),e(l-.009,1.815,h-.002,.033,.03,.035,.46),o)for(let d=-3;d<=3;d++)t(Bi(14,u=>[l-.006+.037*Yt(u*dn),1.813+.028*Vt(u*dn),h+d*.008]),.0036,.56,4),na(d)<2&&t(Bi(14,u=>[l+.039*Yt(u*dn),1.793+d*.005,h+.044*Vt(u*dn)]),.003,.7,4)}}function dh(i,e){let t=ai(),{loft:n,oval:s,block:r,cord:o,patch:a}=t,A=i>1&&i<6,c=i%3,l=e?16:7;r(0,.026,0,.42,.052,.382,.48);for(let u of[-1,1]){let m=u*.115,g=.027*u*(i%2?1:-1);if(n([[.053,.057,.148,m,g+.036],[.083,.059,.147,m,g+.04],[.11,.05,.134,m,g+.042],[.157,.054,.082,m,g]],.69,l,.68,([f,p,E])=>[f+u*.12*(E-g),p+.034*Math.max(0,(E-g-.14)/.045)**2,E]),n([[.111,.052,.065,m,g],[.243,.068,.074,m,g],[.393,.072,.078,m,g],[.5,.064,.067,m,g],[.533,.089,.087,m,g],[.641,.09,.093,m,g]],.68,l),e)for(let f=0;f<6;f++){let p=.168+f*.054,E=.064+.01*Vt(f*.6);n([[p,E,E+.004,m,g],[p+.009,E+.001,E+.006,m,g]],.88,l,1,([C,B,M])=>[C,B+.11*(C-m),M],!1)}}if(n([[.574,.237,.17,0,0,.62],[.593,.235,.17],[.722,.209,.153],[.88,.205,.14],[1.085,.18,.12],[1.32,.216,.142],[1.398,.218,.116],[1.422,.204,.112],[1.481,.092,.086]],.82,l*2,.83,([u,m,g],f)=>[u,m+.013*Yt(f),g+Vt(f*14)*.005*Math.max(0,1.2-m)]),e){o([[-.213,.586,.068],[-.149,.687,.141],[-.102,.821,.143],[-.097,.984,.131],[-.117,1.13,.118]],.009,.63);for(let u=0;u<5;u++)o([[.14,.789-u*.04,.111,.002],[.047,.832-u*.02,.151,.007],[0,.854-u*.02,.145,.001]],.007,.94)}if(o([[.085,1.456,-.011],[.082,1.444,.079],[.01,1.384,.137],[-.106,1.3,.137],[-.173,1.239,.104],[-.198,1.204,.061]],.028,.63,8),o([[-.092,1.453,-.01],[-.069,1.448,.087],[.006,1.378,.15],[.038,1.348,.136,.013],[.051,1.33,.108,.001]],.025,.88,8),!A)n([[.993,.196,.138],[1.061,.194,.135]],.46,l,.8),r(.055,1.023,.137,.074,.061,.021,.86);else if(n([[.83,.235,.169],[.985,.213,.15],[1.15,.212,.147],[1.325,.236,.166],[1.398,.198,.123],[1.414,.111,.107]],.52,l,.78),e){let m=(g,f,p=0)=>{let E=(g-.5)*dn/24,C=.826+.077*f,B=na(f-3.5)/3.5;return[(.209+.025*B+p)*gs(Vt(E),.78),C+.019*Yt(E*2)*f/7,(.15+.018*B+p)*gs(Yt(E),.8)]};for(let g=0;g<7;g++)for(let f=0;f<24;f++){let p=(C,B)=>m(f+C*.951,g+B*.95,.004+.007*B),E=.83+.065*Vt(f*57+g*33);a(2,2,p,(C,B)=>E*(.81+.28*B));for(let C of[0,1])a(2,1,(B,M)=>m(f+B*.951,g+C*.95,(.004+.007*C)*M),.69);if(f<=4||f>=20)for(let C of[.2,.77])s(...p(C,.72),.0037,.0048,.0037,1.02,4,3)}for(let g of[-1,1]){o([[g*.126,1.315,.134],[g*.127,1.385,.12],[g*.126,1.427,.073],[g*.14,1.427,-.04],[g*.14,1.364,-.118]],.017,.86);for(let f=0;f<3;f++)n([[1.214+.064*f,.091,.115,g*.222,0],[1.267+.064*f,.08,.111,g*.214,0],[1.292+.064*f,.06,.09,g*.201,0],[1.301+.064*f,.04,.071,g*.189,0]],.77+.12*(f%2),12,.91)}}for(let u of[-1,1]){let m=c===0?u<0?.04:.336:c===1?u>0?.05:.362:.253,g=m<.1?.775:c===1?1.161:1.016;i===6&&(m=u>0?.264:.279,g=u>0?.919:1.085),i===7&&(m=u<0?.072:.29,g=u<0?.758:1.233);let f=u*(m<.1?.262:c===2?.058:i===6?.074:.167),p=u*.219,E=u*.26;if(o([[u*.16,1.384,-.011,.07],[p,1.339,0,.092],[E,1.11,.01,.077],[E,1.041,.043,.083],[(f+E)/2,(1.011+g)/2,m*.433,.079],[f,g,m*.82,.077]],.08,.83,l),e){for(let b=0;b<3;b++)o([[p,1.178-.044*b,.033,.004],[u*.324,1.209-.044*b,.023,.012],[u*.29,1.134-.04*b,-.041,.003]],.009,.92);let M=[f,g,m*.82];o([[(f+E)*.5,(1.011+g)/2,m*.433,.081],M],.08,.71,l),o([M,[f,m<.1?g-.016:g,m*.89,.07],[f,m<.1?g-.019:g,m*.886,.043]],.079,.45,l)}let C=g-(m<.1?.079:0),B=m<.1?m:m+.018;if(o([[f,g,m*.72,.056],[f,m<.1?g-.045:g,m*.934,.045],[f,C,B,.042]],.045,.91,e?10:5),s(f,C,B,.046,.062,.057,.98,l,e?7:4),e){for(let M=0;M<4;M++)s(f-u*.011,C-.031+M*.021,B+.032,.034,.012,.028,.89,9,5);s(f-u*.038,C+.025,B+.017,.018,.033,.021,.91,9,5,u*.32)}}T2(t,i,e);let h=t.done(),d=h.attributes.position;for(let u=0;u<d.count;u++){let m=d.getX(u),g=d.getY(u),f=d.getZ(u);if(g<1.48)continue;let p=Math.min(1,(g-1.48)/.061);d.setXYZ(u,m*(1+p*(.046*Vt(i*1.9)+.044*Yt(i*1.4)*Math.max(0,(1.68-g)/.14))),g+p*((g-1.67)*.058*Vt(i*2.91)-.006),f+p*Math.max(0,(1.636-g)/.086)*.007*Yt(i*2.734))}return h}function hd(){let i=ai(),{loft:e,patch:t,cord:n,oval:s}=i;function r(a,A){t(22,a.length-1,(c,l,h)=>{let[d,u,m,g]=a[h];return[m*Vt(c*dn),u-g*Yt(c*dn),d]},A,!0)}r([[-.89,1.116,.01,.033],[-.853,1.09,.132,.152],[-.782,1.085,.197,.206],[-.66,1.078,.226,.242],[-.55,1.064,.231,.243],[-.416,1.045,.232,.24],[-.265,1.018,.25,.267],[-.113,1.012,.274,.292],[.075,1.015,.271,.286],[.225,1.025,.241,.274],[.379,1.035,.224,.26],[.46,1.035,.186,.208],[.513,1.045,.11,.134],[.535,1.069,.01,.01]],.93),e([[1.044,.189,.23,0,.293],[1.168,.201,.302,0,.29],[1.234,.182,.298,0,.31],[1.334,.15,.257,0,.376],[1.451,.119,.198,0,.465],[1.54,.102,.157,0,.56],[1.619,.084,.117,0,.628],[1.657,.05,.06,0,.646]],.97,20);let o=[[0,1.286,.01,.044],[0,1.36,.116,.044],[0,1.458,.217,.041],[0,1.558,.344,.038],[0,1.64,.458,.037],[0,1.66,.604,.042],[0,1.655,.728,.031],[0,1.605,.796,.016]];n(o,.04,.55,12);for(let a=0;a<o.length-1;a++)for(let A=0;A<8;A++){let[c,l,h,d]=o[a],u=o[a+1],m=l+(u[1]-l)*A/8,g=h+(u[2]-h)*A/8;for(let f of[-1,1])n([[f*d,m-.026,g+.036,.005],[f*(d+.002),m,g,.004],[f*d*.6,m+.035,g-.016,.002]],.003,.64,4)}for(let a of[-1,1]){let A=a*.151;for(let c of[!0,!1]){let l=c?.314:-.65;e((c?[[.003,.056,.072,.024],[.043,.049,.056,.018],[.066,.041,.048,.006],[.128,.038,.04,-.018],[.16,.043,.047,-.02],[.195,.031,.036,-.016],[.39,.031,.043,-.025],[.439,.046,.054,-.021],[.49,.046,.049,-.024],[.531,.04,.046,-.032],[.671,.057,.067,-.055],[.771,.075,.084,-.065],[.864,.091,.114,-.037],[.968,.096,.14,-.006],[1.061,.089,.12,-.008],[1.16,.048,.064,-.078]]:[[.003,.056,.071,.005],[.054,.048,.06,-.003],[.123,.036,.048,-.034],[.161,.043,.049,-.044],[.225,.032,.039,-.037],[.376,.035,.045,-.039],[.463,.045,.06,-.058],[.514,.053,.074,-.053],[.619,.067,.086,-.012],[.724,.075,.123,.075],[.827,.082,.145,.074],[.924,.097,.176,.008],[1.044,.097,.193,-.015],[1.184,.076,.147,-.026],[1.254,.045,.091,-.042]]).map(([d,u,m,g])=>[d,u,m,A,l+g,d<.06?.47:.84]),1,14)}}r([[.491,1.491,.01,.03],[.554,1.486,.088,.098],[.652,1.5,.126,.139],[.736,1.501,.119,.132],[.791,1.486,.104,.117],[.847,1.451,.092,.103],[.954,1.39,.071,.086],[1.016,1.363,.078,.087],[1.067,1.345,.081,.078],[1.108,1.332,.061,.054],[1.12,1.332,.005,.014]],.99),s(0,1.289,1.02,.076,.048,.091,.88,15,10);for(let a of[-1,1])s(a*.079,1.468,.681,.059,.093,.106,.96,15,9),s(a*.096,1.531,.777,.026,.024,.034,.52,14,8),s(a*.107,1.534,.782,.018,.017,.019,.87,12,8),n([[a*.117,1.519,.734],[a*.126,1.553,.766],[a*.112,1.553,.803],[a*.085,1.536,.855]],.009,1,8),e([[1.58,.039,.048,a*.062,.65],[1.629,.041,.043,a*.078,.646],[1.687,.024,.03,a*.094,.66],[1.732,.003,.005,a*.099,.681]],.88,12),s(a*.087,1.666,.691,.016,.042,.008,.36,12,6,-a*.2),s(a*.063,1.363,1.072,.027,.032,.028,.94),s(a*.073,1.363,1.088,.013,.021,.013,.31),n([[a*.064,1.313,.995],[a*.079,1.309,1.053],[a*.057,1.302,1.099],[0,1.303,1.117]],.005,.26);n([[0,1.232,-.773,.062],[0,1.177,-.902,.065],[0,1.109,-.934,.049],[0,1.059,-.942,.061],[0,.931,-.951,.053],[0,.813,-.958,.027],[0,.796,-.96,.001]],.04,.65,14);for(let a=-3;a<=3;a++)n([[a*.011,1.051,-.991,.006],[a*.014,.959,-.991,.005],[a*.007,.838,-.979,.004]],.006,.72);return i.done()}function ud(i){let e=ai(),{loft:t,block:n,oval:s,cord:r}=e,o=i<2||i>=6;for(let a of[-1,1]){t([[.051,.063,.128,a*.116,.035],[.14,.055,.068,a*.114],[.604,.078,.083,a*.115]],.61,5);let A=i%3===0?a>0:i%3===1?a<0:!0;r([[a*.173,1.378,0],[a*.245,1.268,0],[a*.271,1.008,.032],[a*.178,A?1.076:.714,A?.365:.022,.045]],.083,.76,5)}return t([[.574,.237,.167,0,0,.62],[.841,.213,.162],[1.01,.193,.14],[1.342,.217,.152],[1.447,.118,.096]],o?.84:.77,7,.76),o&&t([[.994,.198,.146],[1.061,.193,.141]],.43,7,.75,null,!1),t([[1.429,.077,.072],[1.525,.076,.071],[1.561,.069,.09,0,.022,1.9],[1.68,.096,.113,0,.006,2.2],[1.764,.078,.092]],.49,7,.75),s(-.038,1.789,-.008,.044,.051,.044,.52,5,3),i===4&&n(0,1.773,-.038,.18,.133,.207,.5),e.done()}var{sin:Xe,cos:rt,PI:Mt,abs:Ai,pow:ia}=Math,ci=(i,e=1)=>new We(i).multiplyScalar(e).toArray(),$s=(i,e)=>Array.from({length:i+1},(t,n)=>e(n/i)),Ye=(i,e)=>Math.exp(-(i*i)/(e*e)),er=i=>Math.max(0,Math.min(1,i)),Kt=(i,e)=>i.map(t=>t*e);function D2(i,e){let{loft:t,patch:n,cord:s,oval:r,done:o}=ai(),a=ci([5069656,8408121,4609109,6836806][i]),A=ci([3359810,6896176,4013120,5584171][i]),c=ci(8679778),l=ci(2959657),h=ci(8996913),d=ci(11830366),u=ci([11438192,12031612,12226934,11240815][i]),m=ci(8476997),g=ci(4470319);t([[.001,.194,.16,0,.014],[.022,.194,.16,0,.014],[.029,.188,.151,0,.014]],c,16,.23);for(let k of[-1,1]){let Y=k*.088,pe=([S,O,q])=>[S+k*.101*q,O,q];t([[.029,.061,.136,Y,.028],[.032,.066,.143,Y,.028],[.048,.065,.141,Y,.028],[.051,.062,.139,Y,.028]],l,12,.33,pe),t([[.05,.062,.139,Y,.029],[.083,.064,.138,Y,.028],[.092,.061,.133,Y,.028],[.101,.064,.098,Y,-.009],[.122,.057,.08,Y,-.014]],c,16,.5,S=>{let[O,q,Q]=pe(S);return[O,q+.014*Ye(Q-.164,.041),Q]});for(let S=0;S<4;S++)s($s(6,O=>{let q=.082+S*.016+.009*Xe(O*Mt);return pe([Y+.11*(O-.5),.087+.011*Xe(Mt*O)+.007*Ye(q-.164,.045),q])}),.0025,l,5);t([[.092,.071,.077,Y,-.015,.69],[.12,.071,.077,Y,-.015],[.243,.083,.092,Y,-.025],[.383,.087,.097,Y,-.022],[.47,.084,.09,Y,-.012],[.669,.082,.099,Y,0,.65]],ci(4408386),14,.69,([S,O,q],Q)=>[S,O+.009*Xe(Q+1),q-.004*rt(5*Q+O*4)])}let f=[[.472,.209,.18,-.01],[.479,.212,.181,-.011],[.507,.209,.18,-.01],[.541,.207,.177,-.007],[.625,.202,.172,0],[.712,.19,.163,0],[.786,.177,.153,0],[.876,.161,.146,.007],[.91,.153,.14,.01],[.943,.151,.136,.01],[1.012,.163,.136,.016],[1.096,.167,.14,.018],[1.132,.17,.139,.018],[1.17,.174,.138,.019],[1.238,.18,.135,.016],[1.291,.184,.131,.015],[1.335,.185,.125,.012],[1.38,.202,.113,.009],[1.397,.201,.111,.007],[1.413,.19,.105,.005],[1.431,.163,.094,.004],[1.448,.132,.088,.003],[1.477,.079,.079,0]],p=([k,Y,pe],S)=>{let O=er((1-Y)*1.83),q=.48*i,Q=Xe(12*S+3*Y+q)+.58*Xe(15*S-2*Y-q)+.33*rt(8*S-5*Y+i),R=O*(.011*Q+.004*rt(16*S+3*Y)),ee=Ye(Y-1.23,.186)*er(rt(S)*2),ae=Xe((Y-k*.96)*51+q+4*k*k)+.46*Xe((Y-k*1.26)*88-3*q),de=Ai(k),Ie=Y-1.33+de*.24+.02*i,Ue=(Ye(Ie-.048,.02)-.72*Ye(Ie-.017,.016)+.82*Ye(Ie+.04,.017))*Ye(de-.132,.062);return[k+R*Xe(S),Y+O*(.041*rt(S)+.009*Xe(3*S+q)),pe+R*rt(S)+.007*ee*ae+.007*Ue*rt(S)]},E=[];for(let k=0;k<f.length;k++){if(k>0&&f[k][0]>1.07){let Y=f[k-1],pe=f[k],S=Math.ceil((pe[0]-Y[0])/(e?.012:.023));for(let O=1;O<S;O++)E.push(Y.map((q,Q)=>q+(pe[Q]-q)*O/S))}E.push(f[k])}t(E.map(([k,Y,pe,S])=>[k,Y,pe,0,S,.98-.31*Ye(k-.914,.13)-.2*Ye(k-.477,.02)]),a,e?48:36,.82,p,!1);for(let[k,Y,pe]of[[.469,.017,l],[.486,.009,h],[.507,.004,d]])t([[k,.213,.183,0,-.01],[k+Y,.213,.183,0,-.01]],pe,36,.82,p,!1);t([[.47,.213,.183,0,-.01],[.473,.196,.164,0,-.01],[.574,.175,.151,0,-.01]],l,36,.82,p,!1),t([[.897,.166,.148,0,.011],[.903,.169,.15,0,.011],[.939,.167,.149,0,.011],[.945,.164,.147,0,.011]],l,20,.76,null,!1);for(let k of[-.017,.027])s([[-.163,.927,k],[-.188,.848,k],[-.195,.784,k]],.005,l);t([[.676,.015,.031,-.208],[.69,.022,.045,-.207],[.789,.019,.038,-.199],[.797,.018,.038,-.194]],ci(6111283),10,.49),t([[.774,.021,.041,-.201],[.783,.021,.041,-.2]],l,10,.49,null,!1);let C=ci(6378050);s([[-.153,.928,.061,.009],[-.184,.835,.079,.012],[-.202,.729,.094,.012],[-.211,.64,.11,.006]],.011,C,7),s([[-.177,.853,.075],[-.192,.846,.085],[-.201,.847,.04]],.004,l,5);let B=[0,.071,.12,.17,.218,.29,.35,.43,.488,.549,.58,.626,.687,.724,.728,.751,.756,.773,.779,.822,.879,.889,.901,.913,.919,.949,.956,.988,1];for(let k of[-1,1]){t([[.916,.044,.053,.165,.138],[.936,.073,.071,.178,.107],[.963,.084,.089,.183,.092],[1.047,.078,.092,.188,.061],[1.081,.086,.087,.187,.042],[1.139,.074,.081,.185,.023],[1.257,.074,.073,.179,.007],[1.308,.072,.082,.18,.004],[1.347,.065,.084,.171,.001],[1.373,.06,.082,.164,-.001],[1.394,.053,.072,.158,.001],[1.409,.05,.066,.142,.001],[1.426,.036,.055,.121,.004],[1.441,.014,.032,.096,.006],[1.448,.002,.008,.085,.006]].map(([S,O,q,Q,R])=>[S,O,q,k*Q,R]),a,e?28:18,.95,([S,O,q],Q)=>{let R=.008*Xe(4*Q+17*O+i)*Ye(O-1.138,.116)+.006*Xe(6*Q-20*O+i)*Ye(O-1.28,.105);return[S+R*Xe(Q),O+.005*rt(Q)+.005*Xe(2*Q+4*O),q+R*rt(Q)]},!1);let pe=(S,O)=>rt(O*(20+i)+2*Xe(S+.5*k)+.6*Xe(4*S+5*O+i))+.29*rt(34*O-3*Xe(S));n(e?27:16,B.length-1,(S,O,q)=>{let Q=B[q],R=S*2*Mt,ee=.078+.02*Q+(1-Q**4)*(.0075*pe(R,Q)+.004*rt(R*3+Q*5))+.002*k*Q,ae=.186*(1-Q)+.008*k*Q+.005*(1-Q**6),de=.105+(.092+.008*Xe(1.9*i))*Xe(Q*Mt/2),Ie=.994-.081*Xe(2.28*Q)+.026*Xe(2.3*i)+k*(1-Q)*.018*rt(i),Ue=.78*(1-Q);return[k*(ae+Xe(Ue)*ee*rt(R)),Ie+Xe(R)*ee*(1.12+.042*rt(5*R+Q*11)),de+rt(Ue)*ee*rt(R)]},(S,O,q)=>{let Q=B[q],R=Q<.726?a:Q>.952||Q>.752&&Q<.775?h:Q>.89&&Q<.915?d:A;return Kt(R,.86+.156*pe(S*2*Mt,Q)+.066*Xe(Mt*Q)-.13*Ye(Q-.99,.055))},!0)}let M=(k,Y)=>{let pe=1;for(;pe<f.length-1&&f[pe][0]<Y;)pe++;let S=f[pe-1],O=f[pe],q=er((Y-S[0])/(O[0]-S[0])),Q=ee=>S[ee]+(O[ee]-S[ee])*q,R=Math.asin(Math.sign(k)*er(Ai(k)/Q(1))**(1/.82));return p([k,Y,Q(3)+Q(2)*rt(R)**.82],R)[2]};for(let k of[-1,1]){let Y=[-.5,-.38,-.34,-.3,-.235,.22,.28,.41,.5],pe=[l,l,d,d,h,h,l,l,A];n(Y.length-1,k>0?32:13,(S,O,q,Q)=>{let R=1-O,ee=k*(.071-.218*ia(R*(k>0?1:.393),1.16))+.048*Y[Q]+.003*Xe(i+11*R),ae=1.458-R*(k>0?.415:.154),de=M(ee,ae)+(k>0?.009:.003)+.005*rt(Mt*Y[Q])-(k>0?.018:.008)*Ye(R-1,.058);return[ee,ae,de]},(S,O,q,Q)=>pe[Q])}t([[1.423,.076,.077,0,0,.59],[1.508,.068,.069,0,.016,.66],[1.537,.064,.065,0,.024,.72],[1.57,.066,.068,0,.022,.83]],u,24);let b=([k,Y,pe],S)=>[k,Y-.032*rt(S)+.012*Xe(2*S+i*.12)+.003*rt(5*S+i),pe+.004*Xe(4*S)];t([[1.421,.091,.089,0,.007,.83],[1.453,.104,.101,0,.018],[1.479,.106,.104,0,.023],[1.502,.101,.099,0,.021],[1.519,.086,.082,0,.021,.79],[1.526,.077,.075,0,.021,.68],[1.523,.063,.066,0,.021,.61],[1.505,.052,.055,0,.018,.54]],A,e?40:24,.87,b,!1),t([[1.444,.1,.097,0,.013],[1.446,.102,.101,0,.017],[1.452,.105,.103,0,.018],[1.456,.106,.104,0,.018],[1.458,.1,.098,0,.017]],h,e?40:24,.87,b,!1);let T=[1.012,.959,1.016,1.068][i],L=[1.03,.91,.96,1.09][i],_=[1.04,1.06,1.054,1.11][i],w=[1.03,1.12,1.09,1.18][i],U=[2,4,3,3][i],X=[.5,-.9,1.4,-.2][i],N=(k,Y,pe)=>[.001*k,.001*Y,.001*pe],F=[[1500,12,79,59],[1504,18,94,51],[1509,24,111,42],[1514,35,127,27],[1521,45,135,15],[1528,55,137,2],[1536,61,135,-13],[1544,66,132,-26],[1554,70,135,-43],[1568,74,135,-56],[1580,78,132,-67],[1591,81,129,-72],[1604,84,126,-76],[1615,85,124,-78],[1630,84,125,-79],[1641,83,127,-78],[1656,83,126,-76],[1678,82,124,-72],[1698,79,119,-65],[1719,70,108,-59],[1737,53,93,-43],[1751,13,51,6]];function J(k){let Y=1;for(;Y<F.length-1&&F[Y][0]<k;)Y++;let pe=F[Y-1],S=F[Y],O=er((k-pe[0])/(S[0]-pe[0])),q=F[Math.max(0,Y-2)],Q=F[Math.min(F.length-1,Y+1)],R=ee=>pe[ee]+(S[ee]-pe[ee])*O*O*(3-2*O)+(S[0]-pe[0])*O*(1-O)*((1-O)*(S[ee]-q[ee])/(S[0]-q[0])-O*(Q[ee]-pe[ee])/(Q[0]-pe[0]));return[R(1)*T*(1+(L-1)*Ye(k-1546,40)),R(2)+U*Ye(k-1526,18),R(3)]}let te=1616+[1,0,1,-1][i],ne=[34,33,34,36][i],se=1556+[0,1,2,-1][i],re=k=>se+[2,-1,2,-2][i]*(k/26)**2+.91*Ye(Ai(k)-6,4)+.65*Xe(k*.132+i);function ge(k,Y,pe=J(Y)){let[S,O,q]=pe,Q=Ai(k),R=Math.min(1,Q/S),ee=Q-ne,ae=Y-te,de=Q-19-.46*(1578-Y),Ie=9.8*Ye(Q-47,22)*Ye(Y-1598,16);Ie-=5.6*Ye(Q-46,17)*Ye(Y-1562,19),Ie+=3.6*Ye(Q-56,14)*Ye(Y-1539,13),Ie-=2.3*Ye(Q-67,8)*Ye(Y-1636,20),Ie+=1.21*Math.sign(k)*Ye(Q-38,21)*Ye(Y-1593,19),Ie+=4.6*Ye(Q-13,19)*Ye(Y-1564,20),Ie-=2.5*Ye(de,4.7)*Ye(Y-1565,i===1?9:18),Ie+=1.7*Ye(de-6,6)*Ye(Y-1567,21),Ie+=8.5*w*Ye(ee,27)*Ye(ae-17+.07*ee,8),Ie-=7.8*w*Ye(ee,21)*Ye(ae,8.7),Ie-=1.7*Ye(ee,16)*Ye(ae+10-.09*ee,2.2),Ie+=1.1*Ye(Q,18)*Ye(Y-1631,10),Ie-=.94*Ye(Q-6,2.2)*Ye(Y-1637,7),Ie-=1.7*Ye(Q-55,6)*Ye(ae-(Q-50)*.33,2.2),Ie+=2.3*Ye(ee,13)*Ye(ae+8,5),Ie+=_*(17.2*Ye(Q,11.6)*Ye(Y-1604,27)+14.4*Ye(Q,12.9)*Ye(Y-1589,9.6)+16*Ye(Q-13,6)*Ye(Y-1586,6.8)-4.1*Ye(Q-19.3,3)*Ye(Y-1587,7)),Ie+=2.8*Ye(Q,4)*Ye(Y-1580,6),Ie-=5*Ye(Q-9.6,4.5)*Ye(Y-1581,2.1),Ie+=1.88*(Ye(Q-4,3)-Ye(Q,3))*Ye(Y-1570,7);let Ue=Y-re(k);Ie+=(5.8*Ye(Ue-3.5,3.7)+6.8*Ye(Ue+3.6,3.8)-2.7*Ye(Ue,1.45))*Ye(Q,19),Ie-=2.7*Ye(Q-24,4)*Ye(Ue,5),Ie+=2.4*Ye(Q,21)*Ye(Y-1531,11),Ie-=3.2*Ye(Q,19)*Ye(Y-1547,3.5);let G=Math.sqrt(Math.max(0,1-R**2.48));return(O+q)*.5+((O-q)*.5+Ie)*G}let $=[1500,1504,1509,1514,1521,1528,1536,1544,1549,1552,1555,1557,1559,1562,1565,1570,1576,1580,1583,1586,1589,1592,1595,1599,1603,1607,1610,1613,1616,1619,1622,1626,1630,1635,1641,1651,1663,1678,1698,1719,1737,1751];if(e)for(let k=$.length-1;k>0;k--){let Y=$[k-1],pe=$[k],S=Math.ceil((pe-Y)/(Y>=1548&&pe<=1592?1.3:Y>1639?7:2.4));for(let O=1;O<S;O++)$.splice(k+O-1,0,Y+(pe-Y)*O/S)}let ue=e?80:40,Ee=e?17:9,Ce;n(ue+Ee,$.length-1,(k,Y,pe,S)=>{let O=$[pe],q=J(O),[Q,R,ee]=q;if(S>ue){let v=Mt*(S-ue)/Ee;return Ce=Kt(u,.75),N(Q*rt(v),O,(R+ee)*.5-(R-ee)*.5*Xe(v))}let ae=2*S/ue-1,de=Q*ae*(.78+.22*ae*ae),Ie=Ai(de),Ue=.18*Ye(Ie-ne,25)*Ye(O-te,8)+.23*Ye(Ie,19)*Ye(O-1579,4)+.54*Ye(Ie-9.6,4.5)*Ye(O-1581,1.7)+.15*Ye(Ie-19-.46*(1578-O),3.7)*Ye(O-1567,17)+.16*Ye(Ie,22)*Ye(O-1546,4)+.1*Ye(Ie-22,6)*Ye(O-1568,13),G=Ye(O-re(de),4)*Ye(Ie,21);return Ce=u.map((v,D)=>v*(1-Ue)*(.99+.09*Ye(O-1598,17))*(1-(D?.33:.12)*G)),N(de,O,ge(de,O,q))},()=>Ce,!0);for(let k of[-1,1]){let Y=[17,17.1,16.5,16.2][i],pe=[3.7,4.5,4.4,3.6][i],S=(R,ee=0,ae=0,de=0)=>{let Ie=k*(ne+Y*R),Ue=1-R*R,G=te+[1.2,2.1,.87,.55][i]*R+ee*Ue+ae+k*.43;return N(Ie,G,ge(Ie,G)+Ue*(5.4-.53*Ai(ee)*(Ai(ee)/4))+de)};n(e?21:12,6,(R,ee)=>S(k*(2*R-1),-3.4+ee*(3.4+pe),0,.48),(R,ee)=>Kt(u,.94+.21*Xe(ee*Mt))),n(e?16:8,5,(R,ee)=>{let ae=(R-.5)*10.7+X,de=k*ae/Y;return S(de,(ee*2-1)*3.25*Math.sqrt(Math.max(.12,1-(2*R-1)**2)),0,1.12)},Kt(g,1.02));for(let[R,ee,ae,de,Ie]of[[pe,.22,1,1.25,Kt(m,.88)],[pe,1.8,.43,1.75,u],[pe,4.5,-1.2,.84,Kt(m,.96)],[-3.4,-.52,.35,1.46,Kt(u,.93)]])s($s(e?19:10,Ue=>[...S(Ue*2-1,R,ee,ae),de*.001*(.43+.57*Xe(Ue*Mt))]),.001,Ie,4);let O,q=[[.01,-.8,.61],[.43,-1.9,.68],[.56,1.7,1],[.72,2.5,.91],[.85,6.1,1.03],[.96,4.2,.98],[1,1.4,.9],[.96,-4.2,.83],[.71,-9,.79],[.1,-10,.72]],Q=(R,ee,ae)=>{let de=rt(R)*ee,Ie=Xe(R)*ee,Ue=(15.5+2.3*de)*Ie;return N(k*(T*87+3*de+.59*Ue+.81*ae),1597+29*de+1.94*Ie,27-3*de-.8*Ue+.59*ae)};n(e?28:13,q.length-1,(R,ee,ae)=>{let[de,Ie,Ue]=q[ae],G=R*2*Mt;return O=Kt(u,Ue-.11*Xe(G)),Q(G,de,Ie+Ye(G-Mt,.61)*2)},()=>O,!0),s($s(e?15:8,R=>[...Q(-1.23+3.77*R,.49+.13*R,2.86),.0012+.0015*Xe(R*Mt)]),.0026,u,5),r(k*T*.09,1.591,.036,.0053,.008,.0061,Kt(u,.87),8,6,-k*.37),n(e?12:7,3,(R,ee)=>{let ae=5.1+10.6*(k>0?R:1-R),de=1580.3+1.1*Xe(R*Mt)+(ee-.5)*2.45*Xe(R*Mt);return N(k*ae,de,ge(k*ae,de)+.68)},Kt(m,.43)),n(e?25:14,e?10:4,(R,ee)=>{let ae=k>0?R:1-R,de=k*(12+51*ae),Ie=1632.4+6.7*Xe(ae*Mt*.97)-[4,2,3,3][i]*ae+(ee-.5)*(4.8+3.6*Xe(4.7*ae))+.85*Xe(6*ae+i+k);return N(de,Ie,ge(de,Ie)+.17+Xe(ee*Mt)*(1.69+.4*rt(18*ee-9*ae)))},(R,ee)=>Kt(g,2.32+.5*rt(R*9)+1.21*rt(ee*18-9*R)+4.8*Ai(ee-.5))),i!==1&&n(e?26:13,e?12:5,(R,ee)=>{let ae=k>0?R:1-R,de=k*(1.3+[34,32,32,39][i]*ae),Ie=1570.4-[10,7,6,18][i]*ia(ae,1.47)+(ee-.5)*(4.9+4.6*Xe(4.4*ae))+.45*Xe(16*ee+3*ae);return N(de,Ie,ge(de,Ie)+.28+1.74*Xe(Mt*ee)+.35*rt(24*ee+4*ae))},(R,ee)=>Kt(g,2.3+.87*Xe(24*ee+4*R)+3.4*Ai(ee-.5)))}if(s($s(e?34:17,k=>{let Y=(k-.5)*48,pe=re(Y);return[...N(Y,pe,ge(Y,pe)+1.37),44e-5+7e-4*Xe(Mt*k)]}),.001,Kt(m,.72),5),(i===0||i===3)&&n(e?26:13,e?16:9,(k,Y)=>{let pe=1502+39*Y+Xe(26*k)*1.4-6*(2*k-1)**2,S=(k*2-1)*(2+Y*(i===0?13:20))+1.8*Xe(2*k+3*Y),O=ge(S,Math.max(pe,1516))+.83+(3.7*Xe(Mt*Y)+.69*rt(39*k+Y*4))*Xe(Mt*k)-Math.max(0,1516-pe)*.53;return N(S,pe,O)},(k,Y)=>Kt(g,1.6+.68*Xe(33*k)+Y*.51+1.43*Y**4)),n(e?100:38,e?13:6,(k,Y)=>{let pe=2*Mt*k,S=rt(pe),O=1607+60*S+4*rt(3*pe+i)+2.2*Xe(9*pe)+1.4*Xe(17*pe+2*i),q=O+(1696-O)*Y,Q=J(q),[R,ee,ae]=Q,de=R*Xe(pe),Ie=S>0?ge(de,q,Q):(ee+ae)*.5+(ee-ae)*S*.5,Ue=1.012+.027*Xe(Y*Mt)+.007*Xe(pe*34+Y*3+i);return N(de*Ue,q,(Ie-20)*Ue+20)},(k,Y)=>Kt(g,1.22+.26*Xe(68*Mt*k+3*Y+i)),!0),e)for(let k=-18;k<=18;k++){let Y=k*.085+.012*rt(k*5+i);s($s(7,pe=>{let S=Y+.16*pe*Xe(Y)+.019*rt(3*pe+5*k),q=1607+60*rt(S)+4*rt(3*S+i)+2.2*Xe(9*S)+1.4*Xe(17*S+2*i),Q=q+(1685-q)*pe,R=J(Q),ee=R[0]*Xe(S),ae=ge(ee,Q,R),de=1.019+.023*Xe(pe*Mt*.75)+.004*rt(k*5);return[...N(ee*de,Q,(ae-20)*de+20),28e-5+.0011*Xe(pe*Mt)]}),.001,Kt(g,1.49+.3*rt(k*7)),4)}let we=([k,Y,pe],S)=>[k*T,Y-.008*Xe(S)**2+.004*rt(S),pe];t([[1.679,.093,.113,0,.019],[1.682,.094,.114,0,.019],[1.695,.094,.115,0,.019],[1.698,.092,.113,0,.019],[1.724,.087,.109,0,.013],[1.743,.073,.098,0,.001],[1.752,.049,.089,0,-.007],[1.754,.001,.001,0,-.008]],l,e?48:26,.9,we,!1),t([[1.681,.095,.115,0,.019],[1.686,.095,.116,0,.019]],Kt(g,1.55),e?48:26,.9,we,!1);let W=(k,Y=0)=>{let pe=S=>Math.sign(S)*Ai(S)**.9;return we([.0955*pe(Xe(k)),1.687+Y,.1161*pe(rt(k))+.019],k)};if(e)for(let k of[-.006,.004])s($s(68,Y=>W(Y*2*Mt,k)),.0017,Kt(g,1.91),5);for(let k of[-1,1]){let Y=[.26,.32,.28,.35][i],pe=([O,q,Q])=>[O,q+Math.max(0,.046-Q)*Y,Q];t([[1.732,.022,.094,.024*k,-.006],[1.758,.022,.114,.024*k,-.017],[1.779,.02,.121,.024*k,-.029],[1.782,.02,.119,.024*k,-.029]],g,e?28:16,.44,pe,!1);for(let O of[!0,!1])n(e?28:16,1,(q,Q)=>{let R=q*2*Mt,ee=ae=>Math.sign(ae)*ia(Ai(ae),.44)*Q;return pe([.024*k+(O?.02:.022)*ee(Xe(R)),O?1.782:1.732,(O?-.029:-.006)+(O?.119:.094)*ee(rt(R))])},g,!0);if(e)for(let O=0;O<3;O++)s($s(18,q=>{let Q=-.103+.165*q,R=.0212*ia(Math.max(.001,1-ia(Ai((Q+.025)/.118),2/.44)),.22);return[...pe([k*(.024+R),1.76+O*.005,Q]),42e-5+84e-5*Xe(q*Mt)]}),.0016,Kt(g,1.31),5);let S=[[1684,61],[1652,60],[1626,61],[1604,62],[1581,65],[1558,73],[1543,80],[1530,87],[1521,94],[1514,99]].map(([O,q])=>{let Q=J(O),R=0,ee=Q[0];for(let ae=0;ae<9;ae++){let de=(R+ee)*.5;ge(de,O,Q)>q?R=de:ee=de}return N(k*(R+(O>1645?4.6:2.1)),O,q)});if(S.push(N(k*17,1507,105),N(0,1505,107)),s(S,.0042,l,e?10:6),e){for(let O of[-.0027,.0027])s(S.map(([q,Q,R])=>[q+.002*k,Q,R+O]),.0013,Kt(g,1.68),5);r(...S[0],.007,.009,.007,Kt(g,1.56),12,7)}}let P=o(),H=P.attributes.position,ce=P.attributes.color;for(let k=0;k<H.count;k++){let Y=H.getY(k),pe=H.getX(k),S=H.getZ(k),O=Xe(24*pe+16*Y+i)*Xe(32*Y-17*S)+.41*Xe(pe*72-Y*84+S*71),q=er(.082+.087*O+.03*rt(15*S+i)),Q=(ee,ae)=>ee*(1-q)+c[ae]*q;ce.setXYZ(k,Q(ce.getX(k),0),Q(ce.getY(k),1),Q(ce.getZ(k),2));let R=er((Y-1.474)/.057);if(R>0){let ee=R*[.116,.07,.104,.091][i],ae=R*[-.097,.078,-.027,.113][i],de=Y-1.51+R*(Y-1.628)*[.012,.046,-.028,-.011][i],Ie=S*rt(ee)+de*Xe(ee),Ue=[.016,-.032,.025,.019][i]*R;pe+=Ue*de,H.setXYZ(k,pe*rt(ae)+Ie*Xe(ae),1.51+de*rt(ee)-S*Xe(ee)-pe*Ue,Ie*rt(ae)-pe*Xe(ae))}else Y>.18&&H.setXYZ(k,pe+.005*(Y-.88)*Xe(i)+.0017*O,Y,S+.0016*O)}return P.computeVertexNormals(),P}function fd(i,e,t){let n=new xt,s=[],r=Array.from({length:12},()=>[]);e.forEach((o,a)=>{let A=Math.floor(a/8),c=Math.floor(a/2)%4,l=e.length<=4?a:(c*3+a%2*2+A)%4,h=o[0]>0&&o[1]>21&&o[1]<27;r[l+(h?8:o[1]<0?4:0)].push({placement:o,order:a})});for(let o=0;o<r.length;o++){let a=o%4,A=r[o];if(!A.length)continue;let c=o>=8?a+4:a;s[c]??=D2(a,o>=8);let l=new nn(s[c],t,A.length);l.name="\u957F\u51A0\u8896\u624B\u4FD1 "+(a+1),l.castShadow=l.receiveShadow=!0,A.forEach(({placement:[h,d,u=0,m=0],order:g},f)=>{let p=2.66*g+1.23*a;n.position.set(h,m,d),n.rotation.y=u+.043*Xe(p),n.scale.set(.974+.043*Xe(p),.99+.021*Xe(g*9+4*a-.504),1+.028*rt(p)),n.updateMatrix(),l.setMatrixAt(f,n.matrix),l.setColorAt(f,new We(.951+.11*rt(p),.959+.091*Xe(p+1),.937+.082*rt(p*.39)))}),i.add(l)}}var ph=new Map;function R2(i){let e=i!=="swan",t=i==="craneUp",{sin:n,cos:s,PI:r,abs:o,sqrt:a,max:A,min:c}=Math,l=[],h=11639141,d=6721920,u=4478030,m=12236695,g=2895661;function f(re,ge){re.deleteAttribute("uv");let $=new We(ge),ue=re.attributes.position.count,Ee=new Float32Array(ue*3);for(let Ce=0;Ce<ue;Ce++)$.toArray(Ee,Ce*3);re.setAttribute("color",new ct(Ee,3)),l.push(re)}function p(re,ge,$,ue,Ee,Ce,we,W=0,P=0){f(new St(1,12,8).scale(Ee,Ce,we).rotateX(W).rotateY(P).translate(ge,$,ue),re)}function E(re,ge,$=.004,ue=10){let Ee=new en(ge.map(Ce=>new j(...Ce)));f(new gi(Ee,ue,$,6,!1),re)}function C(re,ge,$=16,ue=(ge.length-1)*3,Ee=!1){let Ce=new en(ge.map(([ce,k,Y,pe,S])=>new j(S||0,k,ce))),we=new en(ge.map(([ce,k,Y,pe],S)=>new j(Y,pe,S*.1))),W=[],P=[];for(let ce=0;ce<=ue;ce++){let k=ce/ue,Y=Ce.getPoint(k),pe=we.getPoint(k),S=Ce.getTangent(k),O=S.clone().cross(new j(1,0,0)).normalize(),q=O.clone().cross(S);for(let Q=0;Q<$;Q++){let R=2*r*Q/$;if(W.push(...Y.clone().addScaledVector(q,s(R)*pe.x).addScaledVector(O,n(R)*pe.y).toArray()),ce){let ee=(ce-1)*$+Q,ae=(ce-1)*$+(Q+1)%$;P.push(ee,ae,ae+$,ee,ae+$,ee+$)}}}let H=new tt;if(H.setAttribute("position",new qe(W,3)),H.setIndex(P),H.computeVertexNormals(),f(H,re),Ee){let ce=H.attributes.color,k=new We(13617327);for(let Y=0;Y<W.length/3;Y++){let[pe,S,O]=[W[3*Y],W[3*Y+1],W[3*Y+2]],q=.5*n(70*pe+33*S)*s(57*O-37*pe)+.29*n(129*pe-91*S+72*O)+.19*s(152*O+128*S),Q=c(.78,A(0,(q-.48)*2.4)),R=new We(re).multiplyScalar(.86+.37*q).lerp(k,Q);ce.setXYZ(Y,R.r,R.g,R.b)}}}let B=e?.62:.234,M=[[-.347,B+.046,.004,.002],[-.294,B+.049,.084,.032],[-.212,B+.028,.117,.083],[-.108,B+.01,.133,.121],[.028,B,.146,.135],[.131,B-.004,.131,.128],[.197,B+.001,.104,.101]];function b(re,ge,$,ue){let Ee=[],Ce=[],we=[];for(let P=0;P<=re;P++)for(let H=0;H<=ge;H++){let[ce,k,Y,pe,S]=$(P/re,H/ge);if(Ee.push(ce,k,Y),Ce.push(pe.r*S,pe.g*S,pe.b*S),P&&H){let O=Ee.length/3-1,q=O-ge-2,Q=q+1,R=O-1;ue>0?we.push(q,R,Q,Q,R,O):we.push(q,Q,R,Q,O,R)}}let W=new tt;W.setAttribute("position",new qe(Ee,3)),W.setAttribute("color",new qe(Ce,3)),W.setIndex(we),W.computeVertexNormals(),l.push(W)}let T=new We(10128227),L=new We(5801079);for(let re of[-1,1]){let $=function(H,ce,k,Y,pe,S,O,q,Q){let R=H===0,ee=1.93*ce+4.1*H+re*.28,ae=new We().lerpColors(T,L,.15+.17*n(ee)+(R?.48:.1)),de=10,Ie=R?15:8,Ue=.0018+.0023*H+.001*n(ee);function G(v,D){let K=v*v,le=K*(3-2*v),I=.065+.94*A(0,n(r*v))**.53,Ae=pe+(S-pe)*le+q*n(v*r)-Q*K*K,fe=k+(Y-k)*v+O*D*I*(.13-.69*(R?v*v:.1)),he=Ae+O*D*I,oe=o(D),Be=A(0,1-oe*5),Se=n(48*v-4.5*oe+ee),me=I*(.0031*(1-oe*oe)+.0014*Be+26e-5*Se),ye=ge(A(-.224,fe),he+Q*K*K),xe=A(0,c(1,(-.199-fe)*6.6)),Fe=R?0:.033*A(0,1-2.4*v)**2+.006*A(0,(fe-.093)*16)**2,Z=ye+Ue+.003*v-.002*D+me-xe*(.049+.009*n(ee))-Fe;return[re*Z,B+he,fe,ae,(.8+.23*Be+.073*Se+.105*v-.22*oe**4)*(.92+.09*s(ee))]}if(b(Ie,de,(v,D)=>G(v,D*2-1),re),H<=3){let v=new We(R?6518120:9009758);for(let D=0;D<(R?7:4);D++)for(let K of[-1,1]){let le=.23+(R?.086:.149)*D;b(3,1,(I,Ae)=>{let[fe,he,oe]=G(le+.15*I+.007*Ae,K*(.09+.74*I));return[fe+re*63e-5,he,oe,v,.87+.2*I]},-re*K)}}},ge=(H,ce)=>{let k=A(0,1-((H+.013)/.306)**2),Y=(ce-.014+.072*H)/.154;return .125*a(k)*(1-.46*Y*Y)+.033-.012*Y*Y-.004*Y};b(21,16,(H,ce)=>{let k=.188-H*.453,Y=.011+.108*(2*ce-1)*a(1-.88*(2*H-1)**2)-.047*k,pe=(A(0,.24-H)*4.2)**2+(A(0,H-.76)*4.2)**2,S=A(0,(o(2*ce-1)-.58)*2.38)**2,O=ge(k,Y)-.002-.075*pe-.068*S;return[re*A(.004,O),B+Y,k,T,.59+.15*S]},re);for(let H=0;H<7;H++){let ce=H/6;$(0,H,.053-.065*ce,-.367+.099*ce+.008*n(8*ce),.069-.084*ce,.078-.1*ce,.024,.011+.011*ce,e?.04+.111*ce:.015+.015*ce)}for(let H=1;H<=4;H++){let ce=[0,6,6,5,4][H];for(let k=0;k<ce;k++){let Y=k/(ce-1),pe=.016+.049*(H-1)+.009*n(k*2+H)-.037*(Y-.49)**2,S=.097-.025*(H-1)/3-.111*Y+.004*s(k+H);$(H,k,pe,pe-[0,.209,.145,.116,.084][H]-.023*n(2.91*Y),S,S-.021-.032*Y,.024+.003*n(k*7+H),.004,.004)}}let ue=re*.066,Ee=.018*re,Ce=(H,ce,k,Y)=>[Ee+ce,H,k,Y,ue+re*.009*(1-H/B)];C(9340773,[Ce(B-.05,.018,.034,.04),Ce(B-.104,.007,.041,.047),Ce(B-.145,-.004,.026,.032),Ce(B-.167,-.006,.014,.019)],14,11);let we=e?.302:.05,W=B-(e?.16:.145);if(C(u,[Ce(W,-.005,.016,.017),Ce(.5*(W+we),-.017,.012,.013),Ce(we+.014,-.028,.014,.016),Ce(we,-.03,.016,.018),Ce(we-.014,-.029,.012,.015),Ce(.56*we,-.01,.009,.011),Ce(.039,.009,.011,.012),Ce(.022,.018,.014,.013)],12,18),e){for(let H=0;H<14;H++){let ce=H/13,k=.046+ce*.219,Y=ue+re*.009*(1-k/B);E(H%3===0?7631717:6316372,[[Y-.0085,k+.002,Ee+.012-.033*ce],[Y,k,Ee+.019-.034*ce],[Y+.0085,k+.002,Ee+.012-.033*ce]],.0011,4)}p(7959897,ue+re*.006,we,Ee-.03,.016,.014,.017)}let P=ue+re*.009;p(u,P,.025,Ee+.021,.018,.011,.02);for(let H of[-1,0,1]){let ce=(k,Y,pe)=>[Ee+.015+k*(.109-.026*o(H)),pe,Y,Y*.94,P+.056*H*k+.006*n(r*k+H)];C(9996131,[ce(0,.008,.026),ce(.3,.0062,.024),ce(.44,.0071,.024),ce(.58,.0057,.022),ce(.73,.0066,.024),ce(.89,.0048,.022),ce(1,.001,.016)],8,13)}e||p(d,P,.015,Ee+.067,.053,.005,.07),E(8878163,[[P,.023,Ee+.019],[P,.019,Ee-.018],[P+.018*re,.015,Ee-.046]],.005);for(let H=0;H<2;H++)f(new Nt(.295,.014,.018).translate(0,.007,re*.142).rotateY(r/4+H*r/2).translate(0,0,.05),u),E(8549719,[[re*.194,.014,.05],[re*.097,.014,.05+(H-.5)*.194],[0,.014,.05+(H-.5)*.388]],.0025,4);E(d,[[re*.19,.009,.05],[re*.107,.008,.05],[re*.046,.009,.049],[.001*re,.009,.05]],.009),E(d,[[0,.01,.05+re*.194],[0,.009,.05+re*.083],[0,.009,.05]],.009);for(let H of[-1,1]){let ce=Array.from({length:21},(k,Y)=>{let pe=Y*.443-r/2,S=.061-Y*.00258;return[re*(.053+s(pe)*S),.009,.05+H*(.053+S*n(pe))]});E(5665631,ce,.008,23),E(9668702,ce.map(([k,Y,pe])=>[k,Y+.007,pe]),.00135,23),p(6587766,...ce[20],.011,.008,.011)}}let _=e?t?[[.255,.649,.058,.06],[.316,.746,.042,.041],[.277,.882,.036,.032],[.24,1.025,.032,.029],[.287,1.153,.025,.029],[.323,1.195,.029,.032]]:[[.259,.646,.06,.064],[.369,.675,.046,.047],[.465,.62,.037,.04],[.508,.481,.03,.034],[.502,.338,.027,.032],[.479,.242,.025,.027],[.492,.192,.025,.032]]:[[.269,.271,.046,.049],[.335,.353,.034,.037],[.396,.337,.029,.032],[.438,.248,.029,.026],[.448,.134,.024,.027],[.455,.083,.027,.025]];C(11052941,[...M,..._],28,68,!0);let w=t?1.218:e?.181:.095,U=t?.334:e?.5:.459,X=t?.2:e?-.819:-.696,N=(re,ge=0,$=0)=>[$,w+n(X)*re+s(X)*ge,U+s(X)*re-n(X)*ge],F=(re,ge,$,ue)=>{let[Ee,Ce,we]=N(re,ge);return[we,Ce,$,ue,Ee]};C(e?5856848:m,[F(-.061,-.007,.006,.005),F(-.041,-.002,.029,.031),F(-.016,.003,.039,.042),F(.018,.005,.038,.036),F(.045,.002,.026,.023),F(.067,.002,.009,.01)],20,19),e&&p(7621177,...N(-.004,.037),.022,.008,.034,-X);for(let re of[-1,1])p(9533782,...N(.019,.011,re*.036),.005,.009,.011,-X),p(1250834,...N(.019,.011,re*.041),.004,.0075,.0075),E(7694404,[N(.009,.012,re*.039),N(.019,.021,re*.037),N(.03,.012,.036*re)],.0016,7),E(11183239,[N(-.038,.003,.031*re),N(.001,.025,.032*re),N(.036,.022,.028*re)],.003),p(3355949,...N(.066,.008,.021*re),.0017,.0019,.009,-X);let J=e?.187:.132,te=F;C(e?11638371:h,[te(.028,0,.029,.022),te(.057,0,.024,.018),te(J-.018,-.005,e?.006:.017,.008),te(J,-.006,.002,.002)],12);for(let re of[-1,1])E(g,[N(.045,-.005,re*.027),N(.085,-.004,re*(e?.019:.021)),N(J-.013,-.006,re*(e?.006:.015))],.0018,6);e&&!t&&E(11702882,[N(.166,.035,-.009),N(.177,.023,-.005),N(.182,.005),N(.183,-.017,.004),N(.174,-.035,-.004),N(.163,-.03,-.008)],.004,17);let ne=Qi(l);ne.computeBoundingBox();let se=ne.boundingBox;return t||ne.scale(1,(e?.775:.395)/(se.max.y-se.min.y),(e?1.01:.915)/(se.max.z-se.min.z)),ne.computeBoundingBox(),ne.translate(0,-ne.boundingBox.min.y,0),ne}function dd(i,e,t,n,s,r,o,a){ph.has(e)||ph.set(e,R2(e));let A=new lt(ph.get(e),a);return A.position.set(t,n,s),A.rotation.y=r,A.scale.setScalar(o),A.castShadow=!0,A.receiveShadow=!0,i.add(A),A}function pd(i,e,t){let n=new Un,s=Math.PI,{sin:r,cos:o,abs:a,pow:A,max:c,min:l}=Math,h=212,d=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;n.background=new We(1055527),n.fog=new zi(1649210,.016);let u=new Map,m=new Map,g=new xt;function f(V,ie,_e,Oe,Qe,ke=1,He=1,ot=1,at=0,Zt=0,qi=0){u.has(ie)||u.set(ie,new Map);let Ri=u.get(ie);Ri.has(V)||Ri.set(V,[]),g.position.set(_e,Oe,Qe),g.rotation.set(qi,at,Zt,"YXZ"),g.scale.set(ke,He,ot),g.updateMatrix(),Ri.get(V).push(g.matrix.clone())}let p=new Nt;function E(V,ie,_e,Oe,Qe,ke,He,ot=0){f(p,V,ie,_e,Oe,Qe,ke,He,ot)}function C(V,ie,_e,Oe,Qe,ke,He,ot=.017){let at=[Qe,ke,He,ot].join("/");m.has(at)||m.set(at,new Ji(Qe,ke,He,1,ot)),f(m.get(at),V,ie,_e,Oe)}function B(V,ie,_e,Oe,Qe,ke,He,ot=24){let at="c"+(Qe/ke).toFixed(3)+"_"+ot;m.has(at)||m.set(at,new Pn(Qe/ke,1,1,ot)),f(m.get(at),V,ie,_e,Oe,ke,He,ke)}let M=new St(1,16,12),b=(V,ie,_e,Oe,Qe)=>f(M,V,ie,_e,Oe,Qe,Qe,Qe),T=$f(e&&(V=>pc(()=>e(V)))),{material:L,pending:_}=Ad(i,T);function w(V,ie,_e){if(!i)return new $t;let Oe=document.createElement("canvas");Oe.width=V,Oe.height=ie;let Qe=Oe.getContext("2d");_e(Qe,V,ie);let ke=new pi(Oe);return ke.colorSpace=Ut,ke.wrapS=ke.wrapT=Cn,ke.anisotropy=8,ke}let U=w(1024,128,(V,ie,_e)=>{V.fillStyle="#591911",V.fillRect(0,0,ie,_e),V.fillStyle="#180e0d",V.fillRect(0,12,ie,_e-24),V.strokeStyle="#edbc63",V.lineWidth=4;for(let Oe of[4,15,113,124])V.beginPath(),V.moveTo(0,Oe),V.lineTo(1024,Oe),V.stroke();for(let Oe=0;Oe<8;Oe++){V.save(),V.translate(128*Oe,0);for(let Qe=0;Qe<2;Qe++)V.save(),Qe&&(V.translate(128,128),V.rotate(s)),V.strokeStyle="#e0a04b",V.lineWidth=5,V.beginPath(),V.moveTo(0,25),V.lineTo(82,25),V.lineTo(82,39),V.lineTo(18,39),V.lineTo(18,88),V.lineTo(49,88),V.lineTo(49,54),V.lineTo(34,54),V.lineTo(34,71),V.stroke(),V.restore();V.fillStyle="#96a986",V.beginPath(),V.moveTo(64,45),V.lineTo(72,64),V.lineTo(64,83),V.lineTo(56,64),V.fill(),V.restore()}}),X=L(5461591,{},"paving"),N=L(3154203),F=L(7811362),J=L(7759449,{},"stone"),te=L(14920793,{},"gilt"),ne=L(9876897,{},"jade"),se=L(9864292,{},"bronze"),re=L(2170656,{},"wood"),ge=L(15258550,{map:U,metalness:.29}),$=L(2368548,{},"stone"),ue=[-1,1],Ee=w(128,128,V=>{let ie=V.createRadialGradient(64,64,0,64,64,64);for(let[_e,Oe]of[[0,.85],[.28,.71],[.55,.37],[.81,.079],[1,0]])ie.addColorStop(_e,"rgba(0,0,0,"+Oe+")");V.fillStyle=ie,V.fillRect(0,0,128,128)}),Ce=new un({map:Ee,transparent:!0,depthWrite:!1,fog:!1,opacity:.78}),we=new Xt(1,1).rotateX(-s/2);function W(V,ie,_e,Oe){f(we,Ce,V,ie,_e,Oe,1,Oe)}let P=new Sn(16771020,.27);P.position.set(-10,29,14),P.castShadow=!0,P.shadow.mapSize.setScalar(innerWidth<720?1024:2048),Object.assign(P.shadow.camera,{left:-27,right:27,top:38,bottom:-38,near:.5,far:72}),P.shadow.camera.updateProjectionMatrix(),P.shadow.bias=-24e-5,P.shadow.normalBias=.021,n.add(P,new Xn(12179194,12814947,.39));function H(V,ie,_e,Oe,Qe,ke){let He=new ls(Oe,Qe,ke,1.72);He.position.set(V,ie,_e),n.add(He)}H(-2.7,8.8,4,16766101,57,20),H(3.9,7.3,-5.2,16761220,36,20),H(0,11,18,9483217,54,28),H(0,11,-18,9483217,54,28);let{footing:ce,socle:k}=Of({add:f,box:E,material:L,floor:X,ash:J,copper:se,gold:te,black:N,red:F,coal:$}),Y=[-36,-28,-20,-12,-4,4,12,20,28,36];for(let V of ue){E(J,V*25.35,7.4,0,.75,15,80),E(J,0,7.4,40.3*V,50,15,.65);for(let ie of Y){E(N,V*24.8,5,ie,.22,8.6,7.8);for(let _e=0;_e<18;_e++)E(F,V*24.65,5,ie-3.6+_e*.423,.19,8.6,.085);for(let _e of[1,3,7,9])E(te,V*24.54,_e,ie,.09,.068,7.9);E(F,V*24.51,6,ie+3.91,.5,12,.5)}for(let ie=-22;ie<=22;ie+=4){E(N,ie,6,V*39.9,3.98,12,.38),E(F,ie+1.94,6,V*39.65,.22,12,.33);for(let _e=0;_e<9;_e++)E(se,ie-1.62+.405*_e,7,V*39.68,.12,8,.1);for(let _e of[1.1,3.1,7,10.9])E(te,ie,_e,V*39.52,4,.09,.16)}for(let ie of[-32,-24,-16,-8,0,8,16,24,32]){let _e=14.48*V;ce(_e,ie),W(_e,1e-4,ie,5.03),B(J,_e,.27,ie,1.103,1.185,.56,8),B(N,_e,.84,ie,.94,1.03,.69,12),B(F,_e,6.05,ie,.61,.79,9.99,36);for(let[Oe,Qe,ke]of[[.51,1.18,.09],[.62,1.08,.1],[.77,1.027,.055],[1.035,.957,.041],[1.24,.902,.043],[2.58,.854,.032],[8.91,.74,.053],[10.48,.755,.2]])B(Oe<.67?J:Oe===.77?se:N,_e,Oe,ie,Qe,Qe+.014,ke,32);for(let Oe of[1.12,1.38,2.7,8.8,9.86,10.54])B(te,_e,Oe,ie,.885-Oe*.017,.885-Oe*.017,.09);for(let Oe of[2,9.42])B(ge,_e,Oe,ie,.854-Oe*.017,.854-Oe*.017,1.04);for(let Oe=0;Oe<4;Oe++){let Qe=2.3+Oe*1.4;C(Oe%2?N:F,_e,10.77+Oe*.65,ie,Qe,.54,1.34),C(Oe%2?F:N,_e,11+Oe*.65,ie,1.34,.53,Qe);for(let ke of ue)E(ge,_e+ke*(Qe*.5-.38),11.1+Oe*.65,ie,.78,.3,1.42),E(te,_e,11.32+Oe*.65,ie+ke*(Qe*.5-.37),1.4,.08,.84)}C(N,19.8*V,11.78,ie,11,.62,.61)}for(let ie of Y)E(ge,13.82*V,13.28,ie,.45,.62,8);E(F,14.02*V,14.15,0,1.35,.84,80),E(N,19.15*V,13.91,0,11.75,1.6,80);for(let ie of[13.65,14.55])E(te,13.31*V,ie,0,.12,.105,80);for(let ie=-39;ie<40;ie+=2)E(J,19.3*V,12.94,ie,11.1,.35,.38);for(let ie of[2.1,2.33,2.64])E(ie===2.33?F:te,V*ie,-.01,0,ie===2.33?.33:.04,.02,79)}Wf(n,{material:L,paint:w,add:f,box:E,tube:B,bead:b,black:N,red:F,gold:te,copper:se,trim:ge});let pe=w(128,128,V=>{let ie=V.createRadialGradient(64,64,0,64,64,64);for(let[_e,Oe]of[[0,"#ffefba"],[.04,"#ffce6eeb"],[.17,"#ff981150"],[.48,"#ed65061c"],[1,"#fe620000"]])ie.addColorStop(_e,Oe);V.fillStyle=ie,V.fillRect(0,0,128,128)}),S=[],{lamp:O,wick:q,flicker:Q}=kf({paint:w,material:L,add:f,contact:W,coal:$,gold:te,embers:S});for(let V of ue){for(let ie=-36;ie<=36;ie+=4)a(ie)>=12&&O(2.46*V,ie);for(let ie=-32;ie<=32;ie+=8)O(V*12.58,ie,0,1.96);for(let ie=-36;ie<=36;ie+=8)O(V*22.9,ie,0,1.76)}for(let V=0;V<4;V++){C(V%2?N:J,0,.19+V*.4,0,11.6-.66*V,.4,14.4-.6*V);let ie=V%2?ge:te,_e=11.63-.66*V,Oe=14.43-.6*V,Qe=V%2?.087:.027;for(let ke of ue)E(ie,ke*_e/2,.31+V*.4,0,.065,Qe,Oe),E(ie,0,.31+V*.4,ke*Oe/2,_e,Qe,.068)}for(let V of ue)for(let ie=0;ie<10;ie++)C(N,0,.08+ie*.16,V*(10.13-ie*.428),4.42,.16,.46),E(te,0,.151+ie*.16,V*(10.333-ie*.428),4.45,.021,.042);for(let V of ue)for(let ie of[-5.72,-3.42,0,3.42,5.72])O(4.02*V,ie,1.6,1.19);for(let V=0;V<4;V++)C(V%2?F:N,0,1.662+V*.145,0,5.17-.32*V,.15,8.64-.35*V);let R=Vf({material:L,add:f,box:E,black:N,copper:se}),ee=new pn(.257,.057,10,36),ae=w(1536,448,(V,ie,_e)=>{V.fillStyle="#1b1619",V.fillRect(0,0,ie,_e);let Oe=["#743320","#a34828","#c9924e","#d6ac63","#5a7965"];for(let Qe=0;Qe<132;Qe++){let ke=d()*ie,He=32+d()*(_e-55);V.strokeStyle=Oe[Qe%5],V.lineWidth=1+d()*3,V.beginPath(),V.moveTo(ke-36,He),V.bezierCurveTo(ke+34,He,ke+38,He-42,ke+5,He-35),V.bezierCurveTo(ke-15,He-30,ke+4,He-8,ke+11,He-27),V.stroke()}for(let Qe=0;Qe<3;Qe++){V.beginPath(),V.moveTo(0,_e);for(let ke=0;ke<=ie;ke+=6)V.lineTo(ke,_e-112+Qe*37+Math.sin(ke*.019+Qe)*46+Math.sin(ke*.031)*17+d()*11);V.lineTo(ie,_e),V.fillStyle=["#80663a","#672311","#171a15"][Qe],V.fill(),V.strokeStyle="#f6cf79",V.lineWidth=3,V.stroke()}for(let Qe of[0,1,2]){V.save(),V.translate(238+Qe*516,205+18*r(Qe)),Qe===1&&V.scale(-1,1),V.lineWidth=7,V.fillStyle=["#923218","#30625b","#923218"][Qe],V.strokeStyle="#ddad61",V.beginPath(),V.moveTo(46,-30),V.bezierCurveTo(29,-56,87,-133,71,-141),V.bezierCurveTo(82,-163,117,-148,146,-132),V.lineTo(98,-127),V.bezierCurveTo(60,-88,123,-66,94,-17),V.bezierCurveTo(52,43,11,42,-43,6),V.bezierCurveTo(-129,-57,-185,88,-227,66),V.bezierCurveTo(-125,34,-152,-76,-17,-32),V.closePath(),V.fill(),V.stroke();for(let ke=0;ke<5;ke++){let He=function(ot){return 85-ot*30};V.beginPath(),V.moveTo(40-ke*9,4),V.quadraticCurveTo(-He(ke),-43-ke*21,-122+ke*6,-70-ke*23),V.quadraticCurveTo(-51,-56-ke*26,40-ke*9,4),V.fill(),V.stroke()}V.fillStyle="#f4d58b",V.beginPath(),V.arc(94,-140,4,0,2*s),V.fill(),V.restore()}}),de=L(14601144,{map:ae,emissiveMap:ae,emissive:3744528},"mural");for(let V of ue){for(let ie of[-32,-16,0,16,32]){E(N,V*24.32,4.9,ie,.32,4.66,15.63),E(de,V*24.08,4.9,ie,.18,4.38,15.45);for(let _e of ue)E(te,V*24,4.9+_e*2.2,ie,.26,.086,15.64)}E(de,V*9,8.02,-39.29,16,4.63,.16);for(let ie of[4.97,11.7]){let _e=ie*V;for(let Oe=0;Oe<18;Oe++)E(Oe===0?N:J,_e,.127+Oe*.24,-36.5,4.9-Oe*.073,.246,4.4-Oe*.069);E(ge,_e,4.32,-36.5,4.38,.34,3.87);for(let Oe=0;Oe<2;Oe++){let Qe=4.45+Oe*2.13;E(N,_e,Qe+.65,-36.5,3.65,1.34,2.8);for(let ke=-3;ke<=3;ke++){E(F,_e+.56*ke,Qe+.63,-34.98,.11,1.45,.16);for(let He=1;He<=3&&ke<3;He++)E(se,_e+.56*ke+.14*He,Qe+.72,-35.05,.035,.94,.055);E(te,_e+.56*ke,Qe+.26,-34.824,.069,.49,.061)}E(F,_e,Qe+.51,-34.77,3.86,.09,.09),E(ge,_e,Qe+1.28,-36.5,4.12,.24,3.76),R(_e,Qe+1.45,-36.5,!0)}}C(F,1.495*V,2.62,-36.17,2.935,5.25,.32);for(let ie=0;ie<10;ie++)E(N,V*(.126+ie*.297),2.62,-35.997,.019,5.19,.042);for(let ie of[0,1,2,3])E(re,1.5*V,.32+ie*1.52,-35.89,3,.26,.154);for(let ie of[3,7.5,9,13.7])O(V*ie,-33.27,0,1.5)}Nf({material:L,add:f,joinery:C,box:E,trim:ge,copper:se,ash:J,black:N,red:F,gold:te}),E(ge,0,5.38,-36.24,6.41,.57,1.84),E(N,0,5.85,-36.22,7.15,.51,2.14);let Ie=rd(n,{box:E,tube:B,add:f,bead:b,material:L,paint:w,ash:J,trim:ge,black:N,red:F,obsidian:re,gold:te,jade:ne,copper:se,coal:$}),Ue=sd(n,{box:E,ash:J,gold:te,black:N,field:T}),{bridge:G}=Ue;for(let V of ue)for(let ie of[-30,-24,24,30]){let _e=V*8.5;k(_e,ie),E(J,_e,.46,ie,8.44,.92,5.34),E(ge,_e,.91,ie,8.51,.28,5.4),E(N,_e,1.048,ie,8.55,.063,5.44);for(let Oe of[-1,0,1]){let Qe=_e+Oe*2.76;for(let ke=0;ke<(Oe?1:2);ke++){let He=1.15+ke*1.25;E(N,Qe,He,ie,2.5,.18,3.66),E(F,Qe,He+.36,ie,1.68,.76,2.66);for(let ot of ue){E(N,Qe,He+.42,ie+ot*1.34,1.56,.53,.056);for(let at=-6;at<=6;at++)E(at%3===0?F:se,Qe+at*.122,He+.42,ie+ot*1.379,.042,.53,.03);E(ge,Qe,He+.694,ie+ot*1.386,1.8,.093,.058)}for(let ot of ue){for(let at=-2;at<=2;at++){E(N,Qe+ot*.85,He+.42,ie+at*.47,.055,.53,.42);for(let Zt=-2;Zt<=2;Zt++)E(Zt===0?se:F,Qe+ot*.89,He+.49,ie+at*.47+Zt*.074,.028,.39,.023)}E(ge,Qe+ot*1.07,He+.73,ie,.085,.145,3.51);for(let at=-4;at<=4;at++)E(F,Qe+ot*1.255,He+.041,ie+at*.39,.08,.215,.082);C(se,Qe+ot*1.255,He+.164,ie,.08,.056,3.46,.008)}for(let ot of ue)for(let at=-2;at<=2;at++)B(F,Qe+ot*1.05,He+.39,ie+at*.78,.056,.056,.89,8);R(Qe,He+.814,ie)}}}let v=Pf({add:f,material:L,contact:W}),D=new St(1,8,6),K=new pn(1,.016,6,48).rotateX(Math.PI/2),le=new Pn(.515,.491,.098,48,1,!0),I=new en([[-.112,.851],[-.119,1.077],[-.098,1.123],[0,1.136],[.098,1.123],[.119,1.077],[.112,.851]].map(([V,ie])=>new j(V,ie,.451+.18*(ie-.85)))),Ae=new gi(I,20,.032,8,!1),fe=new Ii([[.001,0],[.062,0],[.067,.016],[.057,.061],[.065,.229],[.078,.26],[.088,.316],[.093,.336],[.094,.383],[.002,.398]].map(V=>new Ge(...V)),14),he=new Ii([[.001,.07],[.22,.082],[.363,.13],[.47,.285],[.49,.52],[.525,.57],[.535,.64],[.47,.64],[.442,.53],[.41,.29],[.29,.185],[.001,.15]].map(V=>new Ge(...V)),40);H(17,3.8,1.7,16770228,48,9),H(-17,3.8,1.7,16770228,48,9);for(let V of ue)for(let ie of[-30,-20,-10,0,10,20,30]){let _e=V*19.11;C(N,_e,.31,ie,2.32,.62,7.1),E(ge,_e,.63,ie,2.4,.17,7.22),C(N,_e,.746,ie,2.44,.072,7.32);for(let Oe=-2;Oe<=2;Oe++){let Qe=1.12-.13*a(Oe),ke=ie+Oe*1.39;if(a(ie)%20===10){for(let He=0;He<3;He++)E(He%2?F:N,_e,.89+.249*He,ke,1.47,.245,1.13),E(te,_e,.991+.249*He,ke,1.48,.022,1.14);f(ee,ne,_e,1.55,ke,1.54,1.54,1.54,0,0,s/2);continue}if(ie===0&&Oe===0){v(_e,ke,Qe);continue}W(_e,.786,ke,1.46*Qe),f(he,se,_e,.76+Qe*.25,ke,Qe,Qe,Qe);for(let He=0;He<3;He++){let ot=He*s*2/3-.21,at=_e+r(ot)*.29*Qe,Zt=ke+o(ot)*.29*Qe;W(at,.789,Zt,.37*Qe),f(fe,se,at,.78,Zt,Qe,Qe,Qe),B(te,at,.78+.249*Qe,Zt,.073*Qe,.073*Qe,.009*Qe,14)}for(let He=0;He<24;He++){let ot=He*s/12;f(D,se,_e+r(ot)*.486*Qe,.76+Qe*.646,ke+o(ot)*.486*Qe,Qe*.021,Qe*.026,Qe*.021)}for(let He of[.43,.54,.609]){let ot=He>.58?.55:He>.5?.528:.494;f(K,te,_e,.76+Qe*(He+.25),ke,ot*Qe,ot*Qe,ot*Qe)}f(le,ge,_e,.76+Qe*.737,ke,Qe,Qe,Qe);for(let He of ue)f(Ae,se,_e,.76,ke,Qe,Qe,Qe,He>0?0:s)}}let oe=[],Be=L(15788765,{vertexColors:!0,side:mt},"bronze");for(let V of ue){for(let ie=0;ie<8;ie++){let _e=V*3.28,Oe=21.91+ie*1.61;for(let Qe of ue)C(N,_e,.11,Oe*Qe,.88,.22,.83),E(ge,_e,.158,Oe*Qe,.89,.061,.84),C(J,_e,.241,Oe*Qe,.902,.061,.86),W(_e,.276,Oe*Qe,.76),oe.push([_e,Oe*Qe,-V*1.24,.273])}for(let ie of[-17.7,-14.6,13.41,18.15]){let _e=3.54*V;B(J,_e,.488,ie,.65,.725,.59,10),B(se,_e,.791,ie,.661,.66,.054,10),W(_e,.821,ie,.91),dd(n,ie===-14.6?"crane":ie===18.15?"craneUp":"swan",_e,.821,ie,V*(ie<0?-.23:-1.7),1,Be)}}fd(n,oe,L(13156791,{vertexColors:!0,side:mt},"clay"));function Se(V,ie,_e,Oe,Qe){let ke=new Ns(_e,Oe,8,Qe,.84,2);ke.position.set(...V),ke.target.position.set(...ie),ke.castShadow=!0,ke.shadow.mapSize.setScalar(innerWidth<700?512:1024),ke.shadow.camera.near=.26,ke.shadow.normalBias=.0026,ke.shadow.bias=-67e-6,ke.shadow.autoUpdate=!1,ke.shadow.needsUpdate=!0,n.add(ke,ke.target)}Se([1.42,3.28,24.17],[3.28,1.71,25.1],16768689,8.25,1.03),Se([-2.74,3.96,-23.48],[-5.96,1.74,-22.14],16768180,18.9,1.12),H(4.51,3.51,26.38,11324671,2.47,4.52),H(5.09,3.57,-13.93,9943249,5.4,5.1),H(-2.35,5.9,-31,16764556,33,15),H(.76,5.34,7.44,16768417,11,9);let me=new nn(new Xt,new un({map:pe,opacity:.33,blending:zo,transparent:!0,depthWrite:!1,fog:!1}),S.length);me.frustumCulled=!1,n.add(me);for(let[V,ie]of u)for(let[_e,Oe]of ie){let Qe=new nn(_e,V,Oe.length);Oe.forEach((ke,He)=>Qe.setMatrixAt(He,ke)),Qe.castShadow=V!==X&&V!==q&&V!==Ce,Qe.receiveShadow=V!==q&&V!==Ce,n.add(Qe)}let ye=[{name:"\u5165\u5BA4",at:[0,25.5,0,.126],quote:"\u7A7F\u4E09\u6CC9",note:"\u4E3B\u5893\u5BA4\u4ECD\u672A\u53D1\u6398\u3002\u6CBF\u7740\u706F\u706B\u8D70\u5230\u4E2D\u592E\uFF0C\u62AC\u5934\u662F\u661F\u8C61\uFF0C\u811A\u4E0B\u662F\u8C61\u5F81\u5C71\u6CB3\u7684\u5730\u5F62\u3002\u623F\u95F4\u91C7\u7528\u4E00\u79CD\u7269\u63A2\u89E3\u91CA\u7684\u4F30\u8BA1\u5C3A\u5EA6\u3002"},{name:"\u4FEF\u77B0",at:[.2,18.7,0,-.475],eye:12.06,quote:"\u4E0B\u5177\u5730\u7406",note:"\u4ECE\u865A\u62DF\u9AD8\u5904\u770B\u4E24\u9053\u94F6\u8272\u6C34\u7CFB\u7ED5\u8FC7\u4E2D\u592E\u6901\u53F0\uFF0C\u8FDC\u7AEF\u662F\u5BAB\u9619\u3002\u5730\u8C8C\u53D6\u610F\u4E8E\u516C\u5F00\u7684\u590D\u539F\u56FE\uFF0C\u6C34\u7CFB\u8D70\u5411\u548C\u9AD8\u53F0\u4F4D\u7F6E\u5747\u4E3A\u63A8\u60F3\u3002"},{name:"\u6C34\u94F6\u6C5F\u6D77",at:[6.58,8.75,-2.95,-.293],quote:"\u4EE5\u6C34\u94F6\u4E3A\u767E\u5DDD\u6C5F\u6CB3\u5927\u6D77",note:"\u7814\u7A76\u4EBA\u5458\u66FE\u6D4B\u5F97\u5C01\u571F\u4E0A\u65B9\u7684\u6C5E\u5F02\u5E38\u3002\u8FD9\u91CC\u7528\u6D41\u52A8\u7684\u94F6\u5149\u8868\u73B0\u53E4\u4E66\u8BB0\u8FF0\uFF0C\u5B9E\u9645\u6C5E\u91CF\u3001\u6CB3\u9053\u8F6E\u5ED3\u53CA\u6D41\u52A8\u72B6\u6001\u4ECD\u672A\u77E5\u3002"},{name:"\u5916\u6901",at:[-1.87,7.44,-.399,.166],quote:"\u4E0B\u94DC\u800C\u81F4\u6901",note:"\u6901\u662F\u68FA\u5916\u7684\u56F4\u62A4\u7ED3\u6784\u3002\u201C\u4E0B\u94DC\u201D\u6709\u4E0D\u540C\u89E3\u91CA\u3002\u8FD9\u91CC\u7528\u6F06\u6728\u3001\u91D1\u8272\u8FB9\u9970\u548C\u7389\u73AF\u793A\u610F\uFF0C\u539F\u6587\u672A\u8BF4\u6574\u4E2A\u5916\u6901\u7531\u94DC\u94F8\u6210\u3002"},{name:"\u68FA\u6901\u5256\u89C6",at:[2.85,4.92,.54,-.82],eye:9.24,cut:!0,quote:"\u81F4\u6901",note:"\u79FB\u53BB\u4E0A\u76D6\uFF0C\u5206\u8FA8\u5916\u6901\u3001\u5185\u5C42\u4E0E\u6F06\u68FA\u3002\u5C42\u6570\u3001\u6750\u8D28\u3001\u53CC\u51E4\u7EB9\u6837\u4E0E\u968F\u846C\u7389\u5668\u5747\u4E3A\u793A\u610F\u3002\u8D70\u52A8\u5373\u53EF\u8FD4\u56DE\u5730\u9762\u89C6\u89D2\u5E76\u5408\u4E0A\u6901\u76D6\u3002"},{name:"\u661F\u8C61",at:[.05,9.3,0,1.045],portrait:[.05,18.2,0,.752],quote:"\u4E0A\u5177\u5929\u6587",note:"\u4EE5\u5317\u6597\u3001\u65E5\u6708\u548C\u661F\u7FA4\u8868\u73B0\u5929\u6587\u3002\u300A\u53F2\u8BB0\u300B\u6CA1\u6709\u8BB0\u8F7D\u661F\u56FE\u3002\u85FB\u4E95\u3001\u65E5\u4E2D\u9E1F\u3001\u5D4C\u73E0\u548C\u661F\u4F4D\u5747\u4E3A\u827A\u672F\u63A8\u6F14\u3002"},{name:"\u767E\u5B98",at:[1.27,26.87,-1.114,-.207],quote:"\u5BAB\u89C2\u767E\u5B98",note:"\u51A0\u3001\u4EA4\u9886\u957F\u8966\u548C\u8896\u624B\u59FF\u6001\u53D6\u81EA\u5C01\u571F\u897F\u5357 K0006 \u5751\u7684\u9676\u4FD1\u3002\u8FD9\u91CC\u501F\u5B83\u4EEC\u8868\u73B0\u201C\u767E\u5B98\u201D\uFF0C\u4E3B\u5893\u5BA4\u5185\u662F\u5426\u6709\u540C\u7C7B\u4EBA\u4FD1\u5C1A\u672A\u77E5\u3002"},{name:"\u6C34\u79BD",at:[1.91,-14.1,-1.34,-.229],quote:"\u5947\u5668\u73CD\u602A",note:"\u89C5\u98DF\u7684\u94DC\u9E64\u548C\u5929\u9E45\u53D6\u6750\u4E8E K0007 \u966A\u846C\u5751\u3002\u5C06\u5B83\u4EEC\u7F6E\u4E8E\u6C5F\u6D77\u65C1\u662F\u8054\u60F3\uFF0C\u53E4\u4E66\u672A\u5217\u51FA\u5177\u4F53\u5668\u7269\u6216\u9648\u653E\u5730\u70B9\u3002"},{name:"\u5BAB\u89C2",at:[-.63,-21.55,-1.25,-.162],eye:3.41,quote:"\u5BAB\u89C2",note:"\u5C0F\u578B\u6BBF\u9601\u501F\u9274\u5730\u9762\u5EFA\u7B51\u7684\u7070\u74E6\u4E0E\u6731\u67F1\u3002\u4E3A\u5448\u73B0\u53E4\u4E66\u4E2D\u7684\u5BAB\u89C2\u800C\u91C7\u7528\u7F29\u666F\uFF0C\u539F\u6709\u5EFA\u7B51\u7684\u5F62\u5236\u3001\u5C3A\u5EA6\u548C\u6570\u91CF\u672A\u77E5\u3002"},{name:"\u7FA1\u95E8",at:[0,-23.28,0,.162],quote:"\u95ED\u4E2D\u7FA1\uFF0C\u4E0B\u5916\u7FA1\u95E8",note:"\u7FA1\u662F\u901A\u5411\u5893\u5BA4\u7684\u901A\u9053\u3002\u6587\u732E\u63D0\u53CA\u5C01\u95ED\u5893\u9053\uFF0C\u773C\u524D\u7684\u95E8\u6247\u3001\u56DB\u5EA7\u9619\u53F0\u548C\u58C1\u753B\u662F\u53C2\u7167\u590D\u539F\u56FE\u6240\u4F5C\u7684\u8BBE\u8BA1\u3002"},{name:"\u793C\u5668",at:[16.03,2.29,-1.2,-.13],quote:"\u5947\u5668\u73CD\u602A",note:"\u94DC\u9F0E\u9020\u578B\u53C2\u8003\u767E\u620F\u4FD1\u5751\u51FA\u571F\u7684\u79E6\u9752\u94DC\u9F0E\uFF0C\u653E\u5927\u5C55\u793A\u53CC\u8033\u548C\u4E09\u8DB3\u3002\u793C\u5668\u3001\u7389\u74A7\u4E0E\u6F06\u5323\u7684\u9648\u5217\u4E3A\u63A8\u60F3\u3002"},{name:"\u706F\u70DB",at:[.58,17.46,-.86,-.155],quote:"\u4EBA\u9C7C\u818F\u4E3A\u70DB",note:"\u53F8\u9A6C\u8FC1\u5199\u5230\u5E0C\u671B\u706F\u706B\u957F\u4E45\u4E0D\u706D\u3002\u201C\u4EBA\u9C7C\u201D\u6240\u6307\u4ECD\u6709\u4E89\u8BAE\uFF0C\u94DC\u706F\u9020\u578B\u3001\u6570\u91CF\u3001\u5149\u8272\u548C\u4ECA\u5929\u7684\u72B6\u6001\u90FD\u65E0\u6CD5\u7531\u6587\u5B57\u786E\u5B9A\u3002"}];function xe(V,ie){return ie<-35.3||ie<-33.92&&a(V)>2.35&&a(V)<14.52||ie<-32.6&&ie>-34&&[3,7.5,9,13.7].some(_e=>a(_e-a(V))<.68)||(V=a(V),ie=a(ie),V>2.54&&V<4.05&&ie>21.18&&ie<33.95)?!1:V>=1.76&&V<=12.19&&a(ie-8.76)<(V<2.46?.51:.691)?!0:ie>=5.86&&ie<=10.61&&V>1.91&&V<2.59||V>=23.7||ie>=39.05||V<2.45&&ie<4.76||V>2.53&&V<11.96&&ie>9.44&&ie<21.6||V>5.86&&V<11.86&&ie<8.08||V>3.95&&V<13.06&&ie>20.99&&ie<33.08||V>17.56&&V<20.66&&ie<34&&a((ie+5)%10-5)<3.96||(V<6.07&&ie<7.42||V<2.58&&ie<10.55)&&!(V<=2.03&&ie>=5.1||V<=3.57&&ie<=5.98)||Math.hypot(V-14.48,(ie+4)%8-4)<1.47&&ie<35||Math.hypot(V-12.58,(ie+4)%8-4)<.79&&ie<35||ie>10&&Math.hypot(V-2.46,(ie+2)%4-2)<.33?!1:!(ie>2&&Math.hypot(V-22.9,ie%8-4)<.69)}function Fe(V,ie){V=a(V),ie=a(ie);let _e=l(1.6,c(0,(10.42-ie)*.373));if(V>=1.76&&V<=12.19&&a(ie-8.76)<.691){let Oe=l(1,(V-1.76)/.53);return _e*(1-Oe)+G(V)*Oe}return V<=2.08||V<3.72&&ie<6.01?_e:0}if(!i)return{scene:n,embers:S,walkable:xe,height:Fe,stops:ye};T.lamps.set(S,Ie),Gf(n,T);let Z=[..._,T.ready.then(()=>T.active&&T.lamps.active)],be=0,De=!1;t?.(0,Z.length,!1);let Ne=Promise.all(Z.map(V=>V.then(ie=>{De||=!ie,t?.(++be,Z.length,De)}))),Le=ld(n,Ne,Ue,T),Pe=Rf(n,T.settings,P);function Ve(V,ie){Pe(V,ie),Le(V,ie)}return{scene:n,render:Ve,stops:ye,settings:T.settings,refreshLight:Ue.invalidate,lightReady:T.ready,get hasField(){return T.active},spawn:ye[0].at,walkable:xe,cutaway(V){Ie.visible===!!V&&(Ue.invalidate(),P.shadow.needsUpdate=!0),Ie.visible=!V},height:Fe,update(V,ie){T.update(V),Q.value=V,Ue.update(V,ie),S.forEach(([_e,Oe,Qe,ke],He)=>{g.position.set(_e,Oe,Qe),g.quaternion.copy(ie.quaternion),g.scale.setScalar(ke*(1+.11*r(V*7+He*3)+.04*o(V*11+He))),g.updateMatrix(),me.setMatrixAt(He,g.matrix)}),me.instanceMatrix.needsUpdate=!0}}}var{abs:xi,min:rv,max:ov,sin:Kr,cos:av,PI:gh,floor:xc,hypot:U2}=Math,gd=(i,e=0,t=1)=>Math.min(Math.max(i,e),t);function F2(i){let t=new Uint8Array(262144);for(let r=0;r<t.length;r++)t[r]=i()*255;let n=new Fn(t,256,256,vn);n.wrapS=n.wrapT=Cn,n.magFilter=Wt,n.minFilter=yl,n.generateMipmaps=!0,n.needsUpdate=!0;let s=new mi({vertexColors:!0,side:mt});return s.onBeforeCompile=r=>{r.uniforms.grit={value:n},r.vertexShader=`varying vec3 clayPt;varying vec3 clayObj;varying vec3 clayN;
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
    diffuseColor.rgb=c*clamp(m,.18,2.)*shelter*ao*shafts;`)},s}function md(){let i=new Un,e=2038809;i.background=new We(e),i.fog=new zi(e,.048);let t=new lt(new St(68,32,18),new Pt({side:sn,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;void main(){
    vec3 d=normalize(dir);
    float t=smoothstep(-.3,.64,d.y);
    vec3 a=mix(vec3(.056,.038,.026),vec3(.0025,.0035,.004),t);
    a+=vec3(.094,.067,.04)*pow(max(0.,dot(d,normalize(vec3(-.59,.53,-1.)))),14.);
    gl_FragColor=vec4(a,1.);
    #include <colorspace_fragment>
   }`}));t.renderOrder=-2,i.add(t);let n=20260302,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=(Q=1)=>(s()-.5)*2*Q,o=F2(s),a=new j,A=new ln,c=new j,l=new j(0,1,0),h=(Q,R,ee,ae=0,de=1,Ie=de,Ue=de)=>new At().compose(a.set(Q,R,ee),A.setFromAxisAngle(l,ae),c.set(de,Ie,Ue)),d=(Q,R=1)=>new We(Q).multiplyScalar(R),u=d(10057822),m=d(9603454),g=d(5717289);function f(Q,R=!0){return Q.castShadow=R,Q.receiveShadow=!0,i.add(Q),Q}function p(Q,R,ee=!0){let ae=f(new nn(Q,o,R.length),ee);return R.forEach(([de,Ie],Ue)=>{ae.setMatrixAt(Ue,de),ae.setColorAt(Ue,Ie)}),ae}function E(Q,R,ee=!0){let ae=Q.done(),de=ae.attributes.color;for(let Ie=0;Ie<de.count;Ie++)de.setXYZ(Ie,de.getX(Ie)*R.r,de.getY(Ie)*R.g,de.getZ(Ie)*R.b);f(new lt(ae,o),ee)}let C=Array.from({length:8},()=>[]),B=[],M=[],b=[];function T(Q,R,ee,ae=0){let de=.99+r(.033),Ie=1+r(.04);C[ee].push([h(Q,0,R,ae+r(.08),Ie,de,1+r(.03)),d([12169638,12102300,12098949,11904662,11049613,11774362][xc(s()*6)],.97+r(.12)),Q,R]),M.push([Q,R,.41,.39]),b.push([Q,R,.56,.53])}function L(Q,R){for(let ee=-1.5;ee<2;ee++){let ae=Q+ee*.708,de=R+r(.09);_(ae,de,ee*.039)}}function _(Q,R,ee){B.push([h(Q,0,R,ee,.989+r(.011)),d(12164742,.98+r(.1))]),M.push([Q,R,.39,1.27]),b.push([Q,R,.55,1.23])}for(let Q=0;Q<3;Q++)for(let R=-34;R<34;R++){let ee=(R+.5)*.835;xi(ee)<.65||xi(xi(ee)-5.2)<.59||xi(xi(ee)-10.4)<.57||T(ee+r(.035),.53+Q*1.06+r(.05),R===-34||R===33?4:[0,1,6,7][xc(s()*4)])}let w=ai(),U=ai(),X=ai(),N=[];for(let Q=-5;Q<=5;Q++){let R=xi(Q)===5,ee=R?Math.sign(Q)*25.23:Q*5.2,ae=Q===1?-2.96:Q===-2?-4.46:Q===3?-7.12:Q===-4?-9.2:null;ae!==null&&L(ee,ae);for(let de=0;de<15;de++){let Ie=-1.14-1.13*de;if(!(ae!==null&&(Q===1||Ie<ae+2.05)&&Ie>ae-3.2))if(R)T(ee,Ie,2+de%4,Math.sign(Q)*gh/2);else{let G=(Q===0||Q===-1||Q===2)&&de<11?[-1.026,1.026]:[-1.012,-.338,.338,1.012];for(let v of G){let D=de===0&&Q===0?v<0?4:3:2+xc(s()*4);T(ee+v+r(.016),Ie+r(.042),D)}}}}let F=C.map((Q,R)=>{let ee=[dh(R,!0),dh(R,!1),ud(R)].map(ae=>{let de=f(new nn(ae,o,Q.length));return de.frustumCulled=!1,de.count=0,de});return{people:Q,layers:ee}});p(hd(),B);let J=1e5,te=1e5;function ne(Q,R){let{x:ee,z:ae}=R.position;if(t.position.copy(R.position),!(U2(J-ee,te-ae)<.2)){J=ee,te=ae;for(let{people:de,layers:Ie}of F){for(let Ue of Ie)Ue.count=0;for(let[Ue,G,v,D]of de){let K=(ee-v)**2+(ae-D)**2,le=Ie[K<12.4?0:K<113?1:2];le.setMatrixAt(le.count,Ue),le.setColorAt(le.count++,G)}for(let Ue of Ie)Ue.visible=Ue.count>0,Ue.instanceMatrix.needsUpdate=!0,Ue.instanceColor&&(Ue.instanceColor.needsUpdate=!0)}}}function se(Q,R,ee,ae=0){let de=R/2,Ie=110,Ue=[[-1,-.04,.54],[-1,.08,.69],[-.975,.55,.92],[-.94,.9,.94],[-.851,.992,1.02],[-.516,1,1.1],[0,.98,1.12],[.54,1,1.12],[.839,.992,1.01],[.94,.906,.93],[.969,.57,.9],[1,.082,.73],[1,-.04,.6]],G=Array.from({length:Ie+1},(v,D)=>{let K=-ee*D/Ie,le=ae||1.03+.18*Kr(K*.76+Q)+.096*Kr(K*2.57+Q*3)+.068*Kr(3.9*K)+2.11*gd((-K-8.4)/4.4)+r(.082);return Ue.map(([I,Ae,fe])=>[Q+I*de+r(.045),Ae*le+r(.04),K+r(.048),fe*(1+r(.11))])});w.patch(Ue.length-1,Ie,(v,D,K,le)=>G[K][le].slice(0,3),(v,D,K,le)=>G[K][le][3]);for(let v of[0,Ie])w.patch(Ue.length-1,1,(D,K,le,I)=>[Q+(G[v][I][0]-Q)*K,.47+(G[v][I][1]-.47)*K,G[v][I][2]*K+(1-K)*(v?-ee:0)],.85)}for(let Q=-5;Q<=4;Q++){let R=(Q+.5)*5.2;N.push(R),se(R,2,18.5);for(let ee of[-1,1]){let ae=R+ee*1.105;U.block(ae,.081,-8.96,.232,.161,17.89,.76);for(let de=0;de<11;de++){let Ie=-.48-1.645*de,Ue=de<6?.19+s()*.92:3.09,G=.14+r(.012);U.loft([[.105,G,G,ae,Ie],[Ue,G*.983,G*.992,ae,Ie]],.84+r(.15),10,1,([v,D,K],le,I)=>[v,D+(I&&de<6?r(.094):0),K])}U.block(ae,3.012,-14.28,.24,.28,8.18,.88)}}for(let Q=0;Q<34;Q++){let R=-10.3-Q*.249;U.loft([[-27,.13,.132,0,R],[27,.125,.13,0,R]],1+r(.22),10,1,([ee,ae,de])=>[ae,3.296-ee,de])}for(let Q=-27;Q<=27;Q++)Q%5===0&&U.block(Q,3.46,-14.5,.14,.11,8.1,.84);w.block(0,4.01,-14.77,56,1.14,8.48,.62),w.block(0,2,-18.63,56,4,.3,.71);for(let Q of[-1,1])w.block(Q*27.85,2,-9.5,3.22,4,19,.81),w.block(Q*30,2,6.5,2.78,4,13,.81);let re=ai();for(let Q=0;Q<4;Q++)re.patch(96,1,(R,ee)=>[(R-.5)*56,3.426+(Q+ee)*.04,-10.463+Kr(33*R+Q*.8)*.027],.72+r(.7));for(let Q=0;Q<550;Q++)U.block((Q-274)*.1,3.439,-10.47+r(.042),.085,.022,.41,1.62+r(.48));for(let Q=0;Q<4;Q++)re.patch(210,1,(R,ee)=>[(R-.5)*56,3.57+(Q+ee)*.26+.036*Kr(R*82+Q)+r(.025),-10.463+r(.028)],.67+r(.24));re.patch(126,5,(Q,R)=>[(Q-.5)*56,4.526+R*.88+(Kr(Q*61+R)*.11+r(.11))*R,-10.482-4*R],.84),E(re,u),X.block(0,-.125,-7.5,57,.172,22.4,.47);function ge(Q,R){return .54*gd(R-3.74,0,6.6)}let $=[];for(let Q=0;Q<91;Q++)for(let R=-66;R<=65;R++){let ee=.44*R+.218+.217*(Q%2),ae=3.64-Q*.242;ae<-.5&&N.some(de=>xi(ee-de)<.84)||$.push([h(ee,-.034+r(.002),ae,r(.007),.429+r(.003),.066,.232+r(.003)),m.clone().multiplyScalar(.92+r(.18))])}let ue=ai();ue.block(0,0,0,1,1,1,1),p(ue.done(),$,!1);for(let Q=0;Q<2;Q++){let R=Q?10.34:3.714,ee=Q?13:10.34;X.patch(1,1,(ae,de)=>[(ae-.5)*56,ge(0,ee+(R-ee)*de)-.007,ee+(R-ee)*de],.94)}for(let Q=0;Q<49;Q++){let R=3.78+Q*.168;U.block(0,ge(0,R)-.036,R,55,.078,.043,1.56)}w.block(0,4.1,13.66,56,8,1.42,.73);for(let Q of[-1,1])for(let R=0;R<21;R++){let ee=3.93+R*.43;U.block(Q*16.22,ge(0,ee)+.161,ee,.26,.456,.422,.96)}E(w,u),E(U,g),E(X,m,!1);let Ee=[],Ce=ai();Ce.loft([[0,.98,.85],[.62,.76,.884],[1,.41,.49,.27,.1]],1,6,.7,([Q,R,ee])=>[Q+r(.14),R+r(.13),ee+r(.14)]);for(let Q=0;Q<2500;Q++){let R=N[xc(s()*N.length)],ee=-s()*12,ae=.016+s()**2*.078;Ee.push([h(R+(s()<.5?-1:1)*(1+s()*.52),.002,ee,r(gh),ae,ae*(.33+s()),ae*(.5+s())),u.clone().multiplyScalar(.86+r(.46))])}p(Ce.done(),Ee,!1);let we=new Pt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;void main(){float r=length(vUv-.5)*2.;gl_FragColor=vec4(.06,.038,.023,.81*pow(max(0.,1.-r*r),2.));}"}),W=new nn(new Xt(2,2).rotateX(-gh/2),we,b.length);b.forEach(([Q,R,ee,ae],de)=>W.setMatrixAt(de,h(Q,.003,R,0,ee,1,ae))),i.add(W);let P=new Sn(16769471,4.16),H=new Sn(11390194,.96);H.position.set(-6,4,-6),P.position.set(-12,17,5),P.target.position.set(0,0,-4.5),P.castShadow=!0;let ce=P.shadow;ce.mapSize.set(2048,2048),ce.bias=-14e-5,ce.normalBias=.008,Object.assign(ce.camera,{left:-16,right:16,bottom:-15,top:15,near:.2,far:62}),ce.camera.updateProjectionMatrix();let k=new Xn(14806271,11504754,1.29);i.add(P,P.target,H,k);let Y=[];for(let Q=0;Q<1110;Q++)Y.push(r(20),s()*6,-2+r(8));let pe=new tt;pe.setAttribute("position",new qe(Y,3)),i.add(new vo(pe,new Ir({color:16768679,size:.009,transparent:!0,opacity:.36,depthWrite:!1})));function S(Q,R){if(R>11.78||R<-15.9||xi(Q)>15.87||R<.28&&N.some(ee=>xi(Q-ee)<1.46))return!1;if(R>3.4)return!0;for(let[ee,ae,de,Ie]of M)if(xi(ee-Q)<de&&xi(ae-R)<Ie)return!1;return!0}let O=[{name:"\u4E1C\u7AEF\u4FEF\u77B0",at:[.05,9.78,.015,-.292],note:"\u4E00\u53F7\u5751\u5728\u9675\u56ED\u4EE5\u4E1C\uFF0C\u4E0E\u5730\u5BAB\u5206\u5F00\u3002\u5341\u9053\u592F\u571F\u9694\u6881\u5206\u51FA\u5341\u4E00\u6761\u8FC7\u6D1E\u3002\u8FD9\u91CC\u4EC5\u5C55\u793A\u4E1C\u6BB5\uFF0C\u5761\u9762\u548C\u901A\u884C\u7A7A\u9699\u4E3A\u865A\u62DF\u6E38\u89C8\u589E\u8BBE\u3002"},{name:"\u524D\u5217\u9676\u4FD1",at:[.46,4.21,-.51,-.26],note:"\u4E1C\u7AEF\u957F\u5ECA\u5185\u6709\u4E09\u6392\u9762\u4E1C\u7684\u9676\u4FD1\u3002\u53EF\u8FD1\u770B\u53D1\u9AFB\u3001\u8863\u895F\u4E0E\u7ED1\u817F\u3002\u9676\u4FD1\u539F\u65BD\u5F69\u7ED8\uFF0C\u6B64\u5904\u4EE5\u7070\u9676\u4E3A\u4E3B\uFF0C\u8272\u75D5\u4E3A\u793A\u610F\u3002"},{name:"\u8FC7\u6D1E\u7532\u4FD1",at:[-.49,.014,.437,-.14],note:"\u4E2D\u95F4\u4E5D\u6761\u8FC7\u6D1E\u5BBD\u7EA6 3.2 \u7C73\uFF0C\u5730\u9762\u94FA\u9752\u7816\u3002\u8FD9\u91CC\u6309\u51FA\u571F\u4FD1\u7684\u670D\u9970\u7279\u70B9\u5851\u9020\uFF0C\u4EBA\u7269\u3001\u59FF\u6001\u53CA\u6392\u5217\u5747\u4F5C\u6982\u62EC\u3002"},{name:"\u56DB\u9A6C\u4E00\u7EC4",at:[5.25,.054,.045,-.218],note:"\u633D\u8F66\u7684\u9676\u9A6C\u901A\u5E38\u56DB\u5339\u6210\u7EC4\u3002\u53C2\u8003\u6545\u5BAB\u85CF\u54C1\u7684\u4F53\u91CF\uFF0C\u5851\u51FA\u77ED\u9B03\u3001\u7ACB\u8033\u548C\u6536\u675F\u7684\u5C3E\u90E8\u3002\u6B64\u5904\u4EC5\u590D\u539F\u9A6C\u7FA4\u3002"},{name:"\u68DA\u6728\u65AD\u9762",at:[0,-7.5,.05,.04],note:"\u539F\u6765\u7684\u5751\u5185\u51C0\u9AD8\u7EA6 3.2 \u7C73\u3002\u7ACB\u67F1\u6258\u4F4F\u678B\u6728\uFF0C\u4E0A\u9762\u5BC6\u6392\u68DA\u6728\uFF0C\u518D\u94FA\u5E2D\u8986\u571F\u3002\u6B64\u5904\u4EE5\u5C40\u90E8\u63ED\u9876\u7684\u65B9\u5F0F\u5C55\u793A\u7ED3\u6784\u3002"}],q=O[0].at;return{scene:i,spawn:q,stops:O,walkable:S,update:ne,height:ge}}var{PI:ms,sin:Qn,cos:gn,atan2:Ed,hypot:Bd}=Math,qn=2*ms,tr=(i,e,t)=>new j(i,e,t);function li(i,e=1){let t=new wn({color:i,roughness:.45,metalness:.27,side:mt}),n={factor:{value:0},color:{value:new We(i)}};return t.userData.paint=n,t.onBeforeCompile=s=>{s.uniforms.paintWeight=n.factor,s.uniforms.paintColor=n.color,s.vertexShader=`varying vec3 localPos;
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
   vec3 worn=mix(diffuseColor.rgb,cu,${e.toFixed(2)})*(.84+.31*f);
   vec3 pigment=paintColor*(.91+.10*f+.12*a);
   diffuseColor.rgb=mix(worn,pigment,paintWeight);
   `)},t.customProgramCacheKey=()=>"patina"+e,t}function xd(){let i=new Un;i.background=new We("#10121a");let e=new Xn(16311763,12229253,1.16);i.add(e);let t=new Sn(16772309,3.95);t.position.set(-2.8,5.6,3.5),t.target.position.y=1.1,t.castShadow=!0,t.shadow.mapSize.set(2048,2048),Object.assign(t.shadow.camera,{left:-2.4,right:2.4,top:2.4,bottom:-2.4,near:.5,far:12}),t.shadow.bias=-18e-5,t.shadow.normalBias=.002,i.add(t,t.target);let n=new Sn(10408937,2.45);n.position.set(1.1,2.25,-3),i.add(n);let s=new ls(16764819,2.4,4);s.position.set(1.7,2.2,1.2),i.add(s);let r=new ls(16767664,.75,1.6);r.position.set(-.22,1.615,.52),i.add(r);let o=(I,Ae=.76,fe=.04)=>new wn({color:I,roughness:Ae,metalness:fe,side:mt}),a=li(7440248),A=li(5726555,.42),c=o(3353892,.56,.2),l=o(16038996,.29,.48),h=o(12829618,.34,.36),d=li(9913137,.35),u=o(1183500,.27),m=li(13282962,.27),g=li(13285778,.36),f=li(4083274,.35),p=li(3367514,.5),E=o(11832919,.57,.16),C=li(5726555,.42),B=li(4083274,.35),M=li(9016710,.94),b=li(7377302,.35),T=[[C,13616819],[B,12944498],[M,16118248],[a,15260866],[b,8435394],[A,4478557],[g,14603970],[f,2569278],[m,15120289],[d,11154468],[p,2648135]];for(let[I,Ae]of T)I.userData.paint.color.value.setHex(Ae);let L=I=>new un({color:I,side:mt}),_=.77,w=0,U=new Map;function X(I,Ae){let fe=U.get(I);fe||U.set(I,fe=[]),Ae.translate(0,_,w),Ae.index||Ae.setIndex(Array.from({length:Ae.attributes.position.count},(he,oe)=>oe)),Ae.deleteAttribute("uv"),fe.push(Ae)}function N(I=!0){for(let[Ae,fe]of U){let he=new lt(Qi(fe),Ae);he.castShadow=I,he.receiveShadow=!0,i.add(he)}U.clear()}function F(I,Ae,fe,he,oe,Be,Se,me=0,ye=0){X(I,new Nt(oe,Be,Se).rotateZ(me).rotateY(ye).translate(Ae,fe,he))}function J(I,Ae,fe,he,oe,Be,Se,me=0,ye=0,xe=14){X(I,new St(1,xe,Math.max(6,xe/2|0)).scale(oe,Be,Se).rotateX(ye).rotateZ(me).translate(Ae,fe,he))}function te(I,Ae,fe,he,oe=he,Be=10){let Se=tr(...Ae),me=tr(...fe),ye=me.clone().sub(Se),xe=new Pn(oe,he,ye.length(),Be);xe.applyQuaternion(new ln().setFromUnitVectors(tr(0,1,0),ye.normalize())),X(I,xe.translate(...Se.lerp(me,.5).toArray()))}function ne(I,Ae,fe=.003,he=0,oe=!1,Be=7){let Se=new en(Ae.map(me=>tr(...me)),oe);X(I,new gi(Se,he||Math.max(8,Ae.length*2),fe,Be,oe))}function se(I,Ae,fe,he,oe,Be,Se=0,me=0,ye=48){X(I,new pn(oe,Be,8,ye).rotateX(me).rotateZ(Se).translate(Ae,fe,he))}function re(I,Ae,fe,he,oe,Be,Se=.003,me=64){ne(I,Array.from({length:me},(ye,xe)=>[Ae+oe*gn(xe*qn/me),fe,he+Be*Qn(xe*qn/me)]),Se,me,!0)}function ge(I,Ae,fe,he,oe=!1){let Be=[],Se=[];for(let ye=0;ye<=Ae;ye++)for(let xe=0;xe<=fe;xe++)if(Be.push(...he(ye/Ae,xe/fe)),ye&&xe){let Fe=ye*(fe+1)+xe,Z=Fe-fe-1;Se.push(...oe?[Z-1,Fe,Z,Fe,Z-1,Fe-1]:[Z-1,Z,Fe,Fe,Fe-1,Z-1])}let me=new tt;me.setAttribute("position",new qe(Be,3)),me.setIndex(Se),me.computeVertexNormals(),X(I,me)}function $(I,Ae,fe=!1,he=22){let oe=new en(Ae.map(xe=>tr(...xe))),Be=new en(Ae.map((xe,Fe)=>tr(xe[3],xe[4],Fe*.06))),Se=Ae.length*3,me,ye;ge(I,Se,he,(xe,Fe)=>{Fe===0&&(me=oe.getPoint(xe),ye=Be.getPoint(xe));let Z=ye.x*gn(Fe*qn),be=me.z+ye.y*Qn(Fe*qn);return fe?[me.x,me.y+Z,be]:[me.x+Z,me.y,be]},!fe)}let ue=[-1,1];function Ee(I){let Ae=Math.abs(I)>1;w=I*.355;let fe=Math.sign(I),he=Ae?.011:-.004,oe=Ae?-.007:.011;$(M,[[-1.192,.515,0,.01,.01],[-1.154,.526,0,.106,.094],[-1.08,.532,0,.153,.123],[-.98,.524,0,.16,.128],[-.84,.505,0,.145,.136],[-.71,.511,0,.137,.128],[-.61,.506,0,.122,.108],[-.501,.521,0,.157,.125],[-.392,.5,0,.154,.118],[-.325,.494,0,.121,.091],[-.293,.507,0,.014,.007]],!0,34),$(M,[[-1.034,.47,0,.127,.106],[-1.054,.552,0,.159,.121],[-1.092,.641,0,.138,.102],[-1.122,.726,0,.109,.072],[-1.18,.823+oe,0,.093,.061],[-1.234,.863+oe,0,.074,.061],[-1.248,.891+oe,0,.016,.026]]),$(M,[[-1.482,.601+oe,0,.005,.003],[-1.47,.611+oe,0,.038,.044],[-1.448,.625+oe,0,.055,.055],[-1.405,.665+oe,0,.062,.05],[-1.345,.754+oe,0,.068,.053],[-1.302,.781+oe,0,.092,.063],[-1.256,.792+oe,0,.104,.072],[-1.199,.792+oe,0,.083,.054],[-1.156,.808+oe,0,.025,.02]],!0),J(M,-1.464,.608+oe,0,.058,.034,.055,.79),J(A,-1.422,.577+oe,0,.048,.018,.046,.61),J(M,-1.405,.579+oe,0,.05,.018,.04,.63);for(let me of ue){J(M,-1.28,.749+oe,me*.047,.068,.079,.031,.43),J(A,-1.323,.8+oe,me*.056,.031,.019,.012,.29),J(u,-1.326,.798+oe,me*.065,.014,.009,.006,.25),J(h,-1.33,.8+oe,me*.071,.003,.002,.001),ne(M,[[-1.348,.803+oe,me*.059],[-1.323,.816+oe,me*.066],[-1.302,.812+oe,me*.065]],.005),J(B,-1.478,.624+oe,me*.042,.017,.011,.009,.67),J(u,-1.481,.624+oe,me*.049,.011,.006,.005,.67),$(M,[[-1.245,.859+oe,me*.041,.018,.014],[-1.24,.896+oe,me*.047,.023,.013],[-1.257,.935+oe,me*.056,.015,.009],[-1.268,.964+oe,me*.068,.001,.001]],!1,12),J(f,-1.266,.921+oe,me*.051,.004,.034,.008,.35);let ye=[[-1.229,.883+oe,me*.05],[-1.252,.827+oe,me*.072],[-1.279,.778+oe,me*.079],[-1.367,.689+oe,me*.058],[-1.442,.602+oe,me*.056]];ne(c,ye,.008),ne(l,ye.map(([be,De,Ne])=>[be,De,Ne+.005*me]),.0055),ne(l,[[-1.38,.717+oe,me*.052],[-1.355,.657+oe,me*.047],[-1.326,.635+oe,me*.039]],.0055),ne(l,[[-1.248,.819+oe,me*.071],[-1.21,.704+oe,me*.073],[-1.192,.681+oe,me*.04]],.0055),se(h,-1.427,.595+oe,me*.062,.02,.003,0,0,16);for(let[be,De,Ne]of[ye[1],ye[2],ye[3],ye[4]])J(h,be,De,Ne+me*.01,.012,.012,.005),J(l,be,De,Ne+me*.015,.006,.006,.002);ne(l,[[-1.232,.878+oe,me*.052],[-1.251,.889+oe,me*.043],[-1.265,.887+oe,0]],.004);for(let be=1;be<7;be++){let De=be/7;J(be%2?h:l,-1.279-.088*De,.778+oe-.089*De,me*(.085-.021*De),.005,.005,.005,0,0,8)}let xe=-1.043+me*he,Fe=me*.082;$(M,[[xe+.006,.022,Fe,.022,.022],[xe-.009,.064,Fe,.022,.02],[xe+.007,.107,Fe,.026,.023],[xe+.011,.14,Fe,.017,.017],[xe+.004,.236,Fe,.019,.019],[xe-.004,.267,Fe,.032,.023],[xe,.286,Fe,.031,.025],[xe+.022,.345,Fe,.041,.031],[xe+.012,.386,Fe,.063,.036],[xe,.458,Fe,.075,.051],[xe-.024,.534,Fe,.083,.045],[xe-.012,.599,Fe,.017,.02]],!1,14);let Z=-.375-me*he;$(M,[[Z,.025,Fe,.023,.019],[Z-.01,.058,Fe,.02,.02],[Z+.005,.106,Fe,.029,.023],[Z+.006,.141,Fe,.018,.017],[Z+.021,.233,Fe,.021,.018],[Z+.028,.265,Fe,.033,.025],[Z+.018,.285,Fe,.037,.028],[Z-.036,.329,Fe,.048,.036],[Z-.08,.362,Fe,.07,.041],[Z-.082,.432,Fe,.101,.055],[Z-.072,.512,Fe*.86,.117,.058],[Z-.072,.593,Fe*.78,.079,.047],[Z-.067,.64,Fe*.55,.025,.027]],!1,16);for(let be of[xe,Z])$(C,[[be-.022,.001,Fe,.039,.032],[be-.023,.013,Fe,.041,.033],[be-.015,.046,Fe,.031,.026],[be-.013,.056,Fe,.024,.021]],!1,15);ne(A,[[-1.17,.455,me*.062],[-1.08,.431,me*.124],[-.932,.461,me*.127],[-.78,.481,me*.138],[-.612,.491,me*.111],[-.441,.475,me*.133],[-.32,.447,me*.094]],.009);for(let be=0;be<11;be++){let De=be/10;J(be%2?l:h,-1.077+De*.294,.434+.05*De,me*(.131+.013*De),.007,.007,.006,0,0,8)}}for(let[me,ye,xe]of[[-1.276,.832+oe,.074],[-1.394,.672+oe,.059]])ne(l,[[me+.005,ye-.056,xe],[me-.032,ye-.012,xe*.96],[me-.048,ye+.015,0],[me-.032,ye-.012,-xe*.96],[me+.005,ye-.056,-xe]],.006);let Be=[[-.94,.679,0],[-.988,.712,0],[-1.062,.821+oe,0],[-1.152,.892+oe,0],[-1.239,.9+oe,0]];for(let me=-1;me<=1;me++)ne(C,Be.map(([ye,xe])=>[ye,xe-.01,me*.011]),.013);let Se=new en(Be.map(me=>tr(...me)));for(let me=1;me<17;me++){let ye=Se.getPoint(me/17);ne(C,[[ye.x-.035,ye.y-.052,0],[ye.x,ye.y-.015,0],[ye.x+.006,ye.y-.004,0]],.011,4)}ne(C,[[-1.232,.887+oe,0],[-1.294,.881+oe,0],[-1.327,.849+oe,0]],.018),$(C,[[-.265,.275,.075*fe,.002,.002],[-.203,.312,.081*fe,.026,.022],[-.219,.366,.067*fe,.023,.026],[-.221,.471,.032*fe,.03,.035],[-.278,.549,.004,.035,.028],[-.363,.597,0,.033,.026]]),te(l,[-.223,.461,.034*fe],[-.23,.479,.03*fe],.038,.039,13),ne(A,[[-1.146,.467,.091],[-1.191,.48,0],[-1.146,.467,-.091]],.012);for(let me=0;me<7;me++)J(me%2?l:h,-1.205+.003*(me-3)**2,.48,.022*(me-3),.007,.009,.008,0,0,9);for(let me=-1;me<=1;me++)se(me?A:l,-.864+me*.009,.518,0,.142,.0035,ms/2,ms/2);if(Ae){for(let me=0;me<12;me++){let ye=qn*me/12;J(me%3?E:l,-1.186+.042*gn(ye),.692+.042*Qn(ye),fe*.099,.016,.011,.009,ye)}J(A,-1.186,.692,fe*.107,.036,.036,.012),J(l,-1.186,.692,fe*.118,.018,.018,.008)}}for(let I of[-1.5,-.5,.5,1.5])Ee(I);w=0;let Ce=.882,we=.318;te(f,[Ce,we,-.66],[Ce,we,.66],.03,.03,20),ne(A,[[-1.085,.711,0],[-.873,.664,0],[-.417,.466,0],[.152,.332,0],[.58,.329,0],[1.37,.329,0]],.03,42,!1,16),te(a,[-1.046,.712,-.334],[-1.046,.712,.334],.017);for(let I of ue){te(h,[-1.046,.712,.315*I],[-1.046,.712,.341*I],.02),ne(d,[[-1.11,.484,.057*I],[-1.035,.68,.097*I],[-1.044,.72,.184*I],[-1.053,.673,.27*I],[-1.126,.491,.314*I]],.019);for(let fe of[-.134,.134]){let he=(.178+fe)*I;te(E,[-1.13,.482,he],[-1.043,.726,(.18+fe*.61)*I],.009),J(h,-1.043,.73,(.18+fe*.61)*I,.014,.026,.013)}ne(c,[[-1.134,.442,.404*I],[-.985,.427,.387*I],[-.635,.38,.375*I],[.21,.334,.185*I],[.53,.33,.175*I],[.57,.35,.175*I]],.006);for(let fe of[1,2]){let he=(fe-.5)*.355*I;for(let oe of ue)ne(c,[[-1.437,.592,he+.065*oe],[-1.257,.594,he+.122*oe],[-1.04,.584,he+.139*oe],[-.78,.632,he+.12*oe],[-.46,.664,he*.9+.066*oe],[-.16,.627,he*.62+.056*oe],[.226,.677,.067*I+.004*oe]],.0025,26)}F(A,Ce,.347,.298*I,.182,.064,.051);let Ae=.505*I;se(A,Ce,we,Ae,we-.019,.019,0,0,96);for(let fe of ue)se(E,Ce,we,Ae+.014*fe,we-.012,.003,0,0,96),se(d,Ce,we,Ae+.014*fe,we-.027,.006,0,0,96);for(let fe=0;fe<30;fe++){let he=fe*qn/30,oe=Be=>[Ce+Qn(he)*Be,we+gn(he)*Be,Ae+I*(Be-.1)*.027];te(a,oe(.046),oe(.306),.008,.005,8),te(d,oe(.065),oe(.081),.0085,.008,8),te(d,oe(.275),oe(.288),.0059,.0056,8),J(E,...oe(.3),.008,.008,.021,0,0,8)}for(let[fe,he,oe,Be,Se]of[[.398,.09,.039,.048,a],[.488,.062,.05,.051,f],[.55,.109,.051,.026,a],[.654,.032,.028,.022,h],[.685,.023,.023,.018,l]])te(Se,[Ce,we,fe*I],[Ce,we,(fe+he)*I],oe,Be,24);for(let[fe,he]of[[.481,.047],[.544,.05],[.564,.048],[.629,.033],[.653,.028]])se(l,Ce,we,fe*I,he,.003,0,0,30);te(c,[Ce,.267,.671*I],[Ce,.377,.671*I],.0055,.0074)}function W(I,Ae,fe,he,oe,Be=!1){let Se=(me,ye,xe,Fe)=>{let Z=([be,De])=>Be?[I,Ae+De,fe+be]:[I+be,Ae+De,fe];te(me,Z(ye),Z(xe),Fe,Fe,6)};for(let me of ue){for(let ye=-he-oe;ye<=he+oe;ye+=.043){let xe=Math.max(-he,-oe-ye),Fe=Math.min(he,oe-ye);Fe-xe<.001||Se(A,[xe,me*(xe+ye)],[Fe,me*(Fe+ye)],.0037)}Se(E,[me*he,-oe],[me*he,oe],.007),Se(E,[-he,me*oe],[he,me*oe],.007)}}let P=.963;F(a,P,.38,0,.89,.047,.787),F(d,P,.41,0,.86,.016,.731),F(f,P,.433,0,.77,.022,.652),F(E,.591,.445,0,.038,.056,.56);for(let I of ue){let Ae=I*.39;F(a,P,.552,Ae,.88,.296,.021),F(A,P,.896,Ae,.88,.082,.021),F(A,P,.592,Ae,.898,.024,.043),F(E,P,.6,Ae,.892,.005,.045);for(let he of[P-.306,P+.306])F(a,he,.771,Ae,.268,.17,.021);W(P,.778,.397*I,.175,.083);for(let he of[.528,.776,1.15,1.4])F(A,he,.765,I*.4,.018,.341,.021),F(d,he,.774,I*.413,.005,.334,.003);for(let he of[.431,.562,.625,.677,.878,.9])F(he===.625||he===.9?E:d,P,he,I*.404,.882,.01,.005);for(let he=0;he<12;he++){let oe=.56+he*.073;ne(he%2===0?d:E,[[oe-.03,.652,I*.406],[oe,.629,I*.406],[oe+.03,.652,I*.406],[oe,.673,I*.406]],.0035,8,!0),J(g,oe,.652,I*.406,.005,.005,.003,0,0,7)}for(let he=0;he<6;he++){let oe=.6+he*.145;for(let Be of ue)ne(he%2===0?d:f,Array.from({length:18},(Se,me)=>{let ye=.051-.0023*me,xe=me*.52;return[oe+Be*(.024+Qn(xe)*ye),.498+Be*ye*gn(xe),I*.403]}),.004,22)}for(let he of[.651,1.269])ne(E,[[he-.086,.776,.405*I],[he,.704,.405*I],[he+.086,.776,.405*I],[he,.849,.405*I]],.004,8,!0),J(d,he,.776,.405*I,.043,.041,.009),se(E,he,.776,.413*I,.022,.003);let fe=I*.274;F(a,1.405,.663,fe,.022,.537,.231),F(A,1.423,.673,I*.157,.028,.54,.026),F(p,1.416,.668,I*.076,.026,.545,.147);for(let he of[.453,.563,.828,.915])F(E,1.434,he,I*.076,.007,.009,.144),F(f,1.43,he,fe,.015,.025,.22);F(d,1.434,.68,I*.015,.008,.535,.02),se(l,1.455,.648,I*.045,.019,.003,ms/2,ms/2),J(E,1.442,.665,I*.045,.014,.009,.009);for(let he of[.502,.834])F(E,1.441,he,.158*I,.014,.032,.106);F(a,.526,.756,.275*I,.022,.215,.236),F(d,.511,.756,.275*I,.009,.149,.15),F(E,.501,.756,.275*I,.009,.103,.103,0);for(let he=0;he<5;he++){let oe=.47+he*.086;ne(he%2===0?d:E,[[1.421,oe,.198*I],[1.421,oe+.037,.281*I],[1.421,oe,.36*I],[1.421,oe-.037,.281*I]],.003,8,!0),J(p,1.423,oe,.281*I,.008,.012,.032)}for(let he of ue)ne(d,[[1.436,.628+.13*he,.039*I],[1.436,.65+.13*he,.062*I],[1.436,.62+.13*he,.107*I]],.003);for(let he of[.49,.846])for(let oe of[.132,.182])J(f,1.45,he,oe*I,.005,.005,.005,0,0,8);for(let he of[.63,.842,1.071,1.245])F(E,he,.406,I*.402,.017,.034,.008),J(f,he,.406,I*.408,.006,.006,.004,0,0,8)}F(a,.526,.531,0,.026,.263,.776),F(a,.526,.911,0,.022,.106,.776),W(.519,.758,0,.16,.103,!0),F(c,.342,.381,0,.366,.05,.36),F(a,.165,.498,0,.024,.23,.36),F(A,.142,.613,0,.118,.027,.396),F(E,.083,.613,0,.01,.013,.396);for(let I of ue){F(a,.26,.5,I*.173,.204,.211,.017),F(A,.261,.607,I*.175,.206,.018,.028);for(let Ae of[.422,.577])F(d,.263,Ae,I*.186,.203,.015,.009),F(d,.149,Ae,I*.084,.017,.014,.181);te(A,[.374,.389,I*.17],[.374,.656,I*.17],.01),J(h,.374,.658,I*.17,.016,.018,.016),se(E,.257,.5,I*.185,.045,.005,0,0,18),ne(d,Array.from({length:20},(Ae,fe)=>{let he=fe*.478,oe=.04-.0017*fe;return[.257+oe*gn(he),.5+oe*Qn(he),I*.187]}),.003,22);for(let Ae=0;Ae<4;Ae++){let fe=(.028+Ae*.043)*I;ne(E,[[.149,.446,fe],[.149,.498,fe+.018],[.149,.555,fe],[.149,.498,fe-.018]],.003,8,!0)}}F(c,.355,.416,0,.238,.02,.236),$(b,[[.407,.436,0,.079,.102],[.422,.47,0,.09,.1],[.415,.556,0,.067,.086],[.394,.653,0,.065,.118],[.4,.704,0,.047,.097],[.399,.731,0,.028,.036]]),J(f,.41,.53,0,.078,.026,.095),F(l,.335,.53,0,.013,.036,.05);for(let I of ue){J(b,.343,.464,.061*I,.124,.047,.045,-.095),ne(g,[[.4,.724,.058*I],[.359,.697,.069*I],[.333,.67,.016*I],[.332,.639,-.048*I]],.011),ne(d,[[.4,.73,.052*I],[.358,.704,.063*I],[.329,.678,.016*I],[.327,.647,-.048*I]],.004),J(b,.351,.582,.123*I,.055,.053,.048),J(b,.401,.659,.104*I,.046,.052,.045),ne(f,[[.427,.677,.139*I],[.412,.653,.152*I],[.364,.589,.17*I],[.262,.653,.119*I]],.002),te(b,[.406,.677,.103*I],[.356,.583,.123*I],.042,.05),te(b,[.356,.583,.123*I],[.256,.655,.081*I],.054,.041),te(f,[.26,.652,.08*I],[.24,.664,.075*I],.036,.032),J(m,.224,.676,.071*I,.03,.026,.023,-.28);for(let Ae=0;Ae<4;Ae++)J(m,.202,.661+Ae*.009,.072*I,.008,.006,.018)}te(m,[.395,.715,0],[.39,.773,0],.028),$(m,[[.365,.737,0,.027,.025],[.372,.752,0,.041,.041],[.385,.792,0,.058,.052],[.39,.825,0,.054,.051],[.396,.851,0,.027,.031]]),J(c,.411,.816,0,.054,.056,.058),J(c,.394,.835,0,.056,.032,.054),ne(c,[[.378,.817,.049],[.346,.819,.035],[.337,.82,0],[.346,.819,-.035],[.378,.817,-.049]],.005),J(c,.428,.845,0,.031,.038,.033),F(A,.409,.857,0,.105,.022,.098,.09),F(f,.438,.882,0,.061,.043,.081,-.15),F(d,.415,.878,0,.073,.009,.087,.06),J(m,.324,.782,0,.01,.021,.008,-.19),J(m,.321,.773,0,.009,.006,.011),J(m,.333,.748,0,.006,.011,.015),J(d,.327,.759,0,.004,.002,.014),J(c,.336,.74,0,.004,.006,.015);for(let I of ue)ne(c,[[.327,.8,I*.008],[.331,.804,I*.02],[.341,.806,I*.032],[.349,.802,I*.039]],.002,10),ne(c,[[.323,.767,I*.003],[.326,.766,I*.014],[.332,.759,I*.02]],.002,8),J(g,.332,.793,I*.02,.005,.003,.011),J(c,.329,.793,I*.019,.003,.003,.004),ne(c,[[.328,.793,I*.008],[.331,.796,I*.02],[.341,.795,I*.032]],.0015,8),J(m,.395,.788,I*.051,.013,.016,.008),ne(c,[[.368,.832,.044*I],[.377,.804,.055*I],[.376,.781,.052*I],[.366,.747,.035*I],[.346,.737,.012*I]],.0025);let H=.767,ce=.89,k=.6475;function Y(I,Ae,fe=0){return[H+I*ce*gn(Ae),1.057-.142*(.72*I*I+.28*I**4)+fe,k*I*Qn(Ae)]}ge(a,32,112,(I,Ae)=>Y(1e-4+.9999*I,Ae*qn));for(let I=0;I<36;I++){let Ae=(I+.5)*qn/36;ne(A,Array.from({length:9},(oe,Be)=>Y(Be/8,Ae,-.006)),.006,18);let fe=Y(1,Ae,-.006);J(E,...fe,.012,.01,.012,0,0,9);let he=(oe,Be)=>Y(oe,Ae+Be*qn/36,.003);if(ne(I%2?d:E,[he(.88,0),he(.922,.45),he(.959,0),he(.922,-.45)],.004,8,!0),J(p,...he(.922,0),.017,.004,.017),I%2===0){let oe=Array.from({length:22},(Be,Se)=>{let me=Se*qn/22;return he(.458+.195*gn(me),Qn(me)*(.48+.252*gn(me)))});ne(d,oe,.002,25,!0),ne(p,Array.from({length:19},(Be,Se)=>he(.39+Se*.011,gn(Se*.431)*.292)),.003,24)}ne(E,Array.from({length:23},(oe,Be)=>{let Se=Be/22,me=.066*(1-.86*Se),ye=Se*qn*1.3;return he(.794+me*gn(ye),.07+me*5.6*Qn(ye))}),.003,24)}for(let[I,Ae,fe]of[[1,A,.012],[.983,E,.004],[.973,d,.005],[.869,d,.006],[.859,E,.004],[.716,p,.007],[.704,E,.004],[.162,E,.005],[.135,d,.006]])re(Ae,H,Y(I,0,.003)[1],0,ce*I,k*I,fe,98);N(),_=0;let pe=o(2303017,.61),S=o(4604728,.78),O=o(1053460,.62),q=o(11899225,.3,.6),Q=L(16766621),R=li(8484189,.14);F(pe,0,.323,0,3.46,.64,1.534),F(q,0,.615,0,3.49,.013,1.56),F(O,0,.67,0,3.588,.08,1.654),F(Q,0,.708,0,3.597,.01,1.663),F(S,0,.728,0,3.678,.032,1.76),F(q,0,.746,0,3.681,.006,1.762),F(R,0,.757,0,3.686,.018,1.764),F(S,0,.766,0,3.357,.008,1.491);for(let I of ue){F(E,0,.77,.789*I,3.481,.002,.004),F(E,1.74*I,.77,0,.004,.002,1.582);for(let Ae=-16;Ae<=16;Ae++)F(q,.1*Ae,.771,.796*I,.002,.001,Ae%5?.011:.025)}let ee=o(987925),ae=o(1382939,.62,.23);F(O,0,-.06,0,13,.11,13);for(let I=-6;I<=6;I++)for(let Ae=-6;Ae<=6;Ae++)F(I%2===Ae%2?ae:O,I*.867,-.015,Ae*.867,.863,.03,.863);for(let I=0;I<144;I++){let Ae=qn*I/144;F(I%3===1?ee:O,5.09*Qn(Ae),2.32,5.09*gn(Ae),.227,4.72,.09,0,Ae),F(I%9===0?q:ae,5.006*Qn(Ae),2.32,5.006*gn(Ae),.021,4.72,.084,0,Ae)}for(let I of[.108,.19,3.88,3.93,4.13])re(I===.19||I===3.88?Q:q,0,I,0,4.932,4.932,.009,180);for(let I of[2.77,2.83,4.54])re(q,0,.001,0,I,I,.003,160);F(O,0,4.53,0,12,.21,12);for(let I of[1.95,2,2.1,2.7,3.76])re(I===2?Q:q,0,4.39,0,I,I,.018,128);for(let I=0;I<9;I++){let Ae=I*qn/9;te(ae,[2.55*Qn(Ae),4.41,2.55*gn(Ae)],[2.55*Qn(Ae),4.16,2.55*gn(Ae)],.078),te(Q,[2.55*Qn(Ae),4.17,2.55*gn(Ae)],[2.55*Qn(Ae),4.149,2.55*gn(Ae)],.063)}N(!1);function de(I,Ae,fe){let he=document.createElement("canvas");he.width=I,he.height=Ae,fe(he.getContext("2d"),I,Ae);let oe=new pi(he);return oe.colorSpace=Ut,oe.anisotropy=4,oe}let Ie=de(128,128,I=>{let Ae=I.createRadialGradient(64,64,0,64,64,64);Ae.addColorStop(0,"#000"),Ae.addColorStop(.31,"#0009"),Ae.addColorStop(.62,"#0004"),Ae.addColorStop(1,"#0000"),I.fillStyle=Ae,I.fillRect(0,0,128,128)});function Ue(I,Ae,fe,he,oe,Be=.7){let Se=new lt(new Xt(he,oe),new un({transparent:!0,map:Ie,opacity:Be,depthWrite:!1}));Se.rotation.x=-ms/2,Se.position.set(I,Ae,fe),i.add(Se)}for(let I of[-1.5,-.5,.5,1.5]){let Ae=I*.355;Ue(-.786,.772,Ae,1.57,.52,.47);for(let fe of[-1.06,-.395])for(let he of ue)Ue(fe,.772,Ae+.081*he,.221,.16,.87)}Ue(.853,.772,0,2.11,1.58,.76);for(let I of ue)Ue(Ce,.772,.505*I,.69,.146,.95);Ue(0,.004,0,7.24,3.84,.85);function G(I,Ae,fe,he,oe,Be,Se){let me=de(1280,256,(xe,Fe)=>{xe.fillStyle="#f4d6a6",xe.textAlign="center",xe.font='100px "Songti SC","Noto Serif CJK SC",serif',xe.fillText(I,Fe/2,131),xe.font="37px Georgia,serif",xe.fillStyle="#baa582",xe.fillText(Ae,Fe/2,220)}),ye=new lt(new Xt(Se,Se/5),new un({map:me,transparent:!0,depthWrite:!1}));ye.position.set(fe,he,oe),ye.rotation.y=Be,i.add(ye)}for(let I of ue)G(I>0?"\u79E6 \u9675 \u4E8C \u53F7 \u94DC \u8F66 \u9A6C":"\u4E8C \u53F7 \u94DC \u8F66 \u9A6C  \xB7  \u539F \u5F69 \u63A8 \u60F3",I>0?"Q I N   \xB7   B R O N Z E   C A R R I A G E   I I":"C O L O U R    S T U D Y",0,.396,.77*I,I>0?0:ms,1.42),G("\u9A77 \u9A6C \u5B89 \u8F66","3.17 m    \xD7    1.06 m",1.733*I,.398,0,I*ms/2,1.17);let v=(I,Ae,fe=0,he=0,oe=1.31)=>[I,Ae,Ed(I-fe,Ae-he),Ed(oe-1.62,Bd(I-fe,Ae-he))],D=innerWidth/innerHeight<.82,K=innerWidth/innerHeight<1.14,le=[{name:"\u9A77\u9A6C\u5B89\u8F66",at:D?v(-3.41,3.073,-.442,.137,1.286):K?v(-2.46,3.32,-.21,.13,1.29):v(-1.63,2.46,-.13,.08,1.29),note:"1980 \u5E74\uFF0C\u5C01\u571F\u897F\u4FA7\u51FA\u571F\u4E24\u4E58\u94DC\u8F66\u9A6C\u3002\u8FD9\u91CC\u4EE5\u865A\u62DF\u5C55\u53F0\u5355\u72EC\u5C55\u793A\u4E8C\u53F7\u5B89\u8F66\uFF0C\u901A\u957F\u7EA6 3.17 \u7C73\u3001\u9AD8\u7EA6 1.06 \u7C73\uFF0C\u7EA6\u4E3A\u5B9E\u8F66\u7684\u4E00\u534A\u3002"},{name:"\u4E24\u670D\u4E24\u9A96",at:D?v(-3.695,.33,-1.158,.04,1.336):v(-2.46,.5,-1.22,.04,1.433),note:"\u4E2D\u95F4\u4E3A\u4E24\u5339\u670D\u9A6C\uFF0C\u5916\u4FA7\u4E3A\u4E24\u5339\u9A96\u9A6C\u3002\u53EF\u8FD1\u770B\u91D1\u94F6\u7EDC\u9970\u4E0E\u7F30\u7EF3\uFF0C\u7EC6\u90E8\u8FDE\u63A5\u65B9\u5F0F\u7ECF\u8FC7\u7B80\u5316\u3002"},{name:"\u5FA1\u5B98\u524D\u5BA4",at:D?v(-.37,1.54,.347,0,1.386):v(-.22,1.177,.31,0,1.421),note:"\u524D\u5BA4\u7A84\u5C0F\uFF0C\u5FA1\u5B98\u8DFD\u5750\u6267\u7F30\u3002\u540E\u5BA4\u8F83\u5BBD\uFF0C\u524D\u9762\u548C\u4E24\u4FA7\u6709\u7A97\uFF0C\u540E\u90E8\u5F00\u95E8\u3002\u8F66\u8EAB\u5F69\u7ED8\u6309\u7EB9\u6837\u7C7B\u578B\u4F5C\u793A\u610F\u3002"},{name:"\u8206\u7A97\u4E0E\u8F66\u8F6E",at:D?v(1.189,2.073,.953,.397,1.29):v(1.123,1.58,.953,.397,1.294),note:"\u4E24\u8F6E\u5404\u6709\u4E09\u5341\u8F90\u3002\u900F\u8FC7\u8F6E\u8F90\u53EF\u4EE5\u770B\u5230\u8F66\u8F74\uFF0C\u8F66\u8206\u4E0A\u90E8\u4E3A\u83F1\u683C\u7A97\u3002\u94DC\u9508\u3001\u7EB9\u9970\u548C\u8272\u6CFD\u5747\u4E3A\u89C6\u89C9\u63A8\u60F3\u3002"},{name:"\u8F66\u540E\u4E0E\u7BF7\u76D6",at:D?v(3.668,-.701,1.07,0,1.32):v(2.627,-.715,1.204,0,1.35),note:"\u7A79\u7ABF\u72B6\u8F66\u76D6\u8986\u76D6\u524D\u540E\u4E24\u5BA4\uFF0C\u8FB9\u7F18\u5916\u4F38\u3002\u5B89\u8F66\u53EF\u4F9B\u5750\u4E58\uFF0C\u590D\u539F\u4E2D\u672A\u5047\u8BBE\u4E58\u5BA2\u7684\u8EAB\u4EFD\u3002"},{name:"\u539F\u5F69\u63A8\u60F3",at:D?v(-3.41,-3.073,-.442,-.137,1.286):K?v(-2.46,-3.32,-.21,-.13,1.29):v(-1.72,-2.41,-.17,-.11,1.325),note:"\u8D70\u5230\u5C55\u53F0\u53E6\u4E00\u4FA7\uFF0C\u94DC\u9508\u5916\u89C2\u4F1A\u8FC7\u6E21\u5230\u767D\u9A6C\u4E0E\u767D\u5E95\u5F69\u7ED8\u7684\u63A8\u60F3\u8272\u3002\u989C\u8272\u53D6\u610F\u4E8E\u6B8B\u7559\u989C\u6599\uFF0C\u5177\u4F53\u8272\u76F8\u3001\u7EB9\u6837\u4E0E\u5206\u5E03\u4E3A\u793A\u610F\u3002"}];return{scene:i,spawn:le[0].at,stops:le,walkable:(I,Ae)=>Bd(I,Ae)<4.69&&(Math.abs(I)>1.986||Math.abs(Ae)>1.027),height:()=>0,update:(I,Ae)=>{if(!Ae)return;let fe=Ko.smoothstep(-Ae.position.z,.75,1.38);for(let[he]of T)he.userData.paint.factor.value=fe}}}var Tn=i=>document.getElementById(i),mh={tomb:["\u5C01\u571F\u4E0B\u7684\u4E3B\u5893\u5BA4","\u5C1A\u672A\u53D1\u6398\u3000\xB7\u3000\u6587\u732E\u63A8\u60F3",pd],pit:["\u4E00\u53F7\u5175\u9A6C\u4FD1\u5751","\u9675\u56ED\u4E1C\u4FA7\u3000\xB7\u3000\u4E1C\u7AEF\u5C40\u90E8\u590D\u539F",md],bronze:["\u4E8C\u53F7\u94DC\u8F66\u9A6C","\u5C01\u571F\u897F\u4FA7\u51FA\u571F\u3000\xB7\u3000\u865A\u62DF\u5C55\u53F0",xd]};function Cd(i,e,t,n,s,r){let o=Uf(e),a=Tn("bDetail"),A=null,c=0,l=!1,h,d,u,m,g=0,f=0,p=0,E=0,C=0,B=0,M=-1,b=!0,T={},L=new Set,_=[0,0],w=Tn("bStick"),U=new Ft(64,1,.035,185),X=W=>Math.min(1.41,Math.max(-1.42,W)),N=Tn("below"),F=Tn("bName");function J(){L.clear(),B=0,u=m=null,_.fill(0),w.firstElementChild.style.transform=""}function te(W){M=W;let P=h.stops[W];if(location.protocol!=="file:"){let H=W?d==="tomb"&&W===1?"/overview":d==="tomb"&&W===4?"/cutaway":"/"+(W+1):"";history.replaceState(null,"",location.pathname+location.search+"#"+d+H+(A?W?"/detail":"/1/detail":""))}F.textContent=P.name+(P.quote?"  \xB7  \u300C"+P.quote+"\u300D":""),Tn("bText").textContent=A?.note??P.note,a.hidden=d!=="tomb",a.setAttribute("aria-pressed",String(!!A)),a.lastElementChild.textContent=A?"\u8FD4\u56DE":"\u8FD1\u770B",Array.from(Tn("bStops").children).forEach((H,ce)=>H.classList.toggle("sel",W===ce))}function ne(W,P=!1,H=!1){H||J(),c=0;let ce=h.stops[W];A=P&&d==="tomb"?Fh(W):null,[g,f,p,E=-.1]=ce.portrait&&innerWidth/innerHeight<.61?ce.portrait:ce.at,A&&(g=A.x,f=A.z,p=A.yaw,E=A.pitch),l=!!ce.eye||!!A,h.cutaway?.(ce.cut),C=A?.y??ce.eye??h.height(g,f)+1.62,b=!0,te(W);let k=Tn("bStops"),Y=k.children[W];k.scrollLeft=Y.offsetLeft-k.clientWidth*.5+Y.offsetWidth*.5}function se(){d==="tomb"&&ne(M,!A)}a.onclick=se;function re(W,P,H){let ce=Tn("bStreaming");ce.hidden=W===P&&!H,ce.textContent=W<P?"\u52A0\u8F7D\u6750\u8D28\u4E0E\u5149\u5F71\u3000"+W+" / "+P:H?"\u90E8\u5206\u6750\u8D28\u6216\u5149\u5F71\u672A\u52A0\u8F7D\uFF0C\u5237\u65B0\u53EF\u91CD\u8BD5":""}function ge(W,P=0,H=!1){d=W,h=T[W]??=mh[W][2](s,r,re),o.open(h),N.dataset.room=W,Tn("bTitle").textContent=mh[W][0],Tn("bBadge").textContent=mh[W][1];for(let ce of document.querySelectorAll("#rooms button"))ce.classList.toggle("sel",W===ce.dataset.room);Tn("bStops").replaceChildren(...h.stops.map((ce,k)=>{let Y=document.createElement("button");return Y.textContent=ce.name,Y.onclick=()=>ne(k),Y.title="\u524D\u5F80"+ce.name,Y})),ne(h.stops[P]?P:0,H)}document.querySelectorAll("#rooms button").forEach(W=>W.onclick=()=>n(W.dataset.room));function $(W){o.close(),document.body.classList.toggle("clean",W),N.classList.toggle("clean",W),Tn("bHide").textContent=W?"\u663E\u793A\u754C\u9762":"\u51C0\u89C8"}Tn("bHide").onclick=()=>$(!N.classList.contains("clean")),i.addEventListener("wheel",W=>{ue()&&(W.preventDefault(),c=Math.max(-9,Math.min(34,c-W.deltaY*.034)))},{passive:!1});let ue=()=>t()&&!document.querySelector("dialog[open]");addEventListener("blur",J),document.addEventListener("visibilitychange",J),addEventListener("keydown",W=>{if(!ue()||W.altKey||W.ctrlKey||W.metaKey)return;let P=W.code;["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowRight","ArrowDown","ShiftLeft","ShiftRight"].includes(P)&&(W.preventDefault(),L.add(P)),P==="KeyV"&&!W.repeat&&Tn("lightPanel").hidden&&se(),P==="KeyH"&&!W.repeat&&Tn("bHide").click(),P==="Space"&&(W.preventDefault(),W.repeat||ne((M+1)%h.stops.length))}),addEventListener("keyup",W=>L.delete(W.code)),i.addEventListener("pointerdown",W=>{!ue()||u||(i.setPointerCapture(W.pointerId),u={id:W.pointerId,x:W.clientX,y:W.clientY})}),i.addEventListener("pointermove",W=>{if(!ue()||u?.id!==W.pointerId)return;let P=2.75/Math.max(435,Math.min(innerWidth,innerHeight));p-=(W.clientX-u.x)*P,E=X(E+(W.clientY-u.y)*P),u.x=W.clientX,u.y=W.clientY});for(let W of["lostpointercapture","pointercancel","pointerup"])i.addEventListener(W,P=>{P.pointerId===u?.id&&(u=null)}),w.addEventListener(W,P=>{P.pointerId===m&&(_.fill(0),m=null,w.firstElementChild.style.transform="")});function Ee(W){let P=w.getBoundingClientRect(),H=W.clientX-P.x-P.width/2,ce=W.clientY-P.y-P.height/2,k=Math.max(P.width*.35,Math.hypot(H,ce));_[0]=H/k,_[1]=-ce/k,w.firstElementChild.style.transform="translate("+H/k*24+"px,"+ce/k*24+"px)"}w.onpointerdown=W=>{m=W.pointerId,w.setPointerCapture(W.pointerId),Ee(W)},w.onpointermove=W=>{W.pointerId===m&&Ee(W)},i.addEventListener("dblclick",()=>{ue()&&ne(M)});let Ce=W=>Number(L.has(W));function we(W){if(!ue()||!h||document.hidden){J();return}let P=B?Math.min(.075,(W-B)/1e3):1/60;B=W;let H=Ce("ArrowLeft")-Ce("ArrowRight");p+=P*1.96*H;let ce=Ce("KeyD")-Ce("KeyA")+_[0],k=Ce("KeyW")-Ce("KeyS")+Ce("ArrowUp")-Ce("ArrowDown")+_[1],Y=(d==="bronze"?1.43:d==="pit"?2.17:3.1)*P*(Ce("ShiftLeft")||Ce("ShiftRight")?1.86:1),pe=Y/Math.max(1,Math.hypot(ce,k));if(ce||k){A&&ne(M,!1,!0),l&&(l=!1,b=!0,h.cutaway?.(!1),h.stops[M].cut?([g,f,p,E]=h.stops[3].at,te(3)):(E=.08,te(0)),C=h.height(g,f)+1.62);let q=Math.ceil(Y/.05),Q=pe*(Math.cos(p)*ce-Math.sin(p)*k)/q,R=pe*(-Math.sin(p)*ce-Math.cos(p)*k)/q;for(let de=0;de<q;de++)h.walkable(g+Q,f)&&(g+=Q),h.walkable(g,f+R)&&(f+=R);let ee=d==="bronze"?.48:d==="pit"?1.25:1.36,ae=innerWidth/innerHeight<.61;h.stops.forEach((de,Ie)=>{let Ue=ae&&de.portrait?de.portrait:de.at,G=Math.hypot(g-Ue[0],f-Ue[1]);!de.eye&&G<ee&&!(d==="tomb"&&Math.hypot(g,f-25.5)<1.44)&&(Ie!==M&&te(Ie),ee=G)})}let S=l?A?.y??h.stops[M].eye:h.height(g,f)+1.62;C+=(S-C)*(1-Math.exp(-P*21)),U.position.set(g,C,f),U.rotation.set(E,p,0,"YXZ"),U.aspect=innerWidth/innerHeight;let O=A?A.fov+Math.max(0,1-U.aspect)*38:innerWidth<720?78:d==="bronze"?56:64;U.fov=Math.max(24,O-c),U.userData.focus=A?.focus??0,U.updateProjectionMatrix(),h.update(W*.001,U),b&&(e.shadowMap.needsUpdate=!0),h.render?h.render(e,U):e.render(h.scene,U),b=!1}return{open:ge,draw:we,clear(){J(),$(!1)},refresh(){b=!0}}}function wd(){let i=Math.PI,e=i*2,{sin:t,cos:n,sqrt:s,abs:r,atan2:o}=Math,a=(v,D=0,K=1)=>Math.max(D,Math.min(v,K)),A=(v,D,K)=>v+(D-v)*K,c=v=>a(v)**2*(3-2*a(v)),l=j,h=(v,D=0,K=0,le=0)=>{let I=new xn;return I.position.set(D,K,le),v?.add(I),I},d=h(null),u=h(d),m=h(u),g=h(m,0,.592,-.014),f=2180934,p=1454387,E=3234135,C=1123880,B=1055776,M=10302502,b=12799538,T=6563102,L=13084033,_=5518889,w=8999989,U=3417378,X=11635281,N=13938535,F=2104090,J=3418661,te=13209706,ne=12155220,se=10574656,re=new wn({vertexColors:!0,roughness:.79,metalness:.014,side:mt}),ge=new Map;function $(v){return ge.has(v)||ge.set(v,new We(v)),ge.get(v)}function ue(v){let D=[],K=[],le=[];function I([ye,xe,Fe],Z,be=1){let De=$(Z);D.push(ye,xe,Fe),K.push(De.r*be,De.g*be,De.b*be)}function Ae(ye,xe,Fe,Z){le.push(ye,xe,Z,xe,Fe,Z)}function fe(ye,xe,Fe=20,Z=0){let be=D.length/3;for(let Ne=0;Ne<xe.length;Ne++){let[Le,Pe,Ve,V=0,ie=0,_e=ye,Oe=0]=xe[Ne];for(let Qe=0;Qe<Fe;Qe++){let ke=e*Qe/Fe+Oe,He=n(7*ke+.3)+.63*t(11*ke+1.5),ot=1+Z*He;if(I([V+Pe*t(ke)*ot,Le,ie+Ve*n(ke)*ot],_e,1+He*Z*2.2),Ne>0){let at=be+(Ne-1)*Fe;Ae(at+Qe,at+(Qe+1)%Fe,at+(Qe+1)%Fe+Fe,at+Qe+Fe)}}}let De=be+Fe*(xe.length-1);for(let Ne=1;Ne<Fe-1;Ne++)le.push(be,be+Ne+1,be+Ne,De,De+Ne,De+Ne+1)}function he(ye,xe,Fe,Z,be,De,Ne,Le=14,Pe=8){let Ve=[];for(let V=0;V<=Pe;V++){let ie=i*(V/Pe-.5),_e=Math.max(.001,n(ie));Ve.push([Fe+De*t(ie),be*_e,Ne*_e,xe,Z])}fe(ye,Ve,Le)}function oe(ye,xe,Fe,Z,be=Z,De=8){let Ne=new l(...xe),Le=new l(...Fe),Pe=Le.clone().sub(Ne).normalize(),Ve=new l(r(Pe.x)<.81?1:0,r(Pe.x)<.81?0:1,0).cross(Pe).normalize(),V=new l().crossVectors(Pe,Ve),ie=D.length/3;for(let _e=0;_e<De;_e++){let Oe=_e*e/De,Qe=Ve.clone().multiplyScalar(n(Oe)).addScaledVector(V,t(Oe));I(Ne.clone().addScaledVector(Qe,Z).toArray(),ye),I(Le.clone().addScaledVector(Qe,be).toArray(),ye);let ke=ie+2*_e,He=ie+2*((_e+1)%De);Ae(ke,He,He+1,ke+1)}for(let _e=1;_e<De-1;_e++)le.push(ie,ie+2*_e+2,ie+2*_e,ie+1,ie+2*_e+1,ie+2*_e+3)}function Be(ye,xe,Fe,Z=7){for(let be=1;be<xe.length;be++)oe(ye,xe[be-1],xe[be],Fe,Fe,Z)}function Se(ye,xe,Fe,Z){let be=D.length/3;xe.forEach(([De,Ne,Le],Pe)=>{for(let Ve of[-.5,.5])I([De+Ve*Fe[0]*Z,Ne+Ve*Fe[1]*Z,Le+Ve*Fe[2]*Z],ye);if(Pe){let Ve=be+2*Pe-2;Ae(Ve,Ve+1,Ve+3,Ve+2)}})}function me(){let ye=new tt;ye.setAttribute("position",new qe(D,3)),ye.setAttribute("color",new qe(K,3)),ye.setIndex(le),ye.computeVertexNormals(),ye.computeBoundingSphere();let xe=new lt(ye,re);return xe.castShadow=!0,xe.receiveShadow=!0,v.add(xe),xe}return{loft:fe,oval:he,cylinder:oe,cord:Be,tape:Se,finish:me}}let Ee=ue(m);Ee.loft(f,[[-.048,.132,.089],[.042,.16,.104],[.104,.168,.12],[.156,.164,.118],[.198,.16,.119],[.225,.178,.134,0,0,p],[.25,.187,.14,0,0,E],[.326,.181,.141],[.438,.201,.145,0,-.01],[.493,.207,.127,0,-.01],[.534,.179,.107,0,-.012],[.565,.105,.093,0,-.011],[.578,.071,.07,0,-.012]],48,.017),Ee.loft(te,[[.531,.065,.064,0,-.01],[.606,.057,.057,0,-.014],[.67,.064,.068,0,-.014]]),Ee.loft(L,[[.543,.096,.087,0,-.014],[.582,.088,.08,0,-.012],[.599,.07,.069,0,-.014]]),Ee.loft(B,[[.536,.122,.108,0,-.011],[.582,.098,.09,0,-.011],[.593,.083,.081,0,-.012]]),Ee.loft(M,[[.559,.112,.101,0,-.011],[.571,.107,.097,0,-.011]]);for(let v of[-1,1]){let D=[[v*.077,.585,-.08],[v*.078,.553,-.108],[v*.048,.507,-.142],[0,.461,-.165],[-v*.05,.417,-.169],[-v*.103,.365,-.138],[-v*.155,.315,-.092],[-v*.178,.264,-.04]];v<0&&D.splice(4),Ee.tape(C,D,[.76,-.75*v,0],.054),Ee.tape(M,D.map(([K,le,I])=>[K+.006,le,I-.009]),[.76,-.75*v,0],.018),Ee.cord(L,D.map(([K,le,I])=>[K+.016,le,I-.01]),.003,5)}let Ce=[[.158,.152,.06],[.133,.224,.109],[.086,.29,.134],[.036,.352,.145],[-.027,.417,.144],[-.093,.479,.122],[-.136,.511,.089],[-.149,.539,.043],[-.149,.55,-.003],[-.148,.536,-.07],[-.115,.491,-.129],[-.062,.432,-.158],[.009,.373,-.161],[.092,.304,-.131],[.154,.247,-.087],[.172,.176,-.038]];Ee.tape(U,Ce,[.78,.62,0],.048),Ee.tape(w,Ce.map(([v,D,K])=>[v,D,K+(K>0?.001:-.001)]),[.78,.62,0],.031);for(let v of[-1,1])Ee.cord(_,Ce.map(([D,K,le])=>[D+v*.015,K+v*.012,le]),.0028,5);for(let[v,D,K]of[[-.078,.468,.128],[.082,.294,.14]])Ee.cylinder(X,[v-.019,D-.015,K+.005],[v+.019,D+.015,K+.005],.005),Ee.oval(N,v,D,K+.01,.0055,.0055,.004,8,4);Ee.loft(C,[[.102,.182,.136],[.202,.175,.133]],36),Ee.loft(U,[[.109,.187,.142],[.191,.182,.142]],36),Ee.loft(_,[[.119,.188,.143],[.18,.184,.143]],36);for(let v of[.114,.185])Ee.loft(w,[[v,.188,.145],[v+.004,.188,.145]],36);for(let v=0;v<15;v++){let D=v*e/15;Ee.oval(X,.187*t(D),.15,.145*n(D),.006,.007,.006,8,4)}Ee.oval(X,0,.15,-.151,.052,.032,.011),Ee.oval(U,0,.15,-.16,.036,.022,.006),Ee.oval(N,0,.15,-.166,.012,.012,.005);for(let v of[-.063,.063])Ee.loft(w,[[.108,.014,.012,v,.133],[.193,.014,.012,v,.133]],8);Ee.finish();let we=h(m,.134,.158,.116),W=ue(we);W.loft(_,[[-.188,.042,.036,.026,.02],[-.177,.084,.05,.018,.023],[-.147,.101,.061,.015,.024],[-.05,.104,.064,.012,.021],[-.019,.087,.052,.015,.02],[.004,.06,.023]],18),W.loft(w,[[-.114,.013,.012,.018,.085],[-.091,.078,.017,.014,.081],[-.062,.099,.03,.012,.067],[-.023,.095,.039,.011,.046],[.003,.069,.043,.005,.023]],20),W.cord(U,[[-.08,-.069,.077],[-.052,-.095,.088],[.015,-.114,.098],[.084,-.092,.087],[.105,-.063,.072]],.004),W.cylinder(_,[.016,-.084,.096],[.016,-.152,.087],.012),W.oval(X,.016,-.106,.103,.015,.016,.007),W.oval(N,.016,-.106,.11,.007,.008,.004,8,5),W.finish();let P=ue(g);P.loft(te,[[.027,.024,.042,0,-.043],[.039,.044,.064,0,-.033],[.072,.065,.074,0,-.022],[.108,.076,.088,0,-.011],[.136,.076,.093,0,-.006],[.172,.075,.089,0,-.004],[.203,.067,.078,0,0],[.222,.051,.063],[.235,.016,.019]],28),P.loft(te,[[.08,.01,.009,0,-.096],[.09,.016,.015,0,-.103],[.103,.01,.011,0,-.102],[.133,.007,.008,0,-.095]],12),P.cord(se,[[-.022,.065,-.096],[0,.064,-.099],[.022,.065,-.096]],.0026,6),P.cord(F,[[-.022,.049,-.09],[0,.046,-.096],[.022,.049,-.09]],.002,5);for(let v of[-1,1])P.oval(ne,v*.073,.109,.001,.014,.027,.017),P.oval(te,v*.078,.113,-.004,.011,.019,.01),P.oval(ne,v*.031,.12,-.091,.021,.008,.004,12,5),P.oval(13675912,v*.031,.121,-.095,.015,.0045,.003,10,5),P.oval(F,v*.029,.12,-.098,.004,.0045,.0025,8,5),P.cord(F,[[v*.013,.14,-.098],[v*.038,.142,-.089],[v*.054,.137,-.076]],.0038),P.cord(F,[[v*.072,.096,-.036],[v*.074,.138,-.041],[v*.066,.181,-.049]],.007,6);P.loft(F,[[.05,.04,.045,0,.045],[.077,.064,.07,0,.032],[.133,.079,.086,0,.016],[.166,.082,.096,0,.009],[.187,.079,.102,0,.003],[.215,.067,.085,0,.005],[.233,.05,.061,0,.008],[.247,.02,.028,0,.012]],28,.014);for(let v=-5;v<=5;v++){let D=v/5;P.cord(v%2?2827040:J,[[D*.048,.075,.098-.023*D*D],[D*.069,.128,.103-.035*D*D],[D*.071,.178,.103-.041*D*D],[D*.051,.216,.085-.019*D*D],[D*.024,.24,.053]],.0025,5)}P.oval(F,0,.253,.035,.05,.04,.046,22,12),P.loft(T,[[.228,.04,.045,0,.033],[.24,.046,.046,0,.033],[.247,.041,.044,0,.034]]),P.loft(M,[[.234,.047,.047,0,.033],[.241,.048,.047,0,.033]]),P.cylinder(w,[-.069,.257,.025],[.068,.249,.032],.0045,.0038),P.oval(X,-.067,.257,.025,.0075,.008,.0075,10,6),P.oval(M,.004,.232,.081,.015,.014,.013,10,7),P.finish();let H=[];for(let v of[-1,1]){let D=h(g,.004,.232,.081),K=ue(D),le=[[0,0,0],[v*.014,-.024,.014],[v*.025,-.082,.03],[v*.022,-.143,.036],[v*.008,-.195+(v>0?.049:0),.04]];K.tape(v===1?b:M,le,[1,0,0],.019),K.tape(T,le.map(([I,Ae,fe])=>[I+.008,Ae,fe+.001]),[1,0,0],.003),K.finish(),H.push(D)}let ce=[],k=[];for(let v of[-1,1]){let D=h(m,.188*v,.48,0),K=h(D,0,-.284,0),le=ue(D),I=ue(K);le.loft(f,[[-.341,.061,.081,0,0,p],[-.316,.076,.101,0,.012],[-.274,.083,.113,0,.026],[-.224,.081,.101,0,.018,E],[-.19,.084,.11,0,.014],[-.086,.08,.091],[-.013,.074,.081],[.029,.066,.074,-.009*v,0],[.057,.046,.05,-.024*v],[.064,.015,.023,-.027*v]],32,.031),le.finish(),I.loft(f,[[-.254,.076,.106,0,.045,p],[-.202,.084,.122,0,.056],[-.172,.085,.12,0,.05,E],[-.153,.084,.121,0,.045],[-.052,.084,.118,0,.032],[.001,.078,.098,0,.012],[.053,.057,.061]],32,.037),I.loft(C,[[-.259,.078,.109,0,.045],[-.204,.086,.124,0,.056]],26),I.loft(M,[[-.234,.085,.12,0,.051],[-.215,.086,.123,0,.055]],26),I.loft(L,[[-.245,.082,.116,0,.048],[-.24,.083,.117,0,.05]],26),I.loft(1121050,[[-.26,.069,.094,0,.046],[-.256,.07,.094,0,.045]],24),I.loft(te,[[-.359,.017,.026,0,-.009],[-.341,.022,.037],[-.307,.022,.041],[-.278,.024,.033],[-.234,.024,.03]],14);for(let me=0;me<4;me++){let ye=(me-1.5)*.017;I.oval(te,-v*.007,-.356+.004*r(me-1),ye,.013,.031-.004*r(me-1),.009,8,5)}I.oval(ne,-v*.019,-.317,-.03,.013,.029,.014,9,6),I.finish(),ce.push({upper:D,lower:K,s:v});let Ae=h(u,.088*v,0,0),fe=h(Ae,0,-.431,0),he=h(fe,0,-.431,0),oe=ue(Ae),Be=ue(fe),Se=ue(he);oe.loft(p,[[-.471,.052,.059],[-.392,.057,.06],[-.345,.056,.058],[-.18,.05,.054],[-.06,.05,.061],[.034,.054,.064]],20,.024),oe.finish(),Be.loft(p,[[-.405,.038,.042],[-.327,.039,.043],[-.222,.044,.046],[-.123,.069,.074,0,.012],[-.085,.067,.068],[-.06,.072,.075],[.022,.061,.068],[.046,.042,.052]],20,.026),Be.loft(5326135,[[-.408,.049,.05],[-.282,.054,.061,0,.004],[-.199,.064,.068,0,.008],[-.135,.068,.076,0,.011]],18);for(let me=0;me<7;me++){let ye=me/6,xe=.05+.018*ye,Fe=-.376+.236*ye;Be.loft(me===6?U:8614490,[[Fe,xe+.002,xe+.009,0,.01*ye],[Fe+.011,xe+.003,xe+.01,0,.01*ye]],16)}Be.loft(U,[[-.431,.055,.064],[-.331,.059,.071],[-.315,.059,.073]],18),Be.finish(),Se.loft(U,[[-.078,.055,.127,0,-.059],[-.06,.057,.131,0,-.06],[-.036,.056,.13,0,-.06],[-.014,.054,.093,0,-.025],[.026,.049,.064]],22),Se.loft(2367003,[[-.08,.054,.126,0,-.06],[-.063,.058,.132,0,-.06]],24),Se.oval(_,0,-.037,-.147,.049,.026,.05,16,8),Se.finish(),k.push({thigh:Ae,knee:fe,ankle:he,s:v})}let Y=80,pe=[[-.408,C],[-.393,B],[-.392,b],[-.379,M],[-.378,C],[-.356,C],[-.355,10122822],[-.351,X],[-.35,p],[-.33,f],[-.248,f],[-.175,f],[-.092,f],[-.036,f],[.038,f],[.086,f],[.125,p]],S=new tt,O=new ct(new Float32Array(Y*pe.length*3),3);O.setUsage(Ul);let q=[],Q=[],R=[];for(let v=0;v<Y;v++)R.push([t(v*e/Y),n(v*e/Y),v*e/Y]);pe.forEach(([v,D],K)=>{for(let le=0;le<Y;le++){let I=R[le][2],Ae=le+K*Y,fe=K*Y+(le+1)%Y;K&&Q.push(Ae-Y,fe-Y,Ae,fe-Y,fe,Ae);let he=Math.round((.415-.17*(v+.408))*Y),oe=K===4&&le%4===0||K===5&&le%4===2,Be=$(oe?9070400:le===he&&v>-.35?B:le===he+1&&v>-.35?E:D),Se=.94+.077*n(13*I+.36)+.036*n(20*I);q.push(Be.r*Se,Be.g*Se,Be.b*Se)}}),S.setIndex(Q),S.setAttribute("position",O),S.setAttribute("color",new qe(q,3)),S.boundingSphere=new Vn(new l(0,-.17,0),.95);let ee=new lt(S,re);ee.castShadow=!0,ee.receiveShadow=!0,u.add(ee);let ae=new l,de=0,Ie=0,Ue=0;function G(v,D){v=a(v,0,.08),Ie+=v,Ue=A(Ue,a(D,0,11),1-Math.exp(-v*(D>Ue?11:14)));let K=c(Ue/.9),le=c((Ue-2.75)/2.25),I=c((Ue-5.4)/5.5),Ae=A(.685+.255*Ue,1.42+.074*Ue,le);de=(de+v*Ae*K)%1;let fe=.411+.009*le+.023*I,he=Math.min(.583-.139*le,2*Ae*fe/Math.max(Ue,.01)),oe=Ue*he/(2*Ae),Be=(de+.25-.5*he)*e,Se=t(Ie*2.15),me=.033*K+.142*le+.081*I,ye=t(Be-.09),xe=n(2*e*(de+.036)),Fe=.908+Se*.0025+K*(-.043-.028*xe)+le*(-.011-.009*xe);for(let Z of k){let be=(de+(Z.s===1?.5:0))%1,De=be<he,Ne=De?be/he:(be-he)/(1-he),Le=De?0:t(Ne*i),Pe=De?(2*Ne-1)*oe:oe*n(Ne*i)+Math.min(.108+le*.042,oe*(1-he)/(i*he))*t(2*Ne*i)*(1-.68*c(2*Ne-1))*K,V=(De?.144*(1-c(Ne/.19))-(.28+.28*le)*c((Ne-.76)/.24):A(-.28-.28*le,.144,c(1.38*Ne))-(.23+.48*le)*Le*(1+.47*t(Ne*e)))*K,ie=.08+Math.max(.19*-t(V),.055*t(V))+Le**1.62*(.062+.059*le+.015*I)*(1+.88*t(Ne*e))*K;Z.z=Pe,Z.foot=V,Z.y=ie,Fe=Math.min(Fe,ie+s(.858**2-Pe*Pe))}u.position.set(-ye*.023*K,Fe,0),m.rotation.set(-me+.005*Se,-n(Be-.22)*K*(.132+.132*le),.029*ye*K+.006*t(Ie*1.42),"YXZ"),g.rotation.set(me*.83+t(Be*2)*.019*K+.012*Se,-m.rotation.y*.77+.043*t(Ie*.87),-m.rotation.z*.75);for(let Z of k){let be=Fe-Z.y,De=Math.acos(a(Math.hypot(be,Z.z)/.862)),Ne=o(-Z.z,be)+De;Z.thigh.rotation.x=Ne,Z.knee.rotation.x=-2*De,Z.ankle.rotation.x=Z.foot-Ne+2*De,Z.ankle.rotation.y=-Z.s*.053,Z.kz=-.431*t(Ne),Z.ky=-.431*n(Ne)}for(let{upper:Z,lower:be,s:De}of ce){let Ne=De*n(Be-.18)*(.365+le*.34+I*.106)*K,Le=.186+.115*K+.83*le+.16*I;Z.rotation.set(Ne-.416*Le+me*.51+.02*Se,.035*De,De*(.161+.101*le+.019*r(Ne))),be.rotation.set(Le+Ne*.14+.026*t(2*Be)*K,.16*De,-De*(.047+.122*le))}we.rotation.set(.058-.112*n(Be-.45)*K,.57,.041+.069*t(2*Be-.55)*K);for(let Z=0;Z<2;Z++)H[Z].rotation.x=-.09-.29*K-.4*le-.118*t(Be*2-Z*.62)*K,H[Z].rotation.z=.077*t(Ie*2.38+Z)+.197*t(Be-.88*Z)*K;for(let Z=0;Z<pe.length;Z++){let be=pe[Z][0],De=a((.113-be)/.521),Ne=De**1.62,Le=He=>{if(be>=0)return 0;let ot=be/Math.min(-.22,He.ky),at=Math.min(1.09,ot),Zt=A(at,c(at*.98),.41);return He.kz*Zt},Pe=Le(k[0]),Ve=Le(k[1]),V=c((be+.091)/.216),ie=Math.max(0,-Pe,-Ve),_e=Math.max(0,Pe,Ve),Oe=(_e-ie)*.415+.011*Ne,Qe=.145+.012*De+.03*Ne+(_e+ie)*.462,ke=.185+.041*De+.036*Ne+r(Pe-Ve)*.065;for(let He=0;He<Y;He++){let[ot,at,Zt]=R[He],qi=t(12*Zt+.24*De)+.48*n(19*Zt+De*.73),Ri=(.003+.014*Ne)*qi,ir=.008*n(4*Zt)+.016*le+.015*t(Be*2+Zt*3-.72)*K,da=(ke+Ri)*ot+.014*Ne*K*t(Be-.64),pa=Oe+(Qe+Ri)*at+ot*(Ve-Pe)*.206+.022*le*Ne;ae.set(.176*ot,be+.024,.131*at).applyQuaternion(m.quaternion),O.setXYZ(Z*Y+He,A(da,ae.x,V),A(be+Ne*ir,ae.y,V),A(pa,ae.z,V))}}O.needsUpdate=!0,S.computeVertexNormals()}return G(0,0),{root:d,animate:G}}var qt=[{name:"\u5916\u4E1C\u95E8",at:[554,0],angle:-Math.PI/2},{name:"\u4E09\u51FA\u9619",at:[453,0],angle:-Math.PI/2},{name:"\u5185\u4E1C\u95E8",at:[344,0],angle:-Math.PI/2},{name:"\u5C01\u571F",at:[195,0],angle:-Math.PI/2},{name:"\u5BDD\u6BBF",at:[-128,231],angle:0},{name:"\u5317\u533A",at:[-128,358],angle:0}],Ki=2161;var Eh=(i,e)=>Math.round((e+830)*2)*Ki+Math.round((i+500)*2),mn=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1]),Es=(i,e,t)=>[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t],P2=i=>[i%Ki/2-500,Math.floor(i/Ki)/2-830],Cc=[qt[0].at,qt[1].at,qt[2].at,qt[3].at,[195,193],[-128,193],qt[4].at,[-128,201],[-173,201],[-173,288],[-128,288],qt[5].at];function vd(i){let e=(l,h)=>l<-499||l>579||h<-829||h>1419?255:i[Eh(l,h)],t=(l,h)=>e(l,h)<255,n=(l,h)=>.006*l-.021*h+Math.min(.34,e(l,h)*.01);function s(l,h,d=0){let u=Math.ceil(mn(l,h)*5);for(let m=0;m<=u;m++){let[g,f]=Es(l,h,m/(u||1));if(!t(g,f)||d&&(!t(g-d,f)||!t(g+d,f)||!t(g,f+d)||!t(g,f-d)))return!1}return!0}let r=[],o=[];for(let l=0;l<Cc.length;l++){let h=Cc[l],d=qt.findIndex(g=>g.at===h);if(d>=0){o[d]=r.length,r.push(h);continue}let u=Cc[l-1],m=Cc[l+1];for(let g=10;g>=0;g-=2){let f=Es(h,u,g/mn(u,h)),p=Es(h,m,g/mn(h,m)),E=Array.from({length:13},(C,B)=>Es(Es(f,h,B/12),Es(h,p,B/12),B/12));if(E.every((C,B)=>s(B?E[B-1]:r.at(-1),C,.15))&&s(p,m)){r.push(...E);break}}}let a=new Map;for(let l=0;l<r.length-1;l++){let h=Math.ceil(mn(r[l],r[l+1])*3);for(let d=0;d<=h;d++){let u=Es(r[l],r[l+1],d/h);a.set(Eh(...u),l)}}function A(l,h){let d=1/0,u;for(let C=0;C<r.length-1;C++){let B=r[C],M=r[C+1],b=M[0]-B[0],T=M[1]-B[1],L=Math.min(1,Math.max(0,((l[0]-B[0])*b+(l[1]-B[1])*T)/(b*b+T*T||1))),_=Es(B,M,L),w=mn(l,_)+1e-5*Math.abs(C+L-h);w<d&&s(l,_,.1)&&(d=w,u={path:[_],i:C})}if(u)return u;let m=Eh(...l),g=new Int8Array(i.length),f=new Int32Array(i.length),p=[1,-1,Ki,-Ki,Ki+1,Ki-1,1-Ki,-Ki-1];f[0]=m,g[m]=9;let E=1;for(let C=0;C<E;C++){let B=f[C];if(a.has(B)){let M=[];for(let L=B;L!==m;L-=p[g[L]-1])M.push(P2(L));M.reverse();let b=[],T=l;for(let L=0;L<M.length;){let _=Math.min(M.length-1,L+90);for(;_>L&&!s(T,M[_],.14);)_--;T=M[_],b.push(T),L=_+1}return{path:b,i:a.get(B)}}for(let M=0;M<8;M++){let b=B+p[M];g[b]||i[b]===255||M>=4&&(i[B+p[M%2]]===255||i[B+p[M<6?2:3]]===255)||(g[b]=M+1,f[E++]=b)}}}function c(l,h){let d=o[h],u=r[d];if(mn(l,u)<40&&s(l,u,.1))return[u];let m=A(l,d);if(!m)return[];let{i:g}=m,f=d>g?r.slice(g+1,d+1):r.slice(d,g+1).reverse(),p=[...m.path,...f],E=0;for(let B=0;B<p.length&&mn(l,p[B])<22;B++)s(l,p[B],.45)&&(E=B);let C=[];for(let B of p.slice(E))C.length&&mn(B,C.at(-1))<.001||C.push(B);return C}return{cell:e,clear:t,height:n,line:s,path:r,plan:c,grid:i}}function Md(i,e,t,n){let s=new mi({vertexColors:!0,side:mt}),r=e.map(g=>{let f=new DataView(g),p=g.byteLength/9,E=new Float32Array(p*3),C=new Uint8Array(p*3);for(let b=0;b<p;b++)for(let T=0;T<3;T++)E[b*3+T]=f.getInt16(b*9+2*T,!0)/1024,C[b*3+T]=n[f.getUint8(b*9+6+T)];let B=new tt;B.setAttribute("position",new ct(E,3)),B.setAttribute("color",new ct(C,3,!0)),B.computeVertexNormals();let M=new nn(B,s,130);return M.frustumCulled=!1,M.castShadow=M.receiveShadow=!0,i.add(M),M}),o=[],a=t.attributes.position.array,A=t.attributes.color.array,c=new tt;for(let g of["position","normal","color"])c.setAttribute(g,t.getAttribute(g));let l=null,h=1e6,d=1e6;function u(g,f){let p=g*3,E=0,C=0,B=0;for(let w=0;w<24;w++)E+=a[p+3*w],C-=a[p+3*w+2];E/=24,C/=24;let M=a[p+1],b=A[p+72+3],T=A[p+72+4];for(let w=g;w<f;w++)B=Math.max(B,a[3*w+1]-M);let L=b>T*1.29?2:b>T*.94?1:0,_=new xt;_.position.set(E,M+B*.035,-C),_.scale.setScalar(B/10.8),_.rotation.y=(E*177+C*117)%6.28,_.updateMatrix(),o.push([E,C,L,_.matrix,g,f,B])}function m(g,f){if((h-g)**2+(d-f)**2<16)return;h=g,d=f,l||(c.setIndex(new ct(new Uint32Array(o.length*168),1)),l=new lt(c,s),l.frustumCulled=!1,l.receiveShadow=!0,l.castShadow=!0,i.add(l));let p=c.index.array,E=0;for(let C of r)C.count=0;for(let[C,B,M,b,T,L,_]of o){let w=(g-C)**2+(f-B)**2;if(!(w>1024**2))if(w<Math.min(133,15*_)**2&&r[M].count<130){let U=r[M];U.setMatrixAt(U.count++,b)}else for(let U=T;U<L;U++)p[E++]=U}for(let C of r)C.instanceMatrix.needsUpdate=!0;c.setDrawRange(0,E),c.index.clearUpdateRanges(),c.index.addUpdateRange(0,E),c.index.needsUpdate=!0}return{add:u,refresh:m}}function yd(){let i=[-9130,-8919,-8712,-8508,-8308,-8112,-7919,-7730,-7545,-7363,-7184,-7009,-6837,-6669,-6504,-6342,-6183,-6028,-5875,-5726,-5580,-5437,-5297,-5160,-5026,-4895,-4767,-4641,-4518,-4398,-4281,-4167,-4054,-3945,-3838,-3734,-3632,-3532,-3435,-3340,-3248,-3157,-3069,-2983,-2900,-2818,-2738,-2661,-2585,-2511,-2439,-2369,-2300,-2234,-2169,-2105,-2044,-1983,-1924,-1867,-1811,-1757,-1703,-1651,-1600,-1550,-1502,-1454,-1407,-1361,-1317,-1272,-1229,-1186,-1144,-1102,-1061,-1021,-980,-940,-900,-870,-840,-810,-780,-750,-720,-690,-660,-630,-600,-570,-540,-510,-480,-450,-420,-390,-360,-330,-300,-270,-240,-210,-180,-150,-120,-90,-60,-30,0,30,60,90,120,150,180,210,240,270,300,330,360,390,420,450,480,510,540,570,600,630,660,690,720,750,780,810,840,870,900,940,980,1021,1061,1102,1144,1186,1229,1272,1317,1361,1407,1454,1502,1550,1600,1651,1703,1757,1811,1867,1924,1983,2044,2105,2169,2234,2300,2369,2439,2511,2585,2661,2738,2818,2900,2983,3069,3157,3248,3340,3435,3532,3632,3734,3838,3945,4054,4167,4281,4398,4518,4641,4767,4895,5026,5160,5297,5437,5580,5726,5875,6028,6183,6342,6504,6669,6837,7009,7184,7363,7545,7730,7919,8112,8308,8508,8712,8919,9130],e=[-9320,-8920,-8534,-8163,-7806,-7463,-7134,-6817,-6515,-6224,-5947,-5681,-5428,-5187,-4956,-4737,-4529,-4331,-4144,-3967,-3799,-3641,-3491,-3351,-3218,-3094,-2978,-2869,-2768,-2673,-2584,-2502,-2425,-2354,-2288,-2226,-2169,-2116,-2065,-2018,-1974,-1931,-1890,-1850,-1810,-1780,-1750,-1720,-1690,-1660,-1630,-1600,-1570,-1540,-1510,-1480,-1450,-1420,-1390,-1360,-1330,-1300,-1270,-1240,-1210,-1180,-1150,-1120,-1090,-1060,-1030,-1e3,-970,-940,-910,-880,-850,-820,-790,-760,-730,-700,-670,-640,-610,-580,-550,-520,-490,-460,-430,-400,-370,-340,-310,-280,-250,-220,-190,-160,-130,-100,-70,-40,-10,20,50,80,110,140,170,200,230,260,290,320,350,380,410,440,470,500,530,560,590,620,650,680,710,740,770,800,830,860,890,920,950,980,1010,1040,1070,1100,1130,1160,1190,1220,1250,1280,1300,1340,1380,1420,1461,1501,1542,1583,1625,1667,1709,1752,1795,1839,1883,1928,1974,2020,2067,2114,2163,2212,2261,2312,2363,2416,2469,2523,2578,2634,2691,2749,2808,2868,2930,2992,3055,3120,3186,3253,3321,3391,3462,3534,3608,3683,3759,3837,3916,3996,4079,4162,4247,4334,4422,4512,4603,4696,4791,4887,4985,5085,5187,5290,5395,5502,5611,5721,5834,5948,6064,6182,6302,6424,6548,6674,6802,6933,7065,7199,7335,7474,7615,7758,7903,8050,8199,8351,8505,8661,8820,8981,9144,9310],[t,n,s,r]=[80,140,43,148],o=atob("9wEBBAMBAgACAQQFBAECAAcIAQEAAQkAAAIHBAAAAgECAAABAAABAAMEAAIAAwQCAAMAAgABAAEABgABAQACAAEAAAIAAAQCAQICAAABAAACAAIAAQAAAAEAAgAAAAEAAAMDAQEAAgIDAwEAAgIBAAQAAAAAAQECAgAAAAAAAAACAAEAAAEAAQEBAAAAAQAAAQACBAEEBgMBAAAAAAACAQAAAAECAAABAAAABgAAAAQKDgYAAQABBgAAAAIEAAQAAAgBBgYEAgoLAggEBAAAAgIBBgQWMEAkVU4oCggSAgIBAQoHAgEBAwYBAAMCBAMCAgMCAgIDAwoDAwQBAgMCAAIDAAQEAAMCBQQGCQIAAAQAAwACAgQHAwECBAMBAgACAQAAAQICAwMCAQACAQECAAEBAQAABAQAAQEDAgIABAQEAgEDAQQEAgABAwIAAAAAAQAAAgABAAECAgAAAQEBAgEAAgICAAAAAAAAAQACAQIABgMDBAAAAQACAAMCAgAAAgMAAAACAQIHBAAAAwsACAAEAAYHBAIEBAIDBwgBAwYACAcIBQoJAwQCBioYCDoaBhVHIS9qdQ4EBAkCAgMGCQEGAAoFAgUGAQMGAwIFCAcCAQgFAAICAQEGBAEBBAECAwUDAgIKBQMCBwIGAAEGAQABAQQAAQMBAAQBAAABAgMBBQIGAgMCAgAAAgEBAAQCAgEBAwEGBAIDAQACAAUBBAYCAQEAAgICAQEHAAIGAQIAAAAABAMFAQICAAIAAgACAAEAAAAAAAIBAAEAAQYBAAECAAECAgMBBAAAAAAABAADAgABAgADAQECCgINBgIBAAQCFAILAQwDAwwADQQVEgcNBggCGDgGSRQHDQ0DDhQXGBMsMwMDAw8BBgUGBAMCAQwDARMSCgIBBwEHCggDAgQAAQADAgcDCAIBBAMAAQgBAAUDBAQEAAAHAAMEAAAAAwIKBAUAAwgABwIABgIEAwcABAIBAQEBBAIEAQEDAAICAAUABAYBAAMBAgIBAwECBAABAQACAgQCAAUBAAAAAgEBAgYCAwAAAAIBAAEBAAQCAQEAAQQAAgQEBwEDAgEAAAABBAIBAgMCAwECAAQAAQQDAAAEBAwAFQQHAwwIGAEVBQoFBw4HBQEMBwIPCBIPChAsJwYwJwgjAwYHBgIJBgEGHQcDBgcBBgMGAwUFAQIIDAsLAwYIAgQCBQQHBgQDAAACAAQHAwACAgAEAAAFAggBAgMAAQIAAQIBBAUCAAABBgQEBQACAAECAwUABAIDAQYEAAMFAQEEAgACAAMABAIAAQQBAQEEAAICAAADAAIAAAAAAAMABAIAAQMAAgABAAEAAAIAAwQAAQECAwEABAACAgAIAQUAAwQAAAAEAAIDAQIDAAAIAAsCAQIGAAECAAIIBwkIAQYEBAwXCwYCAwgBAwYAAwEBEAQFAjpHHB4JDwcCAAEJCw0HBQIFAAEWCAwHCAMMAAELDAMBAQAAAAgDAAcGAwAIAgQLCQ4CAQMBAgQEBQAAAgMEAAIFAAIDBAMAAgMIAQIDBAAAAwQBAwEAAAQCAAUCBAIAAAQBBQcGBgYBAAABAgEABAEFAwAAAAACBAAAAwMAAgQAAQAAAQACAgEDAAUAAgMBAAQBAgIAAQICAAIEAgIABAQAAAAAAQsCAgMCAQECBAMAAQICAAEAAAEEBgIBAAIICAEAAwUHAwAAAgQGDwIMBQAEBQQGBwMMAAQFCB5IMS8zIwwHHB0MBQYIDhABAwIHAgMGAQUGBgkEBQwFAQYFAQIDBAQHCgMEAwMFAggKDwAEAgIDAQAEAQEABgUAAQQAAgEBAgQABgMAAwIBAQIEAwAEAAEAAAEBAgIAAQIBAQICBAABAwIBAwICAgEBAQQAAQEBBAIBAQIAAAADAQEBAAAEAAMAAgQCBgQAAgQCAAABAQAAAwAAAAEBBQQAAQEAAgAABAMBBAYAAQEDAgIAAAEABAACBQACAgYABQMBBgMBAQYIBQAGBgUJAAQAAAEGBgEYGAI8CgMHI08bHAAQDxJzJjYKAAEAFwUHJTwBAgkDAgsCBAUOAAkIBwYAAgEBAAQDBAAAAQIHBgMGAQIBAgIFAAAEAgIDAAIAAgUDBgIEBwIBAgMBAgQCAAMBAgEBBAAAAAQBAQEGAQMAAgABBQAABAICAAEAAAECAwICAgAAAwAFAgIAAgQABAQCAAAABAMBAQAAAQIEAQMDAgQEAQEEAQUBAAACAQAAAQEAAwYCAwQABwYABQIIAwQCAgAIBgIGBQIJAQYBBQMFBgACAwAYDgUNDQQBAwwGBgYCNgYdCT0HBgMABAQAFgsSC1AjiwFAAj8VFBAGbj8fMAEGBAQHAQYFBQYEAQQDAAQDBAAHBAYHAgQEBQEBAAABBAMIAAMBAgMABgUEBQoCAQMDAAkAAAQCAQEAAAAEAQACAQAEAAEAAgQBAQgAAwMABgYCBQAAAwAAAAAABAMAAQIBBgYMAAAAAQAEAAADAQMCAAgAAQECAgABAAIGAAEDAgIDAAQAAQIBAQEBAgYCBAcDCAMFBAMECAIJAAMDBAYFBQ0EBAIEAAMAAAAEABQEAQARCQUBBggECgIMCgoCMxUMAwQGBwAEACcsAAMCAAAaPJUBLj4XKgMnUy42IwoJAAACDQQABgIEBQQIAAMFAwMKAwUGAAIBAQACBAIDAwQDAAYBAQAEAQADAAUDAQoBCAwDAAIABAEAAQABAwgCAwABAQEABQECAgUDAQoCAgACBgEDBggCAwAEAAIDAgIEAAMFBQECAAEDAAAGBAIDAAUDBAQEAQUFAAQBAAACAAACAAACBAACAgAEAAMFAQYBAQEEAAEAAwEGAgAEAgUIAAwLCQACBggCAgIAAw8JBgABAQEMAhouBAEPERsNAAkBAgILDAAAAUgLUT0mKgYLARAOBRofBSoKLT8gDAYCAgUODwMACAIEAwkAAQwAAAEBAAYCBwAEAgEDAwgBAwACAQYAAwcBBAYEAgIGBwgLAwYCAwIDAQIIBAIEAwAEAAEEBAAAAwEEAQQGAwAFBQMFBAgACQUEAgAAAgQABQABAgACAgADAQAAAQEAAgIBBAYBAQMABAQCAwEBAAICAQMCAgAAAgQAAQMBAQIAAgYAAAAEBgQCAAECBAQLAQsCBQgKAAAFCwECAQMIAgQBAgEEHCIWGykRCQUCBAAFCgMCBQEBAgYAATA4VUkkBhAMJE8iEgsDDAYFAA0EBgUCCgUEAgUHAQIGAggEEQYEAQEBAQECAAQAAwAABAQAAgcHAwAICAICAgMAAgUAAQYGAQICAgQCAQUDAgIFAQAEAwEDAAQIAQUCAQEBAAYBAAIBAwACBgEAAQIDAQICAQIDAQECAggCAAECAQAAAgEBAAABAwAAAgACAAAAAAACBAQAAAADAwABAgAGBAABAgIGCAUDAwMBAQEDBQYCAAACAwIAAQAAAAEEBAEAAQgCGgEjHxQMAwEEAAEGBAUBAAAGBgMABQQHBApARUUyDgEcBx8WAQYLAQ4BBwECBAMABAEABgUNDgcGBQAIBQACBAEBAQQGBQEGAAUJAQQBEAoAAgMABQINEgEAAQIBAgUCAQICBQYAAAABAAIDAAMCAQAEAAMCAgICAgIBBwQAAQECAAIAAAMAAAQCAQEBAAQAAgABAwABAAECAwEAAgIBAgQAAgABAQADAgIAAQIAAwABAAQCAgQEBgMBBgEDAQUFAgADBgQAAQEABAACAAEAAwAEAAEBBAACAgICACIBEBIJMyUjBAAEIAoGAgAIBQEABAIBAwgBAAIADRcUDAESIwwIAAIDChQjDQMCAAEDCAcCCAUBAAABBgEBAAQBBAABAAkKBwIEAxACAwAHAQQHBAAKBQoNAgECAgIHBgEBCAUCBQADAQQBAgIBAgIEBAACAQECAAMDAQQEAQECAgAAAAAABAAAAQEBAgIBAgQAAQAAAggGBAIEAAEAAAMHBwABAAABAwYEAgEAAAQEAAIDAQEDAAEDAAMFBAACBAABAgQBBwEEAAIBAQEGBAICAwMDBAIBAQACGCQQJw0RBQEAFiIABQEbFwICAgsMAAUCAgIBAwIEEBQvCQMIEgQiNQwAAgYBCAoFGQAAAAMECgcDDhUIAQQBAAQBAAEAAwYDBQUKAAQMCwQCAwIAAAQAAwMCAQAABgABAwoDAQEFAgEAAgYGAQIDAQQBBAUAAwUCAgACAgAEAQQAAgIAAwEBAAYAAAAAAAAAAQQBAQIGCgIABwUDAQABAQQABAQEAAAAAAIEAAMDAgIBAwMDAQIABAQBAwIBAgQDAwMBAgQBAQIGAgUEAAEBAgEBBAEBAgYDAgQOEAwRFwkIBQEFBAgHAwIGAwEGCQYCBAcGBgcDBAAIAAsANDETHSQOBgMICQQHBAEKBAEDBwgBCg0EAgQFCg8IAwMIAQQDAwECAQIQAAgFBQIECQICAwwJAQACAAEABAADAAAEAwMGAAECAgQBAwEBAQIGAQEABAEABAAAAAUCBAACAQIAAQICAQEDAQICAAABAAIAAQAEAAEHAQMEBAIBAwIEAQEBAgIGAAQCAgAFAwEBAAAAAgQAAAABAAIAAQQCAwEEAgEDAQEBAgQABAMBAAEBAAYBAgQBBAgMDg8PBAQADwMFAAYEAwgDCQIEBQoCBQEGAgUGAgMFAgUACAAIVFkQCQUFBgYLAQgAAwEIAxAKBwMBCAUGBQYBCBEEBgMBAwEKBAQCAAACDwoAAwEIBQQIDQYBAQADBAEBAAECAgECCAcEAQMCAgEGBQIABAEEAAcCAQQCAAEACAEAAQMFAwICAQIGBAABAAIBAQAGAAEAAgABAwECBAADAAACAgEBAgIAAAMBAwEDAwQICAIFAgICAAEBAAABAQAAAQEBAgAAAgAAAgoABQABAAIBBAQHAQAABgAFAQAHDBIDAw0CAAQAAQcABAICAAABAgIAAQACBAsCBAEDCAIABwQSCxEHEgECAAQDAgcCDAUBAwACBwQABAcGAQQBCAcBAwICBgYIAwcGCQAAAwAAAAAGAQcCAAwFAAQFBAABAAAAAQADBgECBAAFBAAGAwIFAAUGBgMEAwEEAgcJBAIAAgYCAQEAAAEABAIAAwIEBAAAAAMDAAABAgIEAQMBAAABAgABAwAGAgIBAAQCAgMHAwYAAwMABgQBAQICAgECAgABAgEAAAABBwMGAgQCAgABAAIFBBgYDAQMDQsHExsVAg4CBgAAAQAFBAwJAQQBAAEIAwEBBAECBgAJBAcKARMSBgkACAQBAwYCBQEFAAgMAAEGAwABBAEAAAAGBAMCAgAEAQkFBgUCAgIDAgIBAAECAQIAAQYDAAIFAAACAAICAAIABgMBBAYEAAEBBQIBAAEABAABAAEABAYBBwQIAwEBAAACAgIAAQEBAAAABQcABgQFAQQCAAMABAEAAQAAAgECBAEBAgIAAQIAAQICAAECAgABAAICAwEAAAMAAgYBAgMAAAQAAAABAAIBAAIIDg4SCRsLAA0CBAADDAwDEwUEAgAAAgMACQgIAgMFCAEDAgACBQAABAIDDAMHBw4ABgMBAAYJBA8MAAIBAQMGAgAAAwECAQECAgcBAggKAQUBBwgFBgIHAAYFAgIAAgACAgQPCAABAAIABAAAAwIEAwYHAQQMAAEFBQQAAwIGAQEAAwQEAQEBAQAIBQUGCAIDAQIBAQEBAQIFAwACCAQFBQIEAAEDAAQBAQEEBAABBgQAAwQEAQMBAQMCAgABAAACAAIBAAEEBAQCAgUBBQEECgABAwEAAQgEBA4MBgMHBxcLAwYBBAQBAQABAgQCAQkAAAYDAQgBAAECBgQBCQICAwQCBAMDAQIBAgEPGAECAgUFAAwJDAcCAwIBAgoDAgQCDQUGAgcIAAgMBQkFAwACAgYBBQYCAwIDBAMABgQFAw4DBAQDFgERCgICAQMDCQEIAA0AAwACAAYCAwUCBgACAgEAAQYGAAEABQAHAAICAQABAQQCAQIBAQAAAQIEAgAAAQIDAwAGAgIBAQMDAAAEAwcABAICBAEBAgACBAICAQAABAAAAwEAAgIEBggEAAIDBwIIAQIICQ0DBAEFBQEGAwYFAwEBBgIFAQgCAAMCAQAGBwgFAgAFAgAIAQUCAAAEAAQFAgMAEQQQDAAPAQgDAAYFBAABAgEACRAJCAMKBAMEBAsCAAEFAQQCAwYDBQEIAwAAAgAABgMEAQQCAQUIAgAPBgYHAAQBAAQCAgUBBQABAgQCAQAAAAQBAgECAQEAAgMDAQIGAwYEAAMDAAIGAQMAAAQEBAABAwEBAQMAAAIAAgICAQMABAABAwECBAQCAAAABgYEAgICAQABAAIBAQICAgMFBwMHBwASEgwICw8BAQsNBwAFBgQEAgMFBQQEAAQDBAEGAAYCAAACAgAEBQQABwQJBgEEBAACAgUGAgAJAAcBAxIoCRkABQIEBQIDAQoHBgEKBwYHAggJBAUDAggHCQ4DAgQEAwAEAQADAgMIAAUFDAUBAgIBCAEDBgAHCgUAAwEDAAgBAgACAwQCAAUDCAYAAQEDAwMCAgQDAgYAAgAAAwMCBAABAwMACAIAAAEDAQIGAAABBAABAQQCAQEFAAIEBAIAAAICBAwOAgUFAAEAAQUHCQMCAwQEAAACBAIAAQEFBw0FBggQCAIHAwQMAQcDBAoBBQIGAwcABQQHAgUFAQYFBAMAAQYEAAAIAQQHAgMEAAcGAAADCAUACQISARUAFAECAAUGAAEKBQAFBgEABgUODwYCBQQCCwQGBwQGAQUCAgAAAQIIAAkEAQoFAwYEBwIFAwICBQAEBAADAAoACQQBAAYDAwAGBAIDAAEDAAECAAQCAwIBAAYDAQICAgACAQACAAABAQABAQAAAAACBAADAQIEAQAAAgQCAAYGBgICAAAACQsACAIDAwEDAAQGBAMCAQABAAUFBAIDAAUBAAcFAAAAAwgEAgIACAcDAwgGBAUEAgIIAwAABAMACQoDAAECCwQAAAIBAQcECAACAAcCAAABCAELABIAKQAYCgICAQIBAAUEAgIDAgkGAQcIBgEAAwQEAwECAgECAQIAAgABAwAWDAgFEwQFAgAHBAIEBwkCAAACAwQCAQUGAgQBAQAAAQMAAgMCCAMBAgAABwIGAwQAAwACAAEBAAIEAgEAAAECAgQCAgAAAwABBgIAAQEDAQYMCgYCBQcFAgABAwUBAgEFAQECAgIAAQACBgIDAQMBAggCBAgGAQcHCwcDAwAAAQQGBAQDBAEEAAAAAwEIAQMEAAYBCgcEAQECAQACAwEABQACDAEFBwYAAgADAAEKDyAECQgJDwMJCAYGBwIGAwUCBgMBBgMABQoFAAAIAwAAAAEGAwUGAgECAQAIFAUPCQoEAAIADQYFBAcGBAICBQUEAgUFBgYCAwEDCAIDAwIGBAUDAgQABgAEAwEEAQEDAAEAAAIEBQECBAEAAAAAAQACAgQCAAQCBgYGBgYABQkFBQUDAAABAwEBAgABAQAAAgMBAAIEAwEAAgQBAgICAwAAAAAMBgQBAwQACwkBAwAAAwIIAgkBAQQABAAEAAIBBQEADgABAQQBAQECAAECAAIFBgIAAQQABwAEBAsIAgIKCQURJwoOEAISAQEEBAIJBAIBAQIEAQMDCAEDAgACAAEGAAIDAAAABgABBwYHBAYAAQUACAIJBgEEAAMBAAIFAw4ECwUCBAQBAgQEAAkCAgQEBQQAAwMCAAABAwQCAgICBAECAgUAAgIAAwMAAQEAAQQICAoBAQcFAQIDAwMBAgIAAQEAAQIAAAICAAEDBAIAAQEEAgMBAQICAQACAAAEAgcDBgwGCQEKBAUAAAkAAwUACAACAAIFAQEBAwgEAAMJBAIIAAEABAMCAQAABAIFAAYDAwIABAMEDwIVDhQJEAEBBR0EKA0GBAUAAwYBBgAAAQAHBgIAAQABBAMEAwAGAwAABgMGAQkEBwwDAgkGAAIDBAIDAgIDAgIEBQQGAwkBCgADAgAABAUAAgICBQEGAwUIBgEAAAIGAQMBAgQDAAgCBgICAQAEAwUDBwkBAAMFAQYCAAUDAQQCAwACAgIEBAACAAQCAwMCBAIBAAAAAgEBAAAAAgAAAQABAgADCAgHBQIGAQICBgMFAgAAAAMHBQADAgYAAgAAAQQCAQAACAkHDAIBBgUGBQYBAAUEAAECAgABBwQMEggJIRwLBQwJBikYDgMCAgMGAwECCAcAAQEEAAUEAgEAAgMCAAEEAAIECgUADQQGAwUBCAMBBAIDBAABAQACAAEBBAIFBgAFCAADAQAACgIECwEEAgUCDAEFAAAAAgIABAoKBQEBBQEDAwAAAAMEAAAEBAEFCQkNCQMEBgQCAgMGBgAFAgEDAQAEAAQECAICBAIBAQIBBAICAQIFAwEAAQACAQAEAAACAQEEBAIFAgQAAAIBAAAEAwMDCQAEBAQCAAQHAAEDAgQAAgADBgUGAwEECAcEAQEEAQUKDxQJBg4aFx0gBwcAAQsEAgUEBAMCBgIDBAcQAwEHBAUACAECAAUGAAIAAgADBAADBQQBBgIJCAIBAAAAAwIBAwIEAQgHAQAACAMFBgAKAgUHAwQMAgEDBgAABAYBAwcFAAAIBAsCAAAAAwECAAQBAgIGAgICAQUBAwEBAgAEAAACBgEBAgwAAwUJBQIAAQMDAAIBAQMGBAYAAQEAAQQCBAQAAwUCBAUBBAIAAAAFAgQCAwYAAwICAwcGBAACAwAFAAIBBQoCAgkGAQECAQIAAgABAgABCgUAAQMEBAkOCQQDCAcMAQcAKB0JLzIBAAADAgQFAQAMCQYDAwIEAQEAAAEABAgEDQQFBgAAAAQJBAECAQQFAAYFAAQBAAICAAkMCwYABgEBAAQDCAECBgEBBQUCAgADAgACAgICAgMFBAUHAQIGAgIEAAMBAQIEBAAAAQUBBgQEAAEBAQACAgEBAgIAAQECBAoCCQkFAwMABQACBAAAAQICBAYCAQEBAQIGAgMBAAABAgEAAQQAAAEGAwACAwQGAAMDBgAHAQoDAQkGAQICAgACAQMGAwQCAgIAAQEDAgAEBQYLAAoGBwIFCAMoMSIHCgcbBAwABwAAAQgFAgEODQQCAgMEAQAAAQgIBwIFAAIHBgMEAQQJBgEAAgECAwgCBwIAAgADCgsKAAgFCAQACQYBBAUPAAYMBAcBAgQIAwcBAAEAAAEDAQMCAQMBAQIGBAICAAADAAIEBAIAAgEAAgEAAAABAwECBgIHAQIEAgAAAgMEAAUBAwMBAAIEAgEDAQEAAgAAAgQEAQACAgEAAgICBwMGAQEAAAIEBQIGAwQBAQIDAwoBAgkIAAUGAgIBAwMGBQYAAwQCBQAEAAEEBQAOCQMKAQEDAQoABg8BAworFBIIBQAAAQQBBQAKAQQDAQIBAQgIAAERAgYABgUDAAIDAAYDAgAAAAEEAQACAgUEAAAABAQHBBICAAgDDwADAQwGAwkBBQcCCAUBBAEBAgACAgAAAQUAAQIAAQACAQECAAICAgEABAIHBQIEBAIBAAIGAgAHBQABAgAABAABAAEEAgABAAADAwMBAgQAAgACAAACAwECAgAEBgAAAQUABAUAAQQCAQAEBQEEBAMEAgUIAQEAAgUCAAAEBQIEAwEEAQAAAQECAgMKAQAAAwEGAwEDAAQIAwgBAAEJAhkBIAACAQIBAgECCA8IAgIHAAgYBQ8FAQABAgIBBAMFBgACAQYFAgEABAcMAwIBAQMGAgMEAQICAAgFBwYGBQAAAAADAAUCBgIFBAIBAwAABAYCAQEAAQMAAQADAQMCAAACBAACAgQCAwIEAwUAAAIAAAEBAwAEAAABBAQAAQECAAECAgIAAgAFAwMAAAABAAECAgECAAIAAQECAgQBAAQBAAECAAMCAgABAAQABgMDBgkBAAQCAAMCAgUCAAACAgMABgIHAAYCAAcCAAIEBAUDAQgBAAQDBgkABAQFARUQBgIFCgEKDQgHAgEGAgYCEBEBBwICAQIAAQAAAwMGAAABAQQAAgIHCAUGAQABAgIDBAAEDgcFBQECBAQBBwIBAAIDAQgKAQEHAQADBgQCAQAAAgEAAQEAAQIBAAACAAMBAgIAAgAEBgIFBwkACAIAAwAAAQACAgIBAAAGBgADAQIDAgICAAEDAAMDAQACAAAAAAEEBgIAAQMAAgQAAwEABgMFBgQAAwAEBAMDBAIFAQMEAggBBQIBAwACAgECBAUABAAAAQIBAgMGBQoBAgMBAAACAAAAAwINLA8TAwsSAgQBAQMMCQAEAgACAgYBCwEGAAMEBQgHCAUGAwUEAQQFBAEABAEEAQEAAAIEAQQCAQEBDAkLBgEABAIFBAEBBAUECAECBQMCAgQFAAACBAQFAgABAgAAAAEBAQECAgEDAQQCAgICBgQCBAAHBwUBAgICAQIAAAEBAAEDAAYCAAAAAgAAAAIBAQAAAAACAQEDAgIBBgABAgEBAwICAQICAAACAwMEBAAAAAIBAQACBQEGBgADAQUEAgABCAEDAQMABAgFAQIABgUBCgUFBgIBAAIHAgQDAgUOFAMZGxgCBgcGAAgHBAADAgAGAgcDAQgDAQYAAgEBAQIAAQQAAwIBBAAFCAUCAAEBCAUCCAUFAgABBgMAAQQHBAYDBAABAAYDAAEBAgEEAQABAAEBAgQCAAIAAgIDAQMAAQICAQIAAQEAAAABBAgEAQACAwMBAgIAAwADAAIAAAIAAAABBAIBAAACAgICAQECBQEAAAIDAwABBAIBAgEAAQEEAQIABAABAQAGAQUABAIDAAQCAwQHBgIDAgMEBAIHAgIDAAIGAwAAAQAAAgIBAAAFAgIEAQEABQoHBgEUEB8ZAgIGAxIDCAIDAwgHAAgDAQEBBAYABQAAAwACAgYHBAAAAQACAQIAAgUBAgQCAwIBBAEAAgMBAgEEAwQAAQEGAwEGAwEAAQQCAQMBAAYAAgIDAAEAAgQAAAIAAgAABQEEAAEAAAMAAgIAAAEAAQAEAgABAwABAQIAAgQAAAAAAgAAAQAAAAAAAgIBAAMCAAAAAAAAAAMBAAABAQICBAICBQAAAAQAAQABAgADAgYAAQIBAAMBAgAABAEAAAQDAgACAQIDAgAAAQABBgMGAwECAgEAAgEGBwICBQQGAAcbAgIAFAMEAAEECAcAAgUGBQECBAIDBAcEAAACAgEBAwQAAAMEBAMBAgABBgEEAQQDAgMCAAcCAQQAAQIDBgEAAQQCAAAAAQADAQQCAQECAAECAAACAAIBAAICAAEAAwABAQECAgACAgAAAAEBAQAABAIAAwAAAAACAQICAAIAAgABAQEAAgADAwIAAgAAAAAAAgIDAAIABQACAAIAAAAAAAIBAAQCAwABBgUBAgQBAQACAgECAQAEAwEEAgABAgIDAQQDAgQHBAEABAADCAMBAgMCAQIAAgMGAAUQDQkACQYABg0MAgUEAwYHBAEKAwUBAAABAAYAAgEBBAEBAgQBAgIFBAMAAQICAAABBQoIBQMFBAIBBQICAwYDAQICAAIAAwICAwQAAgIBAgMFAAIEBAIBAQEBAAAAAgECAAABAQEBAgEAAgQCAAECAAIDAQICAAAABAUAAAICAQEAAAAAAAAAAAACAAIAAQAEAAAAAwEBAAQEAAEBAAICAwEAAgIABAADAwAAAAECAAIDBAEAAAACAgMGAwICBQACAQIAAQIAAQIAAAAAAQICAQMGAAQDAQIDAQYCAwwLDAYJBwcEBQAIAgMAAAMAAAIGAQUBAgEABAABBAAAAwACAAQDAgMCAQMIAQABBAEABAACAwEBAQQAAwQDAgEBBAABAgABAAMEBAECAgADAAACAgMEAAABAQACBAACAAEBAAAAAAABAAACAQEAAgACAAIAAAIAAQABAQECAQIAAAAAAAACAQABAgYCAQEBAAACAQECAgEBAAQAAQIDAgABBAIDAQIBAQICAgUAAgMEAgECAwEBAAEIAAABAAIEBwQFCAMCBAEBAAIBAgADBgAAAAIEBwAEBQIDCAEABgkSBRYVFQMKBQEEAgUCAgUGAwQBAAACBQYAAAMBBAABBgEBBAMAAAMIBQQAAQQBAwAGAwIAAgEAAgADAAECAgACAAEBAAIBAgABAgABAQQAAAIBAAACAQECAgIDAgAAAgEAAAACAAIBAQEDAAICAAACAAIAAQICAQMAAgEAAQAAAAACAgECAQIAAQIBAAQAAQAAAgABAAABAAIAAAAAAAEABAEBAQECAAgDAQIDAAIDBAEBAgMCBQQEAQYFAAICAAIDAAQBAAICAwIDAgIAAQICAQEEAQACAwQDBAQFAA4LCAwXAgIFBAAECwgBAAACAwIBAAYFBgADAgUGAQIAAwEGAAEEAAUGBQYDAgMEAQEEAgEAAAIBAgADBAEBAgMEAgUCAAIEAQECAQECAQAEAAECAQAAAgACAwIBAAIBAAACAgMCAQABAAAAAgACAgIAAQEAAAAAAgABAAEAAgIBAQEAAAICAgADAQICAgEBAAICAAAAAQEAAAIAAgEBAgEAAAABAAIAAQQAAQIBAwAGAQEAAgEEAQEDBgEBAgQBAAECAwQAAAIFBAAAAgECAwIAAwQAAgAAAAIFBAEOCwYHCgMCAQIBAwQEBwgCBQYDCAUBAAIDBAMBAAQBAgIBAQMGAwQBAAACAgEFAggDAgEEBwQDBAICAwAAAQIBAwgCAwEAAAIAAAEAAAACAAAAAgAAAQECAgAAAAABAgIAAAAAAAABAAABBAIAAAABAAEBAgEAAAIAAgEAAAABAQACBAACAAABAQABBAAAAgADAgECAQEEAQEBAAICAQACAAEAAQEEAQAAAAABAgQAAQIAAAMCAAQHAgACAgEABAECBQACAAIDAAYFCAcABAABAAUGAQYBAQYEBQUEAhYZBAMEBwIBAgEAAQgBAAMAAgACAQADBgEBAAAAAAAAAAACAwQDAgECAAIAAgUCAgEEAQMABAABAgAAAAMAAgAEAwAEAQABAgAAAQACAQAAAAIAAgABAAAAAAACAAAAAAIBAAAAAAABAgIBAgABAQIBAAAAAgEAAAABAgAAAAIAAAAAAAABAgABAAIAAAAAAAABAgECAAEBAgAAAQAAAAECAAACAgAAAAEAAQECAgAAAQECAAEGAQMEAQEEAQACAAABAgMCAAAAAAIAAgEAAAIDAAIAAgMCAAgDAwAEBg0EAAQABAAAAQMCBgEDAgMAAgMEAgAAAAECAAAAAwQDBAADBAIDAQAEAgEBAAADCAECAwAAAgIDAAIBAgABAgEBAAQAAAEAAgIBAwICAQIAAAAAAAACAQIAAgEAAgEAAAIAAQABAAIAAAIBAQIAAQACAAAAAAABAAACAQIAAAAAAAEAAAIBAAIAAAECAAAAAAAAAAABAQIBAgEAAQIAAgEAAAICAQIAAQAAAAMCAAIBAAMGAQQBAgMAAAAAAAIAAAIBAQEAAgIAAgMEAAEBAAIBBAIHCAEFEAUFAAICBwYBAgAEAQEEAQMIBQACAQEAAAACAAAAAAIBAgUGAQAAAAQDBAUCAAIAAAEABgUIBwQBAAMGAQEAAgAAAQIBAAEAAAIAAAMEAAIAAQAEAQAAAAEAAgIAAQIAAAADAgAAAgAAAgEAAAECAAAAAQACAAECAQACAQAAAAACAQIAAAAAAAABAAAAAgIAAQAAAAAAAAABAAAAAgEDAgAAAAIBAAACAQIBAAICAwEEAAEBAgACAAEBAgQCBQIBAAQDAQIEAAMAAAEGAAMAAAACAQIBAAYDAgcIAwAIBQABBAEDBAICCwIBAQIEBwYDAAECAgABAQQAAgABAQICAwIAAAECAgADAgQDAgIAAwYBAQIBAAIBAQIBAgEABAABAAECAwAAAgAAAQACAQIAAAAAAAAAAAIAAAAAAAAAAAIBAAIBAgABAgABAAECAAIAAAEAAgECAQACAAAAAQACAAEAAAAAAgABAAIAAAECAQACAAAAAQABAgAAAQABAAQAAQABAgAAAQAAAgECAAABAgAAAAAAAAAAAgIFBAADBAEBAgIAAAAAAQIAAgEAAwIAAgIABAMBAQEEAAABAgEKCQICAAIPAgUEAAIDAgIDAAACAgECAwIBAgQDAgMCAQQCAwICAwEEAgECAwQABAEFAgAAAAEAAAQBAAECAQABBAAAAQAAAgAEAwMCAgEBAgIAAQAAAAIAAgEAAAAAAAACAQIBAAAAAAAAAgECAQAAAAIBAAAAAAACAQIAAAABAgAAAAABAAIAAQAAAgECAAEAAgAAAQAAAQEAAAAAAgABAgIBAQABAgIAAAACAAEAAQACAAIDBgEEAwABAAIDBgEBAAIAAAIBAQACAQIAAQIAAgABAAIABQACBAMEAQYJBAICAQQAAwgBAwABBgAAAQAEAwIBAAABBAAAAwQBAgEAAgMCAQIEAQABAgIAAwYABQAAAAACAAIBAQIBAAAEAQABAAAAAgIAAQAAAQEAAgAAAAAAAAIAAgEAAgAAAAAAAQAAAAACAAABAgEAAAIAAQIAAQIAAAECAQAAAAAAAAAAAAACAQACAAAAAAEAAAAAAAEAAgABAQIAAQEAAgACAQIBAAECAAAEAQAAAgEEAwAEAAUCAgAAAgMBAgAEAwAAAgAAAAEAAgIFAgICAQACAgMEAQMEAQACAwQBAAEABAMGCgACAgUABAECAAIDAAACAgUCBAUCAAQDAgEBAgQDAAEAAgACAwICAgEBBgQFAQECAQACAAMCAAAAAgEEAQEAAAIAAQACAAEBAAIAAAAAAgAAAQACAgABAgAAAAAAAAAAAAEAAgABAgAAAQACAQAAAAACAAEAAgABAgEAAgAAAAEAAgEAAAAAAAACAAEAAAAAAAAAAAECAQAAAAACAQIDBAEBAgACAwQAAgIDAgEEAAUBAgIBAgEBBgMEAAMCAgECAQAAAAECAAIAAQIAAAIDAQQCAQMCAAIHBgECAAYGAAACAQEGAgcAAgABAAQGBwAAAgMAAgIAAwMECAMAAwICAQQBAAAAAAEGAQADAQYBAQAAAQYFAgACAQICAAMCAAAAAQQBAAAAAwIAAAAAAgEAAAACAAIBAgABAAAAAgAAAAABAAAAAAAAAgEAAAIAAAEAAAIBAAIBAAIBAAAAAAIBAAAAAAACAAEBAgECAAABAAACAQIAAQIAAAABAAAEBQACAQACAAQBAAAAAAACAQABAAAAAAEEAwIBAgEEAQACAQIBAAACAwQAAAICAQADAAYDAAIDAgEAAAYBBgoBBAAAAAUKBwAGBQECAgIAAQEEAQAAAgEAAQACAgABBAEBAgIAAwABAAQBAgIDAAIFAgEEAgEAAgABAgECAgABAAAAAQACAAEAAgACAQABAAIAAAECAAIBAAAAAgABAAAAAAAAAgEAAAIBAAAAAAAAAAACAQAAAAACAQAAAAIAAQAAAAIAAAEAAQIBAAAAAAAAAgECAQIAAQAAAgAAAgEAAQIDAQQABAEDBAEAAAAGBQABBAIFBAAAAwIAAgIDAAIAAAECAQECAgEAAgIBAgMEAAEBAgEEAgUAAgIGAgIDAAQAAwAEAQAEAwEAAgAABAEBBAMEBwYAAQECAAACAAECAgADAAMEBAEAAAEAAgEBAQYAAgEAAAAFBAIAAwAAAQQAAAAAAAIAAAAAAQACAQAAAgAAAQIAAAAAAAAAAAAAAgABAAAAAAAAAAIBAAAAAAAAAAAAAgEAAAAAAAAAAAAAAAAAAAECAQACAQIBAgABAQICAAABAQIBAgAAAAAAAgEBAgEAAAECAAIAAgQDAQACAQIBAAIBAAACAQQFBAABBAIDAQIBBAUCAAAAAQ4LAgECAgACBwICAgoFAAMEAQAEAwIEBQYFAAQFCAMCAAEAAAEABgEBAAAAAgABAQICAgABAQEBBAEEAQICAAUCAQAEAgAAAwACAAABAQAEAAEBAQYCAAMCAAEAAAACAAABAAACAAAAAAAAAAAAAAAAAAAAAAIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgECAAEAAAIAAgEAAQICAwECAgMAAgAAAgAAAAEAAAEAAAICAQIAAAQBBQICAQQFAgAAAAQFBAEEAQECBgEBBQQCAAEBAAEACgcCAAIBAAIDAAYBCgECAQEBAAAGAQIBAAAAAgEEAQMABAEDAgYDBAADBAUGAwAAAAAEBQICAQAEAwECBAAABQQAAwACAgMEAgECAQEAAAAAAAEAAgQAAwABAgIAAAAAAQIAAAABAgAAAQIAAAAAAAAAAAAAAQIAAAABAgAAAAABAgAAAAECAAAAAAECAAAAAAABAAIAAAECAAAAAQIAAAEEAAMAAwQAAgEAAgMCAAMEAAECAAQAAAEAAQIAAgEDAgIAAgMBBAECAQACAgMAAQQCAgEBBAMCAAMCAQEABAAAAgMCBAUCAgQABAACAQECAQIAAAIFBAYFAAAEAQAABAcCAgEEBQAEAwQBAAIAAQMAAgYBAAEAAQAEAAMEAQIDAgAAAAACAAAAAAECAQEBBAIBAgMCAQIAAgAAAAECAQIAAQIBAgAAAQACAAAAAQACAAAAAQIAAAABAAIAAAABAgAAAAEAAgAAAAECAAAAAQIAAAECAgEAAAEAAAAAAgAAAAEAAAECAAAAAgEAAQICAwIAAgQFAAQDAgEAAQQAAQQDAQIAAgIDAgEEAwICAQMABgEBAgIBAAECAAMEAgEBAgAAAgMEBAQDAQYBAAIABQIBAgEEBAECAQEBAgECAQIABAUBAAACAAIBAgMAAQEGAAQFAAQDBAEDAgQBAQIDBAIAAQAAAAIAAgIDAQEEAAEAAAICAQIBAAABAgAAAQACAQIBAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAABAgABAgAAAAADAAQCAAMCAgEAAAABAgEABAMCAQIBAAECAgEBBgMBBgEBAgEAAgMAAgIBAgECAAABAgQDAAMCAgMABAEEAQAAAgEAAQAEAQAGBwQGAAIDCAUEAgEDAgABBgEDBgEEBQQBAQEIAwAAAwIAAQIAAAIBAAICAwACBAUFCAEEAwMEAQABBAABBgEAAAIBAgIBAAMBBAEBBAAAAgEAAAABAAIAAAAAAAECAQIAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAAAAAIAAQIBAgAAAAACAAEAAAECAgABAAEAAgIBAAMAAAIAAAEBBAQBAAECAQAEAAEBAAABAgQFAgAEAQABAgABAAACAAAAAAABBAAFBAIBAgEBBAIDAAoDBAACAAMIAwMEAQMGAgUEAAEAAAACAwQBAAAAAAQDAAAAAAEGAAAAAAEBAAIDBAEBBAIDAQICAAABAAIBBAACAwIBAAAAAgECAAEBAAAAAQQAAQACAAABAgAAAQIAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAAAAAAAAAAAAAABAgAAAAEAAgAEAQEBAgAAAgEAAAEABAMCAQAEAQECAQAAAQIAAQABAgQAAgMAAAAAAgEAAAAAAgACAAIAAwACBAEHAgIABAUABAEECgkEAgMBBAIBAAIDAgIBAQEGAQIDAgIBAgEAAgAAAAABAgABAQYBAAQDAAMCAgEAAgACAQECAAABAgEAAgIAAQAAAAACAAABBAIFAQAAAAACAQACAAEAAAIAAQIAAQIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAAAAQIAAAECAAACAQAAAAECAAECAgACAQEBAAIAAQICAwIBAgABAQYBBQQBAgACAAECAAIBAwQBAAIAAAMCAAYBAAEAAAIBAgEGAQcCAAQBAgEBAAQIBQQEAwEEBQYBAgACAwEGAwAAAgABAgABAgECAAIFAgICAwIAAAACAAMCAQACAQIAAAABAgECAQEAAgACAQECAAIBAAIEAwEEAgMBAQICAAACAQABAAIAAQACAQIAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQAAAAACAAECAAAAAAEAAAIBAAAAAAACAgABAQMCAgACAAIBAAACAQADAAIDAAQCAwIEAAUCBAMCAAAAAAEAAgEEAAEBAAQDAgACAQYFAQQAAAICAwMCBAoJAgQBAAADAgEABAAFBgECAQIEAwAFBgAAAQIBAAADBAAAAgAAAAACAQADAgUEAAACAQICAQIDBAABAAICAwAAAgABAgACAQIDAgAAAAAAAAAAAAAAAQACAAAAAQIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAAAAAABAgAAAAEAAAAAAAACAAEEAQEBAgIAAQIBAQQAAQIBBAABAQEBBAMABgECAwQAAAEDAgIBBAABAgAAAAACAQIBAgEBBAEAAgACAwQAAgYFCwQMCAsCAQQBBAUCAQEGAwQAAQQDAAgHAgMEAQACAAABAAEEAwQAAAACAwQDAAADAQIBBAABBAIDAAIAAgEAAgAAAAECAQAAAAECAAEABAAAAgEAAQIAAAAAAAAAAQIAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAgABAAAAAAACAAABAAAAAAECAgABAAIDBAAAAAIDAAECAAEEAQQDAQQCBQMEAAAEAQMEAAAAAgABAAIAAgUIAwACAQQDAgAGAgkHBA4EBwMBBAECAQIDAQICAgEABAEBAAABBAEABAMAAgEDBgABAgMEAgABAQACAAMCAwEEAAACAAABBAIBAAABAAIAAQAAAAAAAAIAAwICAgAAAAEAAQACAQAAAAACAQIAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAAIAAAABAgAAAAAAAAEBAgACAQAAAgAAAAECAQIBAQICAgEBAAACAwICAAADAgIBAgADAQAAAQQAAgECAQACAgAAAAAAAAIBAQIAAAEEAQIBAgUEDAIJAAIDAgMIAQEBAAIAAAEAAgADBAIBAQIEAQABAgECAgMCAQQCAwABAgMCAAADAgAAAAIBAAICAAIBAAMAAgIAAQIAAAAAAgMBAAICAgMAAgECAQIAAAAAAAECAQIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAAAAAABAAIBAgECAgABAAACAQIBAAACAQACAAABAAABAAICAwAAAgAAAQIAAAECAAAAAQEBAgACAwIAAAIAAgABBgEBAAEAAQYDAwYAAgECAAAABwwGAgcBBAEAAwQBAgABAQAEAQEAAgEEAAABAAACAQACAQIBAAEEAgEAAQIAAQACAQAAAQAAAAAEAgEAAAAEAQEBAAACAAABAAQBAwIAAAIDAAIAAgECAQIAAAABAgECAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAAIBAAIAAQIBAgAAAAAAAgIBAQIBAgECAQAEAwABAAACAQACAAMEAwIABAEBAgECAAMABAEBAgIBAQIAAAAABAAAAgEAAQAAAAAHCAEEAgECAgMFBgYEBQAAAgAAAAEEAAMAAAQBAAEBAAQBAgECAQECAAAEAQMAAAQBAQQDAgIAAAADAAIAAQAAAgACAwQBAgIAAwEAAgACAAAAAgEAAAABAAEAAgAAAAAAAgAAAQIAAAECAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAAAAQIAAAECAQIAAAIBAAAAAAIBAAIBAQACAAADAgIBBAEAAwQBAAAAAQQCAQEEBQQAAQAAAgEABAUCAAIAAgEAAgMCAAACAgMCAwcMAwQAAgICBQMACgEAAQECBAADAQIAAQACAAICAQMCBAEAAgMBBAECAAABAQACAAABAgAABAECAwMCAAIDAAQBAgIAAAMCAAAAAAACAAAAAAECAAIAAQABAAACAAAAAAABAAACAAECAAECAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAAABAgECAAAAAQIAAQIAAAEAAgADAAQBAAEEAAABAQIBBAEAAgABAAACAAEAAAIBAAACAgECBQIAAAICAQEAAAIAAQICAQIACwoAAQICCAMBBQMOBAUBAQAEAgUCAQICAQAAAgIDAAAEAAECAQUIAQIBAQECAAACAAEAAAAAAgABBQQBBAABAQYABQgDAQAAAAIAAAAAAgAAAAEEAAEBAgECAgMAAgABAAACAAEAAgECAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAAAAAAIBAgAAAQAAAAACAQAAAAIAAQIAAAABAQAEAAABAQIAAgABAgABAAQBAAECAQIBAgACBQIAAQQDAgIBAAIAAAECAAIAAQIJCgEBAAQEAQAFAQwCAQMCAQMEAAABCAMBAgMCAQIAAAAEAwECAQAEAQIDBAECAQACAQECAQIEAQMCAAEABAEBAgIFBAECAwACAgAAAQIAAgEBAAIAAAICAQAAAAAAAAAAAAEAAgABAgECAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAAAAAAAAAABAAACAAAAAAEAAQICAgEAAgEBBAEAAQQBAAABAgEAAgABAgABAgEAAAAAAAAAAAIBAgEBAgAAAAIDAgQBAgEAAgEBBAMEAQACAgADBAADCgEFBAMEAQEEAgEGBQACAwIDBAIAAQACAwIAAwYBAAAAAAICAQADAQQAAAACAAIBAAMCAgADBAAAAQIBAwIABAEAAAAAAAAAAAIBAgAAAAAAAAAAAAECAAAAAAAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAAABAgAAAQIAAgEAAAABAAIAAQQCAwICAQEAAAAAAAAAAQIAAQICAwAAAgABAgMEAAACBQIAAAEABAMCAgAAAAECAgEEAQAABAUCAQQBAgEEBQIGAQUEAQAGAwIBAAIBBAMAAgEAAAAAAAIAAAABAAQDAgEAAAIBAQQBAgEEAwICAQIAAwACAQICAAEBAgABAAEAAgIBAAABAAAAAgIAAQICAQABAAIBAgEAAgABAgECAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAAAAAIBAAACAAAAAAACAQECAgMEAgEAAQAAAgADAgECAAIBAAIBAgEAAQMGAAEAAAAABAAFAgACAQEEAwICAgMCAAMGAAEEAwAEAwIBBgMGAwIHAAwHBAUAAQYBAQACBQQCAQIAAAMCAAIBAgIBAgAFBAMGAQIDAgEBAgABBAEDAgQCAAABAQICAQACAwAAAgIDAAECAAEAAAIAAgMBAgQAAAAAAQAAAAIAAAABAAIBAgECAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAAAAAAAAAAAAAAAAAAABAgECAAABAAIBAgEAAgECAQIAAAAAAAAAAAABAAACAQIAAQAAAgAABQYBAgIBAQACAQAEAQAAAAAAAQIAAgQAAQAAAQcGDAcEBQAAAgAAAwgJBAIBAgECAgMEAQECAAMGAAUCAgQBAQEAAAEAAgABAAIABAABAAAAAAECAQIDBAECAgMAAgEAAwIAAAIAAAECAAAAAAABAgAAAAIAAAAAAQIBAgEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAQAAAgAAAAECAQIAAQAAAgACAQEAAgABAgECAQIAAgEAAQAAAgAAAAIBAQEGAAEAAAABBAAFBAABBAABAQEAAAQAAAABAgAAAQAEBgECBQIFAwgEAwQBBAMDBgAAAQACAAEAAAAEAwIAAQIEBQQABQEIAgMCAAUEAAAAAQAAAAQABAUAAQABAAIAAgECAQIAAQIBAQACAAECAAAAAAAAAgEAAAIAAQIAAQACAAECAAAAAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAACAAAAAAABAgAAAQAAAgAAAAABAgAAAgEAAgMCAAICAQMAAgEAAAACAAAAAQIAAAAAAAEEAgUCAQIAAgABAQAAAgABBAECAQEEAQIEAgEAAAUBAAEKAQICAAMCAAIBAAAAAgMGBQIEAQECAgIDAAEAAQYBAwQAAQQBAwQAAQIAAgIBAQECAAEAAgECAQIDAgACAAEAAQQBAAAAAAACAQACAAEAAgACAwIAAAEAAgABAgEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAAAAAQACAQIAAQIAAQAEAgEDAAAAAAQCBQICAQIBAAEGAwIDAgECAAABAgAAAAECAQQAAQAAAAECAAECAAEABAMBBAECAAAAAQQAAgQDAAQABQEBBQoAAAQBAAABAAEAAgECAgAFAgQAAwYBAQYDAwIABAMAAAAAAAIBAgABAgECBAMAAAABAgEAAgECAQIBAgIDAAIBAgABAAIDAgICAAMAAgAAAgEAAAAAAAAAAQIBAgABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAECAAAAAAECAAEAAgICAQEBAQIEAAADAgACAAADAAIAAQACAgEAAQIEAQABAwAEAAAAAAACAwIBAgEAAgACAwAEAQACAwQABwgBBAQDBAMBAAEBAgYDAAICAQEAAgEAAwYBAAEABAECAgEDBgEBAAACAwYDAgECAAEAAAIBAgIDAAACAQACAAEAAQYBAgAAAQMCBAAAAwICAQIDAgAAAQECAgABAAIBAAACAAECAAABAgAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQAAAgABAAIAAAABAgACAQAAAAAAAgIBAQIABQIGAQADAgABAAIAAgEAAgABAAAAAgEAAQQBAgEAAgUCAgAAAAECAwYBAAQFBAAJCAQBAgMEAAcEAwIEBAUAAAIDAgAEAQAAAQIBAQQAAQIAAQABBAABBAEBAgEAAgEAAgUCAgEEAQABAgQBAQACAQECAgACAAABAgIDAgEBAgAAAAQDAAEAAgECAAAAAAAAAAEAAgABAgABAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAAAAQIAAAECAQIAAgEAAwIAAgQBAAADCAMFAgICAQABAQIAAgACAAABAQAAAAACAgEDBAAABAAAAQMAAQQAAwQBAgACAQAAAAECAgIAAQABAQAFBQoIAAIAAQIBAAICAAADAAACAAECAQICAwECAgECAQABAgABAgAAAQAAAAQBAQACAAACAQIBAAIAAAAAAAICAQADAQQBAgECAAAAAAAAAAAAAQAAAgAAAAAAAQIBAgABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAAAAAACAAABAgAAAQQAAQECAAACAgEBAAICAAADAQQAAQAAAgADAgABAgABAAAABAAAAQAAAAACAAECAQMAAAQAAgECAQABAAICBAUEAgMCAgcCAgcTEgoGAAIAAQEEAQACBAEDAAQBAwACAAIBAAIDBAEBAgAAAAIDBAABAQIAAAEAAgAAAgAAAQIAAQIBAAEAAgICAQADAgIBAAIAAQAABAEAAQACAAABAgAAAAECAQIBAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAAAAAABAAIAAQICAAABAgAAAAAAAQACAAACAgEDAQIAAQQBBAMAAwIAAAQDAAICAQAAAAABAgIEAwIDAQAAAgAAAAECAAABAgIIBwACAAIDAQIECRcUCgQABAUABAAAAAEEAAMABAEFBAQBAQAEAwACAQEEAwIABAUEAQAAAAAAAgEAAgMEAgMCAQIBAgABAAAAAAACAQACAwACAQACAAIBAAAAAgABAAIBAAAAAgAAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAAIAAAECAgABAAIAAAEAAgAAAAEAAAQEAAUBAAIBAgAAAQABAgACAQACAgMAAQICAQACAQYDAwACAAECAAACAwIBAgIBAAgDAQAAAgICBQoREQgSAAEAAAIEAQMEAwICAQAAAwYBAgMCAgABAgAAAQIAAQACAwIAAgMCBAEAAAEAAgECAgIABQAAAAIBAQIEAwAAAgAAAAEDAgICAQAAAAAAAAIBAAAAAgABAAIBAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQAAAAIAAAABAgAAAQIAAgABAQIAAQACAAAAAAQBAAAAAAABAQIBAAQBAAAAAgAAAQEAAgYDAAACBQIEBQIAAAECAAIBAQIAAgAAAAACAAECAQYDDBUDAxACAAEEAQAAAQICBAUEAwEBBgEAAQAAAgEGAQAAAQACAQAAAAIAAAABAAQDAAAEAwAEBAMDAAMEAAIAAQIBAQQCAwICAwABBAABAQIAAgEAAAAAAAIBAAIAAQIBAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAAAAAAAAAAAAAECAQAEAAEAAgAAAQABAAAAAAACAAIBAAEAAQQAAAAAAQICAAEBAAACAAEEAAEBBgEBAgEBAgEABAMAAgACAAABAAYAAQABAgQGExAJAAIAAAABBAECAQYDBwoFAgICAAMFAgYBAgECAQACAQICAwQBAQEGAAMAAQQAAQQAAQQDAQIDAAAEAQACAQAAAgABBAEAAAABAgEAAgAAAgEBAgAAAQIAAAECAQIAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAAAAQAAAgABAgAAAAACAAABAQICAQAAAQEAAgIBAgAAAwQCAAABAAABAgABAgEBBAIAAAAAAQIAAQIBAQABAgAAAgAAAAAAAQQBBgEEBQAACgAPBgoJAQECBAMAAgAAAAEDBgIAAAEAAQMACAMCAwIAAAACAQAABAECBQIGAQMBBAIDBgEBAAMCAgEAAQACAAEAAgECBAABAQQAAAEBBAABAAABAgIBAAAAAQIBAgAAAQIAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAAACAAABAAIBAAIAAAAAAAEAAgABAgEAAAQAAAEBAAICAAAAAQEAAQACBAADAgAAAAIEAQADBAADAAABAAAAAAIBAgIBAgMCAgACAAIEBQEKCQELEAEDAAABBAABAgECAwICBgcCAQICAQMEAQIAAQAAAAIBAQYDAQQCAwIBBAMCAQIBAgIFAQQCAAEAAgEAAAAEAwAAAgAAAQIAAQAEAAEAAAAAAAIBAAAAAQIAAQIAAQIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAAAAAABAAIAAAABAAICAwACAAACAQABAAECAAIBAgABAAQAAwIAAAABAgEEAAMEAAABAAIEBQACAgEFBAAAAQACAgADAgAEAwIGAwAEAwQBBgQVChcOCAQEAwEGAwABAgIBBgUEAwIDBAECBgcAAgADBAECAQABBAMAAAICAwACAgMCBAECAQMCBAABAQAAAgEAAAACAAABAQICAQAAAQIAAAACAAAAAAAAAQIAAAECAQIAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQAAAgABAAIAAAABAAIAAQAAAgACAQAAAAIDAgIBAAAAAwQBBAEBAQICAAIAAAABAgABBAMBBgADAgMCAgEAAgADAAQBBAcEAgAAAgAAAAgFAAIAAREOFwEUDAACAQEAAAIAAQACAQAEAQIABQwBBwQBAAECAgMGAAMBAAIDBgAHBAAGAwAEBQQDAgYBAAMDBgEAAAAAAQQAAQAAAgAAAAAAAQIAAQACAAEAAAACAQAAAgECAQIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAAIAAAABAAIAAAEAAAACAAAAAQIAAAEEAwACAAACBQACAAIBAAIAAAEAAQQABAEBAgMEAAIDAAAABAEAAQEEAAEAAgEBBAMEBQIEAgAAAAACAgADBgIVCgEXDR4MAAAEAAUEAQABAAACAwQAAgMACAMDBAMCAgABAQQAAAEEAwIBAgUEAgMCAQIBAgAGBQAAAAECAQICAgMAAgABAgIBAgECAAABAQQAAQECAAAAAAAAAAAAAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQACAAAAAQACAAAAAAAAAAAAAAECAAABAgAAAAECAAABAgAAAQABAgICAAEAAAECAgACAAEDAgAABAMCAAMBBAAAAAIEAQMAAQIAAQAEAQECAAAMCQgDBgUGAiEgCREREhAAAwQICQQDBAMCAgEAAQIGBwICAQMEAAQCBQMCBgEAAgEEAQEBAAAEBQICAAEBAAQFAAAGAQABAAQAAQACAAACAAMEAAEBAAACAgIBAAMAAAIAAAAAAQACAQIAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAAIAAAEAAgAAAAEAAAIAAAECAAAAAAECAAABAgACAwECAAAABAIGAgUHAgACBQICAgABAgECAQMIBQIEAAABAQUGAgIDAAYDAAEAAAAAAAIFBAMEAAYDBAQGCQgPERoACxMCGgACAAIBAAMABAEEAQMCAAABAgIBAgIBBAEFAAQABQgDAgIAAAEEAQECAQIDAAIAAQEAAgIEBQACAQAAAgACAAADAQAEAQIAAAABAgABAgAAAQIAAAECAAECAQIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQACAAAAAQACAAABAAIAAAAAAQAAAgAAAAABAAACAQAAAgEAAQICAAABBgQDAgUBAAACAQICAAMCAgEBAAQAAgIDAgECBQIBCAUEAwIAAAEAAwICAAMCBAAABwwDDAQFAx0GEgAHFwAeAAQBAwYJCAEAAQIAAgIBAwQGBwQBAgADAgACAAEBBAEBBAIHAgICAwACAQIBAAQFBAEBAgQBAAEBAgYDAAECAAACAQABAgAAAQAAAAAAAgECAQAAAgAAAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAAAAAAABAgAAAQIAAgEBAgAEBQIBAAACAAECAAECAAIAAAIDAAEEAAMEAAIBAAAAAAAEBQAAAAYAAwEAAgMBBAAAAwIEAwQHDgAEAgAFIRIIAg0HAhACAQECAgAAAAEAAgUEAAABBgEDBAIDBAMCAAABAQAEAgEAAAEAAgECAAECAgMDCAEBAAACAAAAAQICAQAAAQECBAABAAQBAQAAAQABAgAAAgAAAAAAAQACAQIAAAEAAgAAAAEAAgAAAQAAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAABAAIAAAECAAIBAAIBAgABAQQAAQMBAAIEAAACAAQFAAICAAMAAAIBBAcBCAIDAQIAAgUGAAIDAQIBBAAAAwQBAQICAAUKAgYBAAUZEgMEBwEFCgIBAQIBBgADAwYDAgICAwIEBwAEAgEAAQICAwECAAICAAADAgEEAQAAAQICAQADBAECAAECAgIFAAAAAAABAgACAgEAAgEAAAAAAQACAAAAAAAAAQACAAECAQACAAABAAIAAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQAAAAIAAAECAAAAAAEDBgICAQABAgIBAwMCAQQEAQIAAQACAQQBAwMIAAEBAAAEAAABAAACAQQDAgABAQICAQACAgEDAAgBBwgACgMECwsMBQIHAgMEAAABBAEABAEBAgMEAAECAAIDAgEEAwIBAAIBAAACAAQDAAEAAgAABAMAAQAGAAMCAAECAQEAAAAAAAICAQACAQMCAgEAAAQDAAIBAgABAAAAAAACAAABAgECAAEAAgAAAQAAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAAAAAABAgECAQACAAAAAgABAAAAAAEAAAEAAgQBAQQDBAEAAAEAAQQAAQQCAQIDBAMCAAADBAIBAgEAAgEDAgICAwAFCAIAAwQIAAQPAQABBgkAAQIAAQACBAUEAQECAAACAwICBQgABQQAAAUEAgECAAABAgABAQIAAAYFAQgDAAEIAwAAAQIBAAEBBAAAAgEABAEDAgEBAgAAAAQBAAAAAAAAAAAAAQAAAAIAAAECAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAACAAAAAQIAAAEAAAACBAUCAQAEAQEAAgMCBAECAgMAAAACAAADAgMCBgUCAgQDAgIAAwABAAEGAQAAAQQAAQMCAgMEAwMGAgQDAQwBBA0BAwMKAwYLAwAEAAUEAAABAgMIAwMCAQQFCgMAAQQFAAECBAABBAEDAgEAAgEEAgUEAAABAQQAAwQAAQIAAQAEAwQBAAAAAwQAAQAAAgIBAAIBBAEDAgAAAQACAAAAAAECAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAAEAAgACAQAAAgEBAAQAAQECAAIAAQICAQECAAAAAgMCAAABAgEAAAAEAQEABAADBgEBAAEBBgECAwAGAwIFAgAAAAIAAAMECA8GCgAEEQYJAQgBCAsFAgACBwAEAgMEAQICBQQCAQMGAAEBAQMIAAECAgUCAQIBAAQAAAIBAAABBAMCAwICAQIDBAAAAAECAwICAAEAAQIAAgACAAAAAAIBAAEAAQIAAAAAAAABAgECAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAABAgACAQAAAAAAAAAAAAIAAAABAgMEAgABAgMEBQAEAgEAAAAEAgMBAQIBBAEBAAoJAgECBAMCAQgFAQEAAAIAAAAAAwQGCwoCAgENBgkCAgIIAwcEBwYBAAADBAICAwIDBgMAAAQBAAIFAAgBAwIDAgAAAAIDBgEAAAIBAAEAAQQHCAECAwACAgABAAEAAAQAAAABAAIAAAECAgAAAQAAAAECAQIAAQAAAAIBAgECAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAAAAAAAAAECAAABAgACAwICAQAAAAIAAAECAQACAQAEAAABAgQBAQABAwQCAQEAAgAEAQAEBwoHAQICAwIBAAIEAwADBgIHDAEDAgkCBQAABAEMDQYHBgEAAQMGAAACAwQFAgAEAwICAQEEAgEDAgMCBAMAAgMCBAAFAgIBAAIBAgMCAgABAgECAgEBAgAAAgMCAgEAAgEAAAAAAAACAwAAAgECAQACAAAAAAAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQIAAAEAAAAAAgEAAAACAgEAAAECAgMCBAADCAMBAQICAwIAAAIAAAADBAEBBAIDAAIDBAACAAMEAQADAAYFAgECAAABAgEIAQcIAwICDwYDBgUGDQgCAgABAQAEAgAAAwQFAgQBAAIDAgIAAQACAwEGAQICAwECAQAAAgEAAAABBAAAAAACAQIAAQEAAgAAAAABAQIAAAACAQQAAQEAAgAAAQAAAgECAAAAAAEAAgECAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAQACAAABAgAAAAABAAAAAAICAwAAAAQAAAEEAQIAAQAAAQIAAAABAgMEBgUCAQEEAgcEAgACBQIEAAMEAAEDAQIEAwQBAQwDBwIDCAYVCAAAAQYRAA4DDgsEAQAEAQABAgAAAgABAgMCAQQAAwAAAAICAAMCAwIAAQIAAAEEAwYBAQAGAQABAgIBAQEAAgAAAQMCAAACAgECAAECAAECAQAAAgAAAAEAAAAAAgABAgEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQIAAAEAAAIBAAICAAEAAQAAAgECAAECAAQBAAABAAIAAQAAAQYBAQAGBQEKAwEFBgAAAwQCAAAAAQQAAwIAAgEFAAgFBgMCCgMDAQUIBA0AAgYBBA0ABAEIBwICAAMABAABAgADAgEEAwQBAAQDAgIFAAYBAQIBAAABAgAAAQIABgcEAQQBAAIBAAIBAQIAAAADAAAABAEBAgABAAAAAgAAAAIAAQAAAgAAAAAAAAABAgABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAgAAAQIAAAAAAAIAAAABAgECAAEBAAIBAQQCAQIAAwEEAAAAAgACAQABAAIBAAIEAQMCAAACAQQBAwIAAgIBAAACBAkABAIEBQYABAkBAQgBBQEACAUGBQkGAAEAAgIAAwAEAAMCBAEAAQQDBAMBAgIDAgABBAEAAAEABAECAQACAQIBAAIAAAEAAAIAAAAAAAICAwEBAgEEAAABAAEBAgAABAEBAgIAAAABAgAAAAEAAgABAgAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAABAAIAAQIAAAAAAAIAAQIBAgABAgEAAgECAQIBAQQAAgMAAgECAgABAQICAwICAwQDBgECAwgFAQAFBgIBBAIDBgEBAgMCDAIHAwECAAkACgMBAwAKCQQIGQ4AAQYBAQEAAgACAQACAgMEBQQBAAABBgMDCgcCAAACAAAAAAACAwQDBAcEAAQDAAIBAAAAAgIBAgAAAwIAAQAEAQAAAAABAQIBAAIAAgAAAAIBAAEAAgABAgABAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAQIAAQIAAAAAAAIAAAAAAQIAAQAAAgACAQMCAgAEAAEBAQQAAAEBBgABAAIFAAEGAgECAgEBAwECBAEABgEDBgEIAwEIAgcDAAACCwIIAAcAAgYDARAdDAACBgUAAwQBBQYAAAACAQIDBAAAAQIAAwEIAAEAAAEEAQABAgIBAAAAAQIAAQACAAAAAAABAgECAgAAAwIAAQAAAgIAAQAAAQECAgIBAgEAAQIBAgAAAQIBAgABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAQIAAQIAAAACAQAAAgABAAAAAgABBAEDAAACAgAEAwIAAwIAAAEEAAACAQMBAgYABQYDBAMAAQYAAwYEAwcIAgYABwQEAwcCAgEFAAQBAQAABgAHDhEIAAIBBAABAAEDBAMGAwQAAQACAAABBAEBAAACAAEAAAACAQQBAQQDAAQBAAAAAAABAAAAAgABAAIAAAIBAgABAQEEAgEAAAIBAwIEAQAAAQACAQIAAAECAAABAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQIAAQIAAAAAAgEAAgACAQEAAAIBAAIBAAMGAAEAAAIAAgABAQACAQICAQIAAAUEAAACAgMEAQAAAgAACAcEAwIEBAQNCgcEBQQDAAMBBAMEAwAGAQUOBQABAAICAgEAAgEBAQQBAQQAAAABAgECAAEEAwIDBAEAAQICAAACAAMABAAAAQECAAECAAIDAAACAQIAAAIBAgEBAgEEAQAAAQAAAgAAAAECAAAAAAEAAgABAgABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAQIAAQIBAAAAAgAABAEBAAEABAIDAAEABgABAAMAAgQBAAIBAAAAAwQCAgABAwIBAgQBAAIBAQQDCAQBCQYABAQAChUIAQIAAAUEAQ0MAwMCCgMHAggEBQAAAAIAAAACAQEAAgIFBAACAwADBAEAAAYBAQACAAMEAwYAAQACAQEBBAECAAAAAAAAAAEBAgIBAAIAAAAAAAAAAQABAAIAAAIAAAEAAAICAQABAgAAAQIBAgAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQIAAQIAAAAAAAAAAAIBAAAAAgEBAgAAAAICAwIAAAIBAAQBAgMABAEDAgAEAQIBAwEEAgACAwIBAAIGAAMEAAAEBgEMFwQIAA0GAAMGDwYECQYSAxcQAwoRBAMAAgECAQIAAAAAAgMCAAADAAECBQgCAAIDBAEAAAEEAQACBQQBAgMCAAICAAECAQAAAQEEAgEDAAYBAQIAAgMAAAACAwQAAAABAgECAAAAAAAAAAECAQIBAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAQIAAQIBAgAAAAIBAQIBAAQAAQEAAAICAAEAAgACAAECAgAAAQAABAUBAAQAAAIDBQYCAAIAAAEEAwAAAA4DAwgCAgYRAAgFDwYMDw4JAgAHDgoFDxQLChMEAQAAAAEAAAIDBAEBAgACAwIBAAECCAIJAgACAQEGAQQBAQABAAAEAwQDBAQFAQIBAAACAgABAQECAgEAAAIAAgABAgABAQIBAAIAAAACAQIBAgEAAAAAAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAQIAAAABAgACAQAAAQIAAAACAQECAgABAAAABgMEAwIAAQIDBgEAAAMCAQIAAgADAgIAAgQBAAADBQQCFgEJBgMOBQsEAgsJBgwPDAUEBQAMAQsGAQoBDwIDAgECAgECAQECAAACAwAABgMDBgYBAgUDAgECAAIAAAAAAQIAAwQAAAIBAAEAAQIBAgICAQABAQIAAgIBAQAEBAMCAwAAAAAAAAAAAAAAAQIAAAECAQIBAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQIAAQIBAgABAgABAAIAAAAAAAAAAAACAAEAAgIAAgMAAQACAAECAwQAAAgHAAIAAAMCAAIABgcGAAMBAggOBQAFAAwDCw4DCQ0ADAEABQQDBggAFxYZIgkLAgMAAAACAAIAAwYBBgEFAAAAAQIKAAkEAAMEAwIAAAABAQQDAgABAgQBAgADAQIBBAAAAgADAAECAAACAAABAgQBAAABAAIAAAAAAQIBAAAAAAECAAAAAQIBAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAQIAAQIAAAAAAQIAAQAAAgABAAICAQACAAAAAgECAwIBAAQBAAMAAgACBAEAAAABAQQAAAQBAwYCAgEDDAYFCAsCAgAHDAAFEREYDA0BAwoEAwYPHicgBQ0AAAABAgECAAAEAQEIBQECAgUBDAIFAwAGBQQDAAAAAgEDBgABAQIBBAIAAwEEAgMEAAABAAABAgEBAgIAAgEAAQAAAgIAAQAEAQECAQIBAAAAAAAAAQIAAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAQIAAAECAAAAAAIAAQIBAAEGAgMAAAAAAAACAwIAAgECAgMAAQEEAAEEAAAAAQIBAgABCAMBBgQKAAsMAwYBAwQFAAkBDAsLDSACDwYJDAwREAEIGQ4ECwAAAAECAAIBAgQFAQIABAEECQYGBwAAAQYAAAEBAgACAQEABAEBAgUGAgEBAAIAAAMEAAEBAgIAAAAAAAACAQEAAwACBAAAAAAAAAAAAAABAgECAQIAAQIBAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAECAQIBAgAAAAECAAAAAAIBBAAAAwIAAAEAAgADAgIABAEAAwYFBAABAgMGAQECBAALBgQCAQIEAAoIEwgCCAcAAAIACQkMDQILHgMTCgsKCgMKDBkAAQgJAgABAQQBAQIAAgADAwQGAQEBCAEHAgQDAAgHBgEAAQEGAAMCAgMCAAIDAgAAAAACAwIAAAIBAAIBAAECAgEAAQAAAQACAgIAAQECAAEAAAIBAgECAQIAAQIAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAAAAAAAAQIAAAECAQIBAgICAQMCBAEBAAACAQIAAAIBAAEABgMEAQIBAwYAAwEEAgsECAABAggHDg4PCRIFAgMDCAcABwAJDhMiDQ0KBwgAEAIQKQ4DAAMAAgAABwQBBAAAAAAFBgIAAwYAAAMEAwABCgUAAgEAAQAEAQAAAQQAAQEBBgMAAAQBAQACAgABAAAAAAEGAQEAAAACAwACAAAAAAEBBAAAAAABAgECAQIAAQIAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAECAQIBAgAAAAACAAEAAAIAAgEDAgQBAQABBAIDAgIAAQIDAAQBAgACAAEDBAIBBQIGAwcGBgABBgIKAAAHBAIDBgsKBQADCQIIExoNBAAHAAEaAAYlCA4FAAIBAgAHBgIBAAIAAQMGAAMCBgEBAQICAgcGAQACAAEBAAIAAAIDAgIBAQACAQQBAAACAwQBAAAAAAAABAMBBAAAAQIBAwQBAAIAAQAAAAAAAAIBAgECAQIAAQIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAECAQIAAQIAAAAAAAQAAQAAAQACAgEDBAEEAwACAAACBAUCAgMEAQACAQMCBAAFAQgABQAABgIBDAYJCgcBDg8OCQQBBQMDBgkJGAUICQcFChQEDx8GEggAAQIAAAEGAAUAAgIAAQAAAQgBAQECAgICAwMEAQACAAEAAQIAAAAABAUCAgEAAAABBAEBCAcAAgIBAAIAAwACAQECAgIDAAIAAQIAAAAAAAAAAQIBAgECAQIAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAAECAAAAAAACAAACAAMEAAABAQQBAAEBAgIBBAABAAIAAQACAAECAwACAgIDBAABAQICAQQUABMKBw4FAwwBAwEDAQACDQEIDAQPAgsUBgIRHxYJGgIDAgICAAIAAwYFAQQBAQQABgMFBgECAQIABQIEAwIAAgMAAAIBBAECAQACAwIDAgAEAwIAAAAAAAIBAQQAAQAAAQIAAAQBAQECAAIBAAAAAQACAAAAAAAAAQIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAECAQIBAgAAAAABAgAAAAQAAgABAQIAAgABAQECAAEGAQEAAwICAAQDAAMKCwQKAQIAAQAFAgQHChQBDwUKDAsCCAAAFxAGAhMBAwYGBA0ODRQCABMNDBskBAMCBAACAwIAAAECAQQFAgICAAMABAEDAQYBAQoHAQIEAwAEAwACAgEBAgEAAgECAAACAAMEAQACAAEBAgIBAAAAAQIEAQEAAAAAAgQDAQECAAABAgAAAQIAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAECAQIAAAAAAAIAAQAAAQYAAQIAAAQDAQIFBgABAQICAQIFBgAAAQECAQYFAgQEAQMEAQEAAgcGFgQVCAEBFAcIAwElHA4EGQILCgEMDxgTDAIBEQAEFSAEAgADAgYDBwgDBAQDBAUBBgEBBAMCAwABCAMGBAkAAQQBAAIAAQICAQAAAQAEAAECAQACAwAEAAMEAgEFAAQAAgEAAQACAQAEAgABAAABAAECAQIAAAAAAQIAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAECAAAAAAABAgAAAgECAAECAAQFBAIAAgMDAgEAAgIBAQICAAECAAABAAADAAoDAAYJBAIDBgABAgUiBxcKBAcaBwgACSEUDAYRAwUDCgwJGhcKAwkPCAIFDgwEAAcCBgAHBgAAAgEBAQICAAECAwQCAQAAAQYFAAQFAAICBQQEAQIBBAUCBAMCAQAAAAECAAIBAgABBAUAAAICAQAAAQQAAgABAAEAAAAAAAECAAABAgAAAQIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAECAQIBAAIBAAIAAgEAAgABAgICBAMBAwEEAAQBAwIBAgIAAgEAAAECAwAEBgkGBg0GAgMBBAAWEQoOFwoKFxIMBAcBExAFAwQNCBUKFA0eCQkFBw8WERwNDAgFAwAGAQECAAEAAAAAAgIAAQEBBAQBAgUBBgUIAwAFBAIDAgQAAQACAQEEAQIBAQAAAgIBAAAAAQACAAACAAEAAAECBAAAAwABAAACAAEAAgAAAAABAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAECAQIAAAAAAQIAAAICAAEBBgABAQMCCAABAwEAAgAABAECBQAABAAAAAQBAAMIDQIGAgUCBCAZABITChIjJAkBBgQLAwMLDBUOHRgOBwYYEQ0PCSwfJA0CAAEIBQIBAAACAQAAAQICBAMAAAACAAECAwACAwQBBAMCAQACAwQBAgECAQIBAgIBAgAABQIEAQAAAAEEAwICAQAAAAIBAAAAAgABAQACAAAAAQIBAgABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgECAAAAAAAAAAACAgAAAgMEAQUAAAYGAwEDAAIBAAIGAQADBAECAAMBAgQCBQYBDQwCAAUODgkJCgAHFCk0BwkQAyccCRESEQMRKAQDDSYdCQkDGAcUAQEBAAACAQAGBwQCAAABBAMCAwQEAQECAQECAgABAAEIBQQFAAAAAQQBAQIEAQIDAQICBAADAAECAAAAAAAAAQACAAACAQMCAQIEAQAAAAACAQAAAQIBAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAAAAAAEAAgIBAAIBAgIDAgEBAgAAAgAAAQACAQIBBAEEAwQGBQMEAgcCAAYHCBAXAgQAAgIECBMMAg8eGwYgERwTJzQhFQAEAQIUCAARDhcBBwYSAgYAAAMCAQICAAIDBAIBAAEGAwAAAAEABAMEAQQBAAEBAgEGAwQDAQAEAwABAAYDAgMCBAAAAAAAAwAAAAAAAAQDAAAEAQABAAMACAEBAgIBAAAAAAAAAQIBAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgECAAEAAgIBAAAAAAIBAQQAAAADAAIGAwABBAIAAQMAAAQEAAEAAwIEBwQDBgMCCgcAAQIUDwoJEQoKCxoLDxoCEhkHHh0hBAwBAhgAEh8EEQEEEAILCgUEAAACAwYDAgQFAgMCBAIDAQIEAwMEAwICAgIFAgEEBQQAAAEBBgEAAgAFBAAAAAAAAgEABAIFAAMCAgAAAAADCAAAAQEAAQAEAwQAAQAAAAIDAgECAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAgABAgAAAAAAAQIAAAIBAgQCAQMHCgYFAgQFAAIAAAUBBAIAAQQABQAIBwQCAQQABAEDAhgTCwgNDA4bGggpMA0YHQQGER0GGAEFCAwQHwAJAQAqFQ8BAAIAAgABAAAEAQEABQgAAQIBAAQCAwADAgIAAgMCAgEBAgEAAAACAAECAgEAAgEEAQEAAAMCAgACAgACAQEDAgIAAAABAgABBgUBAgAAAAAAAAABAgABAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQIAAAAAAAAAAAAAAAICAAABAQQAAQQCAAMBAAICAQMAAAQCAAMDBgoPBAEEAQgAAwQBBg4dCAcUBB0QFiEuBwAnGAETAQsqEwsIBBgdAgUHBywPBBsMCQIBAAIBAgABAAEAAgQDAgABAgIGCQICAQIBAQACAAEEAwEEAQECAAEEAAEEAQACAQECAAECBAIBAwIAAAEEAwAAAAIAAAIAAwECAQAAAgAAAAABAAIBAAACAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAgECAAAAAAAAAQQAAAAAAAAAAwECBAAAAgIBAQABCAUCAwAGAAAAAAAAAwMEAQgBAQAHDgIMBh0KAw4IFRU2JRgIDSEmCwcAAzArAw4HEh0GAwELDgIEJxAKAQQBBAMCAAIAAQEAAgACAwIAAAABCgcAAQQBAAECAgcCBgADAQQBAAEEAAEAAAIAAQIAAAACAAECAQECAgEAAAQAAQEABAMBAgECAQIBAgAAAAAAAQACAAECAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQACAAABAgABAAIAAAAAAAABAgICAQADAQIGAgEBAgAAAQACAAEAAgIAAwIAAAUDCgIABgcBCAsMBAEIDw4PCAQCDxwRBhofFzIbCQQIAAUSCQ8OEQQCAwsACgILBwwBBgEAAAMGAAEAAAAAAgABAQQFAAYAAwIBAQYBAQAIDQQEAAEAAAAAAQQAAQAEAQIAAAABAQACAgABAAACAwACAAAAAQICAAAAAQECAgABAQIAAAECAAECAAEAAgAAAAEAAgAAAQACAAAAAQIAAAABAAIAAAABAgAAAAABAgAAAAECAAABAAIAAQIAAAAAAQQBAAIAAwEAAgoAAQEBAgAAAgUGAAAAAQADBgMAAAUKAQEIBwYIBwIGBQgPHBsNHAAEDBUMGi0TOCMDAhQdDgwDFRAFAQUACwMMBAENBgQBAAADAAQCAQIDBgUEAQEEBQEKAQMAAgIDAgACAAIFAAICAgMAAgEBBAADBgADAAAAAAACAAEAAQACAAAAAgAAAAECAAEAAgADAgIBAQACAAEAAgECAAECAAABAAIAAAABAgAAAAECAAAAAAAAAAAAAAAAAAAAAAAAAAIBAAAAAAAAAAAAAAAAAAAAAAACAAIBAAEBAwYKAgEDAwEEAAQEBQEDAAIAAgAEAwECBgALBAgDAAwDDgYPAQUKDQcMAAoMAQ0cLQAgGQMCDB0MChYlDggRAwMJCRgECBEFAgMEAQACAQIABAUIBQYHAgIDAgIBAwQCAQABAAIAAAECAgMCAAAAAQAAAAIEAQECAQAAAQQBAAAAAAIAAAIAAQEAAAACAAEAAAAAAAABAgABAgAAAAECAAEAAgAAAQIAAAAAAAAAAAAAAAAAAAAAAAIBAAACAAEAAAIAAQAAAgAAAQAAAgEAAAAAAQICAQICAQADAgUACggDAwACBQQEAwIABQACAwQBAgIAAwQEAQMCAwgDBAwUAh0EAxQlChALDBAEGwwlHAgXBQQKGRYBDhEGCg8AAwMPIAMBBwkCAwACAQQDAgIBBgUCBAUCAQICAQEAAgACAQMEAwABCAAHBAIAAQACAAAAAgEAAgAAAAECAwICAAAAAAEAAgADAAIABAMAAAABAgAAAAIBAAAAAAEAAgEAAgABAgAAAQIAAAAAAAACAQAAAgEAAgAAAQACAAEAAgAAAQIAAAABAAIAAAABAgEAAAAAAAAAAAAAAAADAgIGAAEAAAEAAgIBAQAAAgEBAAACAQICAQgDCgsBAAQCFgIFDQYJBBMAEgUEFAQDGw8sEw8FCAMHEgMCAgIGDwgBBBEcFwUECQAABAEHCAEABAEBAQQAAwQAAQAAAgMGBQIAAQIAAAMIAQMEAQIBAgECAAEAAAICAQABAgIAAQACAAABAAABAgEAAgACAgEBAAAAAAAAAgEBAgAAAAABAgABAgABAgAAAAACAQACAAEAAgABAAIBAgAAAAECAAAAAAAAAQIAAAAAAAAAAAAAAAEAAQIAAAIBAQICAQMCBgMCAAIBAgIAAQMCAQAEAAADBAIDAgQFCAMKAQUFDggCBxANCA8HCA8MCA8aDgUjAh4dBwUADwoMCgMABAQNBAgIBwEPCwQBAAIFBAECBAMEAwICAgcGAAEBAgAAAQIFBAIAAQIBAQYDAAIAAAECAAQBAQMCAgQFAgEABAEAAAAAAQIAAgABAQAABAAAAQICAAEAAQAAAAAAAAAAAAABAAIAAAAAAAAAAAAAAgEAAAIBAgAAAAABAgAAAgEAAgEAAgAAAQAAAAIBAAACAAEAAgEBAAAAAQIAAAADAgYCAQMCAAIAAAQBAQEAAgACAgADAgAEAQECDAUBAQAQDhEPFgcBBQIMIRgDCRgKBxEIBBsCCQENCg4BBgQBBgcACAoKGQMdCgIABAABAgMEAAMCBAAABwYCAwECAAEAAAECBAEDAgIAAgECAQECAwIEAAIBBQYBAAIBBAMABAEBAAACAQABAgAAAAICAwAAAAAAAgEAAAAAAAECAAAAAAAAAAECAAECAAACAQIBAgAAAAAAAAAAAAAAAgABAAIBAAIBAgAAAAAAAAAAAAAAAAABAAIDAQACAQIAAwAEBgQFAwECBAIBAQYBAwAEAwIGAAEFAgIIBQIWDQEDCBYBGQMSCQcCBAAXFgAPEBIDFRIJGwoLBQEQBhEIDgAEAgICDAQXAxcBAAACBAMAAQIAAwQGBQAAAgEAAAIBAAABAgECAgUCAgEBBAIBAAABAQIABAIBAQABCAMAAgEAAQECAAIBAgEBBAIDAAIAAQAAAQACAgAAAQIBAAECAAAAAAIBAAAAAgECAQACAQIAAAAAAAAAAAAAAgABAgAAAAAAAQIAAAAAAAABAgACAQAAAAACAQABAQACAQEBAgQCAgEHAgYAAgEABAQJAgAAAgMIAwUEBAoHBhADBwEECAETAxQEDwEGDB8OAgMCGAURDBkRBAwTBCAFGQgSBQgEDgcEAxEOEREFAAIAAAACAwIBBAIDAQQAAwYHBAAAAgEGBwIBAAAAAAEEAAECAQIDAgQDAgIBAAIBAgAAAAABAQACAgABAgECAgMBAgIBAgABAAIAAAECAQIAAQAAAAAAAAACAQIBAgEAAAACAAAAAAECAQIAAAIBAgAAAAAAAgAAAQAAAgABAgABAgEAAAAAAAAAAAAAAwIAAwEGBAECAQMABAABAgACAgACBQAAAQAEAAMKDgEBAAICChUKBhEHChQHCw8cCwQDAwIWCQ8IGwELGhcGJAElBhgHBgESBQERABQOIQEAAAECBAEBAAICAAIFBAAAAAMCAAIBAgEDBAEAAgECAAEEAwIAAAAAAAMCAAACAgECAAEBAgIBAQACAgAAAAEAAAECAQAEAAAAAAABAgEAAAACAQAAAAAAAgEAAAIBAgABAAACAQAAAgACAQIBAAIBAgECAgECAAAAAQIBAAIBAAIBAAIAAAECAQIBAAAABQAABAQAAAEAAQADAgICAQYBAgIBBQIBAgYAAw4ABgsGBgwCHQoAAQUHIhEHDxQBDAgZCAwDFwUFAw0aCQgaAiMFHgcACRADBBMFIBIFBwACBQIGBQIABAECAwACAgEAAAIBAQAEAQEAAgIBAQICAwIAAQEEAAAAAQEEAAAAAQQBAAAAAgECAQEEAgMCAQACAAEAAAICAQIDAAIAAAEAAgABAAAAAgABAgAAAAAAAAABAAACAAAAAgEAAAIAAAAAAgAAAgEAAAECAQIAAAACAQAAAQIBAgECAQIBAAABAwICAgIBAQEBBAMCBAIDBAIBAQIBAgYCBAAFBAAEAQIOCg8JCQIABAsWAwUNIhkKCgcCBAsREwgPAg4EHAADDRUgBQANCgcGCQMkDAIAAQQABQYBAAIBAAEBDAcCAQEIAQEAAAIBAgMCAAIBAQIBAgIBAwQAAwIAAAQBAAAAAAAEAwEEAgAAAQACAAEAAgIABQICAAEAAQIAAAABAgABAAIAAQAAAAIBAgEAAgAAAAAAAAECAAIDAgAAAgAAAAAAAgAAAAAAAgEAAAAAAAACAQECAQIAAAAAAQIAAAMBAgQBAQAAAQQBAAIAAQAABAIDAgIIAgIIBgsJBAQHAxoDCQEPEA8SExwDBwUWHwYQAgABDwMRBQEBAw4oDQsAFxgGAxEMBQAEBSQEAQoAAgABAAIBAAAAAAEKBQAAAQQBAgECAgEAAwIAAgIFAgAABAEBAQQFAgIBBAEBAgACAQICAwICAAIFAAACAQACAgIAAAEBAAAAAQACAAIBAQIBAgAAAAABAQIBAgIAAAACAgEBAgEAAQAAAgAAAgACAAAAAAAAAAAAAgEAAgEAAAACAAECAAEAAAECAAABAAAAAAEBAgAEAAMAAgECAAEEBAECDAEACgwFDw0OBhMBDg4HEQUYAQMHDAADAQ4dChYJAwkRDAMLEhELDCALDQIJDAIAEQYBAggFJAQJCgABAgQHCAEBAgAAAgADAgAEAQMCBAMAAQQAAQAEBQAGAQMCAAAAAAECAAAEAQEAAAIBAgMCBAABBAMBAAIAAQAEAAEAAgMAAAACAgAAAwIAAAABAgAAAQAAAQIAAgABAgIAAgEBAAABAAIAAgEAAAACAAAAAAAAAgQBAAAAAAABAAIEAQEAAAABAAEAAAIAAAIDAwIAAAICAQADAAYABwQCBgwGCwgMBAsJBRIBDwMAIBUJCQwSFRAFAgkKCg8DEAcIHwUOBgQOGw0MFAMJBwAEBAIPBQQBCAQaBAsEBAMAAgMGAwAEBQQAAQICAQIBAQIAAAMCAgICAwEBAgICAQAAAAABAgUEAgIAAAMEAQIBAQQCAAEDBAMAAgIDAgAAAQICAAECAAAAAgEAAAIBAAAAAgABAAEAAAIBAgIAAgABAAIAAQAAAAABAAEEAQACAQIAAAIAAgACAQEAAAIAAQACAQIAAAEAAAAAAQIAAAABAwACAgMEAQMCBAQFBQQMEAEBBgwLDQAFCgQHBwISDwUBAgoPEAsIAQQGAwUICQYfBAgUBAAPDRIIAAEVBgICAQkJAAAGChgJBAQGAwECAQQDBAADBAADAAIAAAQDAQAEBQQBAgQDAQEEAwQAAgIABQACAwQAAgACAwIDAgABCAUCAQEEAAECAAABAAECAgIAAQAAAAIBAAIAAQAAAAECAAIAAAICAQEAAAIAAQAAAAACAAABAQECAgECAQACAQIBAgIAAgEAAQACAgAAAQAAAAIAAAABAAEAAgABAgAFAAIAAAAAAAAABAQHAg4MCAABCA8RBwMEEAYNCAAACwEOAwkDBAQICwoACQwDCw8ADAoFBAUBFAMCABUEAQYFCQMJBAoGHBcUBgIAAAMGAAABAQAEAgMDBAIDAAACAAIDAgIBAQQBAwQBAgAABgMBAAIAAQIBAgIDAgMAAgICAQEBAAQCAAEAAAIBAQACAAACAwICAwAEAgEAAQIBAAACAAECAgAAAAEAAAEAAgIAAAAAAgMDBAIAAQAAAQACAQIAAgABAAACAAACAAEBAAIBAgEAAAIAAAIAAAEAAQADBAABAAAAAAQEAgADAgwOAwUBDAkXBQEWCBEIAgQFDQwIDwsWBAQNCgIVHgsXCwIUBQcGBgciDwYDEwQHBgAPAAcIAA4GCRQOAAIBAgoLBAMACAEBAQQAAQMAAAQBAgADBAUBDgcFCAADAQQCAgEABAEAAQEGAQEBBgEBBgUBAgMGAAEAAAACAwACAgEAAAACAQICAwQAAAACAQEAAgAAAAADAAIAAQAAAAIAAgACAAEAAgAAAAEBAAIBAAIAAAEAAAICAAIEAAMBAAIAAQABAAAAAgAAAgIBAAADAQIBAgIDAgICBAAACgcTDBYIBxUgHCcZCSgDHQYKEgEhDiwpExYkGwUAJCUmFykJBSAVCgIQFzYVAgUXCAICAhUHAQUKKD0gHgMAAAEECAcEAwAEBQIEAAUCAQIAAgECAAABBAUCAwYFAgIEAwAIAQEAAAEBBAEBBAMGAAACBwACAgAAAwIAAgQHAQICAwMIBAEAAgACAwAAAAABAgAAAAAAAwAAAgECBAEBAAIAAAIAAgACBAMDAQABAAIAAQYAAgMBAgIBAQQCAAEAAAACAQMCAgAAAgIDAAACBQIAAAIDAgMCBgYGBhADBw0PCiYEDQABFwIFEAYRIQQoAgcRKAQrAQ4HBhASHRwHIwQbAQsoCxgLIAkJEQQABAQFBwsODRQWSzoKHQAFBgoHBAEGBwABBgAAAQIDAQgJBgMBBgMEAgUACgUCAgMBAgEGAwAEAAABAQEGAwEAAgAAAQAGAQAEAQEBAgABAQICAAABBAEBAAIBAgQBAQACAAEBAgACAAEBAAABAgACAAIAAQIAAAABAAEAAAEAAgACAwIAAgABBAIBAQIAAAABBAAAAAEAAAEAAAIABAEDAgIDAQgIDwcSEAQGCgkHExUDFhwiKRUKCQsEKgAjAwgYCRk8Ai0JAygRFAgJCBAnKwEHBxwHDBYMAhEAAQcFBwAUDSABBB8FCgENAAAEAAADBAQHAgYABwEGAgUCAgAABQIEAAABAAAEAQUAAgIBBAACAAQDAAMAAAEGAAQBBQAEAAMEAAIDBAIFAgAAAQACAAIAAAMCAQIAAgIDBAAAAwEABAIBAQEAAAABAgQAAQQAAQIBAwIAAQAAAAEBBAIDAQACAAYAAgADAwACAAIABAECAAECAAMAAgADAwQCAAIFAgwBCxYSBgIPAwkNCwMJEhwEERgfExdCFAkdFAobDAwSGQMIBAARLAEJAhEzAQIFBgEEFhoCGQQHABEBEhYPFgQRFTI9BgECBgEAAwIEAQEBBwwBBAMBAgMACAAFAQICAQYFAAECAwIABAAAAQYAAQABBQYCAAABAgUGAQIBAgIFBAQDBAMCAAMAAwYBAQICAAMCAAIDBAIBAAIAAAMAAAABAgIAAgADAAQAAQIAAQEAAAECAAIAAQIAAwAAAAEGBAADAQAAAQAEAgAFAgEAAAICAAMCAQEEAAIAAgQGAgQCBwAWBgEJBhMNAgkDEAMQIB8pCRRABwkGAw8VFBQFFyAFExgOEwcRBwUfFhIXAgoIHgcdBgIHFwoaBA4ECB8TRlcKCgICAgIHCAEJCgcBBgYAAQEABAEAAwACAgEABAMDAgEEAwACAgAEAQcCBAIDAQIOAA8ABgAEAQEEBQQAAAADBgEDAgEEAQEAAAIDBAIAAwEABgAAAQIAAAMAAgIFAgYAAQEBAQACAAIAAgABAAEAAQACAAMBAAICAgEDAAAEBAIAAAABAwEBAAAEAAIAAAAABAICAQIICBADCxkbGAwCIA0JCRAFCAEVBAgKHhkzABwgBQAMADsGOgIdCAgNGAgEIS0LBgkWGhUMEAIJBBUCFBUbDB4IFAUXAQMmNwUYAQYEAAEAAQMEAwYEBgcFAQQCAwIFBgYDAwIAAAECAAABAAYBAQQDAQAABAEBBgEAAgEEAAUAAAIEAQMCAgICAwEBAAIBAQIEAAIAAAUABAAAAgEAAgIAAAECAQEBAQACAgEAAAABAAIBAgAAAAECAAABAAAAAQMAAgABAgQCBAIBAAMDAQAEBAACAQICAwACBAIEBgYGBQAIDwkRCxgECgMABAIEBBkYCg4GCycdBCYIDgkKNxNOEgcZBRoMERgpKxkaABEsCQYODBMVAAYMDiMIEgQWCyEGCCAtDxQEAAIFBAEAAgIABw4HAAECBAcBAAQCBgsABgUIAgADAQIDAAgAAwAGCQQAAgEDBgEEAAMAAAIAAgECAQEBBAADAgAAAAECAAIAAAEBBAICAAMCAAABAQACAAAAAgEAAQACAgECAQACAQQBAgEEAgMBAQADAQAABgIAAQEEAgIBAQABAQECBAQAAAMBAQQGAAYIAAMEAgwBBAoJHRkBDg8QBRAOARAHAAQKBBAZCysCEjATGgsXJSIqFQcFGg0WDx0PKyAJCyoABAckGR0EBhgUEQEHGAANEwQEHhEfAwIBAgIAAQEACAIDBQEEBAUCAgEAAgIFBAEAAAQGAQUAAAABAAQBAAIAAgMCAQAAAQICAgECAQABAgECAQIFAAQEAwIBAAQAAwACAgMGAgMBAQEAAQECAAAEAQAAAgACAAEAAgEAAgAEAAQFAAMDAAQCAQAEBAEDAAAAAwQAAwAAAgEABAYEAwEAAgABBwQODgMCBgUHCAQFAQEJBwgRCgQNCAMaFAAGBQYPAhIbKwcQARQQDBgvBSwFGw4HJyoHDQAhAg4VARoMDxoLGwwAJBQVCA0YCw0DBgkQBBsJBAIDAgACBQQBBAEFAgQCAAAAAgMAAAUGAgEEBQQBBAMFCgABAgMEAwAAAAAEAgUBAgACAQIBAgIBAAIAAQIAAAAGAwcEAQIAAgABAgAAAQACAgIBAAABAQABAAACAgEAAAMBAAIEAgECAwIAAAIBAAAEBAUAAAEBAgIEBwICAQADAAYGBAEBAgQAAgUHCRIIBAYEAQENAgoPCgABAAkIFAsTAwEFBAYSEgEEERQdIREHKi4MAy8DOAQvJAI/CgAOARMPJB8fIAIGKBcJCAUYFhUKDxQHBwYJExYWIQQEAQADBAEGAQEEAAMAAgACAQAAAQQAAAMABgABAQMCAAABBgYABQIEBQEAAAAGBQQDAgADAQgBAgACAwYCAwECAwABAQEEAAAAAgEGAQMAAgYAAgIAAwAAAwAAAgEBAQIEAQABAAEBBAABAgQEAAIDBgADAAUIBAIAAAIABQMDBQECBgQKAgICAQIACAALEQIKFAgLBQcAAwkEBgQCBQIHEA8FExsEABQiJhEIAxcxBAcOHjIHFSkeGAcIIkcPBBYECQIiJR8BDCwGFQoXEAgMCQoVCAUEDBcHHgEKDQIBBAAABQIEAQIKCQEEAwQFAQYGBQIFAQoBAAEAAQMGBAQACQIGAwACAAUCAgAEAQABAAIDAQACAgACAgEBAQQAAAACAQECAQQDAAIAAgIAAQABAAEAAgIBAgAAAAEAAgEEAAIFBQEABAgEBAMAAAIFAAQCAgUGDA4CAQcHBwkDCAYACAwIAQkABgIJAAENAgYICgYLBQMJBQUECQUSAAEKBRMfAhAFBxIuEgIhABkZDhsDNiwCMwUeFAcmA0sLGAAKIAMHIwcoDCUPDhMQJAMHBBcGBwYGDQwEBgUCAQQCAwQBAQYFBAEBBgEBBAUABgQFAwIEAAIBAgIHAgAIBgcHBgMIBwQAAQAABAUCAAEAAAABCgUBAgQDAQoAAwADAAABAAEEAAYBAwQEAQECAQECAAIBAQQBAgAAAQIBAgAAAAEAAAEABgABBAABAgQCAgYEAAEEABACAgcPCwUEBgoIAwMGCAICAwUJAw8DFAMOAAMFBQMNBQwCIQQSIBMWFR8XBA4LATQWABEHGisZDQMOPB4lDwQqBQICJx0aDiYAEQMSCQgnCxkFIh4EAgQRIxQJBwgRLAMiMRQCBAUDAAoBAwQAAAcGAAIAAgAEBwQBBAMHBgYCBAINBAoICQECAwECAgUCAgAHAgIDBgACAAMCAQEEBwQIAwADAgQBAQECAQUBBggBAAACAAMCBAEEAQECAQMBAgECAAACAgABBgQEAgMHAAAGDgYABAYEAAcCAQcAAwgFCQEAAAkEDggBBgICAAMFAAELAQENAAImCgcPGQMKDgYLERcQNiYRETcTAAQMDBQBCQI6JzkHIAsBQAIhBgYcIQgbGwYkIgcHECAVJSEHEwwuHCUSFC8hGgcLGA9MKyQZBgIAAAQDAgMCBAcIAwIBAgAIAA0GBAQFAgUBBAQMBA0CDgUFDgkBBwoBAwEFBAABAgMGAQQDAQMEAAEGAgADAAECAgMCAQEEAwcECAQDAAAABAQABQECAgEAAgIAAAMBAAQAAAEACAoEAgMHAwQKFAwIBAULDwkCAwcICw0HAAYIDg4EBgQBAQgGDQMBBQsDFQYABhQiBQklBQYOGgItDQwuGAMPC0EGCAoBEgsWDxwYLQ8YBg0CNh0CBxApAg8NFSQuAhMEESQrHwUPEjYSFwkiKTUgCAsSAUQjCA4RAgIEAQAFAgYFAQICAgMCAwAIAwECBAEBCgEHCggUAgkFAQABBwEDBgMCAwYBAAUHBgECAwgAAwIAAgQBAQQBAAAAAwECBAQCAwsDAgACBAYBAwAGAgABAAAAAAQCAgAGAwACAAIEBAQCAAkJCQAKFAwAAAcDAQcBAg8TAwoEAg4YAgIGAwMEAgAQExsPBgEEAgwAAAgOHwQHAQkYJAknDRoeJAkhFTcQEAQKAQQWERwFFhcICwYBICErGiUDGhUpHhwECxkBFAULBAoEGi4BOxwlEwQmFwABQBkUARcEAQYFAAYDBAcEAQUGBgEBAAAAAAYJBAQGBQAIChISBREFAQULAQQEAQUEBgcBBAMDCQoCAAADAAYCAQECAQIEAwMIBQIBAgQDAwMAAgEEBAIDAAYABQACBgICAQQCAQEEAgABBgQAAQgGAQcNDQEMDhICBQYDBQYEFwUCBQkDAgsCBAIMDgwQABEIAw8FCQMICAAVAAwKCgIRAw0MKAgdCxYQDgMhLxMABhYkAwAEBgYbLgwoLxsMGy0BBwUoDSMcDwoEGxAdHhoEIhEMHAwfCzcSACQXFxQkGxAQFQABAAIGAQgLAgMIAwIGBQACBAYBBwAMAAICDxIIBBgUHQAEEw0TFAECAgULBAgHBAMFBAACAwIABAMABgEAAAIEAQAGBQMBAAYBAQADAgQCAQMAAAAGCAIECAAAAQAICAQFCwEAAAIMBw8LAAgKAwUIBAAGAQEEAgsGBAcXAwIJDwsBAQoQCgIKCgQKGBEFGRsAAwYAChQSEwALAwocEBcHBAwGCgERMRMAFCgKAAwIDDkQFhoRBR8VEREAASYQFQUXDwUWGRoGSiAjCAoZJiMFKwsEEiIXCC8KECwGAgoPBAYFBgUGAwEBBAECAgAACAMHEAwHBgUPFgoJMAkNFAcjDwoBBwwCCAcLAAQFBgUHAgIAAgEAAgIDAgACCAMAAgAGAgcFBAAFAwQCAQECBgACAAoICAMAAAEAAQAHCQAGDAAEBgkJCwICBgYFAAkHCggKCgQFCAoHBQgFDRcFDRcRAQAAEBYSDBwEAwEJGQUKBQkSEAMSDRMCBRgeAxkPGAASGgMnTQAYNAIAGyQaDScGEhAdFR8ADwcGIhoRMQIVDgEYFBY8NxdACBMICxURDQMPSgUPLwckJhQGAAIDCQgBAQoDAwACAgAAAAUMCQgQAwQEDQMODAMcBAEDCQ0ZCgMKAwAKCQkCBAUCAwMEAgEFAgEEAQICBgAGAwMGBAgABwECBAUFAAACAgEAAgEMCAMDAgQGAAECCAMNAwoEAgULAQcGAAUECQQBAQYOFAgGBggPGQUKCAQBBQ0PFRUZARgGCA4QBhAWCRkNFRIIBAQKAAwCBx8GCgwiCRUGCAYIHgU5NwtOBQERJgAELwkINhUbHQoNAwEGJghLBQ8UHlQROkszBlYVBQIHKQIPEhUiBx4ZJRooEgACAgIFAgAEAwgJGiUQBAEABgEADgICCwYACwoYCSQYCDEbEhkMAgEEAgMDAAUHAAICDQgCAwEBAAMECAEABgICAgAGAAUBAAYABAECCAQHBwMDDAoABgQGBAIDAAIBDAwBDwcPBQEADAYTBQcAChIDAQEGDAMHDQcHAgQCDBAGBRELBQ8bCiAHBRQIBgwAChMfGwgFAxQUBhQAIQMTAiQQDA0mCwgGAh0VAhMUCiMALhwCQxEMIgcLAAARHwEgHA9BBhYoKiEeMwkaKAMhGhExAAoPEyIOGBhNBRgwAgIDBAEDBAIFCAAADwwKAwEKBQkUBAIDBAcRKAAHACIdCw4IAAoTAwcACAYLBwMCAAALAAQEAwEBAAYAAgEAAwoGAgQGAgcEBwoKBAMBDAMNAwMLBwIIEBgGBAgDAQQEAgsFDQoBAAgHEQQCAQkBBQkBBAgcAgMZEQEGCA4QBgYBCw0VBwMNCwgKFiQACQwAABszAxQHAhYgBgkHMRUGEgoIGBQgAwgdEjMsHQIKHxU4KAQTLQYiEQIHHA0fMRIWDj9CAh4LFxsSEhEUAQIHESUCIBUHDhQYFi0zEDQCAgMCAAIFDAIAAwUMGQ4ECAMCDxYBBggFBQsKGAQVAiQbECciCAcFCwEGFA0LAwAAAwMNBggIBQcIAwIMAQkDBAAECggMCAUBAwQEBwMIBgUBCQ8JCAoDBxQOCAgCBQMBAAMCAAYACwkDDgIJAA0VCAgCAAcQAQIDBAYFAQMDAgAMAQkFBgkLCwcFCComDAEFCSEpBwgKMBIHCAEXLSUPGgoFFjoWCQ0BGxEQOhcZCwYqAyANDQENBw4KCjUvGgMGFEwNBEkeGSgBFQoQDzMICxIDFxgPKA4EDEcaCgIJCAQAAQIBCgADAxAfDgIDFAMJEAIFDAUHAAUIHBUOGhEAERYUCikKAgUBABUIAQUDDBUECAUGAgEABAIAAAkBAQAEEg4UAgkLAwYCCAcBAAsHAwUDBAQGDQkKHhQCCwsFAAgKCgMTDwEEBQUICAEBAQEEAwQKBgUBAgAJEQsBCAQIDgQLGR8EBgkFCCogGgoHAh0jDwEGJCICBhUVJR8HAAIKHjILAAIDLygOIB0AHSASFg8pGwYEGRYiORUKFRBKGgQDSzgRHAcTBBIPLwQFEgY1LBUWCigDKw4MBAcKAQQBAwIIDBECARQtFhAEBBMBCBAECQMIARMiEQYUFAkcDwMcDxcEAw8EBRILCwIRBAACAgQAAQwDCQIBAAMUBQkOCggQBgkFDwQICQcGAwkFBAIDBgEECAQADAQLBwIBAwIBAwICAw8DCAQICgEFBwkKAAALBAoNBwYEBgoICggBFR0ZDwkCAAcLCCwsGhQAFSUJAwsILhYDEBMPKxEPFwoGHBAeARIhDzYCAS82EQQvEwcRCBIRIA4ZEQkJFlIECA0hHg0PEA0PHCUNARINDBUcDwAcLhcKRSoMAAUDAAEGAwIIBgMFEisaEAYLCQcUBAkEEgcRDxIGBwwQBBoVHAckCTUDBgwGBwsFBwEHAwYOAwYCAAUDBAMDEBALCwUICAAIGgMAAxMHBA0AAwsVDxAMAQIGCAIOEAICAAQACwUFCwQCBQQIAQMACAMHAw0ABwMGAAIIDBQUCAEFBAcHBREPFQsPCwoMASA0DAcBBB0RCwAsGAABFAEhDAsjKQkUIhYgGQ0VLgISQwMFIxgHExsWEAENGkQpQzAeCBwEHxQPAw8OBiUSFwkEAgIADhEEEToEDhxZBwQIDQIGAwEACgAKAg4DFxIBAhEBHAsDDgcACRcABQQFCjAQBwAEFBIIESECDxoUHQkLAw0IBgYBDAoBAAgACwcCCB4LLQAaEgQFBAQQAgsZEQcFAgEFDwgMAwICBAcDFAYEBAgECQkFCwMMCAcFAwIDAQoQAg8HAwcADB4MBAgEBwAFAwgBDQcFDQ0DAQgFAQYgDA4FDRkVAgs6LAYDBwg1Ig8tHwo+EiUQJQMeQB8lMwcQGAkdCQMPDgUJQg0QMAolARw3KBEUGwUaAB8DCwEEAQQKEwUiHB0gFD8bBAACBQEEBgEKBQYGCgwLBQsIEwwMBwIQDREMFQkRAQYUMBoUEQcBGgIIBBsRBwgSDwMZDwoIAggDBgIGBhMPBg4KGAEZEQMMFhAEAAIFCwcCCAMPAwcRCQIOBgUJARQQDAoGCw8NBwkEBgYGAgkJBQQEBgQBBgQKCgQUAQYGAhMNCwcIAAQdBgcLCAoCEQ4IAxoQDA4BHRUdCQAQGhwSBhUhEhQpJQgmGBMACisiCSYpLQ4CAhUHIQAcEwAITDwRBS8RFh80GygFOS4SNQ0EGxwCDBMaCQskERoDBTMGCwoEBQMGAQIBDAgEAB0EHAkCDgsFARYJGSIlDwIKAAweEggOTSQUJAwDDx0EDBAjAAsVAAoICAkAAQgLCwQKCggJGAodGwkeHgYCFQAKAQIEEgYTHQ0LBwcKCAoBEQcWHg4CBxEPBAIIDAwIARURBwgKAwgEAQEMDAgECAYPHQ0EBAMAABwhEwMBCgAAAA0BFigQFAQAGw0BIwMWGBoNAgIUDR8dDwgiEhcbCiU+AxYZARUAAgIjHhQfCwxEDAY3Bh8WDTIJAy0LNAsVBQUNDRYIJkoVWzIPBAUQNwAGAwMIAwEICQoMCwIMABUUAQUJEgYHBgwRFBUKAwcBBSAsDQkpIyY+AQwdHBcCBQARHRgAGhMQCQUGBAkVBxAFDQYGDgcCARUCHCAAAwsCBA0JCAYEExsHBAsJDQMKDggOFgwGAgIJAwYUDgEJCBkFAAEFAwwSBgMKCgALDRsLAgMJBwcDCAQCCBIDBQITDQcfBBwUHBQaDAsJDQMEDhIEDQIBKD8lKgICBScDLgYJBg4dDAMEBBITHAoXGwYYAC8QCwUiHAULKRUYEBMHCxMNDBx4FT8VGyYQCRI3BgcIBQAIBwgAAgUMAQ0UAgoTBh8aBggPEAIACQEYBRUeAgEiKw41DBRCEQYhIAEDAz8VOjAVAA4GFQYNBwMJCwIDBhAADgsBDwMKAhQGDREHAhQCAAUHEQUDBQUACgUBAxMDIBIODg4ICAYECg4ACSsTCwYKAAAeEgMNCxEVBRAFBwIHGwQOFhIADwEGCwcNEQ8JBwMKKBoMCwQMCgoBFgYMEQYbFAkKGw8QFC0iFgQTDAcOAhMBBAQAExcOAxofBzAKNzgMBUMBDAoACwsBExEQRhI3GSQnCioAHiUKAQMACQoAAgAFCAACAAoZFgEEEQIECAkOHgcbDwwsGx8HDjIsHTcMABYeBxwLCVkaFwo0EhwQIwQTBwILCgohERIEBQ4MCAUFFwMEEgEJCggSAg8JAg4EExkJEA4RCAMLBwcJFhwSCAQIBwECBQcIDBMABgcJFAoAAQ8XEwsIDAEJCwIQCRAQCAARCwALCwYNBQ8DBwsHGBACBQ4AAwYGGgYmJAgPACkBCRQOHx4ACBcJHBUOHgkTCi0NCUAGFzc0EgEdNBUQPSAJAQARBgoBEQZGQR8ODhhRNiYIDQACAQgFAAgABwAEAgcEDgMEBA8DBBUaCRwGAwQPBRAkRyMHKkI5DAUEFhQaBwQ9Ii8YOCENHiQACRENAg0CCQUPBwcMCgYAAwIFAQwGCwwIBgUNEhYGFxUTAg4KAwIJAAgKAQcHBgwWDAECAQMACQQDBgsPAAgHCQsfIwQEAAADEAAGBgoYEgoGDBkTEwkBBwQHBQAGCAAPAQIIAgMDDQYMBAIePCwlIQUGBBYENzIuJREPOQo6BAYbKQMuHgpDBUAEDQQGKQggHQUKFQUGBwEwHAY9NRQoLmcEMhACBQoBBAoLAQIDBAECChYZCQwHHB0jAgkaDhQWDwMEAxQQMRsCGhIHAgoYAgoBByMvDiFQEAYNHA4HBhEJBwkEBhcrBAEGCgYKCgkLAgQwCAAJDRUHAgAKCAQFCwkDAAAEEhYIBwIAAhASCAAFBAAVAwYCBQcPFSEVBQAMBwEABAoHAgQAHiIKEAoHEyEZDRAJBBocEAUUGyMRCQAAEQsBBgYKDAQYLg47Bgg0CQQ9BhgKKyEFDyI+GSUQLB4VASkSJBAbAAkdAAkMHAsJCxANDiRISyUBBBAuG184EhAJDAIEAwABAwwFBAYFEQwDGAYBCUEWCQIFOAYOJwIELCQCESkXBSoWFQMWAhxJBBgfGi0eBQcWMAQCAgsEAQYHBycnBwANBhAOCA8BFAgOBAAHFgYFEBIKCxMdDwoCCSQWFQQSCQ0ICBAIBAIJAAYKCRMTEREZEQ0HDAwHBQIABQMOFCYmJBANJScQBA0WFAwFBAgCABUBAQkZJScSDBAKBxMLCRQQEAUCJhALFzcLAxQPAgUNKA4AFCwYExEEFwIwDR8CHQYJFygoDw0LEwwKMgRhDRwOKAEsaRoULAECCAMAAQAQBwEDBgALExYKEgALLQgNBgQSACwPFzAAEhMMFxMKBgcJGx4+J1EcNA4yRwADCwgYHgYGAg0DBBYFARk/HwoCAQAKEAEZBSYkEgYBCggBCAoKCw8fJQk6ExsQBgkAAAACAAgGBAYFAgsHEQ8LBQgCBQcLDQQKBAAKGhYeIg4XGSEJBAgFEgQTAAwEAQAgCgAIFAwXIxMKCBgYBSUbEwkoDgUsAiMxCzMJAB4KBQocGAMuGAAtHAAKAyUZDwsRDAkWJDYbEwQlBjIWIzcbBCgeHVwdSxQiAgMEAgAEAgMABQwDBAIMHwQQGhZFHQ4KCxEQLBYxBRAaGhEKBwgzOQoWBxgwBxEPEBEyCgEKQQM6NAUXBQgGEQIGBgQREwQAFQkBBQ4KBg4UEAYLCwUCFBICDw8RDy0HAwkLCAoKAwcBAQAKCgIBDQEGAQUDAwYCBQ0OHBISDgEEEgoFEw8XBQIEAAoFCwcACgIEEBYMIBATBAAFIwQQAh4UFS0PGAUMAQcMIQcDKS8DCBgIGAkGUBQBEwkWKxAWNSUAEx0IGhMCdhxBBws6Kg1hDhsYBgIEKihPAgYIDQYBAgYCAgUCAAABCBw/ACQOGB8jCxEAAxoYOClHACYWAyYCCgdBEwoXIhA2OyoJFwYOJgoOPRUeJgwAAQAGBwMQChEdHRMUFgoAEQUQBwUEAQQOCgcFBhAQBg8fJRUFBAYAAgQKBAkCAgUNAQQEBAgGAQcACAYADBoOAgcJBwoQBAEDBxEJBQMIFAoFDAMjGwYKDwQaGhQgAg0PIQQEBAwBBBobBQwUFR8LBg0EJyEMBxAeAR8YRAwHGi8XCAoRFxcLHh8AGkgqIyUnThAaRR0ENAcxOBsTOhMAFQEHFgUEAAAJCAIDAAUCKDkGEgUuDA81HQMIGAIiLm8NFQwiDjQQFh9JJygGNiQTAyEIEREUFhAkIw8MJAgQCQcIFBULCAATJRkBChoaBA0NBQ0MCgYEAhELEBgMFAgbJxcHAQMDAgACCgACAgADBgICBAQBBgELAxAUBwsDAQQCDgQOAhUTAAsDECAiHBgJCRMhMxsDBxkEICIqCAgRKQIBFDgYJQMvFQ4EAxACDhACMzUBARQFGQYiAhgLEQQSEh4LCwo0EUU2LDMdBw9cGD0rDAdINQASDxESLikFAggNDgECAAMKBQkKBAkUGyUIGEQMIRgjMwgWARBENYEBFgAeJT5QDAwvKQwUCQgKOxYoBzUjBBYGIAEFBjQSDgkCDAQDChMHDgsfFxUCDg4YDQgJBwIIBAEBAAwOBAcBCQkPEQcCAQEBAAQKBgYIBAMFDQcGCAAABggACQ0NAwoyFAYNFQsTAhQQDgQEDhIQAQUPCQAKJS0zDgUwLgEDHAsZFyoiFTEdAwsBBhAwFg0GCBNjEBAfASQRCSYmTwlQEgcKHCALDQAsB1kVByBMGR0hEBQOBxEZIBcdFhQsBA4fEgIABAEHEAAHAAIIEFkINhAmGQwNCj8ECEIaIFNRBysUHEY2FARZIQ4qAgENQgQFRx8NAxkNBwwBEhgqPBoHBhwRBAIFAhARIRUjAR4mAAMACQkABAgCBwkLBwIGAgMDBgADCQUDAgEGEAQBBgoABQELBggDCwcHAw4ODAMMDgcJARELARYaEAgLHQQKFggNIQAqBxM7BAUeJAEJAwwSLSMVCQASEh8RBRY0JgMEDB1FKQ8gKB0HBSoLHRwmAxwGFSEeVAEvJQUXSgAZBwwBPicENQAEDwIIGAoCDhUJFAYFBAYJAgcAAxQkYRQQFBQAAAYeLQ0IIwNuHkM9BycbND4iEAxhMRRaHAIVDgYDZR0dAAoKFQIQGAYQHiAaFBwSBxEFAgYTDwoPDwsDDBIOBAEIBwkBAgIAAgYEAgkNFQkCAAgEAwkDCAoAAQgQBAMFAQIFAAECAQUCEAQXEQMGBgMKCAAaEggEFwIGCgURNRAmAiMlDhoiHh0BExspFwUFAAUoBjUCEgQeGB0QFAVTDSoGAwQXJgoZAxEwCAQVFQgYBhICBww0NycCTg0ONRoPEjEEFAEcCwoHHBkCAgAGCQoHAQEEAQIREQ4UDiYTAw8KHyMxGBh0HgkSE1tBCCRMBA9PGzxMLiEFFAhJWxUTAgoHLgAJBgUDGBQONjAKBgUCBRATCgwnHQQEAAYGBgAHARMRDRokKBYAABMVFREHCwIWDgEIDyANBAUGAg8PAhAKABs1BBgGEwMUAQsSAAEFBxkTCQgmJh4QCQARISQGAQ0DDA4mAzk5MQUDBQIBDwYyAhsHCxAiGh8gFiEGCxkPBxABODEPCxwFJBonKwsuEA4ELAghPQAmCCcHFiATFRoKBgoCAgAADRYDBAEECQYFCgEGAhEoUygiDAEHAR4BPUkjBCROTgYCFFsVAyQmBB03C0AWHgsHBR4RJRknGQ07BBQIBAgACBIRCCAQFAoODiAXKQgmFgYGAgICAQoFDQkKAAoIBAICDwAIAgkJBxkFDBAwGwQDAA8HBQMLBwsFBiAUBgQADR0DJxkoGgIDDxEHEwkLJjI0ERcZCjIUASMNASENGRkHDAIDBw4FGwocDy0EDgIoJgYGBSMFGQIMFQ9aCSkJDBcwICRRJQIgEAMKChQRLQcWExwPNAkEDAQJCwMACgYGFwwICQYFAgUAAgYkBwkNIyYYBgolIgwwV2kCHRIOJAQiXh0jACwdGglTA1YoAg8lGBUyNA87CSc5IxkDEgkVCCQMAQYBBQEFBAECCiAaIBoaDgAAAQsICggGDxkLBAEUAgQCAgUHCQkJDRECBREOCQkEBgYACwkeKhwGBwsHFRMiFCcBDBQYARUJHwcNFCAOEBITCB4TDTUvGQAGCAUNAAsBDwwDEQoIAQAJFBgABgUoJRUJGCcXJCIDBA0jJBQEIjBbIQwBFAkFRBALTxoPGA8sFgUEEBMNBQ4PCBIZDAcOCQQBBAEEBQglFiYvDDYNAAsEDDQwW48BHRQYTyZGLDIOOxI6BgkOSwFAEAEUHRAvBCQ2FQcAABczSREJDyMJGgYUCggMCQYGBggCAgoIEBwcFBAICAAFBQEDAwMEAAkDAQABCxsjHRUFAggHGhgCAQUDHCocGAQDCx8fDwUGAA4WIAoPDBIPDSUdAhYuHgsRDwcOJTEjEQUMDgYACQADEgIFCwkOCAIbBAAQGA0WARsRIywUBRkSEgMfBxQLCDwkTx8sCAEbEj4IDzckBzQdDgsSAA8TAgEGAgglIAMKCQIECAMBBgEEGx8sFwQoHBMGBQtYDAR1YQgcNiURKAo9BDIOLhwGPw9IDg0ZIxAcRBUhCBAECRwiGyE5KxsZDggJAgYAEhgEBQIIAAEBAwUADAgAAAQFBQsFDAogIhYCByMZGQkLBQIUFAYNCQYKChIcEAIAAR81GQUIBAIUJAUPCQwGECgMCgAEHQAEDSMlFRMMDg0VAQgGBAoUHgASFgATAQYBCw8xCwoSDh4iDj9TChoPCgoKBjEWCQMBBGI/AgcSARkHIAwgAAQFIB0LGhUPCAkiDg0GChUMCAEBBwgEAgMBCA8lJRIQBQcmMgcNGxZMLgV3cVQCMyIRNRYIFwgWHjwiEQkCCRQMDxoIHAETHAMNAxgHEQwiCyEtNRMUIBABCQMNBwsJEQ8HAQYEBgABBwABBAIKFAgCBh4iGhgUDQAABxERDQkFBgISFgQGCBs5IwkGAhYcGg4ADRMHBQcJAyIsEh8ADxkDEw8NAwUODiAgHBALDQMLBAEODjAiFw8LAxkbJwAmHAgNHSwtPS8AOjFIJw8BDQEeBkw/AAoCAS1EBgoSBw4XCQUIAR0GNBEKBQIAEBEICQgAAQQABA8SAl0wCw8FGgpEBREVC1g0CR9fRxUoDxsQAhkEBh4dGDIgCBgBFh4RKxMeODIXNwEUEQkIChYMEAkjIysTAQ0JBAQBAQMAAgEBAwAFAgIHAggMFA4CAggMAwUEBgYGCwMCAQMJABIcIg4BDwsbGwkFARwoJCISAS0VCQkADgQDEQkFDxEXCw0MDgMCDAwYEggaAggPGQYcBgEAKAUCEAEdBSsJIBwVKSUYMgkZOTUMAhcyBEcGHBcCXisSCRAeKSoACggQExcSARkRDCACGwACBAAoKRAHCQwABgMBCSIqUR0hDgkeBgg4BQQGAAg4Axt7NygxExIQBgEWMxAiBgUuTjgRIhM7IxJIATcOKgYjBx4KCQ4PFQIbHw0NAxIMCAILFQUIBgcVFwUJBhoiFhIGAAoECR8bGwsCEhYGAxIIBxYaGAEBAwsHHx0BBhwwGBQGAgUAGgcbCxEPBhAFERUZGQcBDCQYIgAPDAYVCw0YGAMNEhASDxUlFBYBHQkRCz4oHysBDRQCF0IKMQ0dKxoLHQYFAgkIBiIAEg4KCywRDiMGAggjAhcWKgsnCxwFABJNNBUAHAAHBAUICiodCRsrEg8OAxpAAgYYCQgKEhFJawApCh4IAA0MKAQpKA8WRlYHAQwVLS0GMCQOFwcBBhITJR8KBQYDFwQSBxUPBQMAAwsFCRMCHiwoFgQGCxUXHRcTDQMKCgoFCiQkFhgcAAgFBAAFFS8CDhIYCggACQMBCBIGAAETBQAEAwIbKRUJChQsHBYfFQYRDwoADhAJBy4UBwMBAQMNGyUbEB8WZBQAKyEEPikMCiEZDEQZJyk4MAMtA4MBVhcIDAYJCAkaCQ4pGgIBExIaDw8JAxMUCAQJPwkPLgcMJgoEBhAcCw0NKQYSFjURJiAjDFYSJywiK08XBwkAFhstAxEcAxULGCo6JiknIwsKJkwYDg0KCR0PCw4DGBQGHzslCwkDCwAEBgAFCCIeBgEXDwUNCwEFBwMEAgoMAAsDCAoOAAMEDAUACgYQIjIUEhQYEg0PBQcJBQcBCggCAAANDSEbBg4KBQIHEwcgHgQVBwgABQUaGgADCA4KAxUpFwQEJxNkCAwMCB0RJQk2ORURUhAbGwAsAzc8MxRNAiIHBxUoAgkFGBEhRg0VJB0EGQwQAx0JGEJTJhh5JgsiFAYGIiolBgIMFzUSCBABQwwUAjgGJhYJGEcWSgkEDz1pLQYfAwkAAxYEAQMkLh4iLQ0AIiIWBAAEBhIEDQcHAxMDAQIBEQsPDQUHCQsNDwEACQMAAwAIBgUGBAUBBgYCAwcBDAoACAIDAQIKGBoaBBcNBAEAAQUADBgSEhQMBAMHDQQEDxkHAwkCDAwEAigMGwgWCQUKGQcKDAMnIRMBGQQFPCIpG0oOFSAfEyMFJAMoChkZFgMSDwoYHRkzHgcDBxccAxwnHg1GHEcBARcADgASEgMhHjgjBAFrCQAyFgAeFg8PFAoNCEkNNiAOJSEDTjIfGAsTDUs2ThIpGjdLLwYLIw8UBwYaFiQDDRUAERMMChgqDiAiEA8BCgESCAkCAwAQBgIBBwkHFxkTEQsNAwQEAQcBBgQDAwgEAQMFCQEDAwIGAQUBBQULAwUADAIEDgQDAQsDBg4MCgADBAEeGAYDBgoUABcNEA4UAA8JEg4UKS8MKgsdNRMdCRQIAChmKj9bB0geTCsrNQQDKhAFCgMKAgsMAhUHCj8TDgUCCQISBhwlHhIUAk8WEwNaEBMFDgoHDhYSFBcIhwEGPg4DHgsACAofEjI3Vx0RGhYTMnACDTQpGycnAi5CCQsePAMjFUFjESBELDkZBB0hBAAUFgsTAggYHi4YEiAGAAIDBQwOAA0VFwcABQcAAgEGCgoABQMCBA4CAQcBBAkJAgAEDgILAwcJBw8RGREHAQQECgEHBQAAAgABCQUHCwwUFh4mGBYKAAITHwoSEQMACwMRDQogFRYpBwYEGBcbJDAiESg3ExUkDhALIyMHSAwrJQBKDAgUDyMRFBJrAAQILQQqFBEoABYYDCZTASoxEgoFDwYABxAPGCoUD1sSACYDAQwIExEUDRwDXRsjBzIkRjATDh8iHS8BDRwBIB0EHhwCCwBHGxYdAwgJFwkOLgQLCRMGBgUJFRABABQSAQ4QBAcGDAoMCAMQDgIIBAEDCwcDAgIECBQKCREXCQICBBAIDBAGAAADBwICAQEHExcTAAwBDREXEQECAQQOAAMKECIoEAMKBgIAExMHARQJFwsJIA0LJzMCIB4PBzA+BUUgJiQZNRYJHxUqQgESLyMCNAMNEAgNFQYSHyEZBRg1HBQEEwUsHCNQQGEcHnUCCgUCBQEICQEEOhcofSoUASwsMQkIDkE2DgUWCBF5A0pVBWYiChMCNxAgHBgIJS0OECkYOBNHTQoKCwE2JgUfGxkDIhoECgcVHwEeBg8DAwAFBQEECgwOGBIOCAMEAAUCCA4DCwkFBhIOAAIABwMGBAYIBgwUAgAEBQEKBgAHBwsNBwADDwcNFQkBCwsNBwIBCQgCFwQaDgEFAiYuGgUhDUIECzc9ESYACxE4Ph4TLykuSjcDJFcbJIgBCTEXBi8kIi8tGx4RDGQ1FAhTAAADABAJBAVgMwEoAA4pZkkKCQYGAAILBgUCAgAiJ0MCPAg+EQkHGgtLXBgBCxozTzMLQARCFgNAI3EGOgwAGiMLBwoeCxYAMS8BEhIHCwEJBw4qESsJBAENAg4DBQEWAg8NAQYEBgwOAAcDBg4GAgMDBBAYEggBCQMKDhIQFAQVGw8PERUPDBIIAAQBAQQWFA4ADxMJDhQaGAYHDQ8VHR8fFxcFGAgABAIGBAEMAwMCBhAWFhoCLh0bG0AaIwsAAjUDOiQFMzM2ai1BRh9ZACoVGSsbNiBIFw8cVBuHAQ0cBiEKBzgQJBsXGDBJAEoIAAMDAgAIBQgHBgEBTJsBKAEQFBQMCQIYJwMOJgUYHkeTATomGQBgGg4OFWcnNEIgAUEwIAkREhwhGw8vLwcOFgoDDB8RBREjATAaABEIHAEFCQACAwMEAgMDAgoQBAEAAAEDCwsLAgAFAgoMFAoECAoDExkVAwADAwAMDAoMDAYKDhQSEhgKAQQGCAMNDQ0IEhEfBxAaAQEFAQ8dGRUBBgQKCQIOICgdKQNEPAAiOxEXDUsONCoKACwjS0YDU1kkFCITFREQBQ8HBAYqSBJfBgkXIzpILRgkDxdGHT+UAQwLCAIDBQYECAcCAQY0JUMTGTI4BAkEFAYhIhIMGywQF1kXEAg2SgURIhFzCyAUEAwROAQkFUUECg4yHVUvCQwBIxMCCAIEFBgQCQcTEQkIEgIBAggEAwEDAgEDBQcABAIFBQIKBgEAAQEABwACAAcDAAQMAgwCDQIKDgwBBQECBQASHhQcGggDCwkDABgIEw0HAgEDHAENHwAABBIOEREYAgsBEzEHKEAGBEonOzNCLDdhDVwoFgJDEhMfOSoJAwQGCxEhBBQhNiEFDBhINxsMGBgqBjUUIg8OBR8UAAoNBAYQEwQLFgkQAxIGIy0HEygQKgcCAg0LEjYOBBAaFaEBEhoLDBBIBhoBKQ0MJh4JBxRFMxYIEQIBEAgFJRMiHgcHDggOBAcCBA0RBRwSDBIAAgcJBRMJDwkLBwABAQ8LAgIFDw0BCQsAAAMFBwYKDBogHggOGhIKAwUDBAMFCAQHDQUPGRsdDQoqKhIQBQgOBxEZMx0NBA8IHgwSKhgvDQELAggqNAULDS05EUIwDiUUAxksKjULBycJTB0hNxocHx0NCxIHBSInGmYgCA8CDj0MDSQZAw4WBD8kBAABAAIFEAACAwkEBCAaEzUDGQQCJA4FHBA5BAgQHjwVESNpIxEaPggSDEImBxFBCC4FZw0SHCY2MzEeTiYGCRcbEw8IDAsFEBQCAQcXFQYWBhAEAgMADAUDCQUOFhABBQgCCQ8PDxMHCxsZCwkDARIgFAMTFxEDAQAICAwKDggLCQcFAQMNDQIIFgoBBh0FIigWCS8hCwQMJCYABQcKIxcJIh4iKBYDBgRFVQlOPgAtRiUFE30LXAAXKjgBH1ESHSwYFUUWLQ5OQBICCRViFDFvFhMcDSoXBCgdFB8GBQQEBQYAAwECAgYCEEY/LGkJEgcdLhIwHBM1HwkyIBw3VjV5DzJAOBUPDwYQHBgbLyEYDEACFzMAMgElBjYQGyMHAAUOJA4FBQYBDw8VDwgKAAgWFgYHBA8LDRMJCA4mGA4BBwUKCBERAQwGCAUfKy8jDwAUDAEHCQMJDQ0DBRAAAQACCgcKEhQIAAMPBA8VDBQBDAYHCBocAQoKACsTAigBGQ0AHQ46Ji8VVjAHIzU5Gh8RDjEOSAcPAxAkDQ8hGS4eLS80dgAMGQIBCgcLPRoIMwMJKD4DJ1wOZQYBAAECBQYIBQEKBwIGKiYZBCkhAQkLCBsbFhAQAAMsFiAOCgMrA1sNDBwkLwIUKQ8DJigGAgoPDC4VHB4FKwcCFggBEScTChQMBwkEEgYNOR0JBggGDh4WHhQMAAsRAxERCQ4cHhAFAAIBAQ4GAxAMAxEdGx8TCwcNGw0HBQsACQIAAwADFhAEAAsXEwIUIhIHFQIUGC4oFAYJGyErDRIgBQsIABEVBQMsUhgOCxVDKycRCDJFNCFMXhIfFxcKKRIvFxYcUBwZDQEyAwURJxMPBjI8dwMvEAsRjgENEwIAAgQDBwYBAgAIAAcGBUoBEwgHBgsdFiQnCgkLAxYlLzoUFB0ABSJLFAILHQsOAD0cFxUuKiAsPgoCHwsBHg4YAQMIERMnHwQBAAYECB4OCgkdGQsBCx8NBBQaIBYSCg4GAAMPExMDChoOARMZCQsFAQIQCAUIEAoICgoGCQcAARMNCxcTBAsTEQUKAgELAwYPABoSJgYLFTEZCwMSFioMAw4SIRUKDxQLCl4RWScNNjhDDBAibQgYBDghBxAgAw0WFwMgHBYACwcGAiwDZRlaJRIMEkk1BQ4KLDM4AgYDAwgIBQMBBAIBChEJBCIgHjswKQsIAQoJGBEKF2EACi4VbipHOy4vIwwmSQswA0cFPjIWGhgbNQsfHiIRBRwWGhweDggPGSUZBAAAAAwKAg4AAwACBAUBAwALDQsLAgELFw0FBQQQDAgGCBAYHAoHBREPDgAIFhwMBgECAwMDAQ0LBhoOFBAFHysHAAYMAhgOJxslHx8NICoWEAQMBAUJCisbHwQBDQEAEwcwKRAbBRISNRhWTTEANBAqRxQoGwAEJkIRLgQHExEUFTkICDUuJggiCmkRESYVIVAEBQgBAAABAwwHCwAVCAIMFzILPDs+Hi9HByYEDQMxHQIcCQQ+BT0VOgMnCyIhCxASIlABHws5FQgFDzYCIR0TAyIgEhQkAwcVDiIQGhoLEQgIBAMFAQMBAgIBCQcPGRUbDwkABwsCBgEJAQIKGBQKFB4GAA4FAxklIQ0BEBwgGBQaEAwGBQUHAQIIGAgLDxMDAw0KFA4GCR0ZAxgYEyMXEwUnBRYgBxQkNT8mAB5uBQcPCYsBNxgwBBEDKUIfVj8OUhYcGAAPCAEHHQIWYQEFEAAMHhYWFw5fH3yRAXArAggEBwMPCQsFHggTHw4UBCsiFxAHIBsvDDQyLycVMDsNUElUJQcIOgE7GQtGcqcBKV4yVQkoCgIRHRgBBx8RHEQoCgETJzMJMDAQAhEEBgoUBwcLBxcXBBoQAhEhFwkHBQEBBAAKEhgQDhoYFAgHCwMBAgweHA4DCAQFAxUZFxMTEQIaGAYPIxkLAAIQFCAIAw8lBRQGDAwcEgcXHyUXHREMIBoTGRgQIhU3HgsNMhIECwoHRhsSHSBJNzUWBBhCchcOFicIGkcCGAoITREMDjUqJAscLktQUT1BFh4MFwYCAwcPHwIPAyoGCg0HERgKCAkBBxcEAiwjCSITEygIPQ5EVxFQNE8FCyYgPTwlDxNMMAZVDQgNBhIMHiICESM1JxkBHjQMCyMbDhwgFgsbDwQEBAoBCQEEBg4KAQMFBQQIEBweEA4IFw8JCQ0PCQUGFhIGBgAPDQAKGBQGBAcREQkFBQkLBxURBAUDCQAOCioWBgYBEx0AFAIXBBYKHwkWAwAGHBUPERINCygWEgEcKzIuLBIUBA8SKU0PNXALHxoBJB0ZFwoeEVUnLAEoESE8JD0UahkMMTFSGj8HERMFBgRAARUvERASAjMQPh8DChQbGSAcLx8bHi8LCkIPUlMTPmRxOxNiPl0ZED5ODhkLZykaAlhEFBEtJR0lHQoADhwUER0PBhowDhMpHwUICAwcEgwICAcHDQ8LCQIODAQEBQ0REREEAAEABAoKDAIHDQUIEh4iFAYDCw8nIQUIBgoGDQgAChQaFgwKDgIDCwcFAx0dFQIYGhsNHgwHERsMAgUQFBEKGwcZNBoHGxsQESQmBS0DGgAGHRKEAREBZgE5DgUHGSMnEQkDGiMDDioSBQILFFwlF0NWNQcQFRYaE1QbEU5PNycOJxwCGDEESBE7ChYVCR4jAwUbTBYPF018GHcJCBQSSQgMSDQZARIXBxUSah5ZLT8NDBwOJBgKDAQXBBABCg0zJR8EEjAmHBgIAw0dMR8RAwMKIiQkKCAWAg0JAwIAAAsLAQUJCwkDDAgCBxkdDwsJBwEWBBcPAwkLCggiLiAQCgYJAwgFBSMxKwMiBAYRJT4iCwcQBy8XIg4ZKDQzBw1EEBs7KBgKPUMRRiULGwYwjAFiTx0qLhcIeQUQBCsVKB4bAiQ3BEYIQwoAEggeJF83ECgyABsQAkVWJikWNQw9CAAWCS1EMQUVLAIeHmcmNTI1ZDMjFUgUZREPEIABFz0dTg4LJRMbBxNwOB1tDRhQOBAgOg4ZIRkAFgQVBQ8EFBAQBwMRDQsHAQ8NEQMDDQ8IJB4YBgcDCQcNDw8RBQMGCAQIDAwIAhUVGRcTCw8FAgYIABAkDAEEFCQkARslIxkNAQ4WKhYMARsbJRoeCjAWAA8BAgUCGyUWBQ87GT40Cxs7GBMePh4tTyEuClxOVB5JLSIgfVsIJAcbAyoNGSgJBBIoGzACFjEVEgAyFgc9SEMaHk8wJBkXAABMFUUUIQsbF1AnBh8YHiAecxUBLCU+Dx8OCApZBhpqQDMEOAgDETEVJzkHSAAXJxhaJhgOCiMTCQ4cBiMdCw05BxYaCSMXCxAMAgMFCggOBgIUEAgIBBUfHR0RCRAOAAUNBQgGAQAFBwACBAICEhYWHgwDChAYIh4MBw0FBgIIBgYIBg0LFwsJIT8BFAMWHAUBCQAGIAoGDhsJPgopKQ4wJzdNKQMVRgIvKhBWM0qAATQXFTkARARtNT8bMgcFBxMCFToJHTwVQBIGCRQZFB4ADBcbEQcWBj5xPCY9BAAERAMrKB1DGQEIEQ0+HBVnABQkJgUQTwRwAGssSEIfCgw7NT5GNAIdBgMLBys1CCQpJRMOFAwpNyMcPAMpGQMWIAQhGQAcJBEZDQcPEwEQFhIQGBQNHQsEAAgSHAgECg4MEgYBAQ0HCQsHCA4eHhQSAgEBCwsDAQMGDAAZHRELAAwECwEPAgIbGwgLCzQyEg4OCxMEBQ4EEhIMEyEFIBw1GQEGLR0HBRw0PlQcHAU1LTtBGwYRGQxgGEkTEB8bEgwHMyYQEA48DRQIAwUUH1AjGj8pBRYJHEsqFAEJDAsWDgEmCgJLASkVEgolKQ4eCBoDFwQwLks3dGgJLRwpHgwTQTUEOhADLhIJBhQvDiQRKSMhCyUbAAAfDBACABYHGQYYGgobAQ4EAAwSCgQOEgYDDQUKCgAGBgEFDhIQCAQFAAoKDAURDRENBQIABgMDAgAFBw0VGRMRFwsTDwEGBgwSAgcAEQMGEBo6HAIJCxMCGzkLBh4MMigOPhoZXxNqOiEIFyINBSIeFx0fGzMZFAoHFhIvXQNsBTEUDAshHRoPNiItNA0MMSYCIhQqA0NSZyANARACDW1AGhYDDgQOLhMWIRQGGUMQJQ0DBgQgDDcaQB9NHjw6WzEKKQoEUEYGJTVJAxgMDhokGkQlXRkqFg0jCQoNHREUNBoaFgEODh4iFgMFCQkNBQIGDgIRExEBDgUAAQEDBw0XExEAEBIKBgcLBQwYGgUHEx8fHR8TAQoKAwMFBA4SDAQHAQUHExUJDgcDAhY6PgglHQ0XBQ8aNigaEAQVBhUpBgEwUhsFIigDGwUKLWMLEzEVBjIZJkYJEigLgwETSgIbBDY7NCYSPhkVFj0rIBYHDQQPGG49KQcNFg8IXHNvDBYqCywKNg0AAQoOHAknDiUxCCQHNwBUUw+AAT4GTSEQJwgSDzUjABoEPjAcAxMLBBhBKzlECE8hASA+SBwMDgweEgUbGwcCCgwSAQcACgIFBQUKDAoIARUFAAgDAQUABQcHFQ8dJTEVDQcGAwYSERMLCQAQBgMECgwEAQUJCAgMEAwIAhAUDgoWDAwYFAIIBg4ACAEJIRsTEgsZAAkTNQFaLD09HQEHOgUeKTcJERQ6FQUTBBcWNiUeXCBTIxgBGxQuOg4UCwFOOUUhAgkwDkMYEyYKDicoBgAEKlBfOzsPJBksQAoIDhw1IhonDBQQSzUNJg43QD4nTSEFDxEsJAAaQEYKAgEtFR8AJAMjJR0DNkk1HjBKLhYGCBMFBwMHFCIKCxkbSzEXEQACAgQKEgAQDAABDBAJFx8TEAYAAxcXDQAGCgQKFgkLDQMQBAoSCgQMDAEACBAcCAUDFhwYEAoIBQcECA8ECAYBDwUIGx8NAhwWHTcnBRMGFhQHGzkLPk4IKysvAQ0kBAIBISIwACUcCh8HBwEFLEIkMScqI04NDgMFIDQASS8LGg4mAHciHgw8MwoADgoBHCYTC2kOACoXGw6AATYATRAVKzQNBB5BGRQTHw0TBwIJACIuFxgAGQUEGh8hFw0EDSAmNxcGMjpMAggLCg4EBAkpJRMGDwIMBA8hAwAVCAoWEggHJQkDFxMFAgkXDwwQDQEGAhAQAQgaJh4SCgABBwIOIBIIDAECAAUNAQgMGBIBGy8jBwgOEgwEDhIAAR0/HwcUFg03GwomEiMPFAgbBDxCACdVKxZWSBoUFUkxBgwLBRsYIBECAwoEFyUJESY4IA4nGA4MBQUHFggETDdlBgkdJTA8CiIsSQkSBQEOCVIaEzFbDQwJJCgNCFIHSUwbER4YLyEIEjQxXRgUHCo2BlELTzUjFSQdJDAaNBIPQVEHUlQuLAU0BC8xP0MrBgwgBA0CDhYOAxcLAwQBAgcLGRUNDxEWJgwLAxweFAIEBBAWHBoQBAsFAAoCGAIDAAQNCwIUIBQQCgEbJRMBCAMFCgIXFxcLAQILAAoNDx8TEAIEBgwXFwEkKik5DjIUDxQaAgUnMwMPFwMeRhwGDjRAD2k3AwMFNQ9CGBoJOQ0ONkAICRQVDQ4cJy8wCA1LAA0OHBc2HA4fIRAABAsMEw4qCQYlNxEyHx0oDkA0MxgjIAEFFCEdAjgTJR4HLgYIEggNNhM7PRlALgMnU1MPRHA4BwwbK0srHwkAMiYwJAALCQUVKSUKKggPCg0ZEwIYHiQgKCASDAIJDwIODg8nHQ0RAQgSHA4QDgYDAgMXBQgGESEZDQESEhISCRsNDA4OCAAHFRsdFw8DGREAKAINAggKBQUWDBIkECcjLyELBSZGIBo7WwceGggABRwHGQIWSgwCGwQFJzMUFBQIJVY6CRlFBjYQBRcIHBkNFxMZEg4ZKAsCAQUjAQULEgsXIAo6DA0AQ0MFTBUXMDwHGRQRKg4JJQoHGg8NJk8dIxBCOlwXCwgvH0kNLgQjHUZEAhU9RzcjIChIMiYGAx0JAg81Lx8MCiUXECJARDIaCAIJAQADBwQKBgwQBQ8JECAMAQYNJysfAAgBCQcCChAJAAQOAQ8ZHx0VAQwMBAUCDAEBCQsAAw8NAAgYBBULJiQECwYTEwkPAR5OGgMdWS8LBQ8eGDQfESASJAQREQgACwoRBhQKEQgiJFkrFjIkLB0kJCUQEAIHFkEnBBAFGkMMGgcKBA0fEk9pIAg7DRwBDBI8Tg4+SxtbBhQKAlogMwEJAAoWAAI1BAMKLFVAMBs1Oy8aKGgiBBEdRTEqJBI9VQtAQjYKCQMCAxtLIwsLCRIEDxUMPDAiJAIBBAoIBAgFFyspIxUBBAYOEhQMAQIEBQEQDgQVJRsPBQMGEhAEBw8HBw0GEBIMBAgSFAINCREPAwAECgoBLSMCIiYsCAsEAy4JUykEBisWMi48Ez8rAQ4MChoXBQ4VDBwFAAEDFAorCwYRCgoschs1LT4mFx4HGFEUci1dPwweEhRHYgc5TidVMBJxLDE5FRwIAgIVShQMEgxuPRktGSsMCiQyFgcVKh4LERkBFiU2AG8bDRkLHiwUEzwSWTkIGDAZWQ5MUgkIHBYIHTUPMwIAFSELBC5SPjQOBgoBGRsbKS8vKRcKGiYoJBoADxETHx0HEQ0BAAgKCAgODhIWGgwJISUTBQMHEhQIEA4EBAkTDQIMFBwUGAoGBxEHLRENAgMNBA0ACyoCFycjHi4MEBw2HAwTNykRGA4hCQEOEh4NGyUZFjg8HScXFQwNECJuDAg+VxsQAx4KGS0MGRQPMiErZARhBUAbDUoGkgECNwwuL3kjHiEDBR86YgUEEQYCFBgHDQIKDwABCB8oBwkBESVDAx4uFg4RBxUzA0MOiAFCEhoRCwQDQWEpEgsRCyokAhsLLEw0DgUpFyEzGQ0PBwgUODIoAgcdISEnEQEFAxYeFiYiIigKAQMNCwACDx0dIQMDGxEaODAQBRsvKyEJEhQIDRMPAhYkIAwXDRISHyUTCycRGBoEJgwACgMNEhAWKCYPACQMGAoKK001JQwMEBQJLFZQRS8FIBMZNwdwDyZBE0AJCwtHDw0MCw4DXgIvJggmYS4XAQoQaUoWFCozGREUV0sJFhY/LlAxBCUgLAUIABc4QiURGBQWAwsbExgNEQEWCT8vDQYUIy6OARoMEx0JCUlJKx4JMQkaGQQkMFIwA0VJLxsLBwgkMjgkEA4BHyMtFwQQBgwiDAoUEAgBCAIFDx8XCxcPAQECCgwFAgoACAgECRsNDw8UIBoWBg8LAA0JDxcPDhgeGAcRBwszD0I8CAYDCwUXGQsaFAgNES5CIw8GCyUJKhwSDAkPAQtIJCdNJyxIOgJZKRgABicRGjBaMQMNVwEXHi4oDC8SGRZmD6kBIAklBjQOCCwnJBgnBDIFkQElABglAiQNBSArAAYUDAsWUBklNkggE1cYEg0NET8tEDoUJ1VMgAEhACUnPQ8ACQwSIRgsPig2KhIMEQ4EAQkRERMAAhkvLxUBDwkKICgeBgQUCgAWCgsHEQkPGx0XExcXAhASFBoSChwEFQEKBSE/KwsYNi4aDg8pGREEHgspBQIZDxMHKAESKCoSLRsOGBYNDwcOFAMbBAgPFwhEGg4KKBARFRIyDSsfACQALQ0oMhZXHyohEAkQCiYjSwKkASArjQEMGhMYGiEEDRAYJBx5HlEfBpYBAgYGAQgWDCQYISY9UyceGQEAKAAjMQcUJBItEQgkFBMKIw4cAQUjAg0qHgYFQSh0CBdbVQwZAx0aQlxWVAUNDwwRFx0VDQQuLhYBCgAFCB8NBQMLARcfCQUACAEEAQUEDAcLBw0PDRUGBgYBCwkBCQAOGDIcDxEZAzIXDTERDREZDQYSFAALFiYfKwsDLCAHASYMBw8CDAABCA4BBgYPBBwEBwsVJwwGDhYUFBYgHjMRCQtGKScaEAkbJwQuEQoOAg8NHQAGAQRuOxEACBIcHScIFAQODyoNNyseKx8HDAQIAiosGi0MOk0SZSEFBxAOIwMCASkaERUUTggOLAkzDxEBGh0NLCIZTz+EAYYBFzVvDxsdbFpaNhUlBU0DBAYfJSsFCggIBBEHFgoEBBg2FAAVBAgYJBICCRcXDw0hKycXDwMSIhgaBwMBCw0PCwwEAgkbDQ4YJAMpEBsBISMHEBQSFA4UGAgXDRAEBBEJDiwUAAMFBQcRBhwiCykVBRAIFxMVCxQUFA4KCiYMDgQJDgceIxwRHR8ADRUJCjg0SxEOIAMLAAkMKCEKBygEEwkDDQUyEQkGSncOCAczAhELIgESbhkQDzsoBwBxDRwUBj0DBAEaMQxqFA8LExsYFQ8RDgsOCQ0nIFpWETtxNxwfhAFiHBknFwAXMR0pFxMAGBwcEAkNDQwUDhAUEAEBEB4eDgADFR0ZFQ8PFQkYGgQLERsZCxIeLi4AFQkNBxsbIyEDHBACDhQYFhYIBwkRFRECAgMEAggoMA8bEQQOAgICEBwUEgMIGx8JHBIhFQ8LCwULCCYDGCIBAy8DCgcwLjoCIj9JCwwbARoGCwgDChIFDwkBGjIFIxMIEgYIKw4CJY4BWzsfYhJNBwMQP2MVNhk0DCQiFlIhESoPFTcVHTUMCVgaDQAUHw0HAw4KJS4vIwUIJlgBF0FHHScdPkBKbg9FQy0bDQo2KCYeAwgLEwwBCQoWEAoBCRElIxcFBwkFCwUABAgODgMLEQ0HBig6FwIrHQUHFQMMDgIKCQsBEhwQBhYUCAQCAgYIAgcTDQsRDwYFAA4IARQRBhIUDgIKBgkHBQQLDQ0BDBwcEzcjCwEsGgkOAC8ZAxYUBgoNBxYcFQQYFwkgFAcCBRUMLDsNFQomDCQYMx8YHhMJCicENCAGIS43BxMeGxgwOQwFDicCACAsFmhCU0gQaw4pJR1GPQUQGAsDBAQCBUktDDgJKyhgBQcrIXwwFQ4pTzMLAiIiIhgIEhMIIhANDwAMAAMQBhUtRy0lEwUYJh4WAgYGDRcjLwMCEAoAAhAQCRE2AyAQJzsdIwImNBgIBggEBAQGAgAPCwMJDwMEBgwNDwAIAgMTDwMGEkQoDgkDAxMNBwsFCBAaBxMPAQMKCxkaIAMHAQkbBgsIBg8ADxQACA4LFQMcAQYQDAwIE0Q0NwEmOy0eGwoWZkVjIAEWGUAAFyo3WTBGDQkMDzY="),a=new Float32Array(i.length*e.length);for(let l=0,h=0;l<a.length;l++){let d=o.charCodeAt(h++);d&128&&(d=(d&127)+(o.charCodeAt(h++)<<7));let u=i.length;a[l]=(d>>1^-(d&1))+(l%u?a[l-1]:0)+(l>=u?a[l-u]:0)-(l>=u&&l%u?a[l-u-1]:0)}let A=[-52.50966,-51.88403,-51.8409,-52.35447,-52.82414,-53.02376,-53.04866,-52.98293,-52.25045,-52.24453,-52.92424,-53.2963,-53.12525,-52.38164,-51.84757,-51.4602,-50.51499,-49.64806,-49.86994,-50.78842,-51.41918,-51.40919,-50.2129,-48.80428,-48.07649,-47.54537,-47.47964,-47.41392,-46.93448,-46.12332,-46.58188,-47.15102,-46.70902,-45.60764,-44.79648,-44.37315,-44.93786,-45.33897,-45.67094,-45.99036,-45.92463,-45.85891,-45.77612,-45.53795,-45.38915,-44.82812,-44.01696,-43.38789,-42.86558,-42.72813,-44.06814,-45.29836,-45.57012,-44.24583,-44.09993,-43.82678,-44.28397,-44.42829,-44.52871,-44.45404,-43.50001,-51.54452,-41.63909,-49.88995,-39.97248,-48.32551,-38.46746,-46.9686,-36.74368,-45.83078,-35.49475,-45.40283,-34.81485,-44.97487,-34.06662,-44.54691,-33.28989,-44.11895,-32.89981,-43.68059,-33.07538,-42.94046,-32.64555,-42.20033,-31.90542,-41.46021,-30.92854,-40.72008,-29.87966,-40.2684,-29.11581,-39.84044,-28.09578,-39.41248,-27.25379,-38.45883,-26.29887,-37.15222,-25.31683,-36.33463,-24.58056,-35.84861,-23.8573,-35.64937,-23.34589,-35.3134,-22.86838,-34.88544,-22.15851,-34.41177,-21.23644,-33.95735,-20.3614,-33.30147,-19.92313,-32.49109,-19.59951,-31.62581,-19.00257,-30.96271,-18.26244,-30.53475,-17.40458,-29.9634,-16.53366,-29.22328,-15.79353,-28.48315,-15.08184,-27.74302,-14.38545,-27.08757,-13.62074,-26.45591,-12.83303,-25.68701,-12.16435,-25.34271,-11.6013,-25.21002,-10.86117,-24.90577,-10.13604,-24.15257,-9.45309,-23.26543,-8.75135,-21.99376,-8.19882,-20.94345,-7.36982,-20.51549,-7.20616,-20.0756,-6.43524,-19.40573,-5.07764,-18.73585,-4.02535,-17.9961,-3.59406,-17.02196,-3.09814,-16.26732,-2.37253,-15.74798,-1.6324,-15.24977,-.6159,-14.75156,.37611,-13.85145,1.67582,-13.31452,2.53873,-12.83204,2.9821,-12.25791,3.21129,-12.00729,3.97151,-11.45821,4.88318,-10.50997,5.99269,-9.45768,7.1069,-8.59643,8.05414,-7.67379,8.71118,-6.6215,9.34422,-5.69742,10.21256,-4.64383,11.10831,-3.49801,12.06708,-2.59287,13.12668,-1.81204,14.10872,-1.09955,15.09076,-.4925,15.98426,.00571,16.8539,.50392,17.95458,1.05088,18.89826,1.65867,19.66629,2.1421,20.79018,2.81198,22.0569,3.50639,22.92527,4.30642,23.71495,5.04655,24.40168,5.78668,25.2634,6.5472,26.62328,7.58111,27.90562,8.15065,28.88434,8.82053,29.55421,9.93553,30.12436,11.22219,31.15537,12.00184,32.14242,12.52392,33.46915,13.17216,34.56078,13.90152,35.87738,14.83985,37.04363,15.68594,37.61606,16.4426,37.85904,17.41289,38.86217,18.58438,41.58917,19.9626,44.62828,21.5229,47.78825,22.91506,51.74041,24.53688,55.55109,26.53696,59.23012,28.67481,62.80455,30.60496,30.1608,30.12219,30.03639,30.83817,31.3556,30.86438,30.75008,29.69172,30.97367,32.50906,33.78131,35.24921,36.7171,38.27472,40.39027,42.58618,43.3322,42.99676,43.47467,44.25618,44.28904,44.07637,44.27227,44.39558,44.8242,44.85013,45.47037,46.94761,49.0999,51.11629,52.92638,54.06003,55.74356,57.69602,59.29603,60.72851,61.42511,63.06155,65.47791,68.39018,68.67854,67.85925,67.78308,66.79912,66.16615,67.32357,69.19734,70.05621,69.6045,69.54406,69.78715,69.48611,69.85802,70.22829,69.63974,68.92665,67.61632,66.44623,65.98662,66.41118],c=0;for(let l=s;l<=r;l++)for(let h=t;h<=n;h++)(h===t||h===n||l===s||l===r)&&(a[l*i.length+h]=A[c++]);return{x:i,z:e,h:a,west:t,east:n,north:s,south:r}}function L2(){let i=13979103,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296-.5,t=512,n=new Float32Array(t*t);for(let o=8,a=.65;o<=t;o*=2,a*=.586){let A=Float32Array.from({length:o*o},e),c=o-1;for(let l=0;l<t;l++){let h=l*o/t,d=h|0,u=h-d,m=u*u*(3-2*u),g=d*o,f=(d+1&c)*o;for(let p=0;p<t;p++){let E=p*o/t,C=E|0,B=C+1&c,M=E-C,b=M*M*(3-2*M),T=A[g+C]*(1-b)+A[g+B]*b,L=A[f+C]*(1-b)+A[f+B]*b;n[l*t+p]+=a*(T+m*(L-T))}}}let s=new Uint8Array(new Uint8ClampedArray(n.map(o=>127.5+255*o))),r=new Fn(s,t,t,fs);return r.wrapS=r.wrapT=Cn,r.magFilter=Wt,r.minFilter=Ln,r.generateMipmaps=!0,r.needsUpdate=!0,r}var _d=`
uniform sampler2D pattern;
const vec3 lightDir=vec3(.72736,.34454,.59337);
float grain(vec2 q){return texture2D(pattern,q).r;}
float scatter(vec3 d){return clamp(dot(d,lightDir),0.,1.);}
vec3 air(vec3 d){
  float glow=pow(scatter(d),3.8);
  return mix(vec3(.820,.837,.826),vec3(1.,.829,.640),glow);
}
`,Id=`
  gl_FragColor=sRGBTransferEOTF(vec4(clamp(col,0.,1.),1.));
  #include <colorspace_fragment>
`;function N2(i){let e=new Pt({uniforms:i,side:sn,depthWrite:!1,depthFunc:ki,toneMapped:!1,fog:!1,vertexShader:`
    varying vec3 ray;
    void main(){
      ray=position;
      vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      gl_Position=p.xyww;
    }`,fragmentShader:_d+`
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
      `+Id+`
    }`}),t=new lt(new St(1,32,16),e);return t.name="\u671D\u971E \xB7 \u5929\u7A79",t.frustumCulled=!1,t.renderOrder=9e3,t}function G2(i){let{x:e,z:t,h:n,west:s,east:r,north:o,south:a}=yd(),A=e.length,c=t.length,l=new tt,h=new Float32Array(3*n.length),d=new Float32Array(n.length),u=new Uint16Array(6*((A-1)*(c-1)-(r-s)*(a-o))),m=0;for(let p=0;p<c;p++)for(let E=0;E<A;E++){let C=p*A+E;h[3*C]=e[E],h[3*C+1]=n[C],h[3*C+2]=t[p],!(E+1>=A||p+1>=c)&&(E>=s&&E<r&&p>=o&&p<a||(u[m++]=C,u[m++]=C+A,u[m++]=C+A+1,u[m++]=C,u[m++]=C+A+1,u[m++]=C+1))}for(let p=0;p<c;p++)for(let E=0;E<A;E++){let C=p*A+E,B=E,M=p,b=0;if(t[p]>-1050)for(let T=62;T<2060;T=T*1.15+26){let L=e[E]+.775*T,_=t[p]+.632*T;for(;B<A-1&&e[B+1]<L;)B++;for(;M<c-1&&t[M+1]<_;)M++;if(B>=A-1||M>=c-1)break;let w=(L-e[B])/(e[B+1]-e[B]),U=(_-t[M])/(t[M+1]-t[M]),X=B+M*A,N=(n[X]*(1-w)+n[X+1]*w)*(1-U)+(n[X+A]*(1-w)+n[X+A+1]*w)*U;b=Math.max(b,(N-n[C]-1)/T)}d[C]=1-Math.min(1,Math.max(0,(b-.301)/.109))}l.setAttribute("position",new ct(h,3)),l.setAttribute("sunlit",new ct(d,1)),l.setIndex(new ct(u,1)),l.computeVertexNormals();let g=new Pt({uniforms:i,toneMapped:!1,fog:!1,vertexShader:`
      attribute float sunlit;varying vec3 p,n;varying float lit;
      void main(){
        p=position;n=normal;lit=sunlit;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:_d+`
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
        `+Id+`
      }`}),f=new lt(l,g);return f.name="\u9A8A\u5C71\u5317\u9E93\u4E0E\u6E2D\u6CB3\u5E73\u539F \xB7 \u5730\u5F62",f.renderOrder=8900,f}function bd(i){let e={pattern:{value:L2()}},t=new xn;return t.name="\u4E34\u6F7C \xB7 \u6653\u8272",t.add(G2(e),N2(e)),i.add(t),t}function O2(){let i=173,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=512,n=new Uint8ClampedArray(t*t*4),s=new Float32Array(t*t),r=a=>a*a*(3-2*a);for(let a=8;a<=256;a*=2){let A=Float32Array.from({length:a*a},()=>e()-.5),c=118*(a/8)**-.31;for(let l=0;l<t;l++){let h=l*a/t,d=Math.floor(h),u=r(h-d),m=d*a,g=(d+1)%a*a;for(let f=0;f<t;f++){let p=f*a/t,E=Math.floor(p),C=(E+1)%a,B=r(p-E);s[l*t+f]+=c*((A[m+E]*(1-B)+A[m+C]*B)*(1-u)+(A[g+E]*(1-B)+A[g+C]*B)*u)}}}for(let a=0;a<s.length;a++)n[a*4]=128+s[a],n[a*4+1]=e()*255,n[a*4+2]=e()>.972?255:0,n[a*4+3]=128;for(let a=0;a<1900;a++){let A=e()*t|0,c=e()*t|0,l=1.2+e()**4*5,h=l*(.52+.48*e()),d=e()-.5;for(let u=-Math.ceil(h);u<=h;u++)for(let m=-Math.ceil(l);m<=l;m++){let g=((m+u*d)/l)**2+(u/h)**2+e()*.17;g<1&&(n[4*((u+c+t)%t*t+(A+t+m)%t)+3]=g<.62?250-100*g:46)}}let o=new Fn(new Uint8Array(n.buffer),t,t,vn);return o.wrapS=o.wrapT=Cn,o.magFilter=Wt,o.minFilter=Ln,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,o}var k2=`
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
`;function z2(i){let n=document.createElement("canvas");n.width=n.height=1024;let s=n.getContext("2d"),r=i.attributes.position.array;s.fillStyle=s.strokeStyle="white",s.lineWidth=.84;for(let c=0;c<r.length;c+=9){let l=r[c]>100,h=l?280:-288,d=l?-80:-525;if(r[c]<h||r[c]>h+320||Math.abs(r[c+2]-(l?0:-285))>80)continue;let u=r[c+1]-.006*r[c]-.021*r[c+2],m=r[c+4]-.006*r[c+3]-.021*r[c+5],g=r[c+7]-.006*r[c+6]-.021*r[c+8];if(!(Math.max(u,m,g)<.33||Math.min(u,m,g)>1.35)){s.beginPath();for(let f=c;f<c+9;f+=3)s.lineTo((r[f]-h)*3.2,(r[f+2]-d)*3.2);s.closePath(),s.fill(),s.stroke()}}let o=document.createElement("canvas");o.width=o.height=1024;let a=o.getContext("2d");a.fillRect(0,0,1024,1024);for(let[c,l]of[[5.5,.7],[.85,.82]])a.filter="blur("+c+"px)",a.globalAlpha=l,a.drawImage(n,0,0);let A=new pi(o);return A.flipY=!1,A}function Sd(i){let e=O2(),t=z2(i),n=new mi({vertexColors:!0,side:mt});return n.onBeforeCompile=s=>{s.uniforms.stipple={value:e},s.uniforms.occlusion={value:t};let r=`varying vec3 vPt; varying vec3 vFace;
`;s.vertexShader=r+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPt=position; vFace=normal;`),s.fragmentShader=r+`uniform sampler2D stipple,occlusion;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+k2).replace("#include <normal_fragment_maps>",`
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
      `)},n}function Qd(i,e,t,n){let s=new Un;s.background=new We(15062972),s.fog=new zi(14207926,46e-5),bd(s);let r=new Xn(14608895,12164484,1.44),o=new Sn(16769982,3.3);s.add(o,r,o.target),o.castShadow=!0;let a=o.shadow;a.mapSize.set(2048,2048),a.bias=-172e-6,a.normalBias=.063,Object.assign(a.camera,{left:-64,right:64,bottom:-64,top:64,near:1,far:310}),a.camera.updateProjectionMatrix();let A=Sd(i),c=[],l=new Map,h=[],[d,u]=t,m=Array.from({length:256},(re,ge)=>Math.round(dt.colorSpaceToWorking(new We(ge/255,0,0),Ut).r*255)),g=Md(s,n,i,m),f=i.attributes.position.array,p=u.filter(re=>re[6]);function E(re){let ge=new lt(re,A);return ge.receiveShadow=!0,ge.castShadow=!0,s.add(ge),ge}function C(re){let ge=new tt;for(let Ee of["position","normal","color"])ge.setAttribute(Ee,i.getAttribute(Ee));ge.setIndex(new ct(new Uint32Array(re),1));let $=new ni,ue=new j;for(let Ee=0;Ee<re.length;Ee++)$.expandByPoint(ue.fromArray(f,re[Ee]*3));return ge.boundingSphere=$.getBoundingSphere(new Vn),ge.boundingBox=$,E(ge)}let B=0;for(let[re,ge]of d){let $=B+ge*3;if(re==="\u6811\u6728"){g.add(B,$),B=$;continue}if(re==="\u5E95\u5EA7"){B=$;continue}let ue=p.findIndex(([Ee,Ce,we,W,P,[H,ce]])=>re===Ee&&Math.hypot(f[B*3]-H,f[B*3+2]+ce)<40);if(ue>=0){h[ue]=C(Array.from({length:ge*3},(Ee,Ce)=>B+Ce)),B=$;continue}for(let Ee=B;Ee<$;Ee+=3){let Ce=Ee*3,we=Math.floor(f[Ce]/130)*100+Math.floor(f[Ce+2]/130);(re==="DEM"||re.startsWith("\u95E8\u9053")||re==="\u9675\u56ED\u5730\u576A")&&(we=1e4);let W=l.get(we);W||(W=[],l.set(we,W)),W.push(Ee,Ee+1,Ee+2)}B=$}let M=[...l.values()].map(C);l.clear();let b=u.reduce((re,ge)=>re+ge[2],0),T=u.reduce((re,ge)=>re+ge[1],0),L=new Uint32Array(e,0,b*3),_=new Uint16Array(e,b*12,T*3),w=new Uint8Array(e,b*12+T*6),U=0,X=0;for(let[re,ge,$,ue,Ee,[Ce,we],W]of u){let P=new Float32Array($*9),H=new Uint8Array($*9);for(let Y=0;Y<$*3;Y++){let pe=(L[X*3+Y]+U)*3,S=Y*3,O=(X+Math.floor(Y/3))*3;P[S]=ue[0]+Ee[0]*_[pe],P[S+1]=ue[2]+Ee[2]*_[pe+2],P[S+2]=-ue[1]-Ee[1]*_[pe+1],H[S]=m[w[O]],H[S+1]=m[w[O+1]],H[S+2]=m[w[O+2]]}let ce=new tt;ce.setAttribute("position",new ct(P,3)),ce.setAttribute("color",new ct(H,3,!0)),ce.computeVertexNormals(),ce.computeBoundingSphere();let k=E(ce);U+=ge,X+=$,W&&c.push({ob:k,x:Ce,y:we,lo:h[c.length]})}let N=document.createElement("canvas");N.width=N.height=96;let F=N.getContext("2d"),J=F.createRadialGradient(48,48,0,48,48,48);J.addColorStop(0,"rgba(19,12,8,.8)"),J.addColorStop(.5,"rgba(19,12,8,.38)"),J.addColorStop(1,"rgba(19,12,8,0)"),F.fillStyle=J,F.fillRect(0,0,96,96);let te=new lt(new Xt(1.14,.86),new un({map:new pi(N),depthWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1}));te.rotation.x=-Math.PI/2,s.add(te);let ne=new j(114,54,93);function se(re,ge,$,ue){g.refresh(re,ge);for(let{ob:Ee,x:Ce,y:we,lo:W}of c)Ee.visible=(re-Ce)**2+(ge-we)**2<82**2,W&&(W.visible=!Ee.visible);o.target.position.set(Math.round(re*8)/8,$,Math.round(-ge*8)/8),o.position.copy(o.target.position).add(ne);for(let Ee of M){let Ce=Ee.geometry.boundingSphere.distanceToPoint(o.target.position);Ee.castShadow=Ce<150,Ee.visible=Ce<1210}te.position.set(re,$+.034,-ge)}return{scene:s,center:se}}var Et=i=>document.getElementById(i),{sin:ra,cos:xh,min:oa,max:qr,PI:Rd,hypot:Bh}=Math,wc=(i,e,t)=>oa(qr(i,e),t),vc=(i,e,t)=>i+(e-i)*t,sa=(i,e,t)=>i+Math.atan2(ra(e-i),xh(e-i))*t,Td=(i,e)=>Math.atan2(e[0]-i[0],e[1]-i[1]),Dd=i=>String(i).padStart(2,"0");function H2(i){let e=document.createElement("canvas");e.width=2161,e.height=4501;let t=e.getContext("2d"),n=t.createImageData(e.width,e.height),s=new Uint32Array(n.data.buffer);for(let a=0;a<s.length;a++){let A=i.grid[a];s[a]=A===255?3298606276:A>0?1430882464:0}t.putImageData(n,0,0);let r=Et("walkRadar").getContext("2d");function o(a,A,c){r.beginPath();for(let[l,h]of a)r.lineTo(l,h);r.lineWidth=c,r.strokeStyle=A,r.lineJoin="round",r.lineCap="round",r.stroke()}return(a,A,c)=>{let[l,h]=a;r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,340,340),r.save(),r.translate(170,170),r.scale(1.53,-1.53),r.translate(-l,-h),r.drawImage(e,-500,-830,1080.5,2250.5),r.setLineDash([3,5]),o(i.path,"#ffefbf9c",1.65),r.setLineDash([]),c.length&&o([a,...c],"#f5b964",3);for(let u of qt)r.fillStyle="#ffdf9e",r.beginPath(),r.arc(...u.at,5,0,2*Rd),r.fill();r.restore(),r.save(),r.translate(170,170),r.rotate(A);let d=r.createRadialGradient(0,0,5,0,0,126);d.addColorStop(0,"#fff6c890"),d.addColorStop(1,"#f8eebe00"),r.fillStyle=d,r.beginPath(),r.moveTo(0,0),r.arc(0,0,126,-2.25,-.89),r.fill(),r.fillStyle="#bd4523",r.strokeStyle="#fff7d8",r.lineWidth=3,r.beginPath(),r.moveTo(0,-23),r.lineTo(-14,15),r.lineTo(0,10),r.lineTo(14,15),r.closePath(),r.fill(),r.stroke(),r.restore(),r.fillStyle="#fff2d6",r.textAlign="center",r.font="bold 25px Georgia",r.fillText("N",170,35)}}function Ud({geometry:i,detail:e,parts:t,wood:n,grid:s,renderer:r,host:o,panorama:a,active:A}){let c=vd(s),{scene:l,center:h}=Qd(i,e,t,n),d=wd();l.add(d.root);let u=new Ft(55,1,.08,16e3),m=H2(c),g=new Set,f=[0,0],p=[...qt[0].at],E=-Rd/2,C=E,B=.028,M=5.3,b=M,T=c.height(...p),L=0,_=0,w=!1,U=!1,X=[],N=-1,F=null,J=0,te,ne="",se=1,re=-1,ge=0,$=null,ue=null,Ee=()=>A()&&!Et("sources").open;function Ce(D){clearTimeout(te),Et("walkNotice").hidden=!1,Et("walkNotice").textContent=D,te=setTimeout(()=>Et("walkNotice").hidden=!0,2100)}function we(){X=[],N=-1,_=0,$=null}function W(){g.clear(),f[0]=f[1]=0,ue=null,F=null,L=0,Et("joystick").firstElementChild.style.transform=""}function P(D){W(),we(),p=D===6?[-195,966]:[...qt[D].at],E=C=D===6?0:qt[D].angle,B=.028,T=c.height(...p),b=M,ne="",ge=-1e4,J=-1e4,ae()}function H(D){if(Ee()){if(we(),W(),X=c.plan(p,D),N=D,J=-1e4,!X.length){we(),Ce("\u524D\u65B9\u6CA1\u6709\u901A\u8DEF\uFF0C\u8BF7\u56DE\u5230\u5F00\u9614\u5904\u518D\u8BD5\u3002");return}$=null,B=.026,ne="",ae()}}function ce(){X.length?(we(),ae()):H(se)}function k(){w=!w,Et("first").classList.toggle("on",w),Et("first").querySelector("span").textContent=w?"\u7B2C\u4E09\u4EBA\u79F0":"\u7B2C\u4E00\u4EBA\u79F0",B=.025}function Y(){U=!U,Et("fast").classList.toggle("on",U),Et("fast").setAttribute("aria-pressed",U)}function pe(){re<0||(we(),W(),a(re))}Et("first").onclick=k,Et("fast").onclick=Y,Et("stopAction").onclick=ce,Et("ringPano").onclick=pe,Et("goStart").onclick=()=>P(0);for(let[D,K]of qt.entries()){let le=document.createElement("button");le.innerHTML="<small>"+Dd(D+1)+"</small>"+K.name,le.title="\u6B65\u884C\u524D\u5F80"+K.name,le.onclick=()=>H(D),Et("itinerary").appendChild(le)}addEventListener("blur",W),document.addEventListener("visibilitychange",W),Et("sources").addEventListener("close",W),Et("info").addEventListener("click",W);let S=["KeyW","KeyA","KeyS","KeyD","ArrowDown","ArrowUp"];addEventListener("keydown",D=>{if(!Ee()||D.metaKey||D.ctrlKey||D.altKey)return;let K=D.code;if([...S,"ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","Space","KeyV","KeyE"].includes(K)&&(D.preventDefault(),!D.repeat)){if(K==="Space"){ce();return}if(K==="KeyV"){k();return}if(K==="KeyE"){Et("bNear").hidden?pe():Et("bNear").click();return}S.includes(K)&&X.length&&we(),S.includes(K)&&($=null),g.add(K)}}),addEventListener("keyup",D=>g.delete(D.code));let O=Et("joystick");function q(D){let K=O.getBoundingClientRect(),le=D.clientX-K.x-K.width*.5,I=D.clientY-K.y-K.height*.5,Ae=qr(K.width*.35,Bh(le,I));f[0]=le/Ae,f[1]=-I/Ae,O.firstElementChild.style.transform="translate("+f[0]*K.width*.29+"px,"+-f[1]*K.height*.29+"px)"}O.onpointerdown=D=>{ue===null&&(we(),ue=D.pointerId,O.setPointerCapture(D.pointerId),q(D))},O.onpointermove=D=>{D.pointerId===ue&&q(D)},O.onpointerup=O.onpointercancel=O.onlostpointercapture=D=>{D.pointerId===ue&&(f[0]=f[1]=0,ue=null,O.firstElementChild.style.transform="")},o.addEventListener("pointerdown",D=>{!Ee()||F||(F={id:D.pointerId,x:D.clientX,y:D.clientY},o.setPointerCapture(D.pointerId),$=null,J=performance.now())}),o.addEventListener("pointermove",D=>{if(!Ee()||F?.id!==D.pointerId)return;let K=2.9/qr(440,oa(innerWidth,innerHeight));E-=(D.clientX-F.x)*K,B=wc(B+(D.clientY-F.y)*K,-.65,.96),F.x=D.clientX,F.y=D.clientY,J=performance.now()});let Q=D=>{D.pointerId===F?.id&&(F=null,J=performance.now())};for(let D of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(D,Q);o.addEventListener("wheel",D=>{Ee()&&(D.preventDefault(),M=wc(M+D.deltaY*.004,2.6,7.8))},{passive:!1}),o.addEventListener("dblclick",()=>{Ee()&&(B=.028,$=C)});function R(){let[D,K]=p;return mn(p,qt[4].at)<32||D>-159&&D<-97&&K>=218&&K<285?[4,"\u5BDD\u6BBF"]:K>937&&K<1018&&D>-255&&D<-119?[5,"\u5185\u57CE\u5317\u5899\u897F\u95E8"]:K>937&&K<1018&&D>=-49&&D<89?[5,"\u5185\u57CE\u5317\u5899\u4E1C\u95E8"]:K>284&&K<=985&&D>-257&&D<323?[5,"\u5185\u57CE\u5317\u533A"]:K>176&&K<=284&&D<186&&D>-225?[3,"\u5C01\u571F\u5317\u4FA7"]:Math.abs(K)<191&&Math.abs(D)<212?[3,"\u5C01\u571F"]:D>=512&&Math.abs(K)<75?[0,"\u5916\u4E1C\u95E8"]:D>=360&&D<512&&Math.abs(K)<74?[1,"\u4E1C\u95E8\u4E09\u51FA\u9619"]:D>292&&D<360&&Math.abs(K)<55?[2,"\u5185\u4E1C\u95E8"]:D>=210&&D<=292&&Math.abs(K)<24?[2,"\u5185\u57CE\u4E1C\u9053"]:D<-258&&Math.abs(K)<72?[-1,"\u897F\u95E8\u9053"]:D>-258&&D<322&&K>-370&&K<985?[-1,"\u5185\u57CE"]:D<-454||D>520||K<-803||K>1384?[-1,"\u9675\u56ED\u5916"]:[-1,"\u5185\u5916\u57CE\u95F4"]}let ee=["\u4E00\u95E8\u4E00\u9053","\u4E24\u4FA7\u9619\u53F0\u7531\u9AD8\u5230\u4F4E","\u7A7F\u8FC7\u95E8\u9053\u4FBF\u80FD\u770B\u89C1\u5C01\u571F","\u7ED5\u5C01\u571F\u5317\u884C\u53EF\u8FBE\u5BDD\u6BBF","\u6CBF\u897F\u5899\u7ED5\u884C\u53EF\u8FBE\u5317\u533A","\u5BDD\u6BBF\u4EE5\u5317\u7684\u9662\u843D\u7FA4"];function ae(){let[D,K]=R(),le=0;for(let oe=1;oe<6;oe++)mn(p,qt[oe].at)<mn(p,qt[le].at)&&(le=oe);se=D<0?le:D===5?0:D+1;let I=X.length?"\u524D\u5F80"+qt[N].name+"\u3000\xB7\u3000\u4F59 "+Math.ceil(de())+" \u7C73":D===0?"\u70B9\u5730\u540D\u81EA\u52A8\u524D\u5F80\uFF0C\u6216\u81EA\u7531\u884C\u8D70":K.includes("\u5317\u5899")?K.includes("\u897F\u95E8")?"\u592F\u53F0\u4E24\u4FA7\u5404\u4E00\u9053\uFF0C\u5BBD\u7EA6 4 \u7C73":"\u5355\u4E00\u901A\u9053\u7531\u5357\u5411\u5317\u9010\u6E10\u653E\u5BBD":ee[D]||"\u53EF\u9009\u62E9\u4E0B\u65B9\u5730\u70B9\u8FD4\u56DE\u6E38\u7EBF";re=mn(p,qt[1].at)<46?0:mn(p,qt[4].at)<14&&p[1]>219&&Math.abs(p[0]+128)<23?1:-1;let Ae=re!==-1?"":D===0?"pit":x<-172&&x>-255&&Math.abs(y)<150?"bronze":D===3?"tomb":"",fe=K+re+I+se+N+Ae;if(fe===ne)return;ne=fe,Et("bNear").hidden=!Ae,Ae&&(Et("bNear").dataset.room=Ae,Et("bNear").textContent={pit:"\u4E1C\u4FA7 \xB7 \u4E00\u53F7\u4FD1\u5751",bronze:"\u5C01\u571F\u897F\u4FA7 \xB7 \u94DC\u8F66\u9A6C",tomb:"\u5C01\u571F\u4E4B\u4E0B \xB7 \u5730\u5BAB\u63A8\u60F3"}[Ae]+"\u3000\u2197"),Et("walkNumber").textContent=D>=0?Dd(D+1)+"\u3000/\u300006":"LI  SHAN",Et("landmark").textContent=K,Et("travelStatus").textContent=I,Et("ringPano").hidden=re===-1,re!==-1&&(Et("ringPano").textContent="360\xB0\u3000"+(re===0?"\u4E1C\u9619\u4E4B\u95F4":"\u5BDD\u6BBF\u524D\u5EAD")+"\u3000\u2197");for(let oe=0;oe<6;oe++){let Be=Et("itinerary").children[oe];Be.classList.toggle("active",oe===D),Be.classList.toggle("goal",oe===N)}let he=X.length?"\u505C\u6B62\u884C\u8D70":"\u8D70\u5230"+qt[se].name;Et("stopAction").dataset.text!==he&&(Et("stopAction").dataset.text=he,Et("stopAction").innerHTML=X.length?"\u2161\u3000\u505C\u6B62\u884C\u8D70":he+'<svg><use href="#arr"/></svg>')}function de(){let D=0,K=p;for(let le of X)D+=mn(K,le),K=le;return D}function Ie(D){let K=p;for(let le of X){let I=mn(K,le);if(I>=D)return[K[0]+(le[0]-K[0])*D/I,K[1]+(le[1]-K[1])*D/I];K=le,D-=I}return K}function Ue(D,K,le){let I=de(),Ae=I<4?qr(1.1,I*2.15):le?11:6.55,fe=Ie(4),he=Td(p,fe);C=sa(C,he,1-Math.exp(-D*13)),!F&&K-J>1700&&(E=sa(E,Td(p,Ie(7)),1-Math.exp(-D*5.8))),_=vc(_,Ae,1-Math.exp(-D*6));let oe=_*D;for(;X.length;){let Be=X[0],Se=mn(p,Be);if(oe>=Se)p=Be.slice(),X.shift(),oe-=Se;else{p=[p[0]+(Be[0]-p[0])*oe/Se,p[1]+(Be[1]-p[1])*oe/Se];break}}if(!X.length){let Be=qt[N];we(),$=Be.angle,B=.028,Ce("\u5DF2\u62B5\u8FBE \xB7 "+Be.name)}}function G(D,K){let le=be=>Number(g.has(be)),I=U||g.has("ShiftLeft")||g.has("ShiftRight"),Ae=le("ArrowRight")-le("ArrowLeft");if(Ae&&(E+=Ae*D*1.91,$=null,J=K),X.length){Ue(D,K,I);return}$!==null&&(E=sa(E,$,1-Math.exp(-D*4.2)),C=sa(C,$,1-Math.exp(-D*8)));let fe=le("KeyD")-le("KeyA")+f[0],he=le("KeyW")+le("ArrowUp")-le("KeyS")-le("ArrowDown")+f[1],oe=Bh(he,fe),Be=oe>.08?oa(1,oe)*(I?10.3:2.85):0;if(!Be){_=0;return}_=vc(_,Be,1-Math.exp(-D*10));let Se=E+Math.atan2(fe,he);C=sa(C,Se,1-Math.exp(-D*15));let me=Math.ceil(_*D/.14),ye=ra(Se)*_*D/me,xe=xh(Se)*_*D/me,Fe=p[0],Z=p[1];for(let be=0;be<me;be++)c.clear(p[0]+ye,p[1])&&(p[0]+=ye),c.clear(p[0],p[1]+xe)&&(p[1]+=xe);Bh(p[0]-Fe,p[1]-Z)<1e-4&&(_=0)}function v(D){if(!Ee()||document.hidden){L=0;return}let le=L?wc((D-L)*.001,.001,.1):1/60;L=D,G(le,D);let[I,Ae]=p,fe=c.height(I,Ae);T=vc(T,fe,1-Math.exp(-le*25));let he=qr(T,fe-.022);d.animate(le,_),d.root.position.set(I,he+.003,-Ae),d.root.rotation.y=-C,h(I,Ae,he,E);let oe=ra(E),Be=xh(E),Se=w?0:M;for(let xe=.08;xe<Se;xe+=.085)if(!c.clear(I-oe*xe,Ae-Be*xe)){Se=qr(0,xe-.12);break}b=oa(Se,vc(b,Se,1-Math.exp(-le*9)));let me=w?1.59:1.47+b*.122,ye=wc(-ra(B)*b,-1.3,4.3);u.position.set(I-oe*b,he+me+ye,-Ae+Be*b),u.rotation.order="YXZ",u.rotation.y=-E,u.rotation.x=w?B:Math.atan2(ra(B)*b+Math.tan(B)*2.7-1.28,b+5.8),u.fov=w?72:innerWidth<700?70:58,u.aspect=innerWidth/innerHeight,u.updateProjectionMatrix(),d.root.visible=!w&&b>.71,w&&(u.position.y+=Math.sin(D*.014)*.016*oa(1,_)),ae(),D-ge>70&&(m(p,E,X),ge=D),r.shadowMap.needsUpdate=!0,r.render(l,u)}return{draw:v,setStart:P,clearInputs:W,leave(){W(),we()},go:H}}var Fd={type:"change"},wh={type:"start"},Ld={type:"end"},Mc=new Rs,Pd=new Rn,V2=Math.cos(70*Ko.DEG2RAD),An=new j,Gn=2*Math.PI,It={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ch=1e-6,yc=class extends ko{constructor(e,t=null){super(e,t),this.state=It.NONE,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:hs.ROTATE,MIDDLE:hs.DOLLY,RIGHT:hs.PAN},this.touches={ONE:us.ROTATE,TWO:us.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new j,this._lastQuaternion=new ln,this._lastTargetPosition=new j,this._quat=new ln().setFromUnitVectors(e.up,new j(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rr,this._sphericalDelta=new Rr,this._scale=1,this._panOffset=new j,this._rotateStart=new Ge,this._rotateEnd=new Ge,this._rotateDelta=new Ge,this._panStart=new Ge,this._panEnd=new Ge,this._panDelta=new Ge,this._dollyStart=new Ge,this._dollyEnd=new Ge,this._dollyDelta=new Ge,this._dollyDirection=new j,this._mouse=new Ge,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=W2.bind(this),this._onPointerDown=Y2.bind(this),this._onPointerUp=X2.bind(this),this._onContextMenu=eB.bind(this),this._onMouseWheel=q2.bind(this),this._onKeyDown=Z2.bind(this),this._onTouchStart=j2.bind(this),this._onTouchMove=$2.bind(this),this._onMouseDown=J2.bind(this),this._onMouseMove=K2.bind(this),this._interceptControlDown=tB.bind(this),this._interceptControlUp=nB.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Fd),this.update(),this.state=It.NONE}update(e=null){let t=this.object.position;An.copy(t).sub(this.target),An.applyQuaternion(this._quat),this._spherical.setFromVector3(An),this.autoRotate&&this.state===It.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Gn:n>Math.PI&&(n-=Gn),s<-Math.PI?s+=Gn:s>Math.PI&&(s-=Gn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(An.setFromSpherical(this._spherical),An.applyQuaternion(this._quatInverse),t.copy(this.target).add(An),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=An.length();o=this._clampDistance(a*this._scale);let A=a-o;this.object.position.addScaledVector(this._dollyDirection,A),this.object.updateMatrixWorld(),r=!!A}else if(this.object.isOrthographicCamera){let a=new j(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let A=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=A!==this.object.zoom;let c=new j(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=An.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Mc.origin.copy(this.object.position),Mc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Mc.direction))<V2?this.object.lookAt(this.target):(Pd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Mc.intersectPlane(Pd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ch||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ch||this._lastTargetPosition.distanceToSquared(this.target)>Ch?(this.dispatchEvent(Fd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Gn/60*this.autoRotateSpeed*e:Gn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){An.setFromMatrixColumn(t,0),An.multiplyScalar(-e),this._panOffset.add(An)}_panUp(e,t){this.screenSpacePanning===!0?An.setFromMatrixColumn(t,1):(An.setFromMatrixColumn(t,0),An.crossVectors(this.object.up,An)),An.multiplyScalar(e),this._panOffset.add(An)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;An.copy(s).sub(this.target);let r=An.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ge,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Y2(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function W2(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function X2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ld),this.state=It.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function J2(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case hs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=It.DOLLY;break;case hs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=It.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=It.ROTATE}break;case hs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=It.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=It.PAN}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(wh)}function K2(i){switch(this.state){case It.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case It.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case It.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function q2(i){this.enabled===!1||this.enableZoom===!1||this.state!==It.NONE||(i.preventDefault(),this.dispatchEvent(wh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Ld))}function Z2(i){this.enabled!==!1&&this._handleKeyDown(i)}function j2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case us.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=It.TOUCH_ROTATE;break;case us.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=It.TOUCH_PAN;break;default:this.state=It.NONE}break;case 2:switch(this.touches.TWO){case us.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=It.TOUCH_DOLLY_PAN;break;case us.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=It.TOUCH_DOLLY_ROTATE;break;default:this.state=It.NONE}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(wh)}function $2(i){switch(this._trackPointer(i),this.state){case It.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case It.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case It.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case It.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=It.NONE}}function eB(i){this.enabled!==!1&&i.preventDefault()}function tB(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function nB(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Nd=[["\u300A\u53F2\u8BB0\u300B\u5377\u516D \xB7 \u79E6\u59CB\u7687\u672C\u7EAA\uFF0C\u4E09\u5341\u4E03\u5E74\u4E5D\u6708","https://ancient-china-books.github.io/shiji/OEBPS/Text/006.htm"],["\u9655\u897F\u5E1D\u738B\u9675\u5893\u5FD7 \xB7 \u5893\u5BA4\u5C3A\u5EA6\u7684\u4E24\u79CD\u7269\u63A2\u89E3\u91CA\uFF0C\u7B2C94\u9875","https://dfz.shaanxi.gov.cn/zslm/fzzlk/dqcs/201803/P020250630548327427771.pdf#page=106"],["Scientific Reports \xB7 \u79E6\u9675\u5C01\u571F\u4E0A\u65B9\u6C5E\u7684\u6FC0\u5149\u96F7\u8FBE\u6D4B\u91CF","https://www.nature.com/articles/s41598-020-67305-x"],["\u897F\u5317\u5927\u5B66\u5B66\u62A5 \xB7 \u79E6\u59CB\u7687\u9675\u6240\u89C1\u5E1D\u56FD\u6587\u660E\u5B87\u5B99\u89C2","https://html.rhhz.net/XBDXXBZSKXB/file-2018-3-24-2.html"],["\u65B0\u6D6A\u56FE\u96C6 \xB7 \u5730\u5BAB\u60F3\u8C61\u753B\u548C\u6A21\u62DF\u5C55\u9648\uFF0C\u4EC5\u4F5C\u6784\u56FE\u53C2\u8003","https://k.sina.cn/article_7018530786_p1a25647e200100rnnj.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u79E6\u8896\u624B\u4FD1 K0006","https://bmy.com.cn/impor_collections/426.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u79E6\u94DC\u9E64 K0007","https://bmy.com.cn/impor_collections/421.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u79E6\u9752\u94DC\u5929\u9E45 K0007","https://www.bmy.com.cn/impor_collections/422.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u767E\u620F\u4FD1\u5751\u79E6\u9752\u94DC\u9F0E","https://www.bmy.com.cn/impor_collections/407.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u79E6\u9675\u4E0E\u79E6\u4E91\u7EB9\u74E6\u5F53","https://bmy.com.cn/pitmausoleum.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u4E00\u53F7\u5751","https://www.bmy.com.cn/pitone.html"],["\u4E2D\u5FB7\u5408\u4F5C\u7814\u7A76 \xB7 \u5175\u9A6C\u4FD1\u5751\u6728\u6784\u548C\u8FC7\u6D1E","https://www.arc.ed.tum.de/fileadmin/w00cgv/rkk/media_rkk/downloads/BLD_AH_83_Teil1.pdf#page=46"],["\u6545\u5BAB\u535A\u7269\u9662 \xB7 \u79E6\u9676\u9A6C","https://www.dpm.org.cn/collection/sculpture/234238.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u771F\u5F69\u79E6\u4FD1","https://bmy.com.cn/news/news/993.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u94DC\u8F66\u9A6C\u53CA\u966A\u846C\u5751","https://www.bmy.com.cn/guide/scenic.html?tid=2"],["\u4E2D\u56FD\u673A\u68B0\u5DE5\u7A0B\u6570\u5B57\u535A\u7269\u9986 \xB7 \u4E8C\u53F7\u94DC\u8F66\u9A6C","https://museum.cmes.org/machinery/mechanism/detail/09a26db461f64e90b45492091e7f32de"],["\u592E\u89C6\u65B0\u95FB \xB7 \u94DC\u8F66\u9A6C\u539F\u5F69\u7814\u7A76","https://www.yangtse.com/news/yw/202508/t20250824_254304.html"],["\u4E2D\u65B0\u793E \xB7 2025 \u5E74\u79E6\u9675\u4E1C\u95E8\u65B0\u53D1\u73B0","https://www.chinanews.com.cn/cul/2026/01-19/10554869.shtml"],["\u300A\u6587\u7269\u300B\u7B80\u62A5 \xB7 \u4E1C\u95E8\u5357\u4FA7\u9644\u5C5E\u5EFA\u7B51","https://www.zgwwcbcm.com/newsinfo/7316015.html"],["\u79E6\u59CB\u7687\u5E1D\u9675\u535A\u7269\u9662 \xB7 \u56DB\u5341\u5E74\u8003\u53E4\u4E0E\u4FDD\u62A4","https://www.bmy.com.cn/news/news/1618.html"],["\u6BB5\u6E05\u6CE2\u3001\u5B59\u4F1F\u521A \xB7 \u79E6\u59CB\u7687\u5E1D\u9675\u8003\u53E4\u4E94\u5E74\u8BB0","https://www.shanghaimuseum.net/resource/museum_files/resource_files/20150521/babd7d63-5244-43c8-9dd2-abba0715256f.pdf#page=47"],["\u9655\u897F\u5730\u65B9\u5FD7 \xB7 \u9675\u56ED\u5E03\u5C40\u53CA\u9057\u5740\u56FE","https://dfz.shaanxi.gov.cn/zslm/fzzlk/dqcs/201803/P020250630548327427771.pdf#page=107"],["Antiquity \xB7 2025 \u5E74\u8BBA\u6587\u56FE 2B","https://doi.org/10.15184/aqy.2025.10172"],["\u4E2D\u56FD\u793E\u4F1A\u79D1\u5B66\u7F51 \xB7 \u5C01\u571F\u5C3A\u5BF8\u4E0E\u9675\u5BDD\u5236\u5EA6","https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552689.shtml"],["\u9655\u897F\u5386\u53F2\u535A\u7269\u9986 \xB7 \u9675\u56ED\u8003\u53E4\u52D8\u63A2","https://www.sxhm.com/info/news/detail/12057.html"],["\u5916\u57CE\u4E1C\u95E8\u53D1\u6398 \xB7 \u4E00\u95E8\u4E00\u9053","https://sn.ifeng.com/c/8D4JBVIZ7CI"],["\u4E2D\u56FD\u793E\u4F1A\u79D1\u5B66\u7F51 \xB7 \u53F2\u6599\u4E0E\u9675\u56ED\u8425\u5EFA","https://www.cssn.cn/skgz/bwyc/202304/t20230426_5624859.shtml"],["\u5730\u5F62\u6570\u636E \xB7 Mapzen Terrain Tiles \u4E0E USGS","https://github.com/tilezen/joerd/blob/master/docs/attribution.md"],["\u5DE5\u4F5C\u65B9\u6CD5\u53C2\u8003 \xB7 w1379 \u7231\u4E01\u5821\u8001\u57CE","https://github.com/w1379/Edinburgh-Through-the-Lens"]];var Ze=i=>document.getElementById(i),ha=i=>[...document.querySelectorAll(i)],$r=i=>String(i).padStart(2,"0"),Mh=document.getElementById("inline-media"),Aa=Mh?JSON.parse(Mh.textContent):null;Mh?.remove();function bh(i,e){if(!Aa)return"media/"+i;let t=atob(Aa[i]),n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);let s=new Blob([n],{type:e});return delete Aa[i],URL.createObjectURL(s)}var vh=new Map;function Rc(i){let e=(typeof i=="number"?$r(i):i)+".jpg";return vh.has(e)||vh.set(e,bh(e,"image/jpeg")),vh.get(e)}var jr=["\u5C71\u9675","\u4E09\u51FA\u9619","\u5185\u57CE\u4E1C\u95E8","\u5BDD\u6BBF","\u5468\u57A3","\u9A8A\u5C71\u5317\u9E93","\u5185\u5916\u57CE","\u5916\u57CE\u4E1C\u95E8","\u6BCD\u9619","\u957F\u5ECA","\u6A90\u4E0B","\u9675\u4FA7\u4E4B\u5BDD","\u5317\u671B","\u8986\u6597\u5C01\u571F"],sB=[39,32,27,26,42,32,37,31,29,34,46,58,40,44],yh=[6,2,12,4],Ct="front",Ti=0,bc=0,eo=0,Cs=0;function Od(){let i=yh[bc];Ze("back").src=Rc(i),Ze("back").alt=jr[i-1],Ze("heroNum").innerHTML="<em>"+$r(bc+1)+"</em>"+jr[i-1]}Od();function Sh(i,e){[...Ze(i).children].forEach((t,n)=>{t.classList.toggle("sel",e===n),t.setAttribute("aria-pressed",e===n)})}function Qh(i){Ti=(i+14)%14,Ze("plate").src=Rc(Ti+1),Ze("plate").alt=jr[Ti],Ze("cap").textContent=jr[Ti],Ze("caption").textContent=$r(Ti+1)+"  /  14\u3000\u3000"+sB[Ti]+" mm",Sh("thumblist",Ti),Ze("thumblist").children[Ti].scrollIntoView({behavior:"smooth",block:"nearest",inline:"center"})}function Th(i){Ct==="front"?(bc=(bc+i+yh.length)%yh.length,Od()):Ct==="album"?Qh(Ti+i):Ct==="model"?fa((eo+i+6)%6):Ct==="look"&&Uh(1-Cs)}ha(".next").forEach(i=>i.onclick=()=>Th(1));ha(".prev").forEach(i=>i.onclick=()=>Th(-1));for(let i=0;i<14;i++){let e=document.createElement("button");e.title=jr[i],e.innerHTML='<img loading="lazy" alt="'+jr[i]+'" src="'+Rc("t"+$r(i+1))+'">',e.onclick=()=>Qh(i),Ze("thumblist").append(e)}var Sc,_c,kd,ca=null,ua=!1,Zr,Qc="tomb";function Dh(i,e=0,t=!1){Qc=i,Ci("below",e,t)}function Ci(i,e=0,t=!1){if(Ct==="below"&&i!=="below"&&Zr?.clear(),i!=="movie"&&location.protocol!=="file:"){let n=i==="below"?Qc:i==="journey"?"walk":i;location.hash.slice(1)!==n&&history.replaceState(null,"",location.pathname+location.search+(i==="front"?"":"#"+n))}if(Ct==="journey"&&i!=="journey"&&Sc?.leave(),i!=="look"&&(ua=!1),Ct==="movie"&&Ze("film").pause(),Ct=i,document.body.classList.toggle("sand",i==="model"),ha("section").forEach(n=>n.hidden=n.id!==i),ha("nav button").forEach(n=>n.classList.toggle("active",n.dataset.nav===i)),Ze("loading").hidden=!0,i==="album"&&Qh(Ti),i==="model"||i==="look"||i==="journey"||i==="below"){if(!_n)try{oB()}catch{Ze("loading").textContent="\u6B64\u6D4F\u89C8\u5668\u6682\u65F6\u65E0\u6CD5\u542F\u52A8 WebGL\uFF0C\u8BF7\u4F7F\u7528\u542F\u7528\u786C\u4EF6\u52A0\u901F\u7684\u6D4F\u89C8\u5668\u3002",Ze("loading").hidden=!1;return}if(i==="below"){Ze("bHost").append(jn),Ih(),Zr??=Cd(jn,_n,()=>Ct==="below",Dh,bh,nr),Zr.open(Qc,e,t);return}Ze(i==="model"?"sandHost":i==="journey"?"footHost":"panoHost").append(jn),Ih(),i==="model"?Vd():i==="journey"?aB():(Ze("returnWalk").textContent=ua?"\u2190\u3000\u7EE7\u7EED\u884C\u8D70":"\u4ECE\u8FD9\u91CC\u8D77\u6B65\u3000\u2197",Uh(Cs))}}ha("[data-nav]").forEach(i=>i.onclick=()=>{i.dataset.nav==="below"&&(Qc="tomb"),i.id==="returnWalk"&&!ua&&(ca=Cs===0?1:4),Ci(i.dataset.nav)});Ze("bNear").onclick=()=>Dh(Ze("bNear").dataset.room);Ze("bCompare").onclick=()=>{Zr?.clear(),Ze("sources").showModal(),Ze("compare").scrollIntoView({block:"start"})};Ze("mapEnter").onclick=()=>{ca=[0,3,1,4,5,6][eo],Ci("journey")};Ze("play").onclick=()=>{Ci("movie"),Ze("film").src||(Ze("film").src=bh("lishan.mp4","video/mp4")),Ze("film").currentTime=0,Ze("film").play().catch(()=>{})};Ze("leave").onclick=()=>Ci("front");Ze("film").onended=()=>Ci("front");Ze("info").onclick=()=>{Zr?.clear(),Ze("sources").showModal(),Ze("sources").scrollTop=0};Ze("dismiss").onclick=()=>Ze("sources").close();Ze("sources").onclick=i=>{i.target===Ze("sources")&&i.clientX<Ze("sources").getBoundingClientRect().left&&Ze("sources").close()};for(let[i,e]of Nd){let t=document.createElement("a");t.href=e,t.target="_blank",t.rel="noopener",t.textContent=i,Ze("refs").append(t,document.createElement("br"))}addEventListener("keydown",i=>{Ze("sources").open||(i.key==="Escape"&&Ci(Ct==="below"||Ct==="look"&&ua?"journey":"front"),(i.key==="ArrowRight"||i.key==="ArrowLeft")&&Th(i.key==="ArrowLeft"?-1:1))});var jn=document.createElement("div");jn.id="canvasHost";var _n,zt,la,Di,_h,Bs,Tc,Zn,Ic,wi=!0,rB=[["\u53CC\u91CD\u57CE\u57A3","\u5916\u57CE\u5357\u5317\u957F\u7EA6 2187 \u7C73\uFF0C\u5185\u57CE\u5357\u5317\u957F\u7EA6 1355 \u7C73\u3002\u56FE\u4E2D\u6807\u51FA\u4E24\u91CD\u57CE\u57A3\u7684\u4E5D\u5904\u95E8\u5740\u30022025 \u5E74\u4E1C\u95E8\u533A\u65B0\u53D1\u73B0\u7684\u53E6\u4E00\u95E8\u9053\u5C1A\u672A\u5EFA\u5165\u3002","\u5916\u57CE  974 \xD7 2187 m",[0,0,258],[2530,2200,-1030]],["\u8986\u6597\u5C01\u571F","\u5C01\u571F\u5728\u5185\u57CE\u5357\u90E8\uFF0C\u8F6E\u5ED3\u8FD1\u65B9\u5F62\u3002\u6B64\u5904\u53D6\u73B0\u5B58\u5C3A\u5EA6\uFF0C\u79E6\u4EE3\u7684\u539F\u9AD8\u5C1A\u6709\u4E89\u8BAE\u3002","\u53C2\u8003\u9AD8\u5EA6  52.5 m",[0,24,0],[454,308,475]],["\u4E1C\u95E8\u4E09\u51FA\u9619","\u4ECE\u5916\u4E1C\u95E8\u8D70\u5411\u5185\u4E1C\u95E8\uFF0C\u9619\u53F0\u6309\u65E9\u671F\u4E09\u51FA\u9619\u8BF4\u63A8\u60F3\u3002\u65B0\u53D1\u6398\u5BF9\u5357\u4FA7\u9644\u5C5E\u5EFA\u7B51\u53E6\u6709\u5ECA\u5E91\u5F0F\u9AD8\u53F0\u7684\u89E3\u91CA\u3002","\u4E1C\u4FA7 \xB7 \u5185\u5916\u57CE\u4E4B\u95F4",[412,8,0],[130,65,-86]],["\u5BDD\u6BBF","\u5C01\u571F\u897F\u5317\u4FA7\u7684\u5BDD\u6BBF\u9057\u5740\u53EF\u89C1\u9AD8\u53F0\u548C\u56DE\u5ECA\u3002\u6728\u6784\u6BBF\u8EAB\u4E0E\u7070\u74E6\u5C4B\u9762\uFF0C\u662F\u5728\u57FA\u5740\u4E0A\u4F5C\u7684\u63A8\u60F3\u3002","\u53C2\u8003\u8303\u56F4  57 \xD7 62 m",[-128,1,251],[59,53,-74]],["\u5185\u57CE\u5317\u533A","\u5185\u57CE\u5317\u5899\u4E24\u95E8\u8DDD\u897F\u5317\u89D2\u7EA6 70 \u7C73\u548C 275 \u7C73\u3002\u897F\u95E8\u4E24\u9053\u5939\u53F0\uFF0C\u4E1C\u95E8\u4E00\u9053\u5317\u5BBD\u5357\u7A84\u3002","\u897F\u4FA7\u9662\u843D \xB7 \u4E1C\u4FA7\u5893\u533A",[12,-11,609],[247,695,-728]],["\u5317\u5899\u53CC\u95E8","\u4E24\u5904\u95E8\u5740\u5747\u6309\u52D8\u63A2\u8D44\u6599\u4FEE\u8BA2\uFF0C\u897F\u95E8\u4E2D\u592E\u592F\u53F0\u4E24\u4FA7\u5404\u6709\u4E00\u9053\u3002\u4E1C\u95E8\u5185\u7A84\u5916\u5BBD\u3002\u4E0A\u90E8\u5EFA\u7B51\u4ECD\u5C5E\u63A8\u60F3\u3002","\u4ECE\u897F\u5317\u89D2\u5411\u4E1C\u7EA6 70 m \u4E0E 275 m",[-96,-20,985],[9,226,-346]]],Gd=i=>new j(i[0],i[1],-i[2]);function oB(){_n=new Ac({antialias:!0,alpha:!0,powerPreference:"high-performance"}),_n.setPixelRatio(Math.min(devicePixelRatio,1.7)),_n.shadowMap.enabled=!0,_n.shadowMap.type=lA,_n.shadowMap.autoUpdate=!1,jn.append(_n.domElement),la=new Un,Di=new Ft(36,1,1,18e3),zt=new yc(Di,_n.domElement),zt.enableDamping=!0,zt.dampingFactor=.16,zt.rotateSpeed=.64,zt.maxPolarAngle=1.42,zt.minPolarAngle=.03,zt.minDistance=30,zt.maxDistance=9500,zt.screenSpacePanning=!1,zt.addEventListener("change",()=>{wi=!0});let i=new Xn(16774629,15196117,1.48);la.add(i),Zn=new Sn(16773850,2.28),Zn.castShadow=!0,la.add(Zn,Zn.target),Zn.shadow.mapSize.set(4096,4096),Zn.shadow.bias=-45e-6,Zn.shadow.normalBias=.35,Zn.shadow.camera.near=15,Zn.shadow.camera.far=7200,_h=new Un,Bs=new Ft(70,1,.05,10),Tc=new lt(new St(2,96,64).scale(-1,1,1),new un({color:16777215})),_h.add(Tc),AB(),zd()}function Ih(){if(!_n)return;let i=innerWidth,e=innerHeight;_n.setPixelRatio(Math.min(devicePixelRatio,Ct==="journey"||Ct==="below"?1.32:1.7)),_n.setSize(i,e,!1);for(let t of[Bs,Di])t.aspect=i/e,t.updateProjectionMatrix();Di.setViewOffset(i,e,i<=850?0:-.091*i,i<=850?-.078*e:0,i,e),zt.enabled=Ct==="model",wi=!0}addEventListener("resize",Ih);function zd(){if(requestAnimationFrame(zd),Ct==="below"){Zr?.draw(performance.now());return}if(Ct==="journey"){Sc?.draw(performance.now());return}if(Ct==="model"){if(zt.update(),!wi)return;Di.near=Math.max(.25,zt.getDistance()*.008),Di.updateProjectionMatrix(),Ze("north").style.transform="rotate("+zt.getAzimuthalAngle()+"rad)",_n.render(la,Di)}else if(Ct==="look"&&wi)Bs.rotation.order="YXZ",Bs.rotation.y=Rh,Bs.rotation.x=Dc,Bs.fov=xs,Bs.updateProjectionMatrix(),_n.render(_h,Bs);else return;wi=!1}async function Hd(i){if(Aa){let t=atob(Aa[i]),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return new Response(n)}let e=await fetch("media/"+i+(["irradiance.bin","lamps.bin"].includes(i)?"?v=7":""));if(!e.ok)throw new Error(i+" HTTP "+e.status);return e}async function nr(i){let e=await Hd(i+".bin");return new Response(e.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()}async function aB(){Ze("loading").textContent="\u6B63\u5728\u51C6\u5907\u6B65\u884C\u8DEF\u7EBF\u2026",Ze("loading").hidden=!1,_c||(_c=(async()=>{let[,i,e,t,...n]=await Promise.all([Vd(),Hd("parts.json").then(s=>s.json()),nr("detail"),nr("walk"),nr("pine"),nr("elm"),nr("red")]);return Ud({geometry:kd,detail:e,parts:i,wood:n,grid:new Uint8Array(t),renderer:_n,host:jn,active:()=>Ct==="journey",panorama:s=>{Cs=s,ua=!0,Ci("look")}})})());try{Sc=await _c,Ct==="journey"&&(ca!==null&&(Sc.setStart(ca),ca=null),Ze("loading").hidden=!0)}catch(i){_c=null,console.error(i),Ct==="journey"&&(Ze("loading").hidden=!1,Ze("loading").textContent="\u6B65\u884C\u573A\u666F\u672A\u80FD\u8F7D\u5165\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u518D\u70B9\u300C\u6B65\u884C\u6E38\u89C8\u300D\u3002")}}async function Vd(){Ic||(Ic=(async()=>{let i=await nr("mesh"),e=new Float32Array(i),t=new Uint8Array(i),n=e.length/4,s=new Float32Array(n*3),r=new Uint8Array(n*3),o=Array.from({length:256},(c,l)=>Math.round(dt.colorSpaceToWorking(new We(l/255,0,0),Ut).r*255));for(let c=0;c<n;c++){let l=c*3,h=c*4;s[l]=e[h],s[l+1]=e[h+2],s[l+2]=-e[h+1];let d=h*4+12;r[l]=o[t[d]],r[l+1]=o[t[d+1]],r[l+2]=o[t[d+2]]}let a=new tt;a.setAttribute("position",new ct(s,3)),a.setAttribute("color",new ct(r,3,!0)),a.computeVertexNormals(),a.computeBoundingSphere(),kd=a;let A=new lt(a,new mi({vertexColors:!0,side:mt}));A.castShadow=A.receiveShadow=!0,la.add(A)})()),Ct==="model"&&(Ze("loading").textContent="\u6B63\u5728\u5C55\u5F00\u573A\u666F\u2026",Ze("loading").hidden=!1);try{await Ic,Ct==="model"&&(fa(eo),Ze("loading").hidden=!0)}catch(i){if(Ic=null,Ct!=="model")throw i;console.error(i),Ze("loading").textContent="\u6A21\u578B\u672A\u80FD\u52A0\u8F7D\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u518D\u70B9\u300C\u4E09\u7EF4\u6C99\u76D8\u300D\u3002"}}function fa(i){eo=i,Sh("places",i);let[e,t,n,s,r]=rB[i];Ze("chapter").textContent=$r(i+1)+"\u3000/\u300006",Ze("focus").textContent=e,Ze("story").textContent=t,Ze("measure").textContent=n,zt.reset(),zt.target.copy(Gd(s)),Di.position.copy(zt.target).addScaledVector(Gd(r),Math.max(1,(i===0?1.35:1.05)/Di.aspect)),zt.update();let o=[1820,510,206,155,626,200][i],a=Zn.shadow.camera;Zn.target.position.copy(zt.target),Zn.position.copy(zt.target).add(new j(2110,2150,1850)),a.left=a.bottom=-o,a.right=a.top=o,a.updateProjectionMatrix(),Zn.shadow.needsUpdate=!0,_n.shadowMap.needsUpdate=!0,wi=!0}function Yd(i){Di.position.sub(zt.target).multiplyScalar(i).add(zt.target),zt.update(),wi=!0}Ze("plus").onclick=()=>Yd(.74);Ze("minus").onclick=()=>Yd(1.36);Ze("reset").onclick=()=>fa(eo);[...Ze("places").children].forEach((i,e)=>i.onclick=()=>fa(e));var Dc=.11,Rh=0,xs=72,aa=[];function Wd(){Dc=.105,Rh=Math.PI/2,xs=innerWidth<780?87:69,wi=!0}function Uh(i){if(Cs=i,Sh("panos",Cs),Ze("pName").textContent=i?"\u5BDD\u6BBF\u524D\u5EAD":"\u4E1C\u9619\u4E4B\u95F4",Wd(),aa[i])Ze("loading").hidden=!!aa[i].image;else{Ze("loading").textContent="\u6B63\u5728\u52A0\u8F7D\u5168\u666F\u2026",Ze("loading").hidden=!1;let e=new Go().load(Rc("P"+$r(i+1)),()=>{Ct==="look"&&Cs===i&&(wi=!0,Ze("loading").hidden=!0)},void 0,()=>{aa[i]=null,Ct==="look"&&Cs===i&&(Ze("loading").textContent="\u5168\u666F\u672A\u80FD\u52A0\u8F7D\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u673A\u4F4D\u3002")});e.colorSpace=Ut,e.anisotropy=6,aa[i]=e}Tc.material.map=aa[i],Tc.material.needsUpdate=!0}[...Ze("panos").children].forEach((i,e)=>i.onclick=()=>Uh(e));function AB(){let i=new Map,e=(s,r,o)=>Math.min(o,Math.max(r,s)),t,n=()=>{let[s,r]=i.values();return Math.hypot(s[0]-r[0],s[1]-r[1])};jn.onpointerdown=s=>{Ct==="look"&&(jn.setPointerCapture(s.pointerId),i.set(s.pointerId,[s.clientX,s.clientY]),i.size===2&&(t=n()))},jn.onpointermove=s=>{if(!i.has(s.pointerId)||Ct!=="look")return;let[r,o]=i.get(s.pointerId);if(i.set(s.pointerId,[s.clientX,s.clientY]),i.size===2){let a=n();xs=e(xs*t/Math.max(1,a),33,100),t=a}else Rh+=(s.clientX-r)*xs*.017/innerHeight,Dc=e(Dc+(s.clientY-o)*xs*.017/innerHeight,-1.53,1.53);wi=!0},jn.onpointercancel=jn.onpointerup=s=>i.delete(s.pointerId),jn.onwheel=s=>{Ct==="look"&&(s.preventDefault(),xs=e(xs+s.deltaY*.055,33,100),wi=!0)},jn.ondblclick=()=>{Ct==="model"&&fa(eo),Ct==="look"&&Wd()}}function Xd(){let[i,e,t]=location.hash.slice(1).split("/");["tomb","pit","bronze"].includes(i)?Dh(i,e==="overview"?1:e==="cutaway"?4:parseInt(e||"1")-1,t==="detail"):i==="walk"?Ci("journey"):["model","look","album","front"].includes(i)?Ci(i):Ci("front")}Xd();addEventListener("hashchange",Xd);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
