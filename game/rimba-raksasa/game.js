(()=>{var ih=0,sc=1,sh=2;var Vr=1,rh=2,Zn=3,hi=0,Oe=1,Ne=2,pi=0,$i=1,yn=2,rc=3,ac=4,ah=5,Ii=100,oh=101,lh=102,ch=103,uh=104,hh=200,dh=201,fh=202,ph=203,Fa=204,ka=205,mh=206,gh=207,xh=208,_h=209,yh=210,vh=211,Mh=212,bh=213,Sh=214,ro=0,ao=1,oo=2,Zi=3,lo=4,co=5,uo=6,ho=7,oc=0,Eh=1,Th=2,mi=0,wh=1,Ah=2,Rh=3,fo=4,Ch=5,Ih=6,Ph=7;var lc=300,es=301,ns=302,po=303,mo=304,Gr=306,Ba=1e3,Ci=1001,Oa=1002,en=1003,Lh=1004;var Wr=1005;var Nn=1006,go=1007;var Ui=1008;var On=1009,cc=1010,uc=1011,Ws=1012,xo=1013,Ni=1014,zn=1015,Xs=1016,_o=1017,yo=1018,qs=1020,hc=35902,dc=35899,fc=1021,pc=1022,hn=1023,Us=1026,Ys=1027,vo=1028,Mo=1029,mc=1030,bo=1031;var So=1033,Xr=33776,qr=33777,Yr=33778,jr=33779,Eo=35840,To=35841,wo=35842,Ao=35843,Ro=36196,Co=37492,Io=37496,Po=37808,Lo=37809,Do=37810,Uo=37811,No=37812,Fo=37813,ko=37814,Bo=37815,Oo=37816,zo=37817,Ho=37818,Vo=37819,Go=37820,Wo=37821,Xo=36492,qo=36494,Yo=36495,jo=36283,$o=36284,Zo=36285,Ko=36286;var _r=2300,za=2301,Na=2302,Zl=2400,Kl=2401,Jl=2402;var Dh=3200,Uh=3201;var gc=0,Nh=1,gi="",$e="srgb",Ki="srgb-linear",yr="linear",pe="srgb";var ji=7680;var Ql=519,Fh=512,kh=513,Bh=514,xc=515,Oh=516,zh=517,Hh=518,Vh=519,Ha=35044;var _c="300 es",Un=2e3,vr=2001;var di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pu=1234567,gr=Math.PI/180,Ns=180/Math.PI;function ci(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function yc(i,t){return(i%t+t)%t}function Nf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ff(i,t,e){return i!==t?(e-i)/(t-i):0}function xr(i,t,e){return(1-e)*i+e*t}function kf(i,t,e,n){return xr(i,t,1-Math.exp(-e*n))}function Bf(i,t=1){return t-Math.abs(yc(i,t*2)-t)}function Of(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function zf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Hf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Vf(i,t){return i+Math.random()*(t-i)}function Gf(i){return i*(.5-Math.random())}function Wf(i){i!==void 0&&(Pu=i);let t=Pu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xf(i){return i*gr}function qf(i){return i*Ns}function Yf(i){return(i&i-1)===0&&i!==0}function jf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $f(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zf(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),p=a((t-n)/2),m=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*p,o*c);break;case"YZY":i.set(l*p,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*p,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var vc={DEG2RAD:gr,RAD2DEG:Ns,generateUUID:ci,clamp:se,euclideanModulo:yc,mapLinear:Nf,inverseLerp:Ff,lerp:xr,damp:kf,pingpong:Bf,smoothstep:Of,smootherstep:zf,randInt:Hf,randFloat:Vf,randFloatSpread:Gf,seededRandom:Wf,degToRad:Xf,radToDeg:qf,isPowerOfTwo:Yf,ceilPowerOfTwo:jf,floorPowerOfTwo:$f,setQuaternionFromProperEuler:Zf,normalize:fe,denormalize:Dn},Wt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[a+0],m=r[a+1],_=r[a+2],y=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=p,t[e+1]=m,t[e+2]=_,t[e+3]=y;return}if(u!==y||l!==p||c!==m||h!==_){let g=1-o,f=l*p+c*m+h*_+u*y,E=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let A=Math.sqrt(S),w=Math.atan2(A,f*E);g=Math.sin(g*w)/A,o=Math.sin(o*w)/A}let b=o*E;if(l=l*g+p*b,c=c*g+m*b,h=h*g+_*b,u=u*g+y*b,g===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],p=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+h*u+l*m-c*p,t[e+1]=l*_+h*p+c*u-o*m,t[e+2]=c*_+h*m+o*p-l*u,t[e+3]=h*_-o*u-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),p=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*m*_,this._y=c*m*u-p*h*_,this._z=c*h*_+p*m*u,this._w=c*h*u-p*m*_;break;case"YXZ":this._x=p*h*u+c*m*_,this._y=c*m*u-p*h*_,this._z=c*h*_-p*m*u,this._w=c*h*u+p*m*_;break;case"ZXY":this._x=p*h*u-c*m*_,this._y=c*m*u+p*h*_,this._z=c*h*_+p*m*u,this._w=c*h*u-p*m*_;break;case"ZYX":this._x=p*h*u-c*m*_,this._y=c*m*u+p*h*_,this._z=c*h*_-p*m*u,this._w=c*h*u+p*m*_;break;case"YZX":this._x=p*h*u+c*m*_,this._y=c*m*u+p*h*_,this._z=c*h*_-p*m*u,this._w=c*h*u-p*m*_;break;case"XZY":this._x=p*h*u-c*m*_,this._y=c*m*u-p*h*_,this._z=c*h*_+p*m*u,this._w=c*h*u+p*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Al.copy(this).projectOnVector(t),this.sub(Al)}reflect(t){return this.sub(Al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Al=new G,Lu=new Ue,$t=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],m=n[5],_=n[8],y=s[0],g=s[3],f=s[6],E=s[1],S=s[4],b=s[7],A=s[2],w=s[5],T=s[8];return r[0]=a*y+o*E+l*A,r[3]=a*g+o*S+l*w,r[6]=a*f+o*b+l*T,r[1]=c*y+h*E+u*A,r[4]=c*g+h*S+u*w,r[7]=c*f+h*b+u*T,r[2]=p*y+m*E+_*A,r[5]=p*g+m*S+_*w,r[8]=p*f+m*b+_*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*r,m=c*r-a*l,_=e*u+n*p+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=p*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=m*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Rl.makeScale(t,e)),this}rotate(t){return this.premultiply(Rl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Rl=new $t;function Mc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gh(){let i=Mr("canvas");return i.style.display="block",i}var Du={};function Fs(i){i in Du||(Du[i]=!0,console.warn(i))}function Wh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Uu=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kf(){let i={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Fs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Fs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ki]:{primaries:t,whitePoint:n,transfer:yr,toXYZ:Uu,fromXYZ:Nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:Uu,fromXYZ:Nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}var ce=Kf();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gs,Va=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gs===void 0&&(gs=Mr("canvas")),gs.width=t.width,gs.height=t.height;let s=gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jf=0,ks=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Cl(s[a].image)):r.push(Cl(s[a]))}else r=Cl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qf=0,Il=new G,on=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ci,s=Ci,r=Nn,a=Ui,o=hn,l=On,c=i.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=ci(),this.name="",this.source=new ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Il).x}get height(){return this.source.getSize(Il).y}get depth(){return this.source.getSize(Il).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ba:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ba:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=lc;on.DEFAULT_ANISOTROPY=1;var Pe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],m=l[5],_=l[9],y=l[2],g=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-y)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+y)<.1&&Math.abs(_+g)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,b=(m+1)/2,A=(f+1)/2,w=(h+p)/4,T=(u+y)/4,L=(_+g)/4;return S>b&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=T/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=L/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=T/r,s=L/r),this.set(n,s,r,e),this}let E=Math.sqrt((g-_)*(g-_)+(u-y)*(u-y)+(p-h)*(p-h));return Math.abs(E)<.001&&(E=1),this.x=(g-_)/E,this.y=(u-y)/E,this.z=(p-h)/E,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new on(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ks(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends Ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},br=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)),ha.applyMatrix4(t.matrixWorld),this.union(ha)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(or),da.subVectors(this.max,or),xs.subVectors(t.a,or),_s.subVectors(t.b,or),ys.subVectors(t.c,or),Si.subVectors(_s,xs),Ei.subVectors(ys,_s),Wi.subVectors(xs,ys);let e=[0,-Si.z,Si.y,0,-Ei.z,Ei.y,0,-Wi.z,Wi.y,Si.z,0,-Si.x,Ei.z,0,-Ei.x,Wi.z,0,-Wi.x,-Si.y,Si.x,0,-Ei.y,Ei.x,0,-Wi.y,Wi.x,0];return!Pl(e,xs,_s,ys,da)||(e=[1,0,0,0,1,0,0,0,1],!Pl(e,xs,_s,ys,da))?!1:(fa.crossVectors(Si,Ei),e=[fa.x,fa.y,fa.z],Pl(e,xs,_s,ys,da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ii=[new G,new G,new G,new G,new G,new G,new G,new G],In=new G,ha=new qn,xs=new G,_s=new G,ys=new G,Si=new G,Ei=new G,Wi=new G,or=new G,da=new G,fa=new G,Xi=new G;function Pl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xi.fromArray(i,r);let o=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=t.dot(Xi),c=e.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var tp=new qn,lr=new G,Ll=new G,fi=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lr.subVectors(t,this.center);let e=lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(lr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ll.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lr.copy(t.center).add(Ll)),this.expandByPoint(lr.copy(t.center).sub(Ll))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},si=new G,Dl=new G,pa=new G,Ti=new G,Ul=new G,ma=new G,Nl=new G,Sr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Dl.copy(t).add(e).multiplyScalar(.5),pa.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(Dl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(pa),o=Ti.dot(this.direction),l=-Ti.dot(pa),c=Ti.lengthSq(),h=Math.abs(1-a*a),u,p,m,_;if(h>0)if(u=a*l-o,p=a*o-l,_=r*h,u>=0)if(p>=-_)if(p<=_){let y=1/h;u*=y,p*=y,m=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*l)+c;else p<=-_?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+c):p<=_?(u=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Dl).addScaledVector(pa,p),m}intersectSphere(t,e){si.subVectors(t.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){Ul.subVectors(e,t),ma.subVectors(n,t),Nl.crossVectors(Ul,ma);let a=this.direction.dot(Nl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ti.subVectors(this.origin,t);let l=o*this.direction.dot(ma.crossVectors(Ti,ma));if(l<0)return null;let c=o*this.direction.dot(Ul.cross(Ti));if(c<0||l+c>a)return null;let h=-o*Ti.dot(Nl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,p,m,_,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,p,m,_,y,g)}set(t,e,n,s,r,a,o,l,c,h,u,p,m,_,y,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=p,f[3]=m,f[7]=_,f[11]=y,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),a=1/vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=a*h,m=a*u,_=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+_*c,e[5]=p-y*c,e[9]=-o*l,e[2]=y-p*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,m=l*u,_=c*h,y=c*u;e[0]=p+y*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-_,e[6]=y+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,m=l*u,_=c*h,y=c*u;e[0]=p-y*o,e[4]=-a*u,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*h,e[9]=y-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,m=a*u,_=o*h,y=o*u;e[0]=l*h,e[4]=_*c-m,e[8]=p*c+y,e[1]=l*u,e[5]=y*c+p,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,m=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=y-p*u,e[8]=_*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+_,e[10]=p-y*u}else if(t.order==="XZY"){let p=a*l,m=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+y,e[5]=a*h,e[9]=m*u-_,e[2]=_*u-m,e[6]=o*h,e[10]=y*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ep,t,np)}lookAt(t,e,n){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),wi.crossVectors(n,mn),wi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),wi.crossVectors(n,mn)),wi.normalize(),ga.crossVectors(mn,wi),s[0]=wi.x,s[4]=ga.x,s[8]=mn.x,s[1]=wi.y,s[5]=ga.y,s[9]=mn.y,s[2]=wi.z,s[6]=ga.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],m=n[13],_=n[2],y=n[6],g=n[10],f=n[14],E=n[3],S=n[7],b=n[11],A=n[15],w=s[0],T=s[4],L=s[8],M=s[12],x=s[1],R=s[5],N=s[9],B=s[13],H=s[2],Y=s[6],X=s[10],ht=s[14],U=s[3],K=s[7],j=s[11],ot=s[15];return r[0]=a*w+o*x+l*H+c*U,r[4]=a*T+o*R+l*Y+c*K,r[8]=a*L+o*N+l*X+c*j,r[12]=a*M+o*B+l*ht+c*ot,r[1]=h*w+u*x+p*H+m*U,r[5]=h*T+u*R+p*Y+m*K,r[9]=h*L+u*N+p*X+m*j,r[13]=h*M+u*B+p*ht+m*ot,r[2]=_*w+y*x+g*H+f*U,r[6]=_*T+y*R+g*Y+f*K,r[10]=_*L+y*N+g*X+f*j,r[14]=_*M+y*B+g*ht+f*ot,r[3]=E*w+S*x+b*H+A*U,r[7]=E*T+S*R+b*Y+A*K,r[11]=E*L+S*N+b*X+A*j,r[15]=E*M+S*B+b*ht+A*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],m=t[14],_=t[3],y=t[7],g=t[11],f=t[15];return _*(+r*l*u-s*c*u-r*o*p+n*c*p+s*o*m-n*l*m)+y*(+e*l*m-e*c*p+r*a*p-s*a*m+s*c*h-r*l*h)+g*(+e*c*u-e*o*m-r*a*u+n*a*m+r*o*h-n*c*h)+f*(-s*o*h-e*l*u+e*o*p+s*a*u-n*a*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],m=t[11],_=t[12],y=t[13],g=t[14],f=t[15],E=u*g*c-y*p*c+y*l*m-o*g*m-u*l*f+o*p*f,S=_*p*c-h*g*c-_*l*m+a*g*m+h*l*f-a*p*f,b=h*y*c-_*u*c+_*o*m-a*y*m-h*o*f+a*u*f,A=_*u*l-h*y*l-_*o*p+a*y*p+h*o*g-a*u*g,w=e*E+n*S+s*b+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return t[0]=E*T,t[1]=(y*p*r-u*g*r-y*s*m+n*g*m+u*s*f-n*p*f)*T,t[2]=(o*g*r-y*l*r+y*s*c-n*g*c-o*s*f+n*l*f)*T,t[3]=(u*l*r-o*p*r-u*s*c+n*p*c+o*s*m-n*l*m)*T,t[4]=S*T,t[5]=(h*g*r-_*p*r+_*s*m-e*g*m-h*s*f+e*p*f)*T,t[6]=(_*l*r-a*g*r-_*s*c+e*g*c+a*s*f-e*l*f)*T,t[7]=(a*p*r-h*l*r+h*s*c-e*p*c-a*s*m+e*l*m)*T,t[8]=b*T,t[9]=(_*u*r-h*y*r-_*n*m+e*y*m+h*n*f-e*u*f)*T,t[10]=(a*y*r-_*o*r+_*n*c-e*y*c-a*n*f+e*o*f)*T,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*m-e*o*m)*T,t[12]=A*T,t[13]=(h*y*s-_*u*s+_*n*p-e*y*p-h*n*g+e*u*g)*T,t[14]=(_*o*s-a*y*s-_*n*l+e*y*l+a*n*g-e*o*g)*T,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*p+e*o*p)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,p=r*c,m=r*h,_=r*u,y=a*h,g=a*u,f=o*u,E=l*c,S=l*h,b=l*u,A=n.x,w=n.y,T=n.z;return s[0]=(1-(y+f))*A,s[1]=(m+b)*A,s[2]=(_-S)*A,s[3]=0,s[4]=(m-b)*w,s[5]=(1-(p+f))*w,s[6]=(g+E)*w,s[7]=0,s[8]=(_+S)*T,s[9]=(g-E)*T,s[10]=(1-(p+y))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=vs.set(s[0],s[1],s[2]).length(),a=vs.set(s[4],s[5],s[6]).length(),o=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pn.copy(this);let c=1/r,h=1/a,u=1/o;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,e.setFromRotationMatrix(Pn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Un,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),m=(n+s)/(n-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===Un)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===vr)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Un,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),p=-(e+t)/(e-t),m=-(n+s)/(n-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===Un)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===vr)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},vs=new G,Pn=new he,ep=new G(0,0,0),np=new G(1,1,1),wi=new G,ga=new G,mn=new G,Fu=new he,ku=new Ue,cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ku.setFromEuler(this),this.setFromQuaternion(ku,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ip=0,Bu=new G,Ms=new Ue,ri=new he,xa=new G,cr=new G,sp=new G,rp=new Ue,Ou=new G(1,0,0),zu=new G(0,1,0),Hu=new G(0,0,1),Vu={type:"added"},ap={type:"removed"},bs={type:"childadded",child:null},Fl={type:"childremoved",child:null},qe=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new cn,n=new Ue,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new $t}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(Ou,t)}rotateY(t){return this.rotateOnAxis(zu,t)}rotateZ(t){return this.rotateOnAxis(Hu,t)}translateOnAxis(t,e){return Bu.copy(t).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ou,t)}translateY(t){return this.translateOnAxis(zu,t)}translateZ(t){return this.translateOnAxis(Hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xa.copy(t):xa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(cr,xa,this.up):ri.lookAt(xa,cr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(ri),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vu),bs.child=t,this.dispatchEvent(bs),bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ap),Fl.child=t,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vu),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};qe.DEFAULT_UP=new G(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new G,ai=new G,kl=new G,oi=new G,Ss=new G,Es=new G,Gu=new G,Bl=new G,Ol=new G,zl=new G,Hl=new Pe,Vl=new Pe,Gl=new Pe,li=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),ai.subVectors(n,e),kl.subVectors(t,e);let a=Ln.dot(Ln),o=Ln.dot(ai),l=Ln.dot(kl),c=ai.dot(ai),h=ai.dot(kl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,m=(c*l-o*h)*p,_=(a*h-o*l)*p;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Hl.setScalar(0),Vl.setScalar(0),Gl.setScalar(0),Hl.fromBufferAttribute(t,e),Vl.fromBufferAttribute(t,n),Gl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hl,r.x),a.addScaledVector(Vl,r.y),a.addScaledVector(Gl,r.z),a}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),ai.subVectors(t,e),Ln.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Ln.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ss.subVectors(s,n),Es.subVectors(r,n),Bl.subVectors(t,n);let l=Ss.dot(Bl),c=Es.dot(Bl);if(l<=0&&c<=0)return e.copy(n);Ol.subVectors(t,s);let h=Ss.dot(Ol),u=Es.dot(Ol);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ss,a);zl.subVectors(t,r);let m=Ss.dot(zl),_=Es.dot(zl);if(_>=0&&m<=_)return e.copy(r);let y=m*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Es,o);let g=h*_-m*u;if(g<=0&&u-h>=0&&m-_>=0)return Gu.subVectors(r,s),o=(u-h)/(u-h+(m-_)),e.copy(s).addScaledVector(Gu,o);let f=1/(g+y+p);return a=y*f,o=p*f,e.copy(n).addScaledVector(Ss,a).addScaledVector(Es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},_a={h:0,s:0,l:0};function Wl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=yc(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Wl(a,r,t+1/3),this.g=Wl(a,r,t),this.b=Wl(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let n=Xh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return ce.workingToColorSpace(Qe.copy(this),t),Math.round(se(Qe.r*255,0,255))*65536+Math.round(se(Qe.g*255,0,255))*256+Math.round(se(Qe.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=$e){ce.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(_a);let n=xr(Ai.h,_a.h,e),s=xr(Ai.s,_a.s,e),r=xr(Ai.l,_a.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Vt;Vt.NAMES=Xh;var op=0,Yn=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=$i,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=ka,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fa&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Le=class extends Yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new G,ya=new Wt,lp=0,Te=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ha,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ya.fromBufferAttribute(this,e),ya.applyMatrix3(t),this.setXY(e,ya.x,ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ha&&(t.usage=this.usage),t}};var Tr=class extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var wr=class extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}},cp=0,En=new he,Xl=new qe,Ts=new G,gn=new qn,ur=new qn,Xe=new G,Me=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mc(t)?wr:Tr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return Xl.lookAt(t),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ur.setFromBufferAttribute(o),this.morphTargetsRelative?(Xe.addVectors(gn.min,ur.min),gn.expandByPoint(Xe),Xe.addVectors(gn.max,ur.max),gn.expandByPoint(Xe)):(gn.expandByPoint(ur.min),gn.expandByPoint(ur.max))}gn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xe.fromBufferAttribute(o,c),l&&(Ts.fromBufferAttribute(t,c),Xe.add(Ts)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new G,l[L]=new G;let c=new G,h=new G,u=new G,p=new Wt,m=new Wt,_=new Wt,y=new G,g=new G;function f(L,M,x){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,x),p.fromBufferAttribute(r,L),m.fromBufferAttribute(r,M),_.fromBufferAttribute(r,x),h.sub(c),u.sub(c),m.sub(p),_.sub(p);let R=1/(m.x*_.y-_.x*m.y);isFinite(R)&&(y.copy(h).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(R),g.copy(u).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(R),o[L].add(y),o[M].add(y),o[x].add(y),l[L].add(g),l[M].add(g),l[x].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,M=E.length;L<M;++L){let x=E[L],R=x.start,N=x.count;for(let B=R,H=R+N;B<H;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let S=new G,b=new G,A=new G,w=new G;function T(L){A.fromBufferAttribute(s,L),w.copy(A);let M=o[L];S.copy(M),S.sub(A.multiplyScalar(A.dot(M))).normalize(),b.crossVectors(w,M);let R=b.dot(l[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,R)}for(let L=0,M=E.length;L<M;++L){let x=E[L],R=x.start,N=x.count;for(let B=R,H=R+N;B<H;B+=3)T(t.getX(B+0)),T(t.getX(B+1)),T(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,u=new G;if(t)for(let p=0,m=t.count;p<m;p+=3){let _=t.getX(p+0),y=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),m=0,_=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?m=l[y]*o.data.stride+o.offset:m=l[y]*h;for(let f=0;f<h;f++)p[_++]=c[m++]}return new Te(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let p=c[h],m=t(p,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,m=u.length;p<m;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wu=new he,qi=new Sr,va=new fi,Xu=new G,Ma=new G,ba=new G,Sa=new G,ql=new G,Ea=new G,qu=new G,Ta=new G,Zt=class extends qe{constructor(t=new Me,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ea.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ql.fromBufferAttribute(u,t),a?Ea.addScaledVector(ql,h):Ea.addScaledVector(ql.sub(e),h))}e.add(Ea)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(va.containsPoint(qi.origin)===!1&&(qi.intersectSphere(va,Xu)===null||qi.origin.distanceToSquared(Xu)>(t.far-t.near)**2))&&(Wu.copy(r).invert(),qi.copy(t.ray).applyMatrix4(Wu),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=p.length;_<y;_++){let g=p[_],f=a[g.materialIndex],E=Math.max(g.start,m.start),S=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let b=E,A=S;b<A;b+=3){let w=o.getX(b),T=o.getX(b+1),L=o.getX(b+2);s=wa(this,f,t,n,c,h,u,w,T,L),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let g=_,f=y;g<f;g+=3){let E=o.getX(g),S=o.getX(g+1),b=o.getX(g+2);s=wa(this,a,t,n,c,h,u,E,S,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=p.length;_<y;_++){let g=p[_],f=a[g.materialIndex],E=Math.max(g.start,m.start),S=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let b=E,A=S;b<A;b+=3){let w=b,T=b+1,L=b+2;s=wa(this,f,t,n,c,h,u,w,T,L),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let g=_,f=y;g<f;g+=3){let E=g,S=g+1,b=g+2;s=wa(this,a,t,n,c,h,u,E,S,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function up(i,t,e,n,s,r,a,o){let l;if(t.side===Oe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===hi,o),l===null)return null;Ta.copy(o),Ta.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ta);return c<e.near||c>e.far?null:{distance:c,point:Ta.clone(),object:i}}function wa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ma),i.getVertexPosition(l,ba),i.getVertexPosition(c,Sa);let h=up(i,t,e,n,Ma,ba,Sa,qu);if(h){let u=new G;li.getBarycoord(qu,Ma,ba,Sa,u),s&&(h.uv=li.getInterpolatedAttribute(s,o,l,c,u,new Wt)),r&&(h.uv1=li.getInterpolatedAttribute(r,o,l,c,u,new Wt)),a&&(h.normal=li.getInterpolatedAttribute(a,o,l,c,u,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new G,materialIndex:0};li.getNormal(Ma,ba,Sa,p.normal),h.face=p,h.barycoord=u}return h}var un=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function _(y,g,f,E,S,b,A,w,T,L,M){let x=b/T,R=A/L,N=b/2,B=A/2,H=w/2,Y=T+1,X=L+1,ht=0,U=0,K=new G;for(let j=0;j<X;j++){let ot=j*R-B;for(let xt=0;xt<Y;xt++){let D=xt*x-N;K[y]=D*E,K[g]=ot*S,K[f]=H,c.push(K.x,K.y,K.z),K[y]=0,K[g]=0,K[f]=w>0?1:-1,h.push(K.x,K.y,K.z),u.push(xt/T),u.push(1-j/L),ht+=1}}for(let j=0;j<L;j++)for(let ot=0;ot<T;ot++){let xt=p+ot+Y*j,D=p+ot+Y*(j+1),Nt=p+(ot+1)+Y*(j+1),Rt=p+(ot+1)+Y*j;l.push(xt,D,Rt),l.push(D,Nt,Rt),U+=6}o.addGroup(m,U,M),m+=U,p+=ht}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=is(i[e]);for(let s in n)t[s]=n[s]}return t}function hp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var qh={clone:is,merge:nn},dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends Yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=hp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ar=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new G,Yu=new Wt,ju=new Wt,tn=class extends Ar{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ns*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,Yu,ju),e.subVectors(ju,Yu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ws=-90,As=1,Xa=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(ws,As,t,e);s.layers=this.layers,this.add(s);let r=new tn(ws,As,t,e);r.layers=this.layers,this.add(r);let a=new tn(ws,As,t,e);a.layers=this.layers,this.add(a);let o=new tn(ws,As,t,e);o.layers=this.layers,this.add(o);let l=new tn(ws,As,t,e);l.layers=this.layers,this.add(l);let c=new tn(ws,As,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,p,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Rr=class extends on{constructor(t=[],e=es,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qa=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new un(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:pi});r.uniforms.tEquirect.value=e;let a=new Zt(s,r),o=e.minFilter;return e.minFilter===Ui&&(e.minFilter=Nn),new Xa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ee=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},pp={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),f=this._getHandJoint(c,y);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),m=.02,_=.005;c.inputState.pinching&&p>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Cr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ir=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ha,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new G,Os=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Tn=class extends Yn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rs,hr=new G,Cs=new G,Is=new G,Ps=new Wt,dr=new Wt,Yh=new he,Aa=new G,fr=new G,Ra=new G,$u=new Wt,Yl=new Wt,Zu=new Wt,Fn=class extends qe{constructor(t=new Tn){if(super(),this.isSprite=!0,this.type="Sprite",Rs===void 0){Rs=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Pr(e,5);Rs.setIndex([0,1,2,0,2,3]),Rs.setAttribute("position",new Os(n,3,0,!1)),Rs.setAttribute("uv",new Os(n,2,3,!1))}this.geometry=Rs,this.material=t,this.center=new Wt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cs.setFromMatrixScale(this.matrixWorld),Yh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Is.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-Is.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ca(Aa.set(-.5,-.5,0),Is,a,Cs,s,r),Ca(fr.set(.5,-.5,0),Is,a,Cs,s,r),Ca(Ra.set(.5,.5,0),Is,a,Cs,s,r),$u.set(0,0),Yl.set(1,0),Zu.set(1,1);let o=t.ray.intersectTriangle(Aa,fr,Ra,!1,hr);if(o===null&&(Ca(fr.set(-.5,.5,0),Is,a,Cs,s,r),Yl.set(0,1),o=t.ray.intersectTriangle(Aa,Ra,fr,!1,hr),o===null))return;let l=t.ray.origin.distanceTo(hr);l<t.near||l>t.far||e.push({distance:l,point:hr.clone(),uv:li.getInterpolation(hr,Aa,fr,Ra,$u,Yl,Zu,new Wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ca(i,t,e,n,s,r){Ps.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(dr.x=r*Ps.x-s*Ps.y,dr.y=s*Ps.x+r*Ps.y):dr.copy(Ps),i.copy(t),i.x+=dr.x,i.y+=dr.y,i.applyMatrix4(Yh)}var zs=class extends on{constructor(t=null,e=1,n=1,s,r,a,o,l,c=en,h=en,u,p){super(null,a,o,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hs=class extends Te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new he,Ku=new he,Ia=[],Ju=new qn,mp=new he,pr=new Zt,mr=new fi,jn=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),Ju.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Ju)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),mr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),t.ray.intersectsSphere(mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),Ku.multiplyMatrices(n,Ls),pr.matrixWorld=Ku,pr.raycast(t,Ia);for(let a=0,o=Ia.length;a<o;a++){let l=Ia[a];l.instanceId=r,l.object=this,e.push(l)}Ia.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zs(new Float32Array(s*this.count),s,this.count,vo,zn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},jl=new G,gp=new G,xp=new $t,Wn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jl.subVectors(n,e).cross(gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(jl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xp.getNormalMatrix(t),s=this.coplanarPoint(jl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new fi,_p=new Wt(.5,.5),Pa=new G,Vs=class{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],m=r[7],_=r[8],y=r[9],g=r[10],f=r[11],E=r[12],S=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-a,m-h,f-_,A-E).normalize(),s[1].setComponents(c+a,m+h,f+_,A+E).normalize(),s[2].setComponents(c+o,m+u,f+y,A+S).normalize(),s[3].setComponents(c-o,m-u,f-y,A-S).normalize(),n)s[4].setComponents(l,p,g,b).normalize(),s[5].setComponents(c-l,m-p,f-g,A-b).normalize();else if(s[4].setComponents(c-l,m-p,f-g,A-b).normalize(),e===Un)s[5].setComponents(c+l,m+p,f+g,A+b).normalize();else if(e===vr)s[5].setComponents(l,p,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){Yi.center.set(0,0,0);let e=_p.distanceTo(t.center);return Yi.radius=.7071067811865476+e,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Pa.x=s.normal.x>0?t.max.x:t.min.x,Pa.y=s.normal.y>0?t.max.y:t.min.y,Pa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Gs=class extends Yn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qu=new he,tc=new Sr,La=new fi,Da=new G,Lr=class extends qe{constructor(t=new Me,e=new Gs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),La.radius+=r,t.ray.intersectsSphere(La)===!1)return;Qu.copy(s).invert(),tc.copy(t.ray).applyMatrix4(Qu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let _=p,y=m;_<y;_++){let g=c.getX(_);Da.fromBufferAttribute(u,g),th(Da,g,l,s,t,e,this)}}else{let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=p,y=m;_<y;_++)Da.fromBufferAttribute(u,_),th(Da,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function th(i,t,e,n,s,r,a){let o=tc.distanceSqToPoint(i);if(o<e){let l=new G;tc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Pi=class extends on{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Dr=class extends on{constructor(t,e,n=Ni,s,r,a,o=en,l=en,c,h=Us,u=1){if(h!==Us&&h!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ur=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},wn=class i extends Me{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,p=e,m=2*u+p,_=n*2+r,y=s+1,g=new G,f=new G;for(let E=0;E<=_;E++){let S=0,b=0,A=0,w=0;if(E<=n){let M=E/n,x=M*Math.PI/2;b=-h-t*Math.cos(x),A=t*Math.sin(x),w=-t*Math.cos(x),S=M*u}else if(E<=n+r){let M=(E-n)/r;b=-h+M*e,A=t,w=0,S=u+M*p}else{let M=(E-n-r)/n,x=M*Math.PI/2;b=h+t*Math.sin(x),A=t*Math.cos(x),w=t*Math.sin(x),S=u+p+M*u}let T=Math.max(0,Math.min(1,S/m)),L=0;E===0?L=.5/s:E===_&&(L=-.5/s);for(let M=0;M<=s;M++){let x=M/s,R=x*Math.PI*2,N=Math.sin(R),B=Math.cos(R);f.x=-A*B,f.y=b,f.z=A*N,o.push(f.x,f.y,f.z),g.set(-A*B,w,A*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(x+L,T)}if(E>0){let M=(E-1)*y;for(let x=0;x<s;x++){let R=M+x,N=M+x+1,B=E*y+x,H=E*y+x+1;a.push(R,N,B),a.push(N,H,B)}}}this.setIndex(a),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},kn=class i extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new G,h=new Wt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let m=n+u/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},we=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],m=[],_=0,y=[],g=n/2,f=0;E(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(p,3)),this.setAttribute("uv",new oe(m,2));function E(){let b=new G,A=new G,w=0,T=(e-t)/n;for(let L=0;L<=r;L++){let M=[],x=L/r,R=x*(e-t)+t;for(let N=0;N<=s;N++){let B=N/s,H=B*l+o,Y=Math.sin(H),X=Math.cos(H);A.x=R*Y,A.y=-x*n+g,A.z=R*X,u.push(A.x,A.y,A.z),b.set(Y,T,X).normalize(),p.push(b.x,b.y,b.z),m.push(B,1-x),M.push(_++)}y.push(M)}for(let L=0;L<s;L++)for(let M=0;M<r;M++){let x=y[M][L],R=y[M+1][L],N=y[M+1][L+1],B=y[M][L+1];(t>0||M!==0)&&(h.push(x,R,B),w+=3),(e>0||M!==r-1)&&(h.push(R,N,B),w+=3)}c.addGroup(f,w,0),f+=w}function S(b){let A=_,w=new Wt,T=new G,L=0,M=b===!0?t:e,x=b===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*x,0),p.push(0,x,0),m.push(.5,.5),_++;let R=_;for(let N=0;N<=s;N++){let H=N/s*l+o,Y=Math.cos(H),X=Math.sin(H);T.x=M*X,T.y=g*x,T.z=M*Y,u.push(T.x,T.y,T.z),p.push(0,x,0),w.x=Y*.5+.5,w.y=X*.5*x+.5,m.push(w.x,w.y),_++}for(let N=0;N<s;N++){let B=A+N,H=R+N;b===!0?h.push(H,H+1,B):h.push(H+1,H,B),L+=3}c.addGroup(f,L,b===!0?1:2),f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ye=class i extends we{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Nr=class i extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let S=new G,b=new G,A=new G;for(let w=0;w<e.length;w+=3)m(e[w+0],S),m(e[w+1],b),m(e[w+2],A),l(S,b,A,E)}function l(E,S,b,A){let w=A+1,T=[];for(let L=0;L<=w;L++){T[L]=[];let M=E.clone().lerp(b,L/w),x=S.clone().lerp(b,L/w),R=w-L;for(let N=0;N<=R;N++)N===0&&L===w?T[L][N]=M:T[L][N]=M.clone().lerp(x,N/R)}for(let L=0;L<w;L++)for(let M=0;M<2*(w-L)-1;M++){let x=Math.floor(M/2);M%2===0?(p(T[L][x+1]),p(T[L+1][x]),p(T[L][x])):(p(T[L][x+1]),p(T[L+1][x+1]),p(T[L+1][x]))}}function c(E){let S=new G;for(let b=0;b<r.length;b+=3)S.x=r[b+0],S.y=r[b+1],S.z=r[b+2],S.normalize().multiplyScalar(E),r[b+0]=S.x,r[b+1]=S.y,r[b+2]=S.z}function h(){let E=new G;for(let S=0;S<r.length;S+=3){E.x=r[S+0],E.y=r[S+1],E.z=r[S+2];let b=g(E)/2/Math.PI+.5,A=f(E)/Math.PI+.5;a.push(b,1-A)}_(),u()}function u(){for(let E=0;E<a.length;E+=6){let S=a[E+0],b=a[E+2],A=a[E+4],w=Math.max(S,b,A),T=Math.min(S,b,A);w>.9&&T<.1&&(S<.2&&(a[E+0]+=1),b<.2&&(a[E+2]+=1),A<.2&&(a[E+4]+=1))}}function p(E){r.push(E.x,E.y,E.z)}function m(E,S){let b=E*3;S.x=t[b+0],S.y=t[b+1],S.z=t[b+2]}function _(){let E=new G,S=new G,b=new G,A=new G,w=new Wt,T=new Wt,L=new Wt;for(let M=0,x=0;M<r.length;M+=9,x+=6){E.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),b.set(r[M+6],r[M+7],r[M+8]),w.set(a[x+0],a[x+1]),T.set(a[x+2],a[x+3]),L.set(a[x+4],a[x+5]),A.copy(E).add(S).add(b).divideScalar(3);let R=g(A);y(w,x+0,E,R),y(T,x+2,S,R),y(L,x+4,b,R)}}function y(E,S,b,A){A<0&&E.x===1&&(a[S]=E.x-1),b.x===0&&b.z===0&&(a[S]=A/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function f(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Ji=class i extends Nr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Bn=class i extends Nr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Qi=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,p=e/l,m=[],_=[],y=[],g=[];for(let f=0;f<h;f++){let E=f*p-a;for(let S=0;S<c;S++){let b=S*u-r;_.push(b,-E,0),y.push(0,0,1),g.push(S/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<o;E++){let S=E+c*f,b=E+c*(f+1),A=E+1+c*(f+1),w=E+1+c*f;m.push(S,b,w),m.push(b,A,w)}this.setIndex(m),this.setAttribute("position",new oe(_,3)),this.setAttribute("normal",new oe(y,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Fr=class i extends Me{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,p=(e-t)/s,m=new G,_=new Wt;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let f=r+g/n*a;m.x=u*Math.cos(f),m.y=u*Math.sin(f),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,h.push(_.x,_.y)}u+=p}for(let y=0;y<s;y++){let g=y*(n+1);for(let f=0;f<n;f++){let E=f+g,S=E,b=E+n+1,A=E+n+2,w=E+1;o.push(S,b,w),o.push(b,A,w)}}this.setIndex(o),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var xn=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new G,p=new G,m=[],_=[],y=[],g=[];for(let f=0;f<=n;f++){let E=[],S=f/n,b=0;f===0&&a===0?b=.5/e:f===n&&l===Math.PI&&(b=-.5/e);for(let A=0;A<=e;A++){let w=A/e;u.x=-t*Math.cos(s+w*r)*Math.sin(a+S*o),u.y=t*Math.cos(a+S*o),u.z=t*Math.sin(s+w*r)*Math.sin(a+S*o),_.push(u.x,u.y,u.z),p.copy(u).normalize(),y.push(p.x,p.y,p.z),g.push(w+b,1-S),E.push(c++)}h.push(E)}for(let f=0;f<n;f++)for(let E=0;E<e;E++){let S=h[f][E+1],b=h[f][E],A=h[f+1][E],w=h[f+1][E+1];(f!==0||a>0)&&m.push(S,b,w),(f!==n-1||l<Math.PI)&&m.push(b,A,w)}this.setIndex(m),this.setAttribute("position",new oe(_,3)),this.setAttribute("normal",new oe(y,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $n=class i extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new G,u=new G,p=new G;for(let m=0;m<=n;m++)for(let _=0;_<=s;_++){let y=_/s*r,g=m/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(y),u.y=(t+e*Math.cos(g))*Math.sin(y),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(_/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=s;_++){let y=(s+1)*m+_-1,g=(s+1)*(m-1)+_-1,f=(s+1)*(m-1)+_,E=(s+1)*m+_;a.push(y,g,E),a.push(g,f,E)}this.setIndex(a),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ze=class extends Yn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Vt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ya=class extends Yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ja=class extends Yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ua(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function yp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$a=class extends ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zl,endingEnd:Zl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kl:r=t,o=2*e-n;break;case Jl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kl:a=t,l=2*n-e;break;case Jl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),y=_*_,g=y*_,f=-p*g+2*p*y-p*_,E=(1+p)*g+(-1.5-2*p)*y+(-.5+p)*_+1,S=(-1-m)*g+(1.5+m)*y+.5*_,b=m*g-m*y;for(let A=0;A!==o;++A)r[A]=f*a[h+A]+E*a[c+A]+S*a[l+A]+b*a[u+A];return r}},Za=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*u+a[l+p]*h;return r}},Ka=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ua(e,this.TimeBufferType),this.values=Ua(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ua(t.times,Array),values:Ua(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $a(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case _r:e=this.InterpolantFactoryMethodDiscrete;break;case za:e=this.InterpolantFactoryMethodLinear;break;case Na:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Na}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&yp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Na,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,p=u-n,m=u+n;for(let _=0;_!==n;++_){let y=e[u+_];if(y!==e[p+_]||y!==e[m+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,p=a*n;for(let m=0;m!==n;++m)e[p+m]=e[u+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=za;var Li=class extends _n{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=_r;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};Ja.prototype.ValueTypeName="color";var Qa=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};Qa.prototype.ValueTypeName="number";var to=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ue.slerpFlat(r,0,a,c-o,a,c,l);return r}},kr=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new to(this.times,this.values,this.getValueSize(),t)}};kr.prototype.ValueTypeName="quaternion";kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends _n{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=_r;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};eo.prototype.ValueTypeName="vector";var no=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let m=c[u],_=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},jh=new no,io=class{constructor(t){this.manager=t!==void 0?t:jh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};io.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Or=class extends Br{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},$l=new he,eh=new G,nh=new G,ec=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;eh.setFromMatrixPosition(t.matrixWorld),e.position.copy(eh),nh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nh),e.updateMatrixWorld(),$l.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($l,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($l)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var zr=class extends Ar{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nc=class extends ec{constructor(){super(new zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends Br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new nc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var so=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Sc="\\[\\]\\.:\\/",vp=new RegExp("["+Sc+"]","g"),Ec="[^"+Sc+"]",Mp="[^"+Sc.replace("\\.","")+"]",bp=/((?:WC+[\/:])*)/.source.replace("WC",Ec),Sp=/(WCOD+)?/.source.replace("WCOD",Mp),Ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ec),Tp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ec),wp=new RegExp("^"+bp+Sp+Ep+Tp+"$"),Ap=["material","materials","bones","map"],ic=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vp,"")}static parseTrackName(t){let e=wp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ap.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=ic;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hy=new Float32Array(1);function Tc(i,t,e,n){let s=Rp(n);switch(e){case fc:return i*t;case vo:return i*t/s.components*s.byteLength;case Mo:return i*t/s.components*s.byteLength;case mc:return i*t*2/s.components*s.byteLength;case bo:return i*t*2/s.components*s.byteLength;case pc:return i*t*3/s.components*s.byteLength;case hn:return i*t*4/s.components*s.byteLength;case So:return i*t*4/s.components*s.byteLength;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yr:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case To:case Ao:return Math.max(i,16)*Math.max(t,8)/4;case Eo:case wo:return Math.max(i,8)*Math.max(t,8)/2;case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ko:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xo:case qo:case Yo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jo:case $o:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zo:case Ko:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rp(i){switch(i){case On:case cc:return{byteLength:1,components:1};case Ws:case uc:case Xs:return{byteLength:2,components:1};case _o:case yo:return{byteLength:2,components:4};case Ni:case xo:case zn:return{byteLength:4,components:1};case hc:case dc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function _d(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Fp(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((m,_)=>m.start-_.start);let p=0;for(let m=1;m<u.length;m++){let _=u[p],y=u[m];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++p,u[p]=y)}u.length=p+1;for(let m=0,_=u.length;m<_;m++){let y=u[m];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bp=`#ifdef USE_ALPHAHASH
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
#endif`,Op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gp=`#ifdef USE_AOMAP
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
#endif`,Wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xp=`#ifdef USE_BATCHING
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
#endif`,qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$p=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zp=`#ifdef USE_IRIDESCENCE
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
#endif`,Kp=`#ifdef USE_BUMPMAP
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,am=`#define PI 3.141592653589793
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
} // validated`,om=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lm=`vec3 transformedNormal = objectNormal;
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
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Em=`#ifdef USE_GRADIENTMAP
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
}`,Tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rm=`uniform bool receiveShadow;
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
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Um=`PhysicalMaterial material;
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
#endif`,Nm=`struct PhysicalMaterial {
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
}`,Fm=`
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qm=`#if defined( USE_POINTS_UV )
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
#endif`,Ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$m=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,r0=`#ifdef USE_NORMALMAP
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
#endif`,a0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M0=`float getShadowMask() {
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
}`,b0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,E0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,w0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R0=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k0=`uniform sampler2D t2D;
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`#include <common>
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
}`,G0=`#if DEPTH_PACKING == 3200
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
}`,W0=`#define DISTANCE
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
}`,X0=`#define DISTANCE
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`uniform float scale;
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
}`,$0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,K0=`uniform vec3 diffuse;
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
}`,J0=`#define LAMBERT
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
}`,Q0=`#define LAMBERT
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
}`,tg=`#define MATCAP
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
}`,eg=`#define MATCAP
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
}`,ng=`#define NORMAL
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
}`,ig=`#define NORMAL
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
}`,sg=`#define PHONG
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
}`,rg=`#define PHONG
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
}`,ag=`#define STANDARD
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
}`,og=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,cg=`#define TOON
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
}`,ug=`uniform float size;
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
}`,hg=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,fg=`uniform vec3 color;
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
}`,pg=`uniform float rotation;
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
}`,mg=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:kp,alphahash_pars_fragment:Bp,alphamap_fragment:Op,alphamap_pars_fragment:zp,alphatest_fragment:Hp,alphatest_pars_fragment:Vp,aomap_fragment:Gp,aomap_pars_fragment:Wp,batching_pars_vertex:Xp,batching_vertex:qp,begin_vertex:Yp,beginnormal_vertex:jp,bsdfs:$p,iridescence_fragment:Zp,bumpmap_pars_fragment:Kp,clipping_planes_fragment:Jp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:tm,clipping_planes_vertex:em,color_fragment:nm,color_pars_fragment:im,color_pars_vertex:sm,color_vertex:rm,common:am,cube_uv_reflection_fragment:om,defaultnormal_vertex:lm,displacementmap_pars_vertex:cm,displacementmap_vertex:um,emissivemap_fragment:hm,emissivemap_pars_fragment:dm,colorspace_fragment:fm,colorspace_pars_fragment:pm,envmap_fragment:mm,envmap_common_pars_fragment:gm,envmap_pars_fragment:xm,envmap_pars_vertex:_m,envmap_physical_pars_fragment:Cm,envmap_vertex:ym,fog_vertex:vm,fog_pars_vertex:Mm,fog_fragment:bm,fog_pars_fragment:Sm,gradientmap_pars_fragment:Em,lightmap_pars_fragment:Tm,lights_lambert_fragment:wm,lights_lambert_pars_fragment:Am,lights_pars_begin:Rm,lights_toon_fragment:Im,lights_toon_pars_fragment:Pm,lights_phong_fragment:Lm,lights_phong_pars_fragment:Dm,lights_physical_fragment:Um,lights_physical_pars_fragment:Nm,lights_fragment_begin:Fm,lights_fragment_maps:km,lights_fragment_end:Bm,logdepthbuf_fragment:Om,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:Hm,logdepthbuf_vertex:Vm,map_fragment:Gm,map_pars_fragment:Wm,map_particle_fragment:Xm,map_particle_pars_fragment:qm,metalnessmap_fragment:Ym,metalnessmap_pars_fragment:jm,morphinstance_vertex:$m,morphcolor_vertex:Zm,morphnormal_vertex:Km,morphtarget_pars_vertex:Jm,morphtarget_vertex:Qm,normal_fragment_begin:t0,normal_fragment_maps:e0,normal_pars_fragment:n0,normal_pars_vertex:i0,normal_vertex:s0,normalmap_pars_fragment:r0,clearcoat_normal_fragment_begin:a0,clearcoat_normal_fragment_maps:o0,clearcoat_pars_fragment:l0,iridescence_pars_fragment:c0,opaque_fragment:u0,packing:h0,premultiplied_alpha_fragment:d0,project_vertex:f0,dithering_fragment:p0,dithering_pars_fragment:m0,roughnessmap_fragment:g0,roughnessmap_pars_fragment:x0,shadowmap_pars_fragment:_0,shadowmap_pars_vertex:y0,shadowmap_vertex:v0,shadowmask_pars_fragment:M0,skinbase_vertex:b0,skinning_pars_vertex:S0,skinning_vertex:E0,skinnormal_vertex:T0,specularmap_fragment:w0,specularmap_pars_fragment:A0,tonemapping_fragment:R0,tonemapping_pars_fragment:C0,transmission_fragment:I0,transmission_pars_fragment:P0,uv_pars_fragment:L0,uv_pars_vertex:D0,uv_vertex:U0,worldpos_vertex:N0,background_vert:F0,background_frag:k0,backgroundCube_vert:B0,backgroundCube_frag:O0,cube_vert:z0,cube_frag:H0,depth_vert:V0,depth_frag:G0,distanceRGBA_vert:W0,distanceRGBA_frag:X0,equirect_vert:q0,equirect_frag:Y0,linedashed_vert:j0,linedashed_frag:$0,meshbasic_vert:Z0,meshbasic_frag:K0,meshlambert_vert:J0,meshlambert_frag:Q0,meshmatcap_vert:tg,meshmatcap_frag:eg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:sg,meshphong_frag:rg,meshphysical_vert:ag,meshphysical_frag:og,meshtoon_vert:lg,meshtoon_frag:cg,points_vert:ug,points_frag:hg,shadow_vert:dg,shadow_frag:fg,sprite_vert:pg,sprite_frag:mg},wt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Kn={basic:{uniforms:nn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:nn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:nn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:nn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:nn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:nn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:nn([wt.points,wt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:nn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:nn([wt.common,wt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:nn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:nn([wt.sprite,wt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:nn([wt.common,wt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:nn([wt.lights,wt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Kn.physical={uniforms:nn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Jo={r:0,b:0,g:0},ss=new cn,gg=new he;function xg(i,t,e,n,s,r,a){let o=new Vt(0),l=r===!0?0:1,c,h,u=null,p=0,m=null;function _(S){let b=S.isScene===!0?S.background:null;return b&&b.isTexture&&(b=(S.backgroundBlurriness>0?e:t).get(b)),b}function y(S){let b=!1,A=_(S);A===null?f(o,l):A&&A.isColor&&(f(A,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,b){let A=_(b);A&&(A.isCubeTexture||A.mapping===Gr)?(h===void 0&&(h=new Zt(new un(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:is(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ss.copy(b.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(ss)),h.material.toneMapped=ce.getTransfer(A.colorSpace)!==pe,(u!==A||p!==A.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,p=A.version,m=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Zt(new Qi(2,2),new ze({name:"BackgroundMaterial",uniforms:is(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ce.getTransfer(A.colorSpace)!==pe,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||p!==A.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,p=A.version,m=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,b){S.getRGB(Jo,bc(i)),n.buffers.color.setClear(Jo.r,Jo.g,Jo.b,b,a)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),l=b,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(o,l)},render:y,addToRenderList:g,dispose:E}}function _g(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(x,R,N,B,H){let Y=!1,X=u(B,N,R);r!==X&&(r=X,c(r.object)),Y=m(x,B,N,H),Y&&_(x,B,N,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,b(x,R,N,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,R,N){let B=N.wireframe===!0,H=n[x.id];H===void 0&&(H={},n[x.id]=H);let Y=H[R.id];Y===void 0&&(Y={},H[R.id]=Y);let X=Y[B];return X===void 0&&(X=p(l()),Y[B]=X),X}function p(x){let R=[],N=[],B=[];for(let H=0;H<e;H++)R[H]=0,N[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:B,object:x,attributes:{},index:null}}function m(x,R,N,B){let H=r.attributes,Y=R.attributes,X=0,ht=N.getAttributes();for(let U in ht)if(ht[U].location>=0){let j=H[U],ot=Y[U];if(ot===void 0&&(U==="instanceMatrix"&&x.instanceMatrix&&(ot=x.instanceMatrix),U==="instanceColor"&&x.instanceColor&&(ot=x.instanceColor)),j===void 0||j.attribute!==ot||ot&&j.data!==ot.data)return!0;X++}return r.attributesNum!==X||r.index!==B}function _(x,R,N,B){let H={},Y=R.attributes,X=0,ht=N.getAttributes();for(let U in ht)if(ht[U].location>=0){let j=Y[U];j===void 0&&(U==="instanceMatrix"&&x.instanceMatrix&&(j=x.instanceMatrix),U==="instanceColor"&&x.instanceColor&&(j=x.instanceColor));let ot={};ot.attribute=j,j&&j.data&&(ot.data=j.data),H[U]=ot,X++}r.attributes=H,r.attributesNum=X,r.index=B}function y(){let x=r.newAttributes;for(let R=0,N=x.length;R<N;R++)x[R]=0}function g(x){f(x,0)}function f(x,R){let N=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;N[x]=1,B[x]===0&&(i.enableVertexAttribArray(x),B[x]=1),H[x]!==R&&(i.vertexAttribDivisor(x,R),H[x]=R)}function E(){let x=r.newAttributes,R=r.enabledAttributes;for(let N=0,B=R.length;N<B;N++)R[N]!==x[N]&&(i.disableVertexAttribArray(N),R[N]=0)}function S(x,R,N,B,H,Y,X){X===!0?i.vertexAttribIPointer(x,R,N,H,Y):i.vertexAttribPointer(x,R,N,B,H,Y)}function b(x,R,N,B){y();let H=B.attributes,Y=N.getAttributes(),X=R.defaultAttributeValues;for(let ht in Y){let U=Y[ht];if(U.location>=0){let K=H[ht];if(K===void 0&&(ht==="instanceMatrix"&&x.instanceMatrix&&(K=x.instanceMatrix),ht==="instanceColor"&&x.instanceColor&&(K=x.instanceColor)),K!==void 0){let j=K.normalized,ot=K.itemSize,xt=t.get(K);if(xt===void 0)continue;let D=xt.buffer,Nt=xt.type,Rt=xt.bytesPerElement,Q=Nt===i.INT||Nt===i.UNSIGNED_INT||K.gpuType===xo;if(K.isInterleavedBufferAttribute){let st=K.data,Mt=st.stride,Dt=K.offset;if(st.isInstancedInterleavedBuffer){for(let At=0;At<U.locationSize;At++)f(U.location+At,st.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let At=0;At<U.locationSize;At++)g(U.location+At);i.bindBuffer(i.ARRAY_BUFFER,D);for(let At=0;At<U.locationSize;At++)S(U.location+At,ot/U.locationSize,Nt,j,Mt*Rt,(Dt+ot/U.locationSize*At)*Rt,Q)}else{if(K.isInstancedBufferAttribute){for(let st=0;st<U.locationSize;st++)f(U.location+st,K.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let st=0;st<U.locationSize;st++)g(U.location+st);i.bindBuffer(i.ARRAY_BUFFER,D);for(let st=0;st<U.locationSize;st++)S(U.location+st,ot/U.locationSize,Nt,j,ot*Rt,ot/U.locationSize*st*Rt,Q)}}else if(X!==void 0){let j=X[ht];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(U.location,j);break;case 3:i.vertexAttrib3fv(U.location,j);break;case 4:i.vertexAttrib4fv(U.location,j);break;default:i.vertexAttrib1fv(U.location,j)}}}}E()}function A(){L();for(let x in n){let R=n[x];for(let N in R){let B=R[N];for(let H in B)h(B[H].object),delete B[H];delete R[N]}delete n[x]}}function w(x){if(n[x.id]===void 0)return;let R=n[x.id];for(let N in R){let B=R[N];for(let H in B)h(B[H].object),delete B[H];delete R[N]}delete n[x.id]}function T(x){for(let R in n){let N=n[R];if(N[x.id]===void 0)continue;let B=N[x.id];for(let H in B)h(B[H].object),delete B[H];delete N[x.id]}}function L(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:g,disableUnusedAttributes:E}}function yg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_];e.update(m,n,1)}function l(c,h,u,p){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)a(c[_],h[_],p[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let _=0;for(let y=0;y<u;y++)_+=h[y]*p[y];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function vg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==hn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let L=T===Xs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==On&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==zn&&!L)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=_>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:b,vertexTextures:A,maxSamples:w}}function Mg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Wn,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let m=u.length!==0||p||n!==0||s;return s=p,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,m){let _=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,f=i.get(u);if(!s||_===null||_.length===0||r&&!g)r?h(null):c();else{let E=r?0:n,S=E*4,b=f.clippingState||null;l.value=b,b=h(_,p,S,m);for(let A=0;A!==S;++A)b[A]=e[A];f.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,m,_){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,_!==!0||g===null){let f=m+y*4,E=p.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<f)&&(g=new Float32Array(f));for(let S=0,b=m;S!==y;++S,b+=4)a.copy(u[S]).applyMatrix4(E,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function bg(i){let t=new WeakMap;function e(a,o){return o===po?a.mapping=es:o===mo&&(a.mapping=ns),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===po||o===mo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new qa(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var $s=4,$h=[.125,.215,.35,.446,.526,.582],os=20,wc=new zr,Zh=new Vt,Ac=null,Rc=0,Cc=0,Ic=!1,as=(1+Math.sqrt(5))/2,js=1/as,Kh=[new G(-as,js,0),new G(as,js,0),new G(-js,0,as),new G(js,0,as),new G(0,as,-js),new G(0,as,js),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Sg=new G,el=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Sg}=r;Ac=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ac,Rc,Cc),this._renderer.xr.enabled=Ic,t.scissorTest=!1,Qo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===es||t.mapping===ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ac=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Xs,format:hn,colorSpace:Ki,depthBuffer:!1},s=Jh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Eg(r)),this._blurMaterial=Tg(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,wc)}_sceneToCubeUV(t,e,n,s,r){let l=new tn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,m=u.toneMapping;u.getClearColor(Zh),u.toneMapping=mi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let y=new Le({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),g=new Zt(new un,y),f=!1,E=t.background;E?E.isColor&&(y.color.copy(E),t.background=null,f=!0):(y.color.copy(Zh),f=!0);for(let S=0;S<6;S++){let b=S%3;b===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):b===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let A=this._cubeSize;Qo(s,b*A,S>2?A:0,A,A),u.setRenderTarget(s),f&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=m,u.autoClear=p,t.background=E}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===es||t.mapping===ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=td()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Zt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Qo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,wc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Kh[(s-r-1)%Kh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Zt(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*os-1),y=r/_,g=isFinite(r)?1+Math.floor(h*y):os;g>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${os}`);let f=[],E=0;for(let T=0;T<os;++T){let L=T/y,M=Math.exp(-L*L/2);f.push(M),T===0?E+=M:T<g&&(E+=2*M)}for(let T=0;T<f.length;T++)f[T]=f[T]/E;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:S}=this;p.dTheta.value=_,p.mipInt.value=S-n;let b=this._sizeLods[s],A=3*b*(s>S-$s?s-S+$s:0),w=4*(this._cubeSize-b);Qo(e,A,w,3*b,2*b),l.setRenderTarget(e),l.render(u,wc)}};function Eg(i){let t=[],e=[],n=[],s=i,r=i-$s+1+$h.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-$s?l=$h[a-i+$s-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,_=6,y=3,g=2,f=1,E=new Float32Array(y*_*m),S=new Float32Array(g*_*m),b=new Float32Array(f*_*m);for(let w=0;w<m;w++){let T=w%3*2/3-1,L=w>2?0:-1,M=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];E.set(M,y*_*w),S.set(p,g*_*w);let x=[w,w,w,w,w,w];b.set(x,f*_*w)}let A=new Me;A.setAttribute("position",new Te(E,y)),A.setAttribute("uv",new Te(S,g)),A.setAttribute("faceIndex",new Te(b,f)),t.push(A),s>$s&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jh(i,t,e){let n=new Xn(i,t,e);return n.texture.mapping=Gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Tg(i,t,e){let n=new Float32Array(os),s=new G(0,1,0);return new ze({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Qh(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function td(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function zc(){return`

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
	`}function wg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===po||l===mo,h=l===es||l===ns;if(c||h){let u=t.get(o),p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new el(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new el(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Ag(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Fs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Rg(i,t,e,n){let s={},r=new WeakMap;function a(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let _ in p.attributes)t.remove(p.attributes[_]);p.removeEventListener("dispose",a),delete s[p.id];let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(u,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(u){let p=u.attributes;for(let m in p)t.update(p[m],i.ARRAY_BUFFER)}function c(u){let p=[],m=u.index,_=u.attributes.position,y=0;if(m!==null){let E=m.array;y=m.version;for(let S=0,b=E.length;S<b;S+=3){let A=E[S+0],w=E[S+1],T=E[S+2];p.push(A,w,w,T,T,A)}}else if(_!==void 0){let E=_.array;y=_.version;for(let S=0,b=E.length/3-1;S<b;S+=3){let A=S+0,w=S+1,T=S+2;p.push(A,w,w,T,T,A)}}else return;let g=new(Mc(p)?wr:Tr)(p,1);g.version=y;let f=r.get(u);f&&t.remove(f),r.set(u,g)}function h(u){let p=r.get(u);if(p){let m=u.index;m!==null&&p.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Cg(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,m){i.drawElements(n,m,r,p*a),e.update(m,n,1)}function c(p,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,p*a,_),e.update(m,n,_))}function h(p,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,_);let g=0;for(let f=0;f<_;f++)g+=m[f];e.update(g,n,1)}function u(p,m,_,y){if(_===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)c(p[f]/a,m[f],y[f]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,y,0,_);let f=0;for(let E=0;E<_;E++)f+=m[E]*y[E];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ig(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Pg(i,t,e){let n=new WeakMap,s=new Pe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==u){let M=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],S=0;m===!0&&(S=1),_===!0&&(S=2),y===!0&&(S=3);let b=o.attributes.position.count*S,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*A*4*u),T=new br(w,b,A,u);T.type=zn,T.needsUpdate=!0;let L=S*4;for(let x=0;x<u;x++){let R=g[x],N=f[x],B=E[x],H=b*A*4*x;for(let Y=0;Y<R.count;Y++){let X=Y*L;m===!0&&(s.fromBufferAttribute(R,Y),w[H+X+0]=s.x,w[H+X+1]=s.y,w[H+X+2]=s.z,w[H+X+3]=0),_===!0&&(s.fromBufferAttribute(N,Y),w[H+X+4]=s.x,w[H+X+5]=s.y,w[H+X+6]=s.z,w[H+X+7]=0),y===!0&&(s.fromBufferAttribute(B,Y),w[H+X+8]=s.x,w[H+X+9]=s.y,w[H+X+10]=s.z,w[H+X+11]=B.itemSize===4?s.w:1)}}p={count:u,texture:T,size:new Wt(b,A)},n.set(o,p),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Lg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var yd=new on,ed=new Dr(1,1),vd=new br,Md=new Wa,bd=new Rr,nd=[],id=[],sd=new Float32Array(16),rd=new Float32Array(9),ad=new Float32Array(4);function Ks(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nd[s];if(r===void 0&&(r=new Float32Array(s),nd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function il(i,t){let e=id[t];e===void 0&&(e=new Int32Array(t),id[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function kg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;ad.set(n),i.uniformMatrix2fv(this.addr,!1,ad),Ve(e,n)}}function Bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;rd.set(n),i.uniformMatrix3fv(this.addr,!1,rd),Ve(e,n)}}function Og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;sd.set(n),i.uniformMatrix4fv(this.addr,!1,sd),Ve(e,n)}}function zg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function Wg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ed.compareFunction=xc,r=ed):r=yd,e.setTexture2D(t||r,s)}function $g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Md,s)}function Zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||bd,s)}function Kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vd,s)}function Jg(i){switch(i){case 5126:return Dg;case 35664:return Ug;case 35665:return Ng;case 35666:return Fg;case 35674:return kg;case 35675:return Bg;case 35676:return Og;case 5124:case 35670:return zg;case 35667:case 35671:return Hg;case 35668:case 35672:return Vg;case 35669:case 35673:return Gg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Kg}}function Qg(i,t){i.uniform1fv(this.addr,t)}function tx(i,t){let e=Ks(t,this.size,2);i.uniform2fv(this.addr,e)}function ex(i,t){let e=Ks(t,this.size,3);i.uniform3fv(this.addr,e)}function nx(i,t){let e=Ks(t,this.size,4);i.uniform4fv(this.addr,e)}function ix(i,t){let e=Ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sx(i,t){let e=Ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rx(i,t){let e=Ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ax(i,t){i.uniform1iv(this.addr,t)}function ox(i,t){i.uniform2iv(this.addr,t)}function lx(i,t){i.uniform3iv(this.addr,t)}function cx(i,t){i.uniform4iv(this.addr,t)}function ux(i,t){i.uniform1uiv(this.addr,t)}function hx(i,t){i.uniform2uiv(this.addr,t)}function dx(i,t){i.uniform3uiv(this.addr,t)}function fx(i,t){i.uniform4uiv(this.addr,t)}function px(i,t,e){let n=this.cache,s=t.length,r=il(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||yd,r[a])}function mx(i,t,e){let n=this.cache,s=t.length,r=il(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Md,r[a])}function gx(i,t,e){let n=this.cache,s=t.length,r=il(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||bd,r[a])}function xx(i,t,e){let n=this.cache,s=t.length,r=il(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||vd,r[a])}function _x(i){switch(i){case 5126:return Qg;case 35664:return tx;case 35665:return ex;case 35666:return nx;case 35674:return ix;case 35675:return sx;case 35676:return rx;case 5124:case 35670:return ax;case 35667:case 35671:return ox;case 35668:case 35672:return lx;case 35669:case 35673:return cx;case 5125:return ux;case 36294:return hx;case 36295:return dx;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return gx;case 36289:case 36303:case 36311:case 36292:return xx}}var Lc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jg(e.type)}},Dc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_x(e.type)}},Uc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Pc=/(\w+)(\])?(\[|\.)?/g;function od(i,t){i.seq.push(t),i.map[t.id]=t}function yx(i,t,e){let n=i.name,s=n.length;for(Pc.lastIndex=0;;){let r=Pc.exec(n),a=Pc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){od(e,c===void 0?new Lc(o,i,t):new Dc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Uc(o),od(e,u)),e=u}}}var Zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);yx(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ld(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vx=37297,Mx=0;function bx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var cd=new $t;function Sx(i){ce._getMatrix(cd,ce.workingColorSpace,i);let t=`mat3( ${cd.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case yr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ud(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+bx(i.getShaderSource(t),o)}else return r}function Ex(i,t){let e=Sx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Tx(i,t){let e;switch(t){case wh:e="Linear";break;case Ah:e="Reinhard";break;case Rh:e="Cineon";break;case fo:e="ACESFilmic";break;case Ih:e="AgX";break;case Ph:e="Neutral";break;case Ch:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tl=new G;function wx(){ce.getLuminanceCoefficients(tl);let i=tl.x.toFixed(4),t=tl.y.toFixed(4),e=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ax(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function Rx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function $r(i){return i!==""}function hd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(i){return i.replace(Ix,Lx)}var Px=new Map;function Lx(i,t){let e=Kt[t];if(e===void 0){let n=Px.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Nc(e)}var Dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(i){return i.replace(Dx,Ux)}function Ux(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Nx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vr?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===rh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zn&&(t="SHADOWMAP_TYPE_VSM"),t}function Fx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case es:case ns:t="ENVMAP_TYPE_CUBE";break;case Gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ns&&(t="ENVMAP_MODE_REFRACTION"),t}function Bx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case oc:t="ENVMAP_BLENDING_MULTIPLY";break;case Eh:t="ENVMAP_BLENDING_MIX";break;case Th:t="ENVMAP_BLENDING_ADD";break}return t}function Ox(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function zx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Nx(e),c=Fx(e),h=kx(e),u=Bx(e),p=Ox(e),m=Ax(e),_=Rx(r),y=s.createProgram(),g,f,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter($r).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter($r).join(`
`),f.length>0&&(f+=`
`)):(g=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),f=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==mi?Tx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Ex("linearToOutputTexel",e.outputColorSpace),wx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($r).join(`
`)),a=Nc(a),a=hd(a,e),a=dd(a,e),o=Nc(o),o=hd(o,e),o=dd(o,e),a=fd(a),o=fd(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===_c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=E+g+a,b=E+f+o,A=ld(s,s.VERTEX_SHADER,S),w=ld(s,s.FRAGMENT_SHADER,b);s.attachShader(y,A),s.attachShader(y,w),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function T(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(y)||"",B=s.getShaderInfoLog(A)||"",H=s.getShaderInfoLog(w)||"",Y=N.trim(),X=B.trim(),ht=H.trim(),U=!0,K=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,A,w);else{let j=ud(s,A,"vertex"),ot=ud(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+Y+`
`+j+`
`+ot)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(X===""||ht==="")&&(K=!1);K&&(R.diagnostics={runnable:U,programLog:Y,vertexShader:{log:X,prefix:g},fragmentShader:{log:ht,prefix:f}})}s.deleteShader(A),s.deleteShader(w),L=new Zs(s,y),M=Cx(s,y)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(y,vx)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mx++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=w,this}var Hx=0,Fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kc(t),e.set(t,n)),n}},kc=class{constructor(t){this.id=Hx++,this.code=t,this.usedTimes=0}};function Vx(i,t,e,n,s,r,a){let o=new Er,l=new Fc,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,x,R,N,B){let H=N.fog,Y=B.geometry,X=M.isMeshStandardMaterial?N.environment:null,ht=(M.isMeshStandardMaterial?e:t).get(M.envMap||X),U=ht&&ht.mapping===Gr?ht.image.height:null,K=_[M.type];M.precision!==null&&(m=s.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let j=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ot=j!==void 0?j.length:0,xt=0;Y.morphAttributes.position!==void 0&&(xt=1),Y.morphAttributes.normal!==void 0&&(xt=2),Y.morphAttributes.color!==void 0&&(xt=3);let D,Nt,Rt,Q;if(K){let te=Kn[K];D=te.vertexShader,Nt=te.fragmentShader}else D=M.vertexShader,Nt=M.fragmentShader,l.update(M),Rt=l.getVertexShaderID(M),Q=l.getFragmentShaderID(M);let st=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Dt=B.isInstancedMesh===!0,At=B.isBatchedMesh===!0,Bt=!!M.map,_e=!!M.matcap,F=!!ht,ne=!!M.aoMap,Ot=!!M.lightMap,Ft=!!M.bumpMap,Pt=!!M.normalMap,re=!!M.displacementMap,P=!!M.emissiveMap,O=!!M.metalnessMap,rt=!!M.roughnessMap,ct=M.anisotropy>0,C=M.clearcoat>0,v=M.dispersion>0,z=M.iridescence>0,$=M.sheen>0,at=M.transmission>0,J=ct&&!!M.anisotropyMap,Tt=C&&!!M.clearcoatMap,gt=C&&!!M.clearcoatNormalMap,It=C&&!!M.clearcoatRoughnessMap,dt=z&&!!M.iridescenceMap,mt=z&&!!M.iridescenceThicknessMap,vt=$&&!!M.sheenColorMap,Et=$&&!!M.sheenRoughnessMap,_t=!!M.specularMap,V=!!M.specularColorMap,pt=!!M.specularIntensityMap,k=at&&!!M.transmissionMap,et=at&&!!M.thicknessMap,ut=!!M.gradientMap,bt=!!M.alphaMap,ft=M.alphaTest>0,lt=!!M.alphaHash,St=!!M.extensions,kt=mi;M.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(kt=i.toneMapping);let jt={shaderID:K,shaderType:M.type,shaderName:M.name,vertexShader:D,fragmentShader:Nt,defines:M.defines,customVertexShaderID:Rt,customFragmentShaderID:Q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:At,batchingColor:At&&B._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&B.instanceColor!==null,instancingMorph:Dt&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ki,alphaToCoverage:!!M.alphaToCoverage,map:Bt,matcap:_e,envMap:F,envMapMode:F&&ht.mapping,envMapCubeUVHeight:U,aoMap:ne,lightMap:Ot,bumpMap:Ft,normalMap:Pt,displacementMap:p&&re,emissiveMap:P,normalMapObjectSpace:Pt&&M.normalMapType===Nh,normalMapTangentSpace:Pt&&M.normalMapType===gc,metalnessMap:O,roughnessMap:rt,anisotropy:ct,anisotropyMap:J,clearcoat:C,clearcoatMap:Tt,clearcoatNormalMap:gt,clearcoatRoughnessMap:It,dispersion:v,iridescence:z,iridescenceMap:dt,iridescenceThicknessMap:mt,sheen:$,sheenColorMap:vt,sheenRoughnessMap:Et,specularMap:_t,specularColorMap:V,specularIntensityMap:pt,transmission:at,transmissionMap:k,thicknessMap:et,gradientMap:ut,opaque:M.transparent===!1&&M.blending===$i&&M.alphaToCoverage===!1,alphaMap:bt,alphaTest:ft,alphaHash:lt,combine:M.combine,mapUv:Bt&&y(M.map.channel),aoMapUv:ne&&y(M.aoMap.channel),lightMapUv:Ot&&y(M.lightMap.channel),bumpMapUv:Ft&&y(M.bumpMap.channel),normalMapUv:Pt&&y(M.normalMap.channel),displacementMapUv:re&&y(M.displacementMap.channel),emissiveMapUv:P&&y(M.emissiveMap.channel),metalnessMapUv:O&&y(M.metalnessMap.channel),roughnessMapUv:rt&&y(M.roughnessMap.channel),anisotropyMapUv:J&&y(M.anisotropyMap.channel),clearcoatMapUv:Tt&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:gt&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:Et&&y(M.sheenRoughnessMap.channel),specularMapUv:_t&&y(M.specularMap.channel),specularColorMapUv:V&&y(M.specularColorMap.channel),specularIntensityMapUv:pt&&y(M.specularIntensityMap.channel),transmissionMapUv:k&&y(M.transmissionMap.channel),thicknessMapUv:et&&y(M.thicknessMap.channel),alphaMapUv:bt&&y(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Pt||ct),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Y.attributes.uv&&(Bt||bt),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:B.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:xt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,decodeVideoTexture:Bt&&M.map.isVideoTexture===!0&&ce.getTransfer(M.map.colorSpace)===pe,decodeVideoTextureEmissive:P&&M.emissiveMap.isVideoTexture===!0&&ce.getTransfer(M.emissiveMap.colorSpace)===pe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ne,flipSided:M.side===Oe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:St&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&M.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return jt.vertexUv1s=c.has(1),jt.vertexUv2s=c.has(2),jt.vertexUv3s=c.has(3),c.clear(),jt}function f(M){let x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)x.push(R),x.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(E(x,M),S(x,M),x.push(i.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function E(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function S(M,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),M.push(o.mask)}function b(M){let x=_[M.type],R;if(x){let N=Kn[x];R=qh.clone(N.uniforms)}else R=M.uniforms;return R}function A(M,x){let R;for(let N=0,B=h.length;N<B;N++){let H=h[N];if(H.cacheKey===x){R=H,++R.usedTimes;break}}return R===void 0&&(R=new zx(i,x,M,r),h.push(R)),R}function w(M){if(--M.usedTimes===0){let x=h.indexOf(M);h[x]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:b,acquireProgram:A,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:L}}function Gx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Wx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function md(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,p,m,_,y,g){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:p,material:m,groupOrder:_,renderOrder:u.renderOrder,z:y,group:g},i[t]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=m,f.groupOrder=_,f.renderOrder=u.renderOrder,f.z=y,f.group=g),t++,f}function o(u,p,m,_,y,g){let f=a(u,p,m,_,y,g);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):e.push(f)}function l(u,p,m,_,y,g){let f=a(u,p,m,_,y,g);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,p){e.length>1&&e.sort(u||Wx),n.length>1&&n.sort(p||md),s.length>1&&s.sort(p||md)}function h(){for(let u=t,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Xx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new gd,i.set(n,[a])):s>=r.length?(a=new gd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function qx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new Vt};break;case"SpotLight":e={position:new G,direction:new G,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Yx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var jx=0;function $x(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Zx(i){let t=new qx,e=Yx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let s=new G,r=new he,a=new he;function o(c){let h=0,u=0,p=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let m=0,_=0,y=0,g=0,f=0,E=0,S=0,b=0,A=0,w=0,T=0;c.sort($x);for(let M=0,x=c.length;M<x;M++){let R=c[M],N=R.color,B=R.intensity,H=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=N.r*B,u+=N.g*B,p+=N.b*B;else if(R.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(R.sh.coefficients[X],B);T++}else if(R.isDirectionalLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ht=R.shadow,U=e.get(R);U.shadowIntensity=ht.intensity,U.shadowBias=ht.bias,U.shadowNormalBias=ht.normalBias,U.shadowRadius=ht.radius,U.shadowMapSize=ht.mapSize,n.directionalShadow[m]=U,n.directionalShadowMap[m]=Y,n.directionalShadowMatrix[m]=R.shadow.matrix,E++}n.directional[m]=X,m++}else if(R.isSpotLight){let X=t.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(N).multiplyScalar(B),X.distance=H,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,n.spot[y]=X;let ht=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,ht.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[y]=ht.matrix,R.castShadow){let U=e.get(R);U.shadowIntensity=ht.intensity,U.shadowBias=ht.bias,U.shadowNormalBias=ht.normalBias,U.shadowRadius=ht.radius,U.shadowMapSize=ht.mapSize,n.spotShadow[y]=U,n.spotShadowMap[y]=Y,b++}y++}else if(R.isRectAreaLight){let X=t.get(R);X.color.copy(N).multiplyScalar(B),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=X,g++}else if(R.isPointLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){let ht=R.shadow,U=e.get(R);U.shadowIntensity=ht.intensity,U.shadowBias=ht.bias,U.shadowNormalBias=ht.normalBias,U.shadowRadius=ht.radius,U.shadowMapSize=ht.mapSize,U.shadowCameraNear=ht.camera.near,U.shadowCameraFar=ht.camera.far,n.pointShadow[_]=U,n.pointShadowMap[_]=Y,n.pointShadowMatrix[_]=R.shadow.matrix,S++}n.point[_]=X,_++}else if(R.isHemisphereLight){let X=t.get(R);X.skyColor.copy(R.color).multiplyScalar(B),X.groundColor.copy(R.groundColor).multiplyScalar(B),n.hemi[f]=X,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let L=n.hash;(L.directionalLength!==m||L.pointLength!==_||L.spotLength!==y||L.rectAreaLength!==g||L.hemiLength!==f||L.numDirectionalShadows!==E||L.numPointShadows!==S||L.numSpotShadows!==b||L.numSpotMaps!==A||L.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=y,n.rectArea.length=g,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=b+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,L.directionalLength=m,L.pointLength=_,L.spotLength=y,L.rectAreaLength=g,L.hemiLength=f,L.numDirectionalShadows=E,L.numPointShadows=S,L.numSpotShadows=b,L.numSpotMaps=A,L.numLightProbes=T,n.version=jx++)}function l(c,h){let u=0,p=0,m=0,_=0,y=0,g=h.matrixWorldInverse;for(let f=0,E=c.length;f<E;f++){let S=c[f];if(S.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(S.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(S.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){let b=n.hemi[y];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(g),y++}}}return{setup:o,setupView:l,state:n}}function xd(i){let t=new Zx(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Kx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new xd(i),t.set(s,[o])):r>=a.length?(o=new xd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qx=`uniform sampler2D shadow_pass;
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
}`;function t_(i,t,e){let n=new Vs,s=new Wt,r=new Wt,a=new Pe,o=new Ya({depthPacking:Uh}),l=new ja,c={},h=e.maxTextureSize,u={[hi]:Oe,[Oe]:hi,[Ne]:Ne},p=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:Jx,fragmentShader:Qx}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let _=new Me;_.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Zt(_,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vr;let f=this.type;this.render=function(w,T,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),x=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),N=i.state;N.setBlending(pi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=f!==Zn&&this.type===Zn,H=f===Zn&&this.type!==Zn;for(let Y=0,X=w.length;Y<X;Y++){let ht=w[Y],U=ht.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",ht,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let K=U.getFrameExtents();if(s.multiply(K),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,U.mapSize.y=r.y)),U.map===null||B===!0||H===!0){let ot=this.type!==Zn?{minFilter:en,magFilter:en}:{};U.map!==null&&U.map.dispose(),U.map=new Xn(s.x,s.y,ot),U.map.texture.name=ht.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let j=U.getViewportCount();for(let ot=0;ot<j;ot++){let xt=U.getViewport(ot);a.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),N.viewport(a),U.updateMatrices(ht,ot),n=U.getFrustum(),b(T,L,U.camera,ht,this.type)}U.isPointLightShadow!==!0&&this.type===Zn&&E(U,L),U.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(M,x,R)};function E(w,T){let L=t.update(y);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Xn(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,L,p,y,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,L,m,y,null)}function S(w,T,L,M){let x=null,R=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)x=R;else if(x=L.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let N=x.uuid,B=T.uuid,H=c[N];H===void 0&&(H={},c[N]=H);let Y=H[B];Y===void 0&&(Y=x.clone(),H[B]=Y,T.addEventListener("dispose",A)),x=Y}if(x.visible=T.visible,x.wireframe=T.wireframe,M===Zn?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:u[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let N=i.properties.get(x);N.light=L}return x}function b(w,T,L,M,x){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===Zn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let B=t.update(w),H=w.material;if(Array.isArray(H)){let Y=B.groups;for(let X=0,ht=Y.length;X<ht;X++){let U=Y[X],K=H[U.materialIndex];if(K&&K.visible){let j=S(w,K,M,x);w.onBeforeShadow(i,w,T,L,B,j,U),i.renderBufferDirect(L,null,B,j,w,U),w.onAfterShadow(i,w,T,L,B,j,U)}}}else if(H.visible){let Y=S(w,H,M,x);w.onBeforeShadow(i,w,T,L,B,Y,null),i.renderBufferDirect(L,null,B,Y,w,null),w.onAfterShadow(i,w,T,L,B,Y,null)}}let N=w.children;for(let B=0,H=N.length;B<H;B++)b(N[B],T,L,M,x)}function A(w){w.target.removeEventListener("dispose",A);for(let L in c){let M=c[L],x=w.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}var e_={[ro]:ao,[oo]:uo,[lo]:ho,[Zi]:co,[ao]:ro,[uo]:oo,[ho]:lo,[co]:Zi};function n_(i,t){function e(){let k=!1,et=new Pe,ut=null,bt=new Pe(0,0,0,0);return{setMask:function(ft){ut!==ft&&!k&&(i.colorMask(ft,ft,ft,ft),ut=ft)},setLocked:function(ft){k=ft},setClear:function(ft,lt,St,kt,jt){jt===!0&&(ft*=kt,lt*=kt,St*=kt),et.set(ft,lt,St,kt),bt.equals(et)===!1&&(i.clearColor(ft,lt,St,kt),bt.copy(et))},reset:function(){k=!1,ut=null,bt.set(-1,0,0,0)}}}function n(){let k=!1,et=!1,ut=null,bt=null,ft=null;return{setReversed:function(lt){if(et!==lt){let St=t.get("EXT_clip_control");lt?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),et=lt;let kt=ft;ft=null,this.setClear(kt)}},getReversed:function(){return et},setTest:function(lt){lt?st(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(lt){ut!==lt&&!k&&(i.depthMask(lt),ut=lt)},setFunc:function(lt){if(et&&(lt=e_[lt]),bt!==lt){switch(lt){case ro:i.depthFunc(i.NEVER);break;case ao:i.depthFunc(i.ALWAYS);break;case oo:i.depthFunc(i.LESS);break;case Zi:i.depthFunc(i.LEQUAL);break;case lo:i.depthFunc(i.EQUAL);break;case co:i.depthFunc(i.GEQUAL);break;case uo:i.depthFunc(i.GREATER);break;case ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=lt}},setLocked:function(lt){k=lt},setClear:function(lt){ft!==lt&&(et&&(lt=1-lt),i.clearDepth(lt),ft=lt)},reset:function(){k=!1,ut=null,bt=null,ft=null,et=!1}}}function s(){let k=!1,et=null,ut=null,bt=null,ft=null,lt=null,St=null,kt=null,jt=null;return{setTest:function(te){k||(te?st(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(te){et!==te&&!k&&(i.stencilMask(te),et=te)},setFunc:function(te,Ke,je){(ut!==te||bt!==Ke||ft!==je)&&(i.stencilFunc(te,Ke,je),ut=te,bt=Ke,ft=je)},setOp:function(te,Ke,je){(lt!==te||St!==Ke||kt!==je)&&(i.stencilOp(te,Ke,je),lt=te,St=Ke,kt=je)},setLocked:function(te){k=te},setClear:function(te){jt!==te&&(i.clearStencil(te),jt=te)},reset:function(){k=!1,et=null,ut=null,bt=null,ft=null,lt=null,St=null,kt=null,jt=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,m=[],_=null,y=!1,g=null,f=null,E=null,S=null,b=null,A=null,w=null,T=new Vt(0,0,0),L=0,M=!1,x=null,R=null,N=null,B=null,H=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ht=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(U)[1]),X=ht>=1):U.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),X=ht>=2);let K=null,j={},ot=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),D=new Pe().fromArray(ot),Nt=new Pe().fromArray(xt);function Rt(k,et,ut,bt){let ft=new Uint8Array(4),lt=i.createTexture();i.bindTexture(k,lt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let St=0;St<ut;St++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(et+St,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return lt}let Q={};Q[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(Zi),Ft(!1),Pt(sc),st(i.CULL_FACE),ne(pi);function st(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Mt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Dt(k,et){return u[k]!==et?(i.bindFramebuffer(k,et),u[k]=et,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=et),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=et),!0):!1}function At(k,et){let ut=m,bt=!1;if(k){ut=p.get(et),ut===void 0&&(ut=[],p.set(et,ut));let ft=k.textures;if(ut.length!==ft.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,St=ft.length;lt<St;lt++)ut[lt]=i.COLOR_ATTACHMENT0+lt;ut.length=ft.length,bt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,bt=!0);bt&&i.drawBuffers(ut)}function Bt(k){return _!==k?(i.useProgram(k),_=k,!0):!1}let _e={[Ii]:i.FUNC_ADD,[oh]:i.FUNC_SUBTRACT,[lh]:i.FUNC_REVERSE_SUBTRACT};_e[ch]=i.MIN,_e[uh]=i.MAX;let F={[hh]:i.ZERO,[dh]:i.ONE,[fh]:i.SRC_COLOR,[Fa]:i.SRC_ALPHA,[yh]:i.SRC_ALPHA_SATURATE,[xh]:i.DST_COLOR,[mh]:i.DST_ALPHA,[ph]:i.ONE_MINUS_SRC_COLOR,[ka]:i.ONE_MINUS_SRC_ALPHA,[_h]:i.ONE_MINUS_DST_COLOR,[gh]:i.ONE_MINUS_DST_ALPHA,[vh]:i.CONSTANT_COLOR,[Mh]:i.ONE_MINUS_CONSTANT_COLOR,[bh]:i.CONSTANT_ALPHA,[Sh]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(k,et,ut,bt,ft,lt,St,kt,jt,te){if(k===pi){y===!0&&(Mt(i.BLEND),y=!1);return}if(y===!1&&(st(i.BLEND),y=!0),k!==ah){if(k!==g||te!==M){if((f!==Ii||b!==Ii)&&(i.blendEquation(i.FUNC_ADD),f=Ii,b=Ii),te)switch(k){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yn:i.blendFunc(i.ONE,i.ONE);break;case rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ac:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ac:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}E=null,S=null,A=null,w=null,T.set(0,0,0),L=0,g=k,M=te}return}ft=ft||et,lt=lt||ut,St=St||bt,(et!==f||ft!==b)&&(i.blendEquationSeparate(_e[et],_e[ft]),f=et,b=ft),(ut!==E||bt!==S||lt!==A||St!==w)&&(i.blendFuncSeparate(F[ut],F[bt],F[lt],F[St]),E=ut,S=bt,A=lt,w=St),(kt.equals(T)===!1||jt!==L)&&(i.blendColor(kt.r,kt.g,kt.b,jt),T.copy(kt),L=jt),g=k,M=!1}function Ot(k,et){k.side===Ne?Mt(i.CULL_FACE):st(i.CULL_FACE);let ut=k.side===Oe;et&&(ut=!ut),Ft(ut),k.blending===$i&&k.transparent===!1?ne(pi):ne(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let bt=k.stencilWrite;o.setTest(bt),bt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),P(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(k){x!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),x=k)}function Pt(k){k!==ih?(st(i.CULL_FACE),k!==R&&(k===sc?i.cullFace(i.BACK):k===sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),R=k}function re(k){k!==N&&(X&&i.lineWidth(k),N=k)}function P(k,et,ut){k?(st(i.POLYGON_OFFSET_FILL),(B!==et||H!==ut)&&(i.polygonOffset(et,ut),B=et,H=ut)):Mt(i.POLYGON_OFFSET_FILL)}function O(k){k?st(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function rt(k){k===void 0&&(k=i.TEXTURE0+Y-1),K!==k&&(i.activeTexture(k),K=k)}function ct(k,et,ut){ut===void 0&&(K===null?ut=i.TEXTURE0+Y-1:ut=K);let bt=j[ut];bt===void 0&&(bt={type:void 0,texture:void 0},j[ut]=bt),(bt.type!==k||bt.texture!==et)&&(K!==ut&&(i.activeTexture(ut),K=ut),i.bindTexture(k,et||Q[k]),bt.type=k,bt.texture=et)}function C(){let k=j[K];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Tt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function It(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(k){D.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),D.copy(k))}function Et(k){Nt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Nt.copy(k))}function _t(k,et){let ut=c.get(et);ut===void 0&&(ut=new WeakMap,c.set(et,ut));let bt=ut.get(k);bt===void 0&&(bt=i.getUniformBlockIndex(et,k.name),ut.set(k,bt))}function V(k,et){let bt=c.get(et).get(k);l.get(et)!==bt&&(i.uniformBlockBinding(et,bt,k.__bindingPointIndex),l.set(et,bt))}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,j={},u={},p=new WeakMap,m=[],_=null,y=!1,g=null,f=null,E=null,S=null,b=null,A=null,w=null,T=new Vt(0,0,0),L=0,M=!1,x=null,R=null,N=null,B=null,H=null,D.set(0,0,i.canvas.width,i.canvas.height),Nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:Mt,bindFramebuffer:Dt,drawBuffers:At,useProgram:Bt,setBlending:ne,setMaterial:Ot,setFlipSided:Ft,setCullFace:Pt,setLineWidth:re,setPolygonOffset:P,setScissorTest:O,activeTexture:rt,bindTexture:ct,unbindTexture:C,compressedTexImage2D:v,compressedTexImage3D:z,texImage2D:dt,texImage3D:mt,updateUBOMapping:_t,uniformBlockBinding:V,texStorage2D:gt,texStorage3D:It,texSubImage2D:$,texSubImage3D:at,compressedTexSubImage2D:J,compressedTexSubImage3D:Tt,scissor:vt,viewport:Et,reset:pt}}function i_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,h=new WeakMap,u,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,v){return m?new OffscreenCanvas(C,v):Mr("canvas")}function y(C,v,z){let $=1,at=ct(C);if((at.width>z||at.height>z)&&($=z/Math.max(at.width,at.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let J=Math.floor($*at.width),Tt=Math.floor($*at.height);u===void 0&&(u=_(J,Tt));let gt=v?_(J,Tt):u;return gt.width=J,gt.height=Tt,gt.getContext("2d").drawImage(C,0,0,J,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+J+"x"+Tt+")."),gt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),C;return C}function g(C){return C.generateMipmaps}function f(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,v,z,$,at=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let J=v;if(v===i.RED&&(z===i.FLOAT&&(J=i.R32F),z===i.HALF_FLOAT&&(J=i.R16F),z===i.UNSIGNED_BYTE&&(J=i.R8)),v===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.R8UI),z===i.UNSIGNED_SHORT&&(J=i.R16UI),z===i.UNSIGNED_INT&&(J=i.R32UI),z===i.BYTE&&(J=i.R8I),z===i.SHORT&&(J=i.R16I),z===i.INT&&(J=i.R32I)),v===i.RG&&(z===i.FLOAT&&(J=i.RG32F),z===i.HALF_FLOAT&&(J=i.RG16F),z===i.UNSIGNED_BYTE&&(J=i.RG8)),v===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RG8UI),z===i.UNSIGNED_SHORT&&(J=i.RG16UI),z===i.UNSIGNED_INT&&(J=i.RG32UI),z===i.BYTE&&(J=i.RG8I),z===i.SHORT&&(J=i.RG16I),z===i.INT&&(J=i.RG32I)),v===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGB8UI),z===i.UNSIGNED_SHORT&&(J=i.RGB16UI),z===i.UNSIGNED_INT&&(J=i.RGB32UI),z===i.BYTE&&(J=i.RGB8I),z===i.SHORT&&(J=i.RGB16I),z===i.INT&&(J=i.RGB32I)),v===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),z===i.UNSIGNED_INT&&(J=i.RGBA32UI),z===i.BYTE&&(J=i.RGBA8I),z===i.SHORT&&(J=i.RGBA16I),z===i.INT&&(J=i.RGBA32I)),v===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),v===i.RGBA){let Tt=at?yr:ce.getTransfer($);z===i.FLOAT&&(J=i.RGBA32F),z===i.HALF_FLOAT&&(J=i.RGBA16F),z===i.UNSIGNED_BYTE&&(J=Tt===pe?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function b(C,v){let z;return C?v===null||v===Ni||v===qs?z=i.DEPTH24_STENCIL8:v===zn?z=i.DEPTH32F_STENCIL8:v===Ws&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ni||v===qs?z=i.DEPTH_COMPONENT24:v===zn?z=i.DEPTH_COMPONENT32F:v===Ws&&(z=i.DEPTH_COMPONENT16),z}function A(C,v){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==en&&C.minFilter!==Nn?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function w(C){let v=C.target;v.removeEventListener("dispose",w),L(v),v.isVideoTexture&&h.delete(v)}function T(C){let v=C.target;v.removeEventListener("dispose",T),x(v)}function L(C){let v=n.get(C);if(v.__webglInit===void 0)return;let z=C.source,$=p.get(z);if($){let at=$[v.__cacheKey];at.usedTimes--,at.usedTimes===0&&M(C),Object.keys($).length===0&&p.delete(z)}n.remove(C)}function M(C){let v=n.get(C);i.deleteTexture(v.__webglTexture);let z=C.source,$=p.get(z);delete $[v.__cacheKey],a.memory.textures--}function x(C){let v=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(v.__webglFramebuffer[$]))for(let at=0;at<v.__webglFramebuffer[$].length;at++)i.deleteFramebuffer(v.__webglFramebuffer[$][at]);else i.deleteFramebuffer(v.__webglFramebuffer[$]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[$])}else{if(Array.isArray(v.__webglFramebuffer))for(let $=0;$<v.__webglFramebuffer.length;$++)i.deleteFramebuffer(v.__webglFramebuffer[$]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let $=0;$<v.__webglColorRenderbuffer.length;$++)v.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let z=C.textures;for(let $=0,at=z.length;$<at;$++){let J=n.get(z[$]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(z[$])}n.remove(C)}let R=0;function N(){R=0}function B(){let C=R;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),R+=1,C}function H(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function Y(C,v){let z=n.get(C);if(C.isVideoTexture&&O(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(z,C,v);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+v)}function X(C,v){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Q(z,C,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+v)}function ht(C,v){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Q(z,C,v);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+v)}function U(C,v){let z=n.get(C);if(C.version>0&&z.__version!==C.version){st(z,C,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+v)}let K={[Ba]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},j={[en]:i.NEAREST,[Lh]:i.NEAREST_MIPMAP_NEAREST,[Wr]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[go]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},ot={[Fh]:i.NEVER,[Vh]:i.ALWAYS,[kh]:i.LESS,[xc]:i.LEQUAL,[Bh]:i.EQUAL,[Hh]:i.GEQUAL,[Oh]:i.GREATER,[zh]:i.NOTEQUAL};function xt(C,v){if(v.type===zn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Nn||v.magFilter===go||v.magFilter===Wr||v.magFilter===Ui||v.minFilter===Nn||v.minFilter===go||v.minFilter===Wr||v.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,K[v.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,K[v.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,K[v.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,j[v.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,j[v.minFilter]),v.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ot[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===en||v.minFilter!==Wr&&v.minFilter!==Ui||v.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function D(C,v){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",w));let $=v.source,at=p.get($);at===void 0&&(at={},p.set($,at));let J=H(v);if(J!==C.__cacheKey){at[J]===void 0&&(at[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),at[J].usedTimes++;let Tt=at[C.__cacheKey];Tt!==void 0&&(at[C.__cacheKey].usedTimes--,Tt.usedTimes===0&&M(v)),C.__cacheKey=J,C.__webglTexture=at[J].texture}return z}function Nt(C,v,z){return Math.floor(Math.floor(C/z)/v)}function Rt(C,v,z,$){let J=C.updateRanges;if(J.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,z,$,v.data);else{J.sort((mt,vt)=>mt.start-vt.start);let Tt=0;for(let mt=1;mt<J.length;mt++){let vt=J[Tt],Et=J[mt],_t=vt.start+vt.count,V=Nt(Et.start,v.width,4),pt=Nt(vt.start,v.width,4);Et.start<=_t+1&&V===pt&&Nt(Et.start+Et.count-1,v.width,4)===V?vt.count=Math.max(vt.count,Et.start+Et.count-vt.start):(++Tt,J[Tt]=Et)}J.length=Tt+1;let gt=i.getParameter(i.UNPACK_ROW_LENGTH),It=i.getParameter(i.UNPACK_SKIP_PIXELS),dt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let mt=0,vt=J.length;mt<vt;mt++){let Et=J[mt],_t=Math.floor(Et.start/4),V=Math.ceil(Et.count/4),pt=_t%v.width,k=Math.floor(_t/v.width),et=V,ut=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,pt,k,et,ut,z,$,v.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,gt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,It),i.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function Q(C,v,z){let $=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&($=i.TEXTURE_3D);let at=D(C,v),J=v.source;e.bindTexture($,C.__webglTexture,i.TEXTURE0+z);let Tt=n.get(J);if(J.version!==Tt.__version||at===!0){e.activeTexture(i.TEXTURE0+z);let gt=ce.getPrimaries(ce.workingColorSpace),It=v.colorSpace===gi?null:ce.getPrimaries(v.colorSpace),dt=v.colorSpace===gi||gt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let mt=y(v.image,!1,s.maxTextureSize);mt=rt(v,mt);let vt=r.convert(v.format,v.colorSpace),Et=r.convert(v.type),_t=S(v.internalFormat,vt,Et,v.colorSpace,v.isVideoTexture);xt($,v);let V,pt=v.mipmaps,k=v.isVideoTexture!==!0,et=Tt.__version===void 0||at===!0,ut=J.dataReady,bt=A(v,mt);if(v.isDepthTexture)_t=b(v.format===Ys,v.type),et&&(k?e.texStorage2D(i.TEXTURE_2D,1,_t,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,_t,mt.width,mt.height,0,vt,Et,null));else if(v.isDataTexture)if(pt.length>0){k&&et&&e.texStorage2D(i.TEXTURE_2D,bt,_t,pt[0].width,pt[0].height);for(let ft=0,lt=pt.length;ft<lt;ft++)V=pt[ft],k?ut&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,V.width,V.height,vt,Et,V.data):e.texImage2D(i.TEXTURE_2D,ft,_t,V.width,V.height,0,vt,Et,V.data);v.generateMipmaps=!1}else k?(et&&e.texStorage2D(i.TEXTURE_2D,bt,_t,mt.width,mt.height),ut&&Rt(v,mt,vt,Et)):e.texImage2D(i.TEXTURE_2D,0,_t,mt.width,mt.height,0,vt,Et,mt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){k&&et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,_t,pt[0].width,pt[0].height,mt.depth);for(let ft=0,lt=pt.length;ft<lt;ft++)if(V=pt[ft],v.format!==hn)if(vt!==null)if(k){if(ut)if(v.layerUpdates.size>0){let St=Tc(V.width,V.height,v.format,v.type);for(let kt of v.layerUpdates){let jt=V.data.subarray(kt*St/V.data.BYTES_PER_ELEMENT,(kt+1)*St/V.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,kt,V.width,V.height,1,vt,jt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,V.width,V.height,mt.depth,vt,V.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,_t,V.width,V.height,mt.depth,0,V.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,V.width,V.height,mt.depth,vt,Et,V.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,_t,V.width,V.height,mt.depth,0,vt,Et,V.data)}else{k&&et&&e.texStorage2D(i.TEXTURE_2D,bt,_t,pt[0].width,pt[0].height);for(let ft=0,lt=pt.length;ft<lt;ft++)V=pt[ft],v.format!==hn?vt!==null?k?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,V.width,V.height,vt,V.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,_t,V.width,V.height,0,V.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ut&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,V.width,V.height,vt,Et,V.data):e.texImage2D(i.TEXTURE_2D,ft,_t,V.width,V.height,0,vt,Et,V.data)}else if(v.isDataArrayTexture)if(k){if(et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,_t,mt.width,mt.height,mt.depth),ut)if(v.layerUpdates.size>0){let ft=Tc(mt.width,mt.height,v.format,v.type);for(let lt of v.layerUpdates){let St=mt.data.subarray(lt*ft/mt.data.BYTES_PER_ELEMENT,(lt+1)*ft/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,mt.width,mt.height,1,vt,Et,St)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,vt,Et,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,_t,mt.width,mt.height,mt.depth,0,vt,Et,mt.data);else if(v.isData3DTexture)k?(et&&e.texStorage3D(i.TEXTURE_3D,bt,_t,mt.width,mt.height,mt.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,vt,Et,mt.data)):e.texImage3D(i.TEXTURE_3D,0,_t,mt.width,mt.height,mt.depth,0,vt,Et,mt.data);else if(v.isFramebufferTexture){if(et)if(k)e.texStorage2D(i.TEXTURE_2D,bt,_t,mt.width,mt.height);else{let ft=mt.width,lt=mt.height;for(let St=0;St<bt;St++)e.texImage2D(i.TEXTURE_2D,St,_t,ft,lt,0,vt,Et,null),ft>>=1,lt>>=1}}else if(pt.length>0){if(k&&et){let ft=ct(pt[0]);e.texStorage2D(i.TEXTURE_2D,bt,_t,ft.width,ft.height)}for(let ft=0,lt=pt.length;ft<lt;ft++)V=pt[ft],k?ut&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,vt,Et,V):e.texImage2D(i.TEXTURE_2D,ft,_t,vt,Et,V);v.generateMipmaps=!1}else if(k){if(et){let ft=ct(mt);e.texStorage2D(i.TEXTURE_2D,bt,_t,ft.width,ft.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Et,mt)}else e.texImage2D(i.TEXTURE_2D,0,_t,vt,Et,mt);g(v)&&f($),Tt.__version=J.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function st(C,v,z){if(v.image.length!==6)return;let $=D(C,v),at=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+z);let J=n.get(at);if(at.version!==J.__version||$===!0){e.activeTexture(i.TEXTURE0+z);let Tt=ce.getPrimaries(ce.workingColorSpace),gt=v.colorSpace===gi?null:ce.getPrimaries(v.colorSpace),It=v.colorSpace===gi||Tt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let dt=v.isCompressedTexture||v.image[0].isCompressedTexture,mt=v.image[0]&&v.image[0].isDataTexture,vt=[];for(let lt=0;lt<6;lt++)!dt&&!mt?vt[lt]=y(v.image[lt],!0,s.maxCubemapSize):vt[lt]=mt?v.image[lt].image:v.image[lt],vt[lt]=rt(v,vt[lt]);let Et=vt[0],_t=r.convert(v.format,v.colorSpace),V=r.convert(v.type),pt=S(v.internalFormat,_t,V,v.colorSpace),k=v.isVideoTexture!==!0,et=J.__version===void 0||$===!0,ut=at.dataReady,bt=A(v,Et);xt(i.TEXTURE_CUBE_MAP,v);let ft;if(dt){k&&et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,pt,Et.width,Et.height);for(let lt=0;lt<6;lt++){ft=vt[lt].mipmaps;for(let St=0;St<ft.length;St++){let kt=ft[St];v.format!==hn?_t!==null?k?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,St,0,0,kt.width,kt.height,_t,kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,St,pt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,St,0,0,kt.width,kt.height,_t,V,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,St,pt,kt.width,kt.height,0,_t,V,kt.data)}}}else{if(ft=v.mipmaps,k&&et){ft.length>0&&bt++;let lt=ct(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,pt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(mt){k?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,vt[lt].width,vt[lt].height,_t,V,vt[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,pt,vt[lt].width,vt[lt].height,0,_t,V,vt[lt].data);for(let St=0;St<ft.length;St++){let jt=ft[St].image[lt].image;k?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,St+1,0,0,jt.width,jt.height,_t,V,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,St+1,pt,jt.width,jt.height,0,_t,V,jt.data)}}else{k?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,_t,V,vt[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,pt,_t,V,vt[lt]);for(let St=0;St<ft.length;St++){let kt=ft[St];k?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,St+1,0,0,_t,V,kt.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,St+1,pt,_t,V,kt.image[lt])}}}g(v)&&f(i.TEXTURE_CUBE_MAP),J.__version=at.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function Mt(C,v,z,$,at,J){let Tt=r.convert(z.format,z.colorSpace),gt=r.convert(z.type),It=S(z.internalFormat,Tt,gt,z.colorSpace),dt=n.get(v),mt=n.get(z);if(mt.__renderTarget=v,!dt.__hasExternalTextures){let vt=Math.max(1,v.width>>J),Et=Math.max(1,v.height>>J);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,J,It,vt,Et,v.depth,0,Tt,gt,null):e.texImage2D(at,J,It,vt,Et,0,Tt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),P(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,at,mt.__webglTexture,0,re(v)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,at,mt.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(C,v,z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),v.depthBuffer){let $=v.depthTexture,at=$&&$.isDepthTexture?$.type:null,J=b(v.stencilBuffer,at),Tt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=re(v);P(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,J,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,C)}else{let $=v.textures;for(let at=0;at<$.length;at++){let J=$[at],Tt=r.convert(J.format,J.colorSpace),gt=r.convert(J.type),It=S(J.internalFormat,Tt,gt,J.colorSpace),dt=re(v);z&&P(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,It,v.width,v.height):P(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,It,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,It,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(C,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(v.depthTexture);$.__renderTarget=v,(!$.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Y(v.depthTexture,0);let at=$.__webglTexture,J=re(v);if(v.depthTexture.format===Us)P(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(v.depthTexture.format===Ys)P(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Bt(C){let v=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let $=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),$){let at=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,$.removeEventListener("dispose",at)};$.addEventListener("dispose",at),v.__depthDisposeCallback=at}v.__boundDepthTexture=$}if(C.depthTexture&&!v.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let $=C.texture.mipmaps;$&&$.length>0?At(v.__webglFramebuffer[0],C):At(v.__webglFramebuffer,C)}else if(z){v.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[$]),v.__webglDepthbuffer[$]===void 0)v.__webglDepthbuffer[$]=i.createRenderbuffer(),Dt(v.__webglDepthbuffer[$],C,!1);else{let at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=v.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,J)}}else{let $=C.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Dt(v.__webglDepthbuffer,C,!1);else{let at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,J)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(C,v,z){let $=n.get(C);v!==void 0&&Mt($.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Bt(C)}function F(C){let v=C.texture,z=n.get(C),$=n.get(v);C.addEventListener("dispose",T);let at=C.textures,J=C.isWebGLCubeRenderTarget===!0,Tt=at.length>1;if(Tt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=v.version,a.memory.textures++),J){z.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer[gt]=[];for(let It=0;It<v.mipmaps.length;It++)z.__webglFramebuffer[gt][It]=i.createFramebuffer()}else z.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer=[];for(let gt=0;gt<v.mipmaps.length;gt++)z.__webglFramebuffer[gt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let gt=0,It=at.length;gt<It;gt++){let dt=n.get(at[gt]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&P(C)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let gt=0;gt<at.length;gt++){let It=at[gt];z.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[gt]);let dt=r.convert(It.format,It.colorSpace),mt=r.convert(It.type),vt=S(It.internalFormat,dt,mt,It.colorSpace,C.isXRRenderTarget===!0),Et=re(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,vt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,z.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),xt(i.TEXTURE_CUBE_MAP,v);for(let gt=0;gt<6;gt++)if(v.mipmaps&&v.mipmaps.length>0)for(let It=0;It<v.mipmaps.length;It++)Mt(z.__webglFramebuffer[gt][It],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,It);else Mt(z.__webglFramebuffer[gt],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(v)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let gt=0,It=at.length;gt<It;gt++){let dt=at[gt],mt=n.get(dt),vt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(vt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,mt.__webglTexture),xt(vt,dt),Mt(z.__webglFramebuffer,C,dt,i.COLOR_ATTACHMENT0+gt,vt,0),g(dt)&&f(vt)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(gt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,$.__webglTexture),xt(gt,v),v.mipmaps&&v.mipmaps.length>0)for(let It=0;It<v.mipmaps.length;It++)Mt(z.__webglFramebuffer[It],C,v,i.COLOR_ATTACHMENT0,gt,It);else Mt(z.__webglFramebuffer,C,v,i.COLOR_ATTACHMENT0,gt,0);g(v)&&f(gt),e.unbindTexture()}C.depthBuffer&&Bt(C)}function ne(C){let v=C.textures;for(let z=0,$=v.length;z<$;z++){let at=v[z];if(g(at)){let J=E(C),Tt=n.get(at).__webglTexture;e.bindTexture(J,Tt),f(J),e.unbindTexture()}}}let Ot=[],Ft=[];function Pt(C){if(C.samples>0){if(P(C)===!1){let v=C.textures,z=C.width,$=C.height,at=i.COLOR_BUFFER_BIT,J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(C),gt=v.length>1;if(gt)for(let dt=0;dt<v.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);let It=C.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let dt=0;dt<v.length;dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[dt]);let mt=n.get(v[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,mt,0)}i.blitFramebuffer(0,0,z,$,0,0,z,$,at,i.NEAREST),l===!0&&(Ot.length=0,Ft.length=0,Ot.push(i.COLOR_ATTACHMENT0+dt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ot.push(J),Ft.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ft)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let dt=0;dt<v.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[dt]);let mt=n.get(v[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let v=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function re(C){return Math.min(s.maxSamples,C.samples)}function P(C){let v=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function O(C){let v=a.render.frame;h.get(C)!==v&&(h.set(C,v),C.update())}function rt(C,v){let z=C.colorSpace,$=C.format,at=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Ki&&z!==gi&&(ce.getTransfer(z)===pe?($!==hn||at!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),v}function ct(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=Y,this.setTexture2DArray=X,this.setTexture3D=ht,this.setTextureCube=U,this.rebindTextures=_e,this.setupRenderTarget=F,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=P}function s_(i,t){function e(n,s=gi){let r,a=ce.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===_o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cc)return i.BYTE;if(n===uc)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===xo)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Xs)return i.HALF_FLOAT;if(n===fc)return i.ALPHA;if(n===pc)return i.RGB;if(n===hn)return i.RGBA;if(n===Us)return i.DEPTH_COMPONENT;if(n===Ys)return i.DEPTH_STENCIL;if(n===vo)return i.RED;if(n===Mo)return i.RED_INTEGER;if(n===mc)return i.RG;if(n===bo)return i.RG_INTEGER;if(n===So)return i.RGBA_INTEGER;if(n===Xr||n===qr||n===Yr||n===jr)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eo||n===To||n===wo||n===Ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===To)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ro||n===Co||n===Io)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ro||n===Co)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Io)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Po||n===Lo||n===Do||n===Uo||n===No||n===Fo||n===ko||n===Bo||n===Oo||n===zo||n===Ho||n===Vo||n===Go||n===Wo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Po)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Do)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===No)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ko)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ho)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Go)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xo||n===qo||n===Yo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xo)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jo||n===$o||n===Zo||n===Ko)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var r_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a_=`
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

}`,Bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ur(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:r_,fragmentShader:a_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new Qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oc=class extends di{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,m=null,_=null,y=typeof XRWebGLBinding<"u",g=new Bc,f={},E=e.getContextAttributes(),S=null,b=null,A=[],w=[],T=new Wt,L=null,M=new tn;M.viewport=new Pe;let x=new tn;x.viewport=new Pe;let R=[M,x],N=new so,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let st=A[Q];return st===void 0&&(st=new Bs,A[Q]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Q){let st=A[Q];return st===void 0&&(st=new Bs,A[Q]=st),st.getGripSpace()},this.getHand=function(Q){let st=A[Q];return st===void 0&&(st=new Bs,A[Q]=st),st.getHandSpace()};function Y(Q){let st=w.indexOf(Q.inputSource);if(st===-1)return;let Mt=A[st];Mt!==void 0&&(Mt.update(Q.inputSource,Q.frame,c||a),Mt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function X(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ht);for(let Q=0;Q<A.length;Q++){let st=w[Q];st!==null&&(w[Q]=null,A[Q].disconnect(st))}B=null,H=null,g.reset();for(let Q in f)delete f[Q];t.setRenderTarget(S),m=null,p=null,u=null,s=null,b=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ht),E.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(T),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Dt=null,At=null;E.depth&&(At=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=E.stencil?Ys:Us,Dt=E.stencil?qs:Ni);let Bt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(Bt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new Xn(p.textureWidth,p.textureHeight,{format:hn,type:On,depthTexture:new Dr(p.textureWidth,p.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let Mt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Xn(m.framebufferWidth,m.framebufferHeight,{format:hn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Rt.setContext(s),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ht(Q){for(let st=0;st<Q.removed.length;st++){let Mt=Q.removed[st],Dt=w.indexOf(Mt);Dt>=0&&(w[Dt]=null,A[Dt].disconnect(Mt))}for(let st=0;st<Q.added.length;st++){let Mt=Q.added[st],Dt=w.indexOf(Mt);if(Dt===-1){for(let Bt=0;Bt<A.length;Bt++)if(Bt>=w.length){w.push(Mt),Dt=Bt;break}else if(w[Bt]===null){w[Bt]=Mt,Dt=Bt;break}if(Dt===-1)break}let At=A[Dt];At&&At.connect(Mt)}}let U=new G,K=new G;function j(Q,st,Mt){U.setFromMatrixPosition(st.matrixWorld),K.setFromMatrixPosition(Mt.matrixWorld);let Dt=U.distanceTo(K),At=st.projectionMatrix.elements,Bt=Mt.projectionMatrix.elements,_e=At[14]/(At[10]-1),F=At[14]/(At[10]+1),ne=(At[9]+1)/At[5],Ot=(At[9]-1)/At[5],Ft=(At[8]-1)/At[0],Pt=(Bt[8]+1)/Bt[0],re=_e*Ft,P=_e*Pt,O=Dt/(-Ft+Pt),rt=O*-Ft;if(st.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(rt),Q.translateZ(O),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),At[10]===-1)Q.projectionMatrix.copy(st.projectionMatrix),Q.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let ct=_e+O,C=F+O,v=re-rt,z=P+(Dt-rt),$=ne*F/C*ct,at=Ot*F/C*ct;Q.projectionMatrix.makePerspective(v,z,$,at,ct,C),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ot(Q,st){st===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(st.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let st=Q.near,Mt=Q.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(Mt=g.depthFar)),N.near=x.near=M.near=st,N.far=x.far=M.far=Mt,(B!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,H=N.far),N.layers.mask=Q.layers.mask|6,M.layers.mask=N.layers.mask&3,x.layers.mask=N.layers.mask&5;let Dt=Q.parent,At=N.cameras;ot(N,Dt);for(let Bt=0;Bt<At.length;Bt++)ot(At[Bt],Dt);At.length===2?j(N,M,x):N.projectionMatrix.copy(M.projectionMatrix),xt(Q,N,Dt)};function xt(Q,st,Mt){Mt===null?Q.matrix.copy(st.matrixWorld):(Q.matrix.copy(Mt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(st.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(st.projectionMatrix),Q.projectionMatrixInverse.copy(st.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ns*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(Q){l=Q,p!==null&&(p.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(Q){return f[Q]};let D=null;function Nt(Q,st){if(h=st.getViewerPose(c||a),_=st,h!==null){let Mt=h.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let Dt=!1;Mt.length!==N.cameras.length&&(N.cameras.length=0,Dt=!0);for(let F=0;F<Mt.length;F++){let ne=Mt[F],Ot=null;if(m!==null)Ot=m.getViewport(ne);else{let Pt=u.getViewSubImage(p,ne);Ot=Pt.viewport,F===0&&(t.setRenderTargetTextures(b,Pt.colorTexture,Pt.depthStencilTexture),t.setRenderTarget(b))}let Ft=R[F];Ft===void 0&&(Ft=new tn,Ft.layers.enable(F),Ft.viewport=new Pe,R[F]=Ft),Ft.matrix.fromArray(ne.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(ne.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),F===0&&(N.matrix.copy(Ft.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Dt===!0&&N.cameras.push(Ft)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let F=u.getDepthInformation(Mt[0]);F&&F.isValid&&F.texture&&g.init(F,s.renderState)}if(At&&At.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let F=0;F<Mt.length;F++){let ne=Mt[F].camera;if(ne){let Ot=f[ne];Ot||(Ot=new Ur,f[ne]=Ot);let Ft=u.getCameraImage(ne);Ot.sourceTexture=Ft}}}}for(let Mt=0;Mt<A.length;Mt++){let Dt=w[Mt],At=A[Mt];Dt!==null&&At!==void 0&&At.update(Dt,st,c||a)}D&&D(Q,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),_=null}let Rt=new _d;Rt.setAnimationLoop(Nt),this.setAnimationLoop=function(Q){D=Q},this.dispose=function(){}}},rs=new cn,o_=new he;function l_(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,bc(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,E,S,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),p(g,f),f.isMeshPhysicalMaterial&&m(g,f,b)):f.isMeshMatcapMaterial?(r(g,f),_(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),y(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,E,S):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Oe&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Oe&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let E=t.get(f),S=E.envMap,b=E.envMapRotation;S&&(g.envMap.value=S,rs.copy(b),rs.x*=-1,rs.y*=-1,rs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),g.envMapRotation.value.setFromMatrix4(o_.makeRotationFromEuler(rs)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,E,S){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*E,g.scale.value=S*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,E){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Oe&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,f){f.matcap&&(g.matcap.value=f.matcap)}function y(g,f){let E=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function c_(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,S){let b=S.program;n.uniformBlockBinding(E,b)}function c(E,S){let b=s[E.id];b===void 0&&(_(E),b=h(E),s[E.id]=b,E.addEventListener("dispose",g));let A=S.program;n.updateUBOMapping(E,A);let w=t.render.frame;r[E.id]!==w&&(p(E),r[E.id]=w)}function h(E){let S=u();E.__bindingPointIndex=S;let b=i.createBuffer(),A=E.__size,w=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,b),b}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){let S=s[E.id],b=E.uniforms,A=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,T=b.length;w<T;w++){let L=Array.isArray(b[w])?b[w]:[b[w]];for(let M=0,x=L.length;M<x;M++){let R=L[M];if(m(R,w,M,A)===!0){let N=R.__offset,B=Array.isArray(R.value)?R.value:[R.value],H=0;for(let Y=0;Y<B.length;Y++){let X=B[Y],ht=y(X);typeof X=="number"||typeof X=="boolean"?(R.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,N+H,R.__data)):X.isMatrix3?(R.__data[0]=X.elements[0],R.__data[1]=X.elements[1],R.__data[2]=X.elements[2],R.__data[3]=0,R.__data[4]=X.elements[3],R.__data[5]=X.elements[4],R.__data[6]=X.elements[5],R.__data[7]=0,R.__data[8]=X.elements[6],R.__data[9]=X.elements[7],R.__data[10]=X.elements[8],R.__data[11]=0):(X.toArray(R.__data,H),H+=ht.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(E,S,b,A){let w=E.value,T=S+"_"+b;if(A[T]===void 0)return typeof w=="number"||typeof w=="boolean"?A[T]=w:A[T]=w.clone(),!0;{let L=A[T];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return A[T]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function _(E){let S=E.uniforms,b=0,A=16;for(let T=0,L=S.length;T<L;T++){let M=Array.isArray(S[T])?S[T]:[S[T]];for(let x=0,R=M.length;x<R;x++){let N=M[x],B=Array.isArray(N.value)?N.value:[N.value];for(let H=0,Y=B.length;H<Y;H++){let X=B[H],ht=y(X),U=b%A,K=U%ht.boundary,j=U+K;b+=K,j!==0&&A-j<ht.storage&&(b+=A-j),N.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=b,b+=ht.storage}}}let w=b%A;return w>0&&(b+=A-w),E.__size=b,E.__cache={},this}function y(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function g(E){let S=E.target;S.removeEventListener("dispose",g);let b=a.indexOf(S.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var nl=class{constructor(t={}){let{canvas:e=Gh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=new Uint32Array(4),y=new Int32Array(4),g=null,f=null,E=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,A=!1;this._outputColorSpace=$e;let w=0,T=0,L=null,M=-1,x=null,R=new Pe,N=new Pe,B=null,H=new Vt(0),Y=0,X=e.width,ht=e.height,U=1,K=null,j=null,ot=new Pe(0,0,X,ht),xt=new Pe(0,0,X,ht),D=!1,Nt=new Vs,Rt=!1,Q=!1,st=new he,Mt=new G,Dt=new Pe,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function _e(){return L===null?U:1}let F=n;function ne(I,W){return e.getContext(I,W)}try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),F===null){let W="webgl2";if(F=ne(W,I),F===null)throw ne(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Ot,Ft,Pt,re,P,O,rt,ct,C,v,z,$,at,J,Tt,gt,It,dt,mt,vt,Et,_t,V,pt;function k(){Ot=new Ag(F),Ot.init(),_t=new s_(F,Ot),Ft=new vg(F,Ot,t,_t),Pt=new n_(F,Ot),Ft.reversedDepthBuffer&&p&&Pt.buffers.depth.setReversed(!0),re=new Ig(F),P=new Gx,O=new i_(F,Ot,Pt,P,Ft,_t,re),rt=new bg(b),ct=new wg(b),C=new Fp(F),V=new _g(F,C),v=new Rg(F,C,re,V),z=new Lg(F,v,C,re),mt=new Pg(F,Ft,O),gt=new Mg(P),$=new Vx(b,rt,ct,Ot,Ft,V,gt),at=new l_(b,P),J=new Xx,Tt=new Kx(Ot),dt=new xg(b,rt,ct,Pt,z,m,l),It=new t_(b,z,Ft),pt=new c_(F,re,Ft,Pt),vt=new yg(F,Ot,re),Et=new Cg(F,Ot,re),re.programs=$.programs,b.capabilities=Ft,b.extensions=Ot,b.properties=P,b.renderLists=J,b.shadowMap=It,b.state=Pt,b.info=re}k();let et=new Oc(b,F);this.xr=et,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let I=Ot.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ot.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(I){I!==void 0&&(U=I,this.setSize(X,ht,!1))},this.getSize=function(I){return I.set(X,ht)},this.setSize=function(I,W,nt=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=I,ht=W,e.width=Math.floor(I*U),e.height=Math.floor(W*U),nt===!0&&(e.style.width=I+"px",e.style.height=W+"px"),this.setViewport(0,0,I,W)},this.getDrawingBufferSize=function(I){return I.set(X*U,ht*U).floor()},this.setDrawingBufferSize=function(I,W,nt){X=I,ht=W,U=nt,e.width=Math.floor(I*nt),e.height=Math.floor(W*nt),this.setViewport(0,0,I,W)},this.getCurrentViewport=function(I){return I.copy(R)},this.getViewport=function(I){return I.copy(ot)},this.setViewport=function(I,W,nt,it){I.isVector4?ot.set(I.x,I.y,I.z,I.w):ot.set(I,W,nt,it),Pt.viewport(R.copy(ot).multiplyScalar(U).round())},this.getScissor=function(I){return I.copy(xt)},this.setScissor=function(I,W,nt,it){I.isVector4?xt.set(I.x,I.y,I.z,I.w):xt.set(I,W,nt,it),Pt.scissor(N.copy(xt).multiplyScalar(U).round())},this.getScissorTest=function(){return D},this.setScissorTest=function(I){Pt.setScissorTest(D=I)},this.setOpaqueSort=function(I){K=I},this.setTransparentSort=function(I){j=I},this.getClearColor=function(I){return I.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(I=!0,W=!0,nt=!0){let it=0;if(I){let q=!1;if(L!==null){let yt=L.texture.format;q=yt===So||yt===bo||yt===Mo}if(q){let yt=L.texture.type,Ct=yt===On||yt===Ni||yt===Ws||yt===qs||yt===_o||yt===yo,Ut=dt.getClearColor(),Lt=dt.getClearAlpha(),Gt=Ut.r,Xt=Ut.g,zt=Ut.b;Ct?(_[0]=Gt,_[1]=Xt,_[2]=zt,_[3]=Lt,F.clearBufferuiv(F.COLOR,0,_)):(y[0]=Gt,y[1]=Xt,y[2]=zt,y[3]=Lt,F.clearBufferiv(F.COLOR,0,y))}else it|=F.COLOR_BUFFER_BIT}W&&(it|=F.DEPTH_BUFFER_BIT),nt&&(it|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),dt.dispose(),J.dispose(),Tt.dispose(),P.dispose(),rt.dispose(),ct.dispose(),z.dispose(),V.dispose(),pt.dispose(),$.dispose(),et.dispose(),et.removeEventListener("sessionstart",je),et.removeEventListener("sessionend",rr),Vi.stop()};function ut(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let I=re.autoReset,W=It.enabled,nt=It.autoUpdate,it=It.needsUpdate,q=It.type;k(),re.autoReset=I,It.enabled=W,It.autoUpdate=nt,It.needsUpdate=it,It.type=q}function ft(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function lt(I){let W=I.target;W.removeEventListener("dispose",lt),St(W)}function St(I){kt(I),P.remove(I)}function kt(I){let W=P.get(I).programs;W!==void 0&&(W.forEach(function(nt){$.releaseProgram(nt)}),I.isShaderMaterial&&$.releaseShaderCache(I))}this.renderBufferDirect=function(I,W,nt,it,q,yt){W===null&&(W=At);let Ct=q.isMesh&&q.matrixWorld.determinant()<0,Ut=Cf(I,W,nt,it,q);Pt.setMaterial(it,Ct);let Lt=nt.index,Gt=1;if(it.wireframe===!0){if(Lt=v.getWireframeAttribute(nt),Lt===void 0)return;Gt=2}let Xt=nt.drawRange,zt=nt.attributes.position,ie=Xt.start*Gt,ge=(Xt.start+Xt.count)*Gt;yt!==null&&(ie=Math.max(ie,yt.start*Gt),ge=Math.min(ge,(yt.start+yt.count)*Gt)),Lt!==null?(ie=Math.max(ie,0),ge=Math.min(ge,Lt.count)):zt!=null&&(ie=Math.max(ie,0),ge=Math.min(ge,zt.count));let De=ge-ie;if(De<0||De===1/0)return;V.setup(q,it,Ut,nt,Lt);let Se,ye=vt;if(Lt!==null&&(Se=C.get(Lt),ye=Et,ye.setIndex(Se)),q.isMesh)it.wireframe===!0?(Pt.setLineWidth(it.wireframeLinewidth*_e()),ye.setMode(F.LINES)):ye.setMode(F.TRIANGLES);else if(q.isLine){let Ht=it.linewidth;Ht===void 0&&(Ht=1),Pt.setLineWidth(Ht*_e()),q.isLineSegments?ye.setMode(F.LINES):q.isLineLoop?ye.setMode(F.LINE_LOOP):ye.setMode(F.LINE_STRIP)}else q.isPoints?ye.setMode(F.POINTS):q.isSprite&&ye.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Fs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))ye.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ht=q._multiDrawStarts,Ce=q._multiDrawCounts,ue=q._multiDrawCount,fn=Lt?C.get(Lt).bytesPerElement:1,ms=P.get(it).currentProgram.getUniforms();for(let pn=0;pn<ue;pn++)ms.setValue(F,"_gl_DrawID",pn),ye.render(Ht[pn]/fn,Ce[pn])}else if(q.isInstancedMesh)ye.renderInstances(ie,De,q.count);else if(nt.isInstancedBufferGeometry){let Ht=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Ce=Math.min(nt.instanceCount,Ht);ye.renderInstances(ie,De,Ce)}else ye.render(ie,De)};function jt(I,W,nt){I.transparent===!0&&I.side===Ne&&I.forceSinglePass===!1?(I.side=Oe,I.needsUpdate=!0,ua(I,W,nt),I.side=hi,I.needsUpdate=!0,ua(I,W,nt),I.side=Ne):ua(I,W,nt)}this.compile=function(I,W,nt=null){nt===null&&(nt=I),f=Tt.get(nt),f.init(W),S.push(f),nt.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),I!==nt&&I.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),f.setupLights();let it=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let yt=q.material;if(yt)if(Array.isArray(yt))for(let Ct=0;Ct<yt.length;Ct++){let Ut=yt[Ct];jt(Ut,nt,q),it.add(Ut)}else jt(yt,nt,q),it.add(yt)}),f=S.pop(),it},this.compileAsync=function(I,W,nt=null){let it=this.compile(I,W,nt);return new Promise(q=>{function yt(){if(it.forEach(function(Ct){P.get(Ct).currentProgram.isReady()&&it.delete(Ct)}),it.size===0){q(I);return}setTimeout(yt,10)}Ot.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let te=null;function Ke(I){te&&te(I)}function je(){Vi.stop()}function rr(){Vi.start()}let Vi=new _d;Vi.setAnimationLoop(Ke),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(I){te=I,et.setAnimationLoop(I),I===null?Vi.stop():Vi.start()},et.addEventListener("sessionstart",je),et.addEventListener("sessionend",rr),this.render=function(I,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(W),W=et.getCamera()),I.isScene===!0&&I.onBeforeRender(b,I,W,L),f=Tt.get(I,S.length),f.init(W),S.push(f),st.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Nt.setFromProjectionMatrix(st,Un,W.reversedDepth),Q=this.localClippingEnabled,Rt=gt.init(this.clippingPlanes,Q),g=J.get(I,E.length),g.init(),E.push(g),et.enabled===!0&&et.isPresenting===!0){let yt=b.xr.getDepthSensingMesh();yt!==null&&Tl(yt,W,-1/0,b.sortObjects)}Tl(I,W,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(K,j),Bt=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Bt&&dt.addToRenderList(g,I),this.info.render.frame++,Rt===!0&&gt.beginShadows();let nt=f.state.shadowsArray;It.render(nt,I,W),Rt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=g.opaque,q=g.transmissive;if(f.setupLights(),W.isArrayCamera){let yt=W.cameras;if(q.length>0)for(let Ct=0,Ut=yt.length;Ct<Ut;Ct++){let Lt=yt[Ct];Au(it,q,I,Lt)}Bt&&dt.render(I);for(let Ct=0,Ut=yt.length;Ct<Ut;Ct++){let Lt=yt[Ct];wu(g,I,Lt,Lt.viewport)}}else q.length>0&&Au(it,q,I,W),Bt&&dt.render(I),wu(g,I,W);L!==null&&T===0&&(O.updateMultisampleRenderTarget(L),O.updateRenderTargetMipmap(L)),I.isScene===!0&&I.onAfterRender(b,I,W),V.resetDefaultState(),M=-1,x=null,S.pop(),S.length>0?(f=S[S.length-1],Rt===!0&&gt.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function Tl(I,W,nt,it){if(I.visible===!1)return;if(I.layers.test(W.layers)){if(I.isGroup)nt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(W);else if(I.isLight)f.pushLight(I),I.castShadow&&f.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Nt.intersectsSprite(I)){it&&Dt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(st);let Ct=z.update(I),Ut=I.material;Ut.visible&&g.push(I,Ct,Ut,nt,Dt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Nt.intersectsObject(I))){let Ct=z.update(I),Ut=I.material;if(it&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Dt.copy(I.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Dt.copy(Ct.boundingSphere.center)),Dt.applyMatrix4(I.matrixWorld).applyMatrix4(st)),Array.isArray(Ut)){let Lt=Ct.groups;for(let Gt=0,Xt=Lt.length;Gt<Xt;Gt++){let zt=Lt[Gt],ie=Ut[zt.materialIndex];ie&&ie.visible&&g.push(I,Ct,ie,nt,Dt.z,zt)}}else Ut.visible&&g.push(I,Ct,Ut,nt,Dt.z,null)}}let yt=I.children;for(let Ct=0,Ut=yt.length;Ct<Ut;Ct++)Tl(yt[Ct],W,nt,it)}function wu(I,W,nt,it){let q=I.opaque,yt=I.transmissive,Ct=I.transparent;f.setupLightsView(nt),Rt===!0&&gt.setGlobalState(b.clippingPlanes,nt),it&&Pt.viewport(R.copy(it)),q.length>0&&ca(q,W,nt),yt.length>0&&ca(yt,W,nt),Ct.length>0&&ca(Ct,W,nt),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Au(I,W,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[it.id]===void 0&&(f.state.transmissionRenderTarget[it.id]=new Xn(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?Xs:On,minFilter:Ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let yt=f.state.transmissionRenderTarget[it.id],Ct=it.viewport||R;yt.setSize(Ct.z*b.transmissionResolutionScale,Ct.w*b.transmissionResolutionScale);let Ut=b.getRenderTarget(),Lt=b.getActiveCubeFace(),Gt=b.getActiveMipmapLevel();b.setRenderTarget(yt),b.getClearColor(H),Y=b.getClearAlpha(),Y<1&&b.setClearColor(16777215,.5),b.clear(),Bt&&dt.render(nt);let Xt=b.toneMapping;b.toneMapping=mi;let zt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),f.setupLightsView(it),Rt===!0&&gt.setGlobalState(b.clippingPlanes,it),ca(I,nt,it),O.updateMultisampleRenderTarget(yt),O.updateRenderTargetMipmap(yt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let ge=0,De=W.length;ge<De;ge++){let Se=W[ge],ye=Se.object,Ht=Se.geometry,Ce=Se.material,ue=Se.group;if(Ce.side===Ne&&ye.layers.test(it.layers)){let fn=Ce.side;Ce.side=Oe,Ce.needsUpdate=!0,Ru(ye,nt,it,Ht,Ce,ue),Ce.side=fn,Ce.needsUpdate=!0,ie=!0}}ie===!0&&(O.updateMultisampleRenderTarget(yt),O.updateRenderTargetMipmap(yt))}b.setRenderTarget(Ut,Lt,Gt),b.setClearColor(H,Y),zt!==void 0&&(it.viewport=zt),b.toneMapping=Xt}function ca(I,W,nt){let it=W.isScene===!0?W.overrideMaterial:null;for(let q=0,yt=I.length;q<yt;q++){let Ct=I[q],Ut=Ct.object,Lt=Ct.geometry,Gt=Ct.group,Xt=Ct.material;Xt.allowOverride===!0&&it!==null&&(Xt=it),Ut.layers.test(nt.layers)&&Ru(Ut,W,nt,Lt,Xt,Gt)}}function Ru(I,W,nt,it,q,yt){I.onBeforeRender(b,W,nt,it,q,yt),I.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(b,W,nt,it,I,yt),q.transparent===!0&&q.side===Ne&&q.forceSinglePass===!1?(q.side=Oe,q.needsUpdate=!0,b.renderBufferDirect(nt,W,it,q,I,yt),q.side=hi,q.needsUpdate=!0,b.renderBufferDirect(nt,W,it,q,I,yt),q.side=Ne):b.renderBufferDirect(nt,W,it,q,I,yt),I.onAfterRender(b,W,nt,it,q,yt)}function ua(I,W,nt){W.isScene!==!0&&(W=At);let it=P.get(I),q=f.state.lights,yt=f.state.shadowsArray,Ct=q.state.version,Ut=$.getParameters(I,q.state,yt,W,nt),Lt=$.getProgramCacheKey(Ut),Gt=it.programs;it.environment=I.isMeshStandardMaterial?W.environment:null,it.fog=W.fog,it.envMap=(I.isMeshStandardMaterial?ct:rt).get(I.envMap||it.environment),it.envMapRotation=it.environment!==null&&I.envMap===null?W.environmentRotation:I.envMapRotation,Gt===void 0&&(I.addEventListener("dispose",lt),Gt=new Map,it.programs=Gt);let Xt=Gt.get(Lt);if(Xt!==void 0){if(it.currentProgram===Xt&&it.lightsStateVersion===Ct)return Iu(I,Ut),Xt}else Ut.uniforms=$.getUniforms(I),I.onBeforeCompile(Ut,b),Xt=$.acquireProgram(Ut,Lt),Gt.set(Lt,Xt),it.uniforms=Ut.uniforms;let zt=it.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(zt.clippingPlanes=gt.uniform),Iu(I,Ut),it.needsLights=Pf(I),it.lightsStateVersion=Ct,it.needsLights&&(zt.ambientLightColor.value=q.state.ambient,zt.lightProbe.value=q.state.probe,zt.directionalLights.value=q.state.directional,zt.directionalLightShadows.value=q.state.directionalShadow,zt.spotLights.value=q.state.spot,zt.spotLightShadows.value=q.state.spotShadow,zt.rectAreaLights.value=q.state.rectArea,zt.ltc_1.value=q.state.rectAreaLTC1,zt.ltc_2.value=q.state.rectAreaLTC2,zt.pointLights.value=q.state.point,zt.pointLightShadows.value=q.state.pointShadow,zt.hemisphereLights.value=q.state.hemi,zt.directionalShadowMap.value=q.state.directionalShadowMap,zt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,zt.spotShadowMap.value=q.state.spotShadowMap,zt.spotLightMatrix.value=q.state.spotLightMatrix,zt.spotLightMap.value=q.state.spotLightMap,zt.pointShadowMap.value=q.state.pointShadowMap,zt.pointShadowMatrix.value=q.state.pointShadowMatrix),it.currentProgram=Xt,it.uniformsList=null,Xt}function Cu(I){if(I.uniformsList===null){let W=I.currentProgram.getUniforms();I.uniformsList=Zs.seqWithValue(W.seq,I.uniforms)}return I.uniformsList}function Iu(I,W){let nt=P.get(I);nt.outputColorSpace=W.outputColorSpace,nt.batching=W.batching,nt.batchingColor=W.batchingColor,nt.instancing=W.instancing,nt.instancingColor=W.instancingColor,nt.instancingMorph=W.instancingMorph,nt.skinning=W.skinning,nt.morphTargets=W.morphTargets,nt.morphNormals=W.morphNormals,nt.morphColors=W.morphColors,nt.morphTargetsCount=W.morphTargetsCount,nt.numClippingPlanes=W.numClippingPlanes,nt.numIntersection=W.numClipIntersection,nt.vertexAlphas=W.vertexAlphas,nt.vertexTangents=W.vertexTangents,nt.toneMapping=W.toneMapping}function Cf(I,W,nt,it,q){W.isScene!==!0&&(W=At),O.resetTextureUnits();let yt=W.fog,Ct=it.isMeshStandardMaterial?W.environment:null,Ut=L===null?b.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ki,Lt=(it.isMeshStandardMaterial?ct:rt).get(it.envMap||Ct),Gt=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Xt=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),zt=!!nt.morphAttributes.position,ie=!!nt.morphAttributes.normal,ge=!!nt.morphAttributes.color,De=mi;it.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(De=b.toneMapping);let Se=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,ye=Se!==void 0?Se.length:0,Ht=P.get(it),Ce=f.state.lights;if(Rt===!0&&(Q===!0||I!==x)){let rn=I===x&&it.id===M;gt.setState(it,I,rn)}let ue=!1;it.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Ce.state.version||Ht.outputColorSpace!==Ut||q.isBatchedMesh&&Ht.batching===!1||!q.isBatchedMesh&&Ht.batching===!0||q.isBatchedMesh&&Ht.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ht.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ht.instancing===!1||!q.isInstancedMesh&&Ht.instancing===!0||q.isSkinnedMesh&&Ht.skinning===!1||!q.isSkinnedMesh&&Ht.skinning===!0||q.isInstancedMesh&&Ht.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ht.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ht.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ht.instancingMorph===!1&&q.morphTexture!==null||Ht.envMap!==Lt||it.fog===!0&&Ht.fog!==yt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==gt.numPlanes||Ht.numIntersection!==gt.numIntersection)||Ht.vertexAlphas!==Gt||Ht.vertexTangents!==Xt||Ht.morphTargets!==zt||Ht.morphNormals!==ie||Ht.morphColors!==ge||Ht.toneMapping!==De||Ht.morphTargetsCount!==ye)&&(ue=!0):(ue=!0,Ht.__version=it.version);let fn=Ht.currentProgram;ue===!0&&(fn=ua(it,W,q));let ms=!1,pn=!1,ar=!1,Ie=fn.getUniforms(),bn=Ht.uniforms;if(Pt.useProgram(fn.program)&&(ms=!0,pn=!0,ar=!0),it.id!==M&&(M=it.id,pn=!0),ms||x!==I){Pt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ie.setValue(F,"projectionMatrix",I.projectionMatrix),Ie.setValue(F,"viewMatrix",I.matrixWorldInverse);let ln=Ie.map.cameraPosition;ln!==void 0&&ln.setValue(F,Mt.setFromMatrixPosition(I.matrixWorld)),Ft.logarithmicDepthBuffer&&Ie.setValue(F,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Ie.setValue(F,"isOrthographic",I.isOrthographicCamera===!0),x!==I&&(x=I,pn=!0,ar=!0)}if(q.isSkinnedMesh){Ie.setOptional(F,q,"bindMatrix"),Ie.setOptional(F,q,"bindMatrixInverse");let rn=q.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Ie.setValue(F,"boneTexture",rn.boneTexture,O))}q.isBatchedMesh&&(Ie.setOptional(F,q,"batchingTexture"),Ie.setValue(F,"batchingTexture",q._matricesTexture,O),Ie.setOptional(F,q,"batchingIdTexture"),Ie.setValue(F,"batchingIdTexture",q._indirectTexture,O),Ie.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&Ie.setValue(F,"batchingColorTexture",q._colorsTexture,O));let Sn=nt.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&mt.update(q,nt,fn),(pn||Ht.receiveShadow!==q.receiveShadow)&&(Ht.receiveShadow=q.receiveShadow,Ie.setValue(F,"receiveShadow",q.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(bn.envMap.value=Lt,bn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&W.environment!==null&&(bn.envMapIntensity.value=W.environmentIntensity),pn&&(Ie.setValue(F,"toneMappingExposure",b.toneMappingExposure),Ht.needsLights&&If(bn,ar),yt&&it.fog===!0&&at.refreshFogUniforms(bn,yt),at.refreshMaterialUniforms(bn,it,U,ht,f.state.transmissionRenderTarget[I.id]),Zs.upload(F,Cu(Ht),bn,O)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Zs.upload(F,Cu(Ht),bn,O),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Ie.setValue(F,"center",q.center),Ie.setValue(F,"modelViewMatrix",q.modelViewMatrix),Ie.setValue(F,"normalMatrix",q.normalMatrix),Ie.setValue(F,"modelMatrix",q.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let rn=it.uniformsGroups;for(let ln=0,wl=rn.length;ln<wl;ln++){let Gi=rn[ln];pt.update(Gi,fn),pt.bind(Gi,fn)}}return fn}function If(I,W){I.ambientLightColor.needsUpdate=W,I.lightProbe.needsUpdate=W,I.directionalLights.needsUpdate=W,I.directionalLightShadows.needsUpdate=W,I.pointLights.needsUpdate=W,I.pointLightShadows.needsUpdate=W,I.spotLights.needsUpdate=W,I.spotLightShadows.needsUpdate=W,I.rectAreaLights.needsUpdate=W,I.hemisphereLights.needsUpdate=W}function Pf(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(I,W,nt){let it=P.get(I);it.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),P.get(I.texture).__webglTexture=W,P.get(I.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:nt,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,W){let nt=P.get(I);nt.__webglFramebuffer=W,nt.__useDefaultFramebuffer=W===void 0};let Lf=F.createFramebuffer();this.setRenderTarget=function(I,W=0,nt=0){L=I,w=W,T=nt;let it=!0,q=null,yt=!1,Ct=!1;if(I){let Lt=P.get(I);if(Lt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(F.FRAMEBUFFER,null),it=!1;else if(Lt.__webglFramebuffer===void 0)O.setupRenderTarget(I);else if(Lt.__hasExternalTextures)O.rebindTextures(I,P.get(I.texture).__webglTexture,P.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let zt=I.depthTexture;if(Lt.__boundDepthTexture!==zt){if(zt!==null&&P.has(zt)&&(I.width!==zt.image.width||I.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(I)}}let Gt=I.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Ct=!0);let Xt=P.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Xt[W])?q=Xt[W][nt]:q=Xt[W],yt=!0):I.samples>0&&O.useMultisampledRTT(I)===!1?q=P.get(I).__webglMultisampledFramebuffer:Array.isArray(Xt)?q=Xt[nt]:q=Xt,R.copy(I.viewport),N.copy(I.scissor),B=I.scissorTest}else R.copy(ot).multiplyScalar(U).floor(),N.copy(xt).multiplyScalar(U).floor(),B=D;if(nt!==0&&(q=Lf),Pt.bindFramebuffer(F.FRAMEBUFFER,q)&&it&&Pt.drawBuffers(I,q),Pt.viewport(R),Pt.scissor(N),Pt.setScissorTest(B),yt){let Lt=P.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+W,Lt.__webglTexture,nt)}else if(Ct){let Lt=W;for(let Gt=0;Gt<I.textures.length;Gt++){let Xt=P.get(I.textures[Gt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Gt,Xt.__webglTexture,nt,Lt)}}else if(I!==null&&nt!==0){let Lt=P.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Lt.__webglTexture,nt)}M=-1},this.readRenderTargetPixels=function(I,W,nt,it,q,yt,Ct,Ut=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=P.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ct!==void 0&&(Lt=Lt[Ct]),Lt){Pt.bindFramebuffer(F.FRAMEBUFFER,Lt);try{let Gt=I.textures[Ut],Xt=Gt.format,zt=Gt.type;if(!Ft.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=I.width-it&&nt>=0&&nt<=I.height-q&&(I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ut),F.readPixels(W,nt,it,q,_t.convert(Xt),_t.convert(zt),yt))}finally{let Gt=L!==null?P.get(L).__webglFramebuffer:null;Pt.bindFramebuffer(F.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(I,W,nt,it,q,yt,Ct,Ut=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=P.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ct!==void 0&&(Lt=Lt[Ct]),Lt)if(W>=0&&W<=I.width-it&&nt>=0&&nt<=I.height-q){Pt.bindFramebuffer(F.FRAMEBUFFER,Lt);let Gt=I.textures[Ut],Xt=Gt.format,zt=Gt.type;if(!Ft.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ie),F.bufferData(F.PIXEL_PACK_BUFFER,yt.byteLength,F.STREAM_READ),I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ut),F.readPixels(W,nt,it,q,_t.convert(Xt),_t.convert(zt),0);let ge=L!==null?P.get(L).__webglFramebuffer:null;Pt.bindFramebuffer(F.FRAMEBUFFER,ge);let De=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Wh(F,De,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ie),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,yt),F.deleteBuffer(ie),F.deleteSync(De),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,W=null,nt=0){let it=Math.pow(2,-nt),q=Math.floor(I.image.width*it),yt=Math.floor(I.image.height*it),Ct=W!==null?W.x:0,Ut=W!==null?W.y:0;O.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,nt,0,0,Ct,Ut,q,yt),Pt.unbindTexture()};let Df=F.createFramebuffer(),Uf=F.createFramebuffer();this.copyTextureToTexture=function(I,W,nt=null,it=null,q=0,yt=null){yt===null&&(q!==0?(Fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=q,q=0):yt=0);let Ct,Ut,Lt,Gt,Xt,zt,ie,ge,De,Se=I.isCompressedTexture?I.mipmaps[yt]:I.image;if(nt!==null)Ct=nt.max.x-nt.min.x,Ut=nt.max.y-nt.min.y,Lt=nt.isBox3?nt.max.z-nt.min.z:1,Gt=nt.min.x,Xt=nt.min.y,zt=nt.isBox3?nt.min.z:0;else{let Sn=Math.pow(2,-q);Ct=Math.floor(Se.width*Sn),Ut=Math.floor(Se.height*Sn),I.isDataArrayTexture?Lt=Se.depth:I.isData3DTexture?Lt=Math.floor(Se.depth*Sn):Lt=1,Gt=0,Xt=0,zt=0}it!==null?(ie=it.x,ge=it.y,De=it.z):(ie=0,ge=0,De=0);let ye=_t.convert(W.format),Ht=_t.convert(W.type),Ce;W.isData3DTexture?(O.setTexture3D(W,0),Ce=F.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(O.setTexture2DArray(W,0),Ce=F.TEXTURE_2D_ARRAY):(O.setTexture2D(W,0),Ce=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,W.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,W.unpackAlignment);let ue=F.getParameter(F.UNPACK_ROW_LENGTH),fn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ms=F.getParameter(F.UNPACK_SKIP_PIXELS),pn=F.getParameter(F.UNPACK_SKIP_ROWS),ar=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Se.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Se.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Gt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Xt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,zt);let Ie=I.isDataArrayTexture||I.isData3DTexture,bn=W.isDataArrayTexture||W.isData3DTexture;if(I.isDepthTexture){let Sn=P.get(I),rn=P.get(W),ln=P.get(Sn.__renderTarget),wl=P.get(rn.__renderTarget);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,ln.__webglFramebuffer),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,wl.__webglFramebuffer);for(let Gi=0;Gi<Lt;Gi++)Ie&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,P.get(I).__webglTexture,q,zt+Gi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,P.get(W).__webglTexture,yt,De+Gi)),F.blitFramebuffer(Gt,Xt,Ct,Ut,ie,ge,Ct,Ut,F.DEPTH_BUFFER_BIT,F.NEAREST);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||I.isRenderTargetTexture||P.has(I)){let Sn=P.get(I),rn=P.get(W);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,Df),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Uf);for(let ln=0;ln<Lt;ln++)Ie?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Sn.__webglTexture,q,zt+ln):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Sn.__webglTexture,q),bn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,rn.__webglTexture,yt,De+ln):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,rn.__webglTexture,yt),q!==0?F.blitFramebuffer(Gt,Xt,Ct,Ut,ie,ge,Ct,Ut,F.COLOR_BUFFER_BIT,F.NEAREST):bn?F.copyTexSubImage3D(Ce,yt,ie,ge,De+ln,Gt,Xt,Ct,Ut):F.copyTexSubImage2D(Ce,yt,ie,ge,Gt,Xt,Ct,Ut);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else bn?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(Ce,yt,ie,ge,De,Ct,Ut,Lt,ye,Ht,Se.data):W.isCompressedArrayTexture?F.compressedTexSubImage3D(Ce,yt,ie,ge,De,Ct,Ut,Lt,ye,Se.data):F.texSubImage3D(Ce,yt,ie,ge,De,Ct,Ut,Lt,ye,Ht,Se):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,yt,ie,ge,Ct,Ut,ye,Ht,Se.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,yt,ie,ge,Se.width,Se.height,ye,Se.data):F.texSubImage2D(F.TEXTURE_2D,yt,ie,ge,Ct,Ut,ye,Ht,Se);F.pixelStorei(F.UNPACK_ROW_LENGTH,ue),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ms),F.pixelStorei(F.UNPACK_SKIP_ROWS,pn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ar),yt===0&&W.generateMipmaps&&F.generateMipmap(Ce),Pt.unbindTexture()},this.initRenderTarget=function(I){P.get(I).__webglFramebuffer===void 0&&O.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?O.setTextureCube(I,0):I.isData3DTexture?O.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?O.setTexture2DArray(I,0):O.setTexture2D(I,0),Pt.unbindTexture()},this.resetState=function(){w=0,T=0,L=null,Pt.reset(),V.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var Sd=7.2,Z=(i=0,t=0,e=0)=>new G(i,t,e),u_=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},qt=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Ed=[[-1e4,1e4,0]];var mb=Ed.slice(0,-1).map((i,t)=>[(i[1]-.35)/Sd,(Ed[t+1][0]+.35)/Sd]);var Jr=2.5,Kr=.3;function h_(i){let t=(i%1+1)%1,e=Jr*Kr/2;if(t<Kr)return{z:e-Jr*t,y:.08,ayun:0};let n=(t-Kr)/(1-Kr),s=-Jr*(1-Kr),r=n*n,a=r*n,o=(2*a-3*r+1)*-e+(a-2*r+n)*s+(-2*a+3*r)*e+(a-r)*s;return{z:Math.max(-.72,Math.min(.62,o)),y:.08+.46*Math.pow(Math.sin(Math.PI*Math.pow(n,.8)),2),ayun:Math.sin(Math.PI*n)}}var Jn=new zs(new Uint8Array([105,105,105,255,175,175,175,255,255,255,255,255]),3,1,hn);Jn.magFilter=Jn.minFilter=en;Jn.needsUpdate=!0;var ve=i=>new Ze({color:i,gradientMap:Jn}),Hc=(i,t="#140c18")=>new ze({side:Oe,uniforms:{t:{value:i},c:{value:new Vt(t)}},vertexShader:"uniform float t; void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*t,1.0); }",fragmentShader:"uniform vec3 c; void main(){ gl_FragColor=vec4(c,1.0); }"}),d_=Hc(.018);function ls(i,t,e,n=!0){let s=new Zt(i,t);return s.castShadow=s.receiveShadow=!0,e.add(s),n&&s.add(new Zt(i,d_)),s}function Td(){let i=new ee,t=new ee;i.add(t);let e=ve("#26396a"),n=ve("#1a2850"),s=ve("#15141c"),r=ls(new wn(.19,.34,8,24),e,t);r.position.y=.3,r.scale.set(1.12,1,.85);let a=ls(new xn(.23,40,28),e,t);a.position.y=.85;let o=ls(new $n(.155,.078,16,40),s,t);o.position.y=.62,o.rotation.x=Math.PI/2+.12;let l=(x,R)=>{let N=ls(new we(R*.8,R,1,20),x,i),B=ls(new xn(1,20,14),x,i,!1);return B.scale.setScalar(R*.95),{o:N,u:B}},c=(x,R,N)=>{x.o.position.copy(R).add(N).multiplyScalar(.5),x.o.scale.set(1,R.distanceTo(N),1),x.o.quaternion.setFromUnitVectors(Z(0,1,0),N.clone().sub(R).normalize()),x.u.position.copy(R)},h=[-1,1].map(x=>({s:x,a:l(n,.105),b:l(n,.085),sp:ls(new wn(.085,.14,6,16),s,i)})),u=[-1,1].map(x=>({s:x,a:l(e,.085),b:l(e,.07),kp:ls(new xn(.08,20,14),e,i)}));u.forEach(x=>{let R=new Zt(new un(.12,.12,.14),ve("#8a94a8")),N=new Zt(new xn(.035,10,8),new Le({color:"#ffd24a"}));N.position.y=.075,R.add(N),x.kp.add(R)});let p=26,m=new Me,_=new Float32Array(p*3*4),y=[];for(let x=0;x<p-1;x++)for(let R=0;R<4;R++){let N=x*4+R,B=x*4+(R+1)%4;y.push(N,N+4,B,B,N+4,B+4)}m.setAttribute("position",new Te(_,3)),m.setIndex(y);let g=new Zt(m,new Ze({color:"#1d1b28",gradientMap:Jn,side:Ne}));g.frustumCulled=!1,g.castShadow=!0,i.add(g);let f=[],E=[],S=Z(),b=Z(),A=[],w=0,T=0,L=null,M=(x,R,N,B,H)=>{let Y=R.clone().sub(x),X=Math.min(Y.length(),N+B-.002);Y.normalize();let ht=Math.acos(Math.min(1,Math.max(-1,(N*N+X*X-B*B)/(2*N*X))));return{tengah:x.clone().add(Y.clone().applyAxisAngle(Z(1,0,0),ht*H).multiplyScalar(N)),ujung:x.clone().add(Y.multiplyScalar(X))}};return{root:i,kepalan:x=>u[x?0:1].kp,syal:()=>A,pantatDunia:()=>t.localToWorld(Z(0,.2,-.17)),tanganDunia:x=>u[x?0:1].kp.getWorldPosition(new G),gerak(x){let R=x.ekstra,N=R?.w??0,B=x.ayun??0,H=x.dua??0,Y=x.jatuh??0,X=x.manjat??0,ht=x.vault??0,U=x.gulung??0,K=Math.max(x.lipat??0,U),j=x.sentak??0,ot=x.cepat??0,xt=(x.panjat??0)*3.2,D=Math.max(-.45,Math.min(.45,-x.naik/34)),Nt=x.jarak/Jr*Math.PI*2,Rt=x.udara,Q=x.tekuk,st=x.lari,Mt=x.t,Dt=Math.min(1,Math.max(0,.5-x.naik/22)),At=(x.jalan??0)*(1-Rt),Bt=1.35,_e=V=>((x.jarak/Bt+(V>0?.5:0))%1+1)%1,F=.8-.03*st+(1-Rt)*st*(.5-.5*Math.cos(Nt*2))*.07-Q*.2+(1-st)*(1-At)*Math.sin(Mt*2.2)*.008+At*(.012-Math.cos(_e(-1)*Math.PI*4)*.018)-U*.16-(x.ekstra?.turun??0)*(x.ekstra?.w??0)+(1-Rt)*(1-st)*(1-At)*(1-U)*.133;t.position.set(0,F,0),t.rotation.set(.04+.32*st-Rt*.1+Q*.24+At*.02+K*.85-j*.45+(R?.tunduk??0)*N-Y*.15-X*.1,Math.sin(Nt)*.12*(1-Rt)*st+Math.cos(_e(-1)*Math.PI*2)*.07*At,Math.sin(Nt)*.035*(1-Rt)*st);let ne=V=>V.applyEuler(t.rotation).add(t.position);h.forEach(V=>{let pt=h_(x.jarak/Jr+(V.s>0?.5:0)),k=Z(V.s*.13,.08,.02).lerp(Z(V.s*.13,pt.y,pt.z),st),et=_e(V.s),ut=Bt*.3,bt=et<.6?0:(et-.6)/.4;k.lerp(Z(V.s*.11,.08+Math.sin(bt*Math.PI)*.12,et<.6?ut-Bt*et:-ut+2*ut*(bt*bt*(3-2*bt))),At);let ft=et<.6?et<.1?-.25*(1-et/.1):et>.45?.45*(et-.45)/.15:0:.45*(1-bt)-.25*bt,lt=Z(V.s*.15,V.s>0?.42:.25,V.s>0?.42:-.5),St=k.lerp(lt,Rt),kt=Z(V.s*.12,F,0),jt=V.s>0;if(St.lerp(Z(V.s*.14,jt?.34:.14,D+(jt?.28:-.12)),B),St.lerp(Z(V.s*.07,.12+(jt?.05:0),-.3-(jt?0:.06)),H),R&&N>.01){let je=V.s>0?0:1,rr=Mt*13+je*Math.PI;St.lerp(R.kaki[je].clone().add(Z(0,Math.sin(rr)*.17*R.kayuh,Math.cos(rr)*.26*R.kayuh)),N)}St.lerp(Z(V.s*.11,.1,-.62),j),St.lerp(Z(V.s*.34,.34+Math.sin(Mt*9+V.s)*.05,-.34),Y);let te=Math.sin(xt+(jt?Math.PI:0));St.lerp(Z(V.s*.14,.3+Math.max(0,te)*.34,.3-Math.max(0,-te)*.14),X),St.lerp(Z(.42+V.s*.08,.5+(jt?.12:0),jt?.3:.05),ht),St.lerp(Z(V.s*.11,F-.36-(jt?0:.05),.2),K);let Ke=M(kt,St,.42,.44,-1);c(V.a,kt,Ke.tengah),c(V.b,Ke.tengah,Ke.ujung),V.sp.position.copy(Ke.ujung).add(Z(0,-.01,.07)),V.sp.rotation.x=Math.PI/2+(1-Rt)*pt.ayun*.75*st+ft*At+Rt*.35}),u.forEach(V=>{let pt=ne(Z(V.s*.25,.5,0)),k=Nt-.3+(V.s>0?0:Math.PI),et=Z(V.s*.31,-.3,.02).lerp(Z(V.s*.33,-.2+(.5+.5*Math.sin(k))**2*.24,Math.sin(k)*.42-Q*.2),st),ut=Math.cos(_e(V.s)*Math.PI*2);et.lerp(Z(V.s*.3,-.52+Math.abs(ut)*.03,-ut*.23+.02),At);let bt=Z(V.s*(.56+Math.sin(Dt*Math.PI)*.06),-.14+Math.sin(Dt*Math.PI)*.22,-.34+Dt*.2),ft=et.lerp(bt,Rt),lt=V.s>0;ft.lerp(Z(V.s*.46,.12-x.naik/90,-.12),B),ft.lerp(Z(V.s*.24,-.46,-.3),H),R&&N>.01&&ft.lerp(R.tangan[V.s>0?0:1],N),ft.lerp(Z(V.s*.55,.14+Math.sin(Mt*11+V.s*2)*.04,.1),Y),ft.lerp(Z(V.s*.24,.24+Math.sin(xt+(lt?0:Math.PI))*.24,.36),X),ft.lerp(lt?Z(.2,-.52,.2):Z(-.5,.28,-.1),ht),ft.lerp(Z(V.s*.04,-.3,.38),K);let St=pt.clone().add(ft),kt=x.bidik?.[V.s>0?0:1];if(kt&&kt.w>.01&&K<.3){let te=i.worldToLocal(kt.ke.clone()).sub(pt).normalize();St.lerp(pt.clone().addScaledVector(te,.595),kt.w)}let jt=M(pt,St,.3,.3,1);c(V.a,pt,jt.tengah),c(V.b,jt.tengah,jt.ujung),V.kp.position.copy(jt.ujung)});let Ot=ne(Z(.06,.62,-.17));i.updateWorldMatrix(!0,!1);let Ft=i.getWorldScale(new G).y,Pt=i.getWorldQuaternion(new Ue),re=i.localToWorld(Ot.clone()),P=Z(0,0,-1).applyQuaternion(Pt),O=Z(1,0,0).applyQuaternion(Pt),rt=Math.min(.05,x.dt??1/60),ct=1/120,C=1.3*Ft/(p-1),v=P.clone().setY(P.y-.35).normalize();if(!L||L.distanceTo(re)>6){L=re.clone(),S.set(0,0,0),b.copy(P).multiplyScalar(.7),T=0,f.length=0,E.length=0;for(let V=0;V<p;V++){let pt=v.clone().multiplyScalar(C*V*.4);pt.y-=C*V*.8,f.push(pt),E.push(pt.clone())}}let z=re.clone().sub(L).divideScalar(Math.max(rt,.001)).clampLength(0,40);L.copy(re);let $=S.clone();S.lerp(z,1-Math.exp(-rt*8));let at=S.clone().sub($).divideScalar(Math.max(rt,.001)).clampLength(0,25);b.lerp(P.clone().multiplyScalar(.7+ot*5).sub(S),1-Math.exp(-rt*5));let J=b.length()/(b.length()+6),Tt=i.localToWorld(ne(Z(0,.08,0))).sub(re),gt=i.localToWorld(ne(Z(0,.86,0))).sub(re).sub(Tt),It=.24*Ft,dt=(x.lantaiY??-1e9)+.04-re.y;for(T=Math.min(T+rt,.06);T>=ct;){T-=ct,w+=ct*(3+J*5);for(let V=1;V<p;V++){let pt=f[V],k=pt.clone().sub(E[V]).divideScalar(ct),et=V/(p-1),ut=b.clone().sub(k).multiplyScalar(3).addScaledVector(at,-.3);ut.y-=9.8,ut.addScaledVector(O,Math.sin(w-V*.42)*et*(2.6+J*7)),ut.y+=Math.sin(w*.8-V*.36)*et*(1.6+J*5),E[V].copy(pt),pt.addScaledVector(k,ct*.985).addScaledVector(ut,ct*ct)}for(let V=0;V<6;V++){f[0].set(0,0,0),f[1].lerp(v.clone().multiplyScalar(C),.12);for(let pt=1;pt<p;pt++){let k=f[pt].clone().sub(f[pt-1]),et=k.length()||1e-6;k.multiplyScalar((et-C)/et),pt===1?f[pt].sub(k):(f[pt].addScaledVector(k,-.5),f[pt-1].addScaledVector(k,.5))}for(let pt=2;pt<p;pt++){let k=f[pt].clone().sub(f[pt-2]),et=k.length()||1e-6,ut=C*1.82;et<ut&&(k.multiplyScalar((ut-et)/et*.1),f[pt].add(k),pt>2&&f[pt-2].sub(k))}}for(let V=3;V<p;V++){let pt=f[V],k=Math.max(0,Math.min(1,pt.clone().sub(Tt).dot(gt)/gt.lengthSq())),et=Tt.clone().addScaledVector(gt,k),ut=pt.distanceTo(et);ut<It&&pt.addScaledVector(ut>1e-4?pt.clone().sub(et).divideScalar(ut):P,(It-ut)*.35),pt.y<dt&&(pt.y=dt,E[V].lerp(pt,.2))}}let mt=T/ct,vt=[],Et=new G;for(let V=0;V<p;V++)Et.copy(E[V]).lerp(f[V],mt),V&&Et.sub(vt[V-1]).setLength(C).add(vt[V-1]),vt.push(Et.clone());for(let V=0;V<p;V++)i.worldToLocal(vt[V].add(re));A.length=0,A.push(...vt);let _t=Z(1,0,0);for(let V=0;V<p;V++){let pt=V/(p-1),k=vt[V],et=vt[Math.min(p-1,V+1)].clone().sub(vt[Math.max(0,V-1)]).normalize();_t.addScaledVector(et,-_t.dot(et)),_t.lengthSq()<1e-4&&_t.set(0,0,1).addScaledVector(et,-et.z),_t.normalize();let ut=et.clone().cross(_t).normalize(),bt=Math.sin(w*.7-pt*3)*.25*pt,ft=_t.clone().multiplyScalar(Math.cos(bt)).addScaledVector(ut,Math.sin(bt)),lt=ut.clone().multiplyScalar(Math.cos(bt)).addScaledVector(_t,-Math.sin(bt)),St=.075+pt*.075-u_(.93,1,pt)*.06,kt=.028;[[-St,-kt],[St,-kt],[St,kt],[-St,kt]].forEach(([jt,te],Ke)=>{let je=k.clone().addScaledVector(ft,jt).addScaledVector(lt,te);_.set([je.x,je.y,je.z],(V*4+Ke)*3)})}m.attributes.position.needsUpdate=!0,m.computeVertexNormals()}}}var Js={kaki:[[.11,.44,.2],[-.11,.4,.2]],tangan:[[.04,-.3,.38],[-.04,-.3,.38]],tunduk:.85},sl={kaki:[[.07,.02,-.04],[-.07,.02,-.04]],tangan:[[.14,-.55,0],[-.14,-.55,0]]},Gc={kaki:[[.46,.14,-.1],[-.46,.14,-.1]],tangan:[[.46,.38,0],[-.46,.38,0]],tunduk:-.2},wd={kaki:[[.08,.06,-.2],[-.08,.1,-.24]],tangan:[[.1,.57,.12],[-.2,-.52,-.1]],tunduk:-.15},Qr=[null,{nama:"lutut pahlawan",kaki:[[.12,.5,.34],[-.12,.06,-.42]],tangan:[[.2,-.3,.42],[-.34,-.3,-.42]],tunduk:.2,condong:-.5},{nama:"selancar",kaki:[[.36,.2,.36],[-.12,.32,-.3]],tangan:[[.58,.22,.1],[-.56,-.14,-.12]],hadap:1.15},{nama:"spiral",...sl,putar:{sumbu:"y",kali:1}},{nama:"meringkuk",...Js,condong:-.2},{nama:"lari di udara",kaki:[[.12,.25,0],[-.12,.25,0]],tangan:[[.28,-.3,.3],[-.28,-.3,-.3]],tunduk:.2,kayuh:1},{nama:"superman",...wd,condong:.6},{nama:"duduk santai",kaki:[[.13,.62,.6],[-.13,.46,.52]],tangan:[[.3,.3,-.22],[-.3,.3,-.22]],tunduk:-.25,condong:-.55},{nama:"split",kaki:[[.1,.5,.72],[-.1,.46,-.72]],tangan:[[.55,.12,-.1],[-.55,.12,-.1]],condong:-.35},{nama:"gantung lurus",...sl,tunduk:-.3,condong:-.75,miring:.25}],ta=[null,{nama:"tendangan terbang",kaki:[[.09,.6,.8],[-.09,.45,.66]],tangan:[[.54,.06,-.28],[-.54,.06,-.28]],tunduk:-.3,condong:-1.1},{nama:"bintang",...Gc,condong:-.4},{nama:"spiral",...sl,putar:{sumbu:"y",kali:1}},{nama:"peluru meriam",...Js,condong:.3},{nama:"split samping",kaki:[[.74,.42,.2],[-.74,.42,.2]],tangan:[[.3,-.4,.3],[-.3,-.4,.3]],condong:-.6},{nama:"berlutut",kaki:[[.14,.52,-.46],[-.14,.48,-.5]],tangan:[[.4,-.2,-.3],[-.4,-.2,-.3]],tunduk:-.55},{nama:"kayuh sepeda",kaki:[[.12,.34,.18],[-.12,.34,.18]],tangan:[[.3,-.4,.2],[-.3,-.4,.2]],condong:-.7,kayuh:.8},{nama:"menyamping",kaki:[[.08,.3,.3],[-.08,.04,-.1]],tangan:[[.3,-.4,0],[-.3,-.4,0]],hadap:1.4,miring:-.35},{nama:"selam",kaki:[[.1,.34,-.5],[-.1,.62,-.42]],tangan:[[.2,-.5,-.2],[-.2,-.5,-.2]],condong:.9}],xi=i=>({nama:"",...i}),Fi=[{nama:"salto depan",x:1,y:0,z:0,pose:xi(Js),lama:.7},{nama:"putar badan",x:0,y:1,z:0,pose:null,lama:.7},{nama:"salto samping",x:0,y:0,z:-1,pose:xi(Js),lama:.7},{nama:"salto belakang",x:-1,y:0,z:0,pose:xi(Js),lama:.75},{nama:"depan ganda",x:2,y:0,z:0,pose:xi(Js),lama:.9},{nama:"putar ganda",x:0,y:2,z:0,pose:xi({...sl,tangan:[[-.16,-.12,.26],[.16,-.18,.26]]}),lama:.85},{nama:"layout belakang",x:-1,y:0,z:0,pose:xi(Gc),lama:.9},{nama:"gerobak udara",x:0,y:0,z:1,pose:xi(Gc),lama:.8},{nama:"gabus",x:1,y:1,z:0,pose:xi({kaki:[[.1,.3,.2],[-.1,.12,-.3]],tangan:[[.5,.2,0],[-.2,-.4,.3]]}),lama:.85},{nama:"bor superman",x:0,y:2,z:0,pose:xi(wd),lama:.85,condong:1.3}],Vc=[[.21,.08,.02],[-.21,.08,-.02]],Ad=[{nama:"tegak",kaki:Vc,tangan:[[.14,-.55,-.03],[-.14,-.55,-.03]],tunduk:-.12},{nama:"tangan di belakang",kaki:Vc,tangan:[[-.17,-.42,-.22],[.17,-.45,-.22]],tunduk:-.14},{nama:"lipat tangan",kaki:Vc,tangan:[[-.34,-.16,.27],[.34,-.23,.29]],tunduk:-.12}];function Rd(i){let t=i.createGain();t.gain.value=.8;let e=i.createDynamicsCompressor();e.threshold.value=-8,e.ratio.value=6,t.connect(e).connect(i.destination);let n=i.createBuffer(1,i.sampleRate,i.sampleRate);{let _=n.getChannelData(0),y=12345;for(let g=0;g<_.length;g++)y=y*16807%2147483647,_[g]=y/2147483647*2-1}let s=_=>{let y=i.createStereoPanner();return y.pan.value=_,y.connect(t),y},r=(_,y,g,f)=>{let E=i.createGain();return E.gain.setValueAtTime(1e-4,y),E.gain.exponentialRampToValueAtTime(_,y+.006),E.gain.exponentialRampToValueAtTime(1e-4,y+g),E.connect(f),E},a=(_,y,g,f,E,S,b=0)=>{let A=i.currentTime+b,w=i.createOscillator();w.type=_,w.frequency.setValueAtTime(y,A),w.frequency.exponentialRampToValueAtTime(g,A+E),w.connect(r(f,A,E,S)),w.start(A),w.stop(A+E+.02)},o=(_,y,g,f,E,S,b=0,A=1)=>{let w=i.currentTime+b,T=i.createBufferSource();T.buffer=n;let L=i.createBiquadFilter();L.type=_,L.Q.value=A,L.frequency.setValueAtTime(y,w),L.frequency.exponentialRampToValueAtTime(g,w+E),T.connect(L).connect(r(f,w,E,S)),T.start(w,b*7%.5),T.stop(w+E+.02)},l=(_,y,g,f)=>{let E=i.createBiquadFilter();E.type=y,E.frequency.value=g,E.Q.value=f;let S=i.createGain();return S.gain.value=0,_.connect(E).connect(S).connect(t),_.start(),{fl:E,g:S}},c=()=>{let _=i.createBufferSource();return _.buffer=n,_.loop=!0,_},h=l(c(),"lowpass",400,.8),u=l(c(),"highpass",3200,.7),p=i.createOscillator();p.type="sawtooth",p.frequency.value=90;let m=l(p,"bandpass",700,3);return{utama:t,tembak(_){let y=s(_);o("bandpass",900,4200,1.6,.18,y,0,.9),a("square",230,60,.4,.09,y),a("sawtooth",420,1700,.18,.12,y,.01)},nyangkut(_,y=0){let g=s(_);o("highpass",3500,3e3,.55,.03,g,y),[[1250,.22],[2130,.16],[3420,.1]].forEach(([f,E])=>a("triangle",f,f*.985,E,.2,g,y)),a("sine",130,55,.4,.12,g,y)},lepas(_){o("bandpass",3200,700,.9,.14,s(_),0,1)},kosong(_){a("square",160,90,.08,.05,s(_))},lompat(){o("lowpass",900,300,.12,.1,t)},jatuh(_){let y=Math.min(1,_/24);a("sine",150,40,.25+.65*y,.16+.2*y,t),o("lowpass",1400,220,.15+.5*y,.12+.2*y,t),y>.55&&o("bandpass",2400,900,.18,.3,t,.05,.8)},sempurna(_){[[880,0],[1320,.07],[1760,.14],[2640,.21]].slice(0,_?4:2).forEach(([y,g])=>a("triangle",y,y,.3,_?.55:.28,t,g)),_&&(o("lowpass",2200,140,.9,1.3,t,.05),a("sine",220,55,.5,1.1,t))},lewat(_){o("bandpass",260,1500,.5+_*.7,.42,t,0,.8),o("lowpass",700,180,.3+_*.4,.5,t,.08)},jalan(_,y,g=!1){let f=i.currentTime,E=Math.min(1,Math.max(0,(_-6)/34));h.g.gain.setTargetAtTime(E*.55,f,.08),h.fl.frequency.setTargetAtTime(350+_*45,f,.1),u.g.gain.setTargetAtTime(g?.42:y?.07+E*.05:0,f,.04),m.g.gain.setTargetAtTime(y?.09:0,f,.03),p.frequency.setTargetAtTime(95+_*7,f,.08),m.fl.frequency.setTargetAtTime(600+_*30,f,.08)}}}function Cd(i,t){let e=i.createBuffer(1,i.sampleRate*2,i.sampleRate);{let A=e.getChannelData(0),w=987;for(let T=0;T<A.length;T++)w=w*16807%2147483647,A[T]=w/2147483647*2-1}let n=(A,w,T,L,M)=>{let x=i.createGain();return x.gain.setValueAtTime(1e-4,w),x.gain.exponentialRampToValueAtTime(Math.max(2e-4,A),w+T),x.gain.exponentialRampToValueAtTime(1e-4,w+L),x.connect(M),x},s=(A,w,T,L,M,x=t,R=0,N=.006)=>{let B=i.currentTime+R,H=i.createOscillator();return H.type=A,H.frequency.setValueAtTime(w,B),H.frequency.exponentialRampToValueAtTime(T,B+M),H.connect(n(L,B,N,M,x)),H.start(B),H.stop(B+M+.05),H},r=(A,w,T,L,M,x=t,R=0,N=1,B=.006)=>{let H=i.currentTime+R,Y=i.createBufferSource();Y.buffer=e;let X=i.createBiquadFilter();X.type=A,X.Q.value=N,X.frequency.setValueAtTime(w,H),X.frequency.exponentialRampToValueAtTime(T,H+M),Y.connect(X).connect(n(L,H,B,M,x)),Y.start(H,Math.random()),Y.stop(H+M+.05)},a=i.createBufferSource();a.buffer=e,a.loop=!0;let o=i.createBiquadFilter();o.type="lowpass",o.frequency.value=900;let l=i.createGain();l.gain.value=0,a.connect(o).connect(l).connect(t),a.start();let c=i.createGain();c.gain.value=0,c.connect(t);let h=124,u=60/h/2,p=[[38,45,50,53],[34,41,46,50],[36,43,48,52],[33,40,45,49]],m=A=>440*Math.pow(2,(A-69)/12),_=0,y=0,g=0,f=!1,E=!1;function S(A,w){let T=p[Math.floor(A/16)%4],L=A%16,M=(x,R,N,B,H=.01,Y=2e3)=>{let X=i.createOscillator();X.type=R,X.frequency.value=x;let ht=i.createBiquadFilter();ht.type="lowpass",ht.frequency.value=Y;let U=i.createGain();U.gain.setValueAtTime(1e-4,w),U.gain.exponentialRampToValueAtTime(N,w+H),U.gain.exponentialRampToValueAtTime(1e-4,w+B),X.connect(ht).connect(U).connect(c),X.start(w),X.stop(w+B+.05)};if(L===0&&T.forEach((x,R)=>{M(m(x),"sawtooth",.045,u*16,.4,500+_*500),M(m(x)*1.004,"sawtooth",.03,u*16,.5,450+_*400),R===0&&M(m(x-12),"sine",.16,u*16,.2,300)}),[0,3,6].includes(A%8)){let x=i.createOscillator();x.type="sine",x.frequency.setValueAtTime(95,w),x.frequency.exponentialRampToValueAtTime(42,w+.3);let R=i.createGain();R.gain.setValueAtTime(.55,w),R.gain.exponentialRampToValueAtTime(1e-4,w+.38),x.connect(R).connect(c),x.start(w),x.stop(w+.4)}if(_>=1&&A%8===4){let x=i.createBufferSource();x.buffer=e;let R=i.createBiquadFilter();R.type="bandpass",R.frequency.value=220,R.Q.value=3;let N=i.createGain();N.gain.setValueAtTime(.5,w),N.gain.exponentialRampToValueAtTime(1e-4,w+.2),x.connect(R).connect(N).connect(c),x.start(w,Math.random()),x.stop(w+.22)}if(_>=1&&(_>=2||A%2===0)&&M(m(T[[1,2,3,2][A%4]]+12),"triangle",.05,u*.9,.005,2500),_>=2&&A%2===1){let x=i.createBufferSource();x.buffer=e;let R=i.createBiquadFilter();R.type="highpass",R.frequency.value=7e3;let N=i.createGain();N.gain.setValueAtTime(.06,w),N.gain.exponentialRampToValueAtTime(1e-4,w+.05),x.connect(R).connect(N).connect(c),x.start(w,Math.random()),x.stop(w+.06)}}function b(){if(!(!f||E))for(;g<i.currentTime+.25;)S(y++,g),g+=u}return i.resume&&setInterval(b,60),{musik(A){A&&!f&&(f=!0,g=i.currentTime+.1),c.gain.setTargetAtTime(A?.42:0,i.currentTime,.4)},tingkat(A){_=A},raung(A=1){let w=i.currentTime,T=1.6+A*.6,L=i.createBiquadFilter();L.type="lowpass",L.frequency.setValueAtTime(500,w),L.frequency.linearRampToValueAtTime(1500,w+.4),L.frequency.exponentialRampToValueAtTime(300,w+T);let M=n(.55*A,w,.18,T,t);L.connect(M),[62,93,124.5].forEach((x,R)=>{let N=i.createOscillator();N.type="sawtooth",N.frequency.setValueAtTime(x*1.25,w),N.frequency.exponentialRampToValueAtTime(x*.75,w+T);let B=i.createOscillator(),H=i.createGain();B.frequency.value=6+R*1.7,H.gain.value=x*.06,B.connect(H).connect(N.frequency),B.start(w),B.stop(w+T),N.connect(L),N.start(w),N.stop(w+T+.05)}),r("bandpass",700,250,.5*A,T,t,0,1.6,.2),s("sine",55,32,.6*A,T*.8,t,0,.1)},bersiap(){r("bandpass",260,2400,.35,1.1,t,0,2,.9),s("sawtooth",70,140,.12,1.1,t,0,.8)},api(A){l.gain.setTargetAtTime(A*.5,i.currentTime,.06),o.frequency.setTargetAtTime(700+A*900,i.currentTime,.1)},kepak(A){r("lowpass",420,90,Math.min(.6,A*.7),.42,t,0,.7,.08)},tembakApi(){r("lowpass",2400,300,.45,.4),s("sawtooth",160,60,.2,.35)},ledak(A){A<.03||(r("lowpass",2600,70,.9*A,.9),s("sine",90,28,.8*A,.7))},tebas(A,w){r("highpass",7e3,1800,.55+A*.4,.13),r("bandpass",3e3,900,.35,.09,t,.02,2),s("sine",180,48,.7+A*.3,.16,t,.01),[1760,2640,3960].forEach((T,L)=>s("triangle",T*(w?1.33:1),T*.99,.12-L*.03,.35+A*.3,t,.015))},langkah(A){A<.04||(s("sine",70,30,.7*A,.28),r("lowpass",500,80,.4*A,.22))},siap(A){s("sawtooth",120,210,.16*A,.5,t,0,.2),r("bandpass",400,1100,.25*A,.55,t,0,2,.3)},putus(){r("lowpass",1800,140,1,.32),r("bandpass",900,260,.8,.22,t,.03,4),s("square",320,60,.3,.07),[.04,.08,.13].forEach(A=>r("bandpass",2600,1200,.55,.03,t,A,6)),s("sine",110,34,.8,.3)},muncrat(){r("bandpass",700,300,.4,.5,t,0,1.5,.05)},jerit(A=1){let w=i.currentTime;[410,437,623].forEach((T,L)=>{let M=i.createOscillator(),x=i.createOscillator(),R=i.createGain();M.type="sawtooth",M.frequency.setValueAtTime(T,w),M.frequency.linearRampToValueAtTime(T*1.7,w+.18),M.frequency.exponentialRampToValueAtTime(T*.32,w+1.25),x.frequency.value=27+L*6,R.gain.value=T*.14,x.connect(R).connect(M.frequency),M.connect(n(.1*A,w,.05,1.3,t)),M.start(w),x.start(w),M.stop(w+1.35),x.stop(w+1.35)}),r("bandpass",2600,500,.35*A,1.2,t,0,2.5,.06)},geram(A){if(A<.04)return;let w=i.currentTime,T=i.createOscillator(),L=i.createOscillator(),M=i.createGain();T.type="sawtooth",T.frequency.setValueAtTime(46,w),T.frequency.linearRampToValueAtTime(34,w+1.9),L.frequency.value=17,M.gain.value=16,L.connect(M).connect(T.frequency);let x=i.createBiquadFilter();x.type="lowpass",x.frequency.value=420,T.connect(x).connect(n(.42*A,w,.5,2,t)),T.start(w),L.start(w),T.stop(w+2.1),L.stop(w+2.1)},gores(){r("highpass",5e3,1500,.4,.1),s("triangle",900,700,.1,.12)},terompet(){[[50,0],[57,.02],[62,.04]].forEach(([A,w])=>s("sawtooth",m(A),m(A)*1.01,.09,1.8,t,w,.15))},detak(){s("sine",80,45,.5,.12),s("sine",70,40,.4,.12,t,.16)},kalah(){E=!0,c.gain.setTargetAtTime(0,i.currentTime,.3),[[50,0],[46,.5],[45,1],[38,1.6]].forEach(([A,w])=>s("triangle",m(A),m(A),.3,1.4,t,w))},mental(){s("square",220,120,.12,.08),r("lowpass",900,300,.2,.08)},kena(){s("sine",140,45,.7,.2),r("lowpass",1600,200,.5,.18),s("square",90,60,.15,.15)},gugur(){[0,.25,.5].forEach((A,w)=>s("triangle",[392,349,262][w],[392,349,262][w]*.98,.25,.6,t,A))},goyah(){[0,.09,.18].forEach((A,w)=>s("triangle",660+w*220,660+w*220,.22,.25,t,A)),r("lowpass",1200,200,.4,.5)},fase(){s("sine",110,104,.6,3.2,t,0,.01),s("sine",221,208,.3,2.6),s("sine",331,318,.18,2.2),r("lowpass",1800,60,.7,2.5)},gemuruh(){r("lowpass",900,40,1.2,3.2,t,0,.7,.05),s("sine",60,22,1,2.8),s("sine",42,20,.8,3.2,t,.3)},menang(){E=!0,c.gain.setTargetAtTime(0,i.currentTime,.3),[[62,0],[65,.18],[69,.36],[74,.6]].forEach(([A,w])=>s("triangle",m(A),m(A),.3,1.4,t,w)),[[50,57,62,66],[47,54,59,62],[50,57,62,69]].forEach((A,w)=>A.forEach(T=>s("sawtooth",m(T),m(T),.05,1.3,t,1.1+w*.7,.05)))}}}var na=[],ki=[],al=[],Jt=Z(),vn=235,ea=0,Wc=(i,t,e,n,s,r=0,a=0)=>{let o={x:i,z:t,a:e,b:n,c:Math.cos(r),s:Math.sin(r),atas:s,bawah:a};return na.push(o),o},yi={uLayar:{value:new Wt},uRes:{value:new Wt(1,1)},uDalam:{value:0}},Ld=i=>`float r_ = length(gl_FragCoord.xy - uLayar) / uRes.y;
      if (${i} < uDalam - 0.9 && r_ < min(0.2, 1.3 / uDalam) && (r_ < min(0.14, 0.9 / uDalam) || mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0) < 1.0)) discard;`,Dd=new Vt("#b9c78f"),rl=i=>new ze({side:Oe,uniforms:{t:{value:i},c:{value:new Vt("#1c1714")},k:{value:Dd},...yi},vertexShader:`uniform float t; varying float vZ; void main(){ vec4 p = vec4(position + normal * t, 1.0);
    #ifdef USE_INSTANCING
      mat3 m3 = mat3(instanceMatrix); vec3 n = normal / vec3(dot(m3[0], m3[0]), dot(m3[1], m3[1]), dot(m3[2], m3[2]));
      p = instanceMatrix * vec4(position, 1.0); p.xyz += normalize(m3 * n) * t;
    #endif
    vec4 mv = modelViewMatrix * p; vZ = -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:"uniform vec3 c, k; uniform vec2 uLayar; uniform vec2 uRes; uniform float uDalam; varying float vZ; void main(){ "+Ld("vZ")+" gl_FragColor = vec4(mix(c, k, smoothstep(40.0, 230.0, vZ)), 1.0); }"}),Id=rl(.09);function Xc(i){return i.onBeforeCompile=t=>{Object.assign(t.uniforms,yi),t.fragmentShader=`uniform vec2 uLayar; uniform vec2 uRes; uniform float uDalam;
`+t.fragmentShader.replace("void main() {",`void main() {
`+Ld("vViewPosition.z"))},i}var f_=()=>new Ze({color:"#fff",gradientMap:Jn,vertexColors:!0});function Pd(i){let n=new we(1,1,1,18,14,!0);n.translate(0,.5,0);let s=n.attributes.position,r=new Float32Array(s.count*3),a=new Vt("#6b4a35"),o=new Vt("#8a6647"),l=new Vt("#5f7d3a"),c=new Vt;for(let h=0;h<s.count;h++){let u=Math.pow(s.getY(h),1.7),p=Math.atan2(s.getX(h),s.getZ(h)),m=Math.round((p+Math.PI)/(2*Math.PI)*18)%18,_=m%3===0?.86:m%3===1?1.04:.98,y=Math.exp(-u*26)*(.35+.75*Math.max(0,Math.sin(p*5+i*2))),g=(_+Math.sin(u*9+p*2+i)*.03)*(1-u*.42)+y;s.setXYZ(h,Math.sin(p)*g,u,Math.cos(p)*g),c.copy(a).lerp(o,_>1?.9:_<.9?0:.5);let f=vc.clamp(Math.exp(-u*14)*1.3+(Math.sin(p+i)>.55?.35*Math.exp(-u*3):0),0,.9);c.lerp(l,f),r.set([c.r,c.g,c.b],h*3)}return n.setAttribute("color",new Te(r,3)),n.computeVertexNormals(),n}function Qn(i,t,e,n,s={}){let r=new Map;n.forEach((a,o)=>{let l=Math.floor(a.elements[12]/125)+","+Math.floor(a.elements[14]/125);r.has(l)||r.set(l,[]),r.get(l).push(o)}),r.forEach(a=>p_(i,t,e,a.map(o=>n[o]),{...s,warna:s.warna&&(o=>s.warna(a[o]))}))}function p_(i,t,e,n,s={}){if(!n.length)return null;let r=new jn(t,e,n.length);if(n.forEach((a,o)=>{r.setMatrixAt(o,a),s.warna&&r.setColorAt(o,s.warna(o))}),r.castShadow=!!s.bayang,r.receiveShadow=!0,r.computeBoundingSphere(),i.add(r),s.garis){let a=new jn(t,s.garis,n.length);n.forEach((o,l)=>a.setMatrixAt(l,o)),a.computeBoundingSphere(),i.add(a)}return r}var m_=new Ue,g_=new cn,_i=(i,t,e,n,s,r,a=0,o=0,l=0)=>new he().compose(Z(i,t,e),m_.setFromEuler(g_.set(a,o,l,"YXZ")),Z(n,s,r));function Ud(i){let t=new ee;i.add(t);let e=Z(-.55,.42,-.72).normalize(),n=new Zt(new xn(900,24,12),new ze({side:Oe,depthWrite:!1,fog:!1,uniforms:{atas:{value:new Vt("#7fb7b0")},bawah:{value:Dd},mtr:{value:e}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 atas, bawah, mtr; varying vec3 vP; void main(){ vec3 c = mix(bawah, atas, smoothstep(0.1, 0.85, vP.y)); float m = max(0.0, dot(vP, mtr));
      c += vec3(1.0,0.85,0.5) * (pow(m, 300.0) * 1.2 + pow(m, 8.0) * 0.3); gl_FragColor = vec4(c, 1.0); }`}));n.renderOrder=-1,i.add(n);let s=new kn(520,72),r=document.createElement("canvas");r.width=r.height=1024;{let U=r.getContext("2d");U.fillStyle="#5d7a3c",U.fillRect(0,0,1024,1024);for(let j=0;j<900;j++)U.fillStyle=["#54703680","#6b8a4480","#7a7a4270","#4b653060"][j%4],U.beginPath(),U.ellipse(qt(j,1)*1024,qt(j,2)*1024,6+qt(j,3)*26,4+qt(j,4)*12,qt(j,5)*3,0,7),U.fill();let K=1024/1040;U.translate(512,512),U.lineCap="round",U.strokeStyle="#a08a5c",U.lineWidth=7*K;for(let j=0;j<4;j++){U.beginPath(),U.moveTo(0,0);for(let ot=0;ot<240;ot+=12){let xt=j*Math.PI/2+.4+Math.sin(ot*.03+j)*.18;U.lineTo(Math.sin(xt)*ot*K,Math.cos(xt)*ot*K)}U.stroke()}}let a=new Pi(r);a.colorSpace=$e,a.anisotropy=4;let o=new Zt(s,new Ze({map:a,gradientMap:Jn}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0,t.add(o);let l=[[],[],[]],c=[],h=[],u=[],p=[],m=[],_=(U,K,j,ot,xt,D)=>{m.push({x:U,z:K,r:j}),(D?l[xt%3]:c).push(_i(U,-.5,K,j,ot,j,0,qt(xt,9)*6));for(let Q=0;Q<(D?5:3);Q++){let st=qt(xt*5+Q,11)*6.28,Mt=Q?5+qt(xt*5+Q,12)*8:0,Dt=8+qt(xt*5+Q,13)*6;h.push(_i(U+Math.sin(st)*Mt,ot*(.86+qt(xt*5+Q,14)*.2),K+Math.cos(st)*Mt,Dt,Dt*.62,Dt,0,st))}if(!D)return;let Nt={x:U,z:K,a:j*.96,b:j*.96,c:1,s:0,atas:ot*.86,bawah:0,bulat:!0};na.push(Nt),ki.push(Nt);let Rt=2+Math.floor(qt(xt,21)*3);for(let Q=0;Q<Rt;Q++){let st=15+Q*13+qt(xt*7+Q,22)*7,Mt=qt(xt*7+Q,23)*6.28,Dt=8+qt(xt*7+Q,24)*6,At=j*(1-.42*st/ot),Bt=U+Math.sin(Mt)*(At+Dt/2-1),_e=K+Math.cos(Mt)*(At+Dt/2-1);if(st>ot*.75)break;u.push(_i(Bt,st-.8,_e,1.05,Dt,.85,Math.PI/2,Mt,0)),Wc(Bt,_e,.95,Dt/2,st,Mt,st-1.6),al.push(Z(Bt,st,_e));let F=U+Math.sin(Mt)*(At+Dt),ne=K+Math.cos(Mt)*(At+Dt);for(let Ot=0;Ot<3;Ot++){let Ft=2.2+qt(xt*9+Q*3+Ot,25)*1.6;p.push(_i(F+(qt(xt+Ot,26)-.5)*4,st+(qt(xt+Q+Ot,27)-.3)*2,ne+(qt(xt+Ot,28)-.5)*4,Ft,Ft*.7,Ft))}}};for(let U=0,K=0;U<2600&&K<170;U++){let j=qt(U,31)*6.283,ot=ea+12+Math.sqrt(qt(U,32))*(vn-ea-8),xt=Math.sin(j)*ot,D=Math.cos(j)*ot,Nt=2.1+qt(U,33)*1.9;m.some(Rt=>Math.hypot(Rt.x-xt,Rt.z-D)<Rt.r+Nt+12.5)||(_(xt,D,Nt,62+qt(U,34)*30,U,!0),K++)}for(let U=0;U<150;U++){let K=U/150*6.283*3+qt(U,41)*.1,j=vn+14+U%3*26+qt(U,42)*14;_(Math.sin(K)*j,Math.cos(K)*j,3+qt(U,43)*2.5,70+qt(U,44)*30,U+5e3,!1)}let y=U=>ki.every(K=>{let j=K.z-U.z;return j<-9||j>30||Math.abs(K.x-U.x)>K.a+(j<0?2.5:4.5)}),g=al.filter(U=>U.y>15&&U.y<36&&Math.hypot(U.x,U.z)<110);Jt.copy([...g.some(y)?g.filter(y):g].sort((U,K)=>U.distanceTo(Z(0,22,52))-K.distanceTo(Z(0,22,52)))[0]);for(let U=p.length-1;U>=0;U--){let K=p[U].elements;Math.hypot(K[12]-Jt.x,K[13]-Jt.y,K[14]-Jt.z)<13&&p.splice(U,1)}let f=Xc(f_());l.forEach((U,K)=>Qn(t,Pd(K),f,U,{garis:Id,bayang:!0})),Qn(t,Pd(1),f,c);let E=new we(.55,1,1,8);Qn(t,E,Xc(ve("#7a583f")),u,{garis:Id,bayang:!0});let S=new Bn(1,2),b=["#6f9a3e","#83ad48","#5d8a3c","#97b955"].map(U=>new Vt(U));{let U=S.attributes.position;for(let K=0;K<U.count;K++){let j=Z(U.getX(K),U.getY(K),U.getZ(K)),ot=1+Math.sin(j.x*7)*Math.sin(j.y*6+1)*Math.sin(j.z*7)*.22;U.setXYZ(K,j.x*ot,j.y*ot,j.z*ot);let xt=Z(j.x+Math.sin(j.y*6+j.z*5)*.3,j.y,j.z+Math.sin(j.x*6+j.y*5)*.3).normalize();S.attributes.normal.setXYZ(K,xt.x,xt.y,xt.z)}}let A=Xc(new Ze({color:"#fff",gradientMap:Jn}));Qn(t,S,A,h,{warna:U=>b[U%4]}),Qn(t,S,A,p,{warna:U=>b[(U+1)%4],bayang:!0});let w=(U,K,j)=>Math.hypot(U,K)>ea+j&&m.every(ot=>Math.hypot(ot.x-U,ot.z-K)>ot.r*1.5+j),T=(U,K,j,ot)=>{for(let xt=0;xt<U;xt++){let D=qt(xt,K)*6.283,Nt=ea+Math.sqrt(qt(xt,K+1))*(vn-ea),Rt=Math.sin(D)*Nt,Q=Math.cos(D)*Nt;w(Rt,Q,j)&&ot(Rt,Q,xt)}},L=[];T(650,51,.5,(U,K,j)=>{let ot=.7+qt(j,53)*1.1;L.push(_i(U,0,K,ot,ot,ot,0,qt(j,54)*6))});{let U=[],K=[];for(let ot=0;ot<7;ot++){let xt=ot/7*6.283,D=Math.sin(xt),Nt=Math.cos(xt),Rt=U.length/3;for(let[Q,st,Mt]of[[.05,0,.06],[.55,.75,.2],[1.25,.55,.02]])U.push(D*Q+Nt*Mt,st,Nt*Q-D*Mt,D*Q-Nt*Mt,st,Nt*Q+D*Mt);K.push(Rt,Rt+1,Rt+2,Rt+1,Rt+3,Rt+2,Rt+2,Rt+3,Rt+4,Rt+3,Rt+5,Rt+4)}let j=new Me;j.setAttribute("position",new oe(U,3)),j.setIndex(K),j.computeVertexNormals(),Qn(t,j,new Ze({color:"#fff",gradientMap:Jn,side:Ne}),L,{warna:ot=>b[ot%4]})}let M=[];T(130,61,2,(U,K,j)=>{let ot=.6+qt(j,63)**2*2.6;M.push(_i(U,ot*.25,K,ot*1.3,ot*.8,ot,qt(j,64),qt(j,65)*6)),ot>1.4&&Wc(U,K,ot*.9,ot*.8,ot*.85)}),Qn(t,new Ji(1,0),ve("#8b9080"),M,{garis:rl(.05),bayang:!0});let x=[],R=[];m.filter((U,K)=>K%4===0).forEach((U,K)=>{for(let j=0;j<4;j++){let ot=qt(K*4+j,71)*6.28,xt=U.r*1.55+qt(K*4+j,72)*2,D=.4+qt(K*4+j,73)*.9,Nt=U.x+Math.sin(ot)*xt,Rt=U.z+Math.cos(ot)*xt;x.push(_i(Nt,D*.5,Rt,D*.2,D,D*.2)),R.push(_i(Nt,D,Rt,D*.62,D*.5,D*.62))}}),Qn(t,new we(.8,1,1,8),ve("#efe4c8"),x),Qn(t,new xn(1,14,7,0,6.3,0,1.6),ve("#d9603a"),R,{garis:rl(.05)});{let U=[];T(26,81,7,(K,j,ot)=>{let xt=qt(ot,83)*6.28,D=12+qt(ot,84)*8,Nt=1.1+qt(ot,85)*.6;U.push(_i(K,Nt*.8,j,Nt,D,Nt,Math.PI/2,xt,0)),Wc(K,j,Nt*.9,D/2,Nt*1.7,xt)}),Qn(t,new we(1,1,1,10),ve("#6e5a3c"),U,{garis:rl(.05),bayang:!0})}let N=new ze({transparent:!0,depthWrite:!1,side:Ne,blending:yn,uniforms:{w:{value:0}},vertexShader:"varying vec2 vU; varying float vD; void main(){ vU = uv; vec4 mv = modelViewMatrix * instanceMatrix * vec4(position,1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform float w; varying vec2 vU; varying float vD; void main(){ float a = sin(vU.x * 3.1416); a = a * a * smoothstep(0.0, 0.3, vU.y) * (0.75 + 0.25 * sin(w * 0.4 + vU.x * 9.0)); a *= smoothstep(8.0, 45.0, vD) * (1.0 - smoothstep(180.0, 300.0, vD)); gl_FragColor = vec4(1.0, 0.9, 0.6, a * 0.16); }"});{let U=[],K=new Ue().setFromUnitVectors(Z(0,1,0),e);for(let ot=0;ot<60;ot++){let xt=qt(ot,101)*6.28,D=Math.sqrt(qt(ot,102))*210,Nt=4+qt(ot,103)*7;U.push(new he().compose(Z(Math.sin(xt)*D,0,Math.cos(xt)*D).addScaledVector(e,52),K.clone().multiply(new Ue().setFromAxisAngle(Z(0,1,0),qt(ot,104)*3)),Z(Nt,115,1)))}let j=new jn(new Qi(1,1),N,U.length);U.forEach((ot,xt)=>j.setMatrixAt(xt,ot)),j.frustumCulled=!1,j.renderOrder=3,t.add(j)}let B=document.createElement("canvas");B.width=B.height=32;{let U=B.getContext("2d");U.fillStyle="#fff",U.beginPath(),U.arc(16,16,14,0,7),U.fill()}let H=700,Y=new Float32Array(H*3);for(let U=0;U<H;U++)Y.set([(qt(U,111)-.5)*300,qt(U,112)*60,(qt(U,113)-.5)*300],U*3);let X=new Me;X.setAttribute("position",new Te(Y,3));let ht=new Lr(X,new Gs({size:.2,map:new Pi(B),color:"#fff3b0",transparent:!0,opacity:.8,depthWrite:!1}));return ht.frustumCulled=!1,i.add(ht),{matahari:e,perbarui(U,K){N.uniforms.w.value=K;for(let j=0;j<H;j++)Y[j*3]+=Math.sin(K*.5+j)*U*.7,Y[j*3+1]-=U*.35,Y[j*3+1]<0&&(Y[j*3+1]=60);X.attributes.position.needsUpdate=!0}}}function qc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Me,c=0;for(let h=0;h<i.length;++h){let u=i[h],p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m])}if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let p=0;p<i.length;++p){let m=i[p].index;for(let _=0;_<m.count;++_)u.push(m.getX(_)+h);h+=i[p].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Nd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let m=[];for(let y=0;y<a[h].length;++y)m.push(a[h][y][p]);let _=Nd(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}return l}function Nd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Te(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let p=0,m=h.count;p<m;p++)for(let _=0;_<e;_++){let y=h.getComponent(p,_);o.setComponent(p+u,_,y)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Yc="rimba-raksasa-v3";function Fd(i,t,e,n){return Math.max(0,Math.min(1,i+n*(t?-.4:e?.65:.2)))}var kd=(i,t,e)=>i&&(t?e>0:e>=.25),Bd=i=>Math.min(5,2+Math.floor((i+2)/5));function Od(i,t,e){if(e<2)return 16+t*4;e%8===7&&(i=1);let[n,s]=i<.35?[16,20]:i<.72?[20,28]:i<.92?[28,38]:[42,55];return n+(s-n)*t}function zd(i,t,e=0,n=!1){if(!(i>=11))return{jenis:"mental",luka:e};if(t==="leher"||t==="kepala"){let s=n?12:16,r=i>=s?1:Math.min(1,e+.5);return{jenis:r>=1?"maut":"luka",luka:r}}return{jenis:"potong",luka:e}}var Hd=(i,t)=>t<=9?i+1:1,jc=i=>({tepis:30,injak:50,telan:100})[i];function __(){let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#fff"),e.addColorStop(.25,"#ffffffcc"),e.addColorStop(1,"#fff0"),t.fillStyle=e,t.fillRect(0,0,64,64);let n=new Pi(i);return n.colorSpace=$e,n}var cs=__(),Hn=ve("#5c4030"),$c=ve("#7a573d"),Qs=ve("#6d8f3c"),Zc=ve("#241a1c"),Kc=ve("#efe2bd"),An=ve("#8a0f15"),Gd=ve("#5a080c"),Jc=ve("#8aa648"),Wd=Hc(.055,"#1c1512"),y_=Z(0,-1,0),ol=i=>{let t=Math.max(0,Math.min(1,i));return t*t*(3-2*t)},Xd=(i,t,e)=>{let n=Math.atan2(Math.sin(t-i),Math.cos(t-i));return i+Math.max(-e,Math.min(e,n))},v_={kekar:{nama:"kekar",kulit:"#a89a78",dw:1,pr:1,lt:1,la:1,lk:1,kp:1,bk:0,tanduk:!0},cewek:{nama:"cewek",kulit:"#efc5a0",dw:.66,pr:.6,lt:.62,la:1.08,lk:1.16,kp:.92,bk:0,tanduk:!1,cewek:!0},kurus:{nama:"kurus",kulit:"#8d9488",dw:.66,pr:.56,lt:.5,la:1.5,lk:1.38,kp:1.12,bk:.22,tanduk:!1},gendut:{nama:"gendut",kulit:"#b08d6c",dw:1.12,pr:1.62,lt:1.15,la:.88,lk:.7,kp:.88,bk:-.05,tanduk:!1},bungkuk:{nama:"bungkuk",kulit:"#7f8a62",dw:1.3,pr:.95,lt:1.25,la:1.42,lk:.7,kp:1,bk:.42,tanduk:!0}},ul=["kekar","cewek","kurus","gendut","bungkuk","cewek","kurus","cewek","gendut","bungkuk"],ll=ve("#6b3d24"),cl=ve("#84502f"),qd=ve("#ffffff"),Qc=ve("#2b1712"),Yd=ve("#d4566a"),M_=ve("#f3a08c"),jd=["#ff8fae","#fff4ec","#ffd257"].map(ve),$d=new Ze({color:"#7fae4a",gradientMap:Hn.gradientMap,side:Ne});function Zd(i,t){let e=new ee,n=new ee,s=new ee,r=new ee,a=new ee,o=new ee,l=new ee;i.add(e),e.add(n),n.add(s),s.add(r,o),r.add(a),e.visible=!1;let c=v_[ul[t%ul.length]],{dw:h,pr:u,lt:p,la:m,lk:_,kp:y,bk:g}=c,f=.4+4.35*_,E=ve(c.kulit),S=(P,O,rt,ct,C,v,z=1,$=1,at=1,J=!0)=>{let Tt=new Zt(O,rt);return Tt.position.set(ct,C,v),Tt.scale.set(z,$,at),J&&Tt.add(new Zt(O,Wd)),P.add(Tt),Tt},b=new xn(1,20,14),A=(P,O,rt)=>{let ct=new wn(1,rt,5,14),C=ct.attributes.position;for(let v=0;v<C.count;v++){let z=(C.getY(v)+rt/2+1)/(rt+2),$=P+(O-P)*z;C.setX(v,C.getX(v)*$),C.setZ(v,C.getZ(v)*$)}return ct.computeVertexNormals(),ct};S(r,b,E,0,.75,.2,1.32*u,1.3*Math.sqrt(u),1.12*u),S(r,b,E,0,2.35,-.05,1.85*h,1.3,1.15*Math.max(.72,h));for(let P of[-1,1])for(let O=0;O<3;O++)S(r,new $n(.62-O*.07,.07,5,12,2.2),$c,P*.62*h,2.15-O*.42,.78+O*.03-(1-Math.min(1,h))*.75+(c.cewek?-.6:0),1,.5,1,!1).rotation.set(-.1,P*.45,.45);let w=c.cewek?1.02:1.2*(.45+.55*u);if(S(o,b,c.cewek?Qs:$c,0,-.05,0,w,.72,w*.85),!c.cewek)for(let P=0;P<13;P++){let O=P/13*6.283,rt=c.cewek?2.6+P%3*.5:1.5,ct=S(o,new Ye(.36,rt,4),P%2?Qs:c.cewek?Jc:Hn,Math.sin(O)*w*.88,-.05-rt*.46,Math.cos(O)*w*.78,1,1,.4,!1);ct.rotation.set(Math.PI,0,0),ct.rotation.y=O}let T=(P,O,rt,ct,C,v)=>{for(let $=0;$<5;$++){let at=$/5*6.283,J=Math.atan2(O,ct);S(P,b,jd[v%2],O+Math.cos(at)*C*Math.cos(J),rt+Math.sin(at)*C,ct-Math.cos(at)*C*Math.sin(J),C*.62,C*.62,C*.5,!1)}let z=Math.hypot(O,ct)||1;S(P,b,jd[2],O+O/z*C*.4,rt,ct+ct/z*C*.4,C*.5,C*.5,C*.4,!1)};if(c.cewek){S(r,new we(1.26,1.12,1.15,20,1,!0),$d,0,2.2,0,1,1,.84);for(let P=0;P<16;P++){let O=P/16*6.283,rt=S(r,new Ye(.27,.75,4),P%2?Jc:Qs,Math.sin(O)*1.13,1.5,Math.cos(O)*.95,1,1,.4,!1);rt.rotation.set(Math.PI,0,0),rt.rotation.y=O}S(o,new we(.92,1.3,1.5,18,1,!0),$d,0,-.35,.03,1,1,.9);for(let P=0;P<16;P++){let O=P/16*6.283,rt=S(o,new Ye(.3,.95,4),P%2?Jc:Qs,Math.sin(O)*1.24,-1.3,.03+Math.cos(O)*1.12,1,1,.4,!1);rt.rotation.set(Math.PI,0,0),rt.rotation.y=O}for(let P=0;P<9;P++){let O=P/9*6.283;T(o,Math.sin(O)*.98,.36,.03+Math.cos(O)*.88,.14,P)}}else for(let P of[-1,1]){let O=.55+.45*p;S(r,new Ji(.85,0),Hn,P*1.6*h,3.1,-.05,1.3*O,.75*O,1.25*O),S(r,b,Qs,P*1.55*h,3.1+.45*O,-.1,.95*O,.32,.9*O,!1);for(let rt=0;rt<4;rt++){let ct=S(r,new Ye(.13,1+rt%2*.5,4),Qs,P*(1.15+rt*.32)*h,2.75,.85*O-rt*.12,1,1,.5,!1);ct.rotation.x=Math.PI}}if(!c.cewek)for(let P=0;P<4;P++)S(r,new Ye(.26,.95,5),Hn,0,.7+P*.62,-1.02*Math.max(.75,P<2?u:h)-Math.sin(P)*.05,1,1,1,!1).rotation.x=-1.9;if(S(r,new we(.55,.72,1.1,14),E,0,3.5,.02),S(r,new we(.5,.5,.06,14),An,0,4.07,.02,1,1,1,!1),S(r,new we(.15,.17,.34,8),Kc,0,4.12,-.05,1,1,1,!1),a.position.set(0,3.9,.42),a.scale.setScalar(y),a.add(l),c.cewek){S(a,b,ll,0,.62,-.17,.97,.93,.92),l.position.set(0,.5,-.05);for(let P=0;P<19;P++){let O=1.5+P/18*3.2830000000000004,rt=2.7+Math.sin(P/18*Math.PI)*.7,ct=S(l,new wn(.24,rt,3,8),P%3?ll:cl,Math.sin(O)*.82,-rt/2,Math.cos(O)*.76,1,1,.8,!1);ct.rotation.z=Math.sin(O)*.07,S(l,b,P%3?ll:cl,Math.sin(O)*.95,-rt-.1,Math.cos(O)*.86,.27,.36,.24,!1)}for(let P of[-1,1])[[.2,1.12,.62,.95],[.45,.98,.58,.75],[.68,.72,.42,.4]].forEach(([O,rt,ct,C],v)=>{S(a,b,v%2?cl:ll,P*O,rt,ct,.32,.15,.16,!1).rotation.z=-P*C}),S(l,new wn(.13,1.7,3,8),cl,P*.85,-.75,.3,1,1,.8,!1).rotation.z=P*.05;for(let P=0;P<11;P++){let O=P/11*6.283;T(a,Math.sin(O)*.84,1.13-Math.cos(O)*.04,-.14+Math.cos(O)*.82,.13,P)}{let P=S(a,new $n(.2,.022,5,14,1.9),Yd,0,.06,.775,1,1,1,!1);P.rotation.z=Math.PI*1.5-.95}S(a,b,E,0,.2,.86,.07,.08,.08,!1);for(let P of[-1,1]){S(a,b,M_,P*.47,.1,.64,.15,.08,.07,!1),S(a,b,qd,P*.32,.42,.74,.2,.2,.1,!1),S(a,b,Zc,P*.31,.41,.828,.07,.1,.05,!1),S(a,b,qd,P*.31+.05,.49,.862,.035,.04,.025,!1),S(a,new $n(.21,.035,5,14,2.5),Qc,P*.32,.42,.8,1,1,1,!1).rotation.set(0,P*.3,.32);let rt=S(a,new Ye(.035,.17,4),Qc,P*.53,.54,.7,1,1,1,!1);rt.rotation.z=-P*1;let ct=S(a,new wn(.028,.22,3,6),Qc,P*.33,.74,.76,1,1,1,!1);ct.rotation.z=Math.PI/2+P*.1}}if(S(a,b,E,0,.35,0,.82,.98,.86),!c.cewek){S(a,new we(.88,.62,1.25,7,1,!0,-1.15,2.3),new Ze({color:"#6d4c37",gradientMap:Hn.gradientMap,side:Ne}),0,.75,.1,1.05,.9,1.05,!1);for(let P of[-1,1])S(a,new un(.72,.2,.3),Hn,P*.36,.83,.92,1,1,1).rotation.set(.1,P*.35,P*.42),S(a,new Ye(.26,1.5,4),$c,P*.72,.1,.5,1,1,.6,!1).rotation.set(Math.PI,0,P*.12);S(a,new Ye(.17,.75,4),Hn,0,.42,1,1,1,.8,!1).rotation.x=Math.PI}let L=c.cewek?S(a,b,Yd,0,-.13,.75,.15,.055,.08,!1):S(a,b,Zc,0,-.22,.56,.52,.2,.42,!1);if(!c.cewek)for(let P=0;P<6;P++)S(L,new Ye(.15,1.1,4),Kc,(P-2.5)*.3,.5,.82-Math.abs(P-2.5)*.09,1,1,.6,!1).rotation.x=Math.PI,S(L,new Ye(.13,.9,4),Kc,(P-2.5)*.28,-.5,.8-Math.abs(P-2.5)*.09,1,1,.6,!1);let M=new Le({color:"#ffe28a"});if(c.cewek)for(let P of[-1,1])S(a,b,M,P*.31,.41,.8,.125,.155,.06,!1);else for(let P of[-1,1])if(S(a,b,Zc,P*.36,.58,.84,.27,.22,.14,!1),S(a,b,M,P*.35,.57,.95,.15,.13,.08,!1),c.tanduk){let O=Z(P*.45,1.05,-.05);[[.5,.6,-.1],[.45,.75,.15],[-.1,.8,.1]].slice(0,2+t%2).forEach(([rt,ct,C],v)=>{let z=O.clone().add(Z(P*rt,ct,C)),$=z.distanceTo(O),at=S(a,new we(.1-v*.02,.16-v*.03,$*1.1,6),Hn,0,0,0);at.position.copy(O).lerp(z,.5),at.quaternion.setFromUnitVectors(Z(0,1,0),z.clone().sub(O).normalize());let J=S(a,new Ye(.08,.6,5),Hn,z.x+P*.2,z.y+.05,z.z+.15,1,1,1,!1);J.rotation.z=-P*1.1,O=z})}let x=new Le({color:"#ffb52e"}),R=S(r,b,x,0,3.5,-.62,.36,.52,.24,!1),N=new Fn(new Tn({map:cs,color:"#ffa02a",blending:yn,depthWrite:!1,transparent:!0}));N.position.set(0,3.62,0),r.add(N);let B=S(r,new $n(.66,.1,6,22),x,0,3.5,.02,1,1,1,!1);B.rotation.x=Math.PI/2;let H=new Fn(new Tn({map:cs,color:"#ff3a1a",blending:yn,depthWrite:!1,transparent:!0}));H.position.set(0,.58,1.1);let Y=[],X=P=>(P.visible=!1,P.userData.daging=!0,Y.push(P),P);X(S(o,new we(.62*u,.62*u,.12,14),An,0,.6,.05,1,1,1,!1));let ht=new ee;r.add(ht),ht.visible=!1,S(ht,b,An,0,-.12,.1,.86*u,.4,.8*u,!1);for(let P=0;P<5;P++)S(ht,new wn(.11,.5+P%3*.35,3,6),Gd,(P-2)*.24*u,-.55-P%3*.12,.1+P%2*.25,1,1,1,!1);let U=[-1,1].map(P=>{let O=new ee,rt=new ee,ct=new ee;O.position.set(P*1.55*h,2.95,0),r.add(O),O.add(rt),rt.position.y=-1.95*m,rt.add(ct),ct.position.y=-2.05*m;let C=.45+.55*p;S(O,A(.42*p,.55*p,1.1),E,0,-.95*m,0,1,.62*m,1),S(rt,A(.36*p,.5*p,1.3),E,0,-.95*m,0,1,.62*m,1),c.cewek||S(rt,new we(.56*p,.48*p,.95,7),Hn,0,-1.2*m,0),S(ct,b,E,0,-.15,0,.5*C,.52,.4*C);let v=[-.32,-.02,.28].map(at=>{let J=new ee;return J.position.set(at*C,-.45,.05),ct.add(J),S(J,A(.12*C,.17*C,.9),E,0,c.nama==="kurus"?-.5:-.3,0,1,c.nama==="kurus"?.62:.4,1),J});X(S(rt,b,An,0,-.02,0,.36*p,.16,.36*p,!1)),X(S(O,b,An,0,.02,0,.42*p,.2,.42*p,!1));let z=S(O,b,An,0,-1.9*m,0,.44*p,.24,.44*p,!1),$=S(r,b,An,P*1.45*h,2.95,0,.42,.6*p,.6*p,!1);return z.visible=$.visible=!1,{s:P,a:O,b:rt,t:ct,jari:v,tunggul:z,pundak:$,potong:0,putus:0,q:new Ue,siku:.3}}),K=[-1,1].map(P=>{let O=new ee,rt=new ee,ct=P*.72*(.55+.45*u);O.position.set(ct,-.15,0),o.add(O),O.add(rt),rt.position.y=-2.25*_,S(O,A(.55*p,.78*p,1),E,0,-1.05*_,0,1,.75*_,1),S(rt,A(.42*p,.6*p,1.1),E,0,-1*_,0,1,.68*_,1),S(rt,b,c.cewek?E:Hn,0,-2.1*_,.32,.6*(.4+.6*p),.32,.95*(.4+.6*p)),X(S(rt,b,An,0,0,0,.44*p,.2,.44*p,!1)),X(S(O,b,An,0,.05,0,.6*p,.25,.6*p,!1));let C=S(O,b,An,0,-2.2*_,0,.52*p,.24,.52*p,!1),v=S(o,b,An,ct,-.5,0,.66*p,.36,.66*p,!1);return C.visible=v.visible=!1,{s:P,a:O,b:rt,lutut:C,pangkal:v,potong:0,darah:0}});{let P=new Set([...Y,L,R,B,...U.flatMap(rt=>[rt.tunggul,rt.pundak]),...K.flatMap(rt=>[rt.lutut,rt.pangkal])]),O=[];n.traverse(rt=>{rt.isGroup&&O.push(rt)}),O.forEach(rt=>{let ct=new Map,C=[];[...rt.children].forEach(v=>{if(!v.isMesh||P.has(v))return;v.updateMatrix();let z=v.geometry.clone();z.index&&(z=z.toNonIndexed()),z.applyMatrix4(v.matrix),ct.has(v.material)||ct.set(v.material,[]),ct.get(v.material).push(z),v.children.length&&C.push(z),rt.remove(v)}),ct.forEach((v,z)=>rt.add(new Zt(qc(v),z))),C.length&&rt.add(new Zt(qc(C),Wd))})}let j=new ee,ot=new ee;[...a.children].forEach(P=>{if(a.remove(P),P===L||P===l){ot.add(P);return}let O=P.geometry.attributes.position,rt=[[],[]];for(let ct=0;ct<O.count;ct+=3){let C=(O.getY(ct)+O.getY(ct+1)+O.getY(ct+2))/3,v=(O.getX(ct)+O.getX(ct+1)+O.getX(ct+2))/3;rt[C+v*.35>.4?0:1].push(ct,ct+1,ct+2)}rt.forEach((ct,C)=>{if(!ct.length)return;let v=P.geometry.clone();v.setIndex(ct),(C?ot:j).add(new Zt(v,P.material))})});for(let P of[j,ot]){let O=S(P,new we(.74,.74,.05,16),An,0,P===j?.43:.37,0,1,1,1,!1),rt=S(P,b,Gd,0,.4,0,.5,.1,.5,!1);O.rotation.z=rt.rotation.z=-.34}j.add(H),a.add(j,ot);let xt=new Zt(new kn(1,28),new Le({color:"#16200f",transparent:!0,opacity:.4,depthWrite:!1}));xt.rotation.x=-Math.PI/2,i.add(xt),xt.visible=!1;let D={aktif:!1,hidup:!1,mode:"hilang",tw:0,x:0,z:0,arah:0,T:10,sk:1,luka:0,bersih:!0,fase:0,jeda:0,sisi:0,turun:0,laju:0,tampil:0,sudahKena:!1,belakang:0,samping:1,langkah:0,jx:0,jz:0,penggal:"",kedut:0,kedutKe:0,buntung:!1,rayap:!1,ry:0,darahP:0,kx:0},Nt=Z(),Rt=Math.max(.8,p),Q=[["leher",.95,r,Z(0,3.6,.05),-1],["kepala",1*y,a,Z(0,.35,.1),-1],["badan",1.5*Math.max(.75,h),r,Z(0,2.3,.1),-1],["badan",1.3*Math.max(.75,u),r,Z(0,.7,.15),-1],...[0,1].flatMap(P=>[["lengan",.62*Rt,U[P].b,Z(0,-1*m,0),P],["lengan",.7*Rt,U[P].t,Z(0,-.35,0),P],["kaki",.75*Rt,K[P].b,Z(0,-1.1*_,0),P],["kaki",.8*Rt,K[P].a,Z(0,-1.2*_,0),P]]),...[0,1].map(P=>["lengan",.66*Rt,U[P].a,Z(0,-1*m,0),P])],st=Q.map(([P,O,,,rt],ct)=>({p:Z(),v:Z(),r:O,bagian:P,sisi:rt,atas:ct>=12||ct===7||ct===11})),Mt=Z(),Dt=new Ue,At=Z(),Bt=P=>{D.mode=P,D.tw=0,D.sudahKena=!1},_e=P=>st[5+P*4].p;function F(P,O,rt,ct,C){let v=U[P];r.updateWorldMatrix(!0,!1),Mt.copy(O),r.worldToLocal(Mt).sub(v.a.position).normalize(),rt&&Mt.applyAxisAngle(Z(0,1,0),rt),v.q.slerp(Dt.setFromUnitVectors(y_,Mt),C),v.siku+=(ct-v.siku)*C}let ne=(P,O,rt,ct,C)=>{let v=U[P];v.q.slerp(Dt.setFromEuler(new cn(O,0,rt)),C),v.siku+=(ct-v.siku)*C};function Ot(P){e.updateMatrixWorld(!0),st.forEach((O,rt)=>{At.copy(Q[rt][3]).applyMatrix4(Q[rt][2].matrixWorld),P>0?O.v.copy(At).sub(O.p).divideScalar(P).clampLength(0,40):O.v.set(0,0,0),O.p.copy(At),O.r=Q[rt][1]*D.sk})}function Ft(P){let O=dt=>Math.min(1,P*dt),rt=D.mode,ct=rt==="mati"?ol((D.tw-.75)/.6)*(1-D.ry):0;D.ry+=((D.rayap?1:0)-D.ry)*O(D.rayap?5:30);let C=D.ry,v=(dt,mt)=>dt+(mt-dt)*C,z=rt==="mati"?Math.max(0,1-D.tw/1.5):0,$=Math.min(1,D.laju/2.5),at=D.fase;s.position.y=v(f*(1-ct*.47),.95*Math.max(1,u))+Math.abs(Math.cos(at))*.14*$;let J=rt==="injak"?D.tw<.8?ol(D.tw/.7):1-ol((D.tw-.8)/.14):0;K.forEach((dt,mt)=>{let vt=at+(dt.s>0?Math.PI:0),Et=Math.sin(vt),_t=mt===D.sisi?J:0;dt.a.rotation.x=v(-Et*.5*$*(1-ct)-ct*.3-_t*1.25,1.42+Et*.12*$),dt.b.rotation.x=v(Math.max(0,Math.cos(vt))*.75*$*(1-ct)+ct*1.85+_t*1.1,.1),dt.a.visible=dt.potong<2,dt.b.visible=dt.potong<1,dt.lutut.visible=dt.potong===1,dt.pangkal.visible=dt.potong===2,dt.darah=Math.max(0,dt.darah-P)}),o.visible=!D.buntung,ht.visible=D.buntung,D.darahP=Math.max(0,D.darahP-P);let Tt=rt==="tepis"||rt==="tangkap"?.22:rt==="kaget"?-.3*Math.sin(Math.min(1,D.tw/.6)*Math.PI):.1;r.rotation.x+=(Tt+g+ct*.3+C*(1.12-g)-r.rotation.x)*O(8),r.rotation.z=Math.sin(at)*.06*$+Math.sin(D.tw*13)*.16*z,r.rotation.y=Math.sin(at)*.1*$,U.forEach((dt,mt)=>{dt.putus=Math.max(0,dt.putus-P),dt.putus<=0&&(dt.potong=0);let vt=Math.max(.001,rt==="mati"?.001:1-dt.putus/1.6);dt.tunggul.visible=dt.potong===1,dt.pundak.visible=dt.potong===2,dt.b.scale.setScalar(dt.potong===1?vt:1),dt.a.scale.setScalar(dt.potong===2?vt:1);let Et=mt===D.sisi&&(rt==="tepis"||rt==="tangkap"||rt==="genggam");if(rt==="mati"&&D.tw<1.35)ne(mt,-2.5-Math.sin(D.tw*17+mt*2)*.35,-dt.s*.35,1.5,O(9));else if(!Et)if(C>.3){let V=Math.sin(at+(dt.s>0?0:Math.PI));ne(mt,-2.35+V*.5*Math.max(.15,$),dt.s*.3,.35+Math.max(0,V)*.7,O(9))}else ct>.3?ne(mt,-.75,dt.s*.25,.25,O(6)):ne(mt,dt.putus>0?.15:Math.sin(at+(dt.s>0?0:Math.PI))*.55*$-.1,dt.s*(dt.putus>0?.05:.22),dt.putus>0?.05:.4,O(7));dt.a.quaternion.copy(dt.q),dt.b.rotation.x=-dt.siku;let _t=rt==="genggam"&&Et?1.5:rt==="tangkap"&&Et?.1:.55;dt.jari.forEach(V=>V.rotation.x+=(-_t-V.rotation.x)*O(12))}),L.scale.y=c.cewek?["tepis","tangkap","injak","kaget","genggam"].includes(rt)?.13:.055:.24+(rt==="genggam"?.3*ol(D.tw/1.5):["tepis","tangkap","injak","kaget"].includes(rt)?.16:.02);let gt=["tepis","tangkap","injak"].includes(rt)&&D.tw<.85;M.color.set(rt==="mati"?!c.cewek&&D.tw<2.2&&Math.sin(D.tw*40)>-.4?"#ff2a12":"#1c1010":gt?c.cewek?"#e0483a":"#ff3a1a":c.cewek?"#4f9a5b":"#ffe28a"),H.scale.setScalar(D.hidup?c.cewek?.01:gt?3.4:1.9:.01),H.material.opacity=gt?.95:.55,(D.kedut-=P)<=0&&(D.kedut=.12+Math.random()*(Math.random()<.5?.25:2.6),D.kedutKe=(Math.random()-.5)*(Math.random()<.35?1.3:.3)),a.rotation.z+=(D.kedutKe*(c.cewek?.35:1)-a.rotation.z)*O(c.cewek?2.5:26),a.rotation.y=-a.rotation.z*.5,D.kx+=(-C*.95-g*.75-D.kx)*O(7),a.rotation.x=D.kx,l.rotation.x=-D.kx-r.rotation.x*.8-.05+Math.sin(at*2)*.05*$;let It=1+Math.sin(performance.now()*.006)*.15;N.scale.setScalar(D.hidup?2*It:.01),x.color.set(D.hidup?D.luka>0?"#ff6a2a":"#ffb52e":"#4a3420"),R.scale.setScalar(1).multiply(Z(.36,.52,.24)),e.position.set(D.x,rt==="mati"?-Math.max(0,D.tw-5.2)*1.4*D.sk:0,D.z),e.rotation.y=D.arah,e.scale.setScalar(D.sk),n.rotation.x=rt==="mati"?1.5*(1-C)*Math.pow(Math.max(0,Math.min(1,(D.tw-1.35)/1.1)),2.2):0,n.position.y=rt==="mati"?.6*Math.max(1,u)*(1-C)*Math.max(0,Math.min(1,(D.tw-1.35)/1.1)):0,xt.position.set(D.x,.09,D.z),xt.scale.setScalar(2.3*D.sk),xt.material.opacity=rt==="mati"?Math.max(0,.4-Math.max(0,D.tw-3)*.1):.4}let Pt={S:D,bola:st,no:t,tangan:_e,bentuk:c.nama,tengah:()=>st[2].p.clone(),belakangNya:()=>Z(-Math.sin(D.arah),0,-Math.cos(D.arah)),muncul(P,O,rt){Object.assign(D,{aktif:!0,hidup:!0,x:P,z:O,T:rt,sk:rt/(f+5.25),luka:0,bersih:!0,jeda:1,turun:0,laju:0,jx:0,jz:0,buntung:!1,rayap:!1,ry:0,darahP:0,arah:Math.atan2(-P,-O),fase:t}),U.forEach(ct=>{ct.putus=0,ct.potong=0}),K.forEach(ct=>{ct.potong=0,ct.darah=0}),D.penggal="",a.visible=j.visible=!0,e.visible=xt.visible=!0,Bt("jalan"),Ft(.1),Ot(0)},kepala:a,atas:j,bolehKena:P=>P.bagian==="lengan"?P.atas?U[P.sisi].potong<2:!U[P.sisi].potong:P.bagian==="kaki"?!D.buntung&&(P.atas?K[P.sisi].potong<2:!K[P.sisi].potong):!0,potongan(P){if(P.bagian==="lengan"){let O=U[P.sisi];return P.atas?{o:O.a,pusat:Z(0,-1.9*m,0),r:.7*p}:{o:O.b,pusat:Z(0,-1.3*m,0),r:.6*p}}if(P.bagian==="kaki"){let O=K[P.sisi];return P.atas?{o:O.a,pusat:Z(0,-2*_,0),r:.8*p}:{o:O.b,pusat:Z(0,-1.2*_,0),r:.7*p}}return P.bagian==="badan"&&!D.buntung?{o,pusat:Z(0,-1.4,0),r:1.1}:null},penggal(P){D.penggal=P==="kepala"?"kepala":"leher",P==="kepala"?j.visible=!1:a.visible=!1},semburan:()=>({p:D.penggal==="kepala"?Z(0,.4,0).applyMatrix4(a.matrixWorld):Z(0,4.1,0).applyMatrix4(r.matrixWorld),arah:Z(0,1,0).transformDirection(r.matrixWorld)}),tunggul:()=>[...U.filter(P=>P.potong&&P.putus>11).map(P=>(P.potong===2?P.pundak:P.tunggul).getWorldPosition(Z())),...K.filter(P=>P.darah>0&&!D.buntung).map(P=>(P.potong===2?P.pangkal:P.lutut).getWorldPosition(Z())),...D.darahP>0?[s.getWorldPosition(Z()),s.getWorldPosition(Z())]:[]],bubar(){D.aktif=D.hidup=!1,D.mode="hilang",e.visible=xt.visible=!1},lepaskan(){D.mode==="genggam"&&(Bt("kaget"),D.jeda=3,U[D.sisi].putus=3)},kena(P,O){if(O.jenis==="maut"){D.luka=1,D.hidup=!1,Bt("mati");return}if(O.jenis==="luka")D.luka=O.luka,D.bersih=!1,Bt("kaget");else if(O.jenis==="potong"){if(D.bersih=!1,P.bagian==="lengan"){let rt=U[P.sisi];rt.potong=P.atas?2:1,rt.putus=14}else{if(P.bagian==="kaki"){let rt=K[P.sisi];rt.potong=P.atas?2:1,rt.darah=4}else D.buntung=!0,D.darahP=6;D.rayap||(D.rayap=!0,D.laju=0)}Bt("kaget")}},perbarui(P,O,rt){if(!D.aktif)return;D.tw+=P*(["tepis","tangkap","injak"].includes(D.mode)?Math.max(.62,Math.min(1.35,Math.sqrt(20/D.T))):1),D.jeda=Math.max(0,D.jeda-P);let ct=O.pemain.x-D.x,C=O.pemain.z-D.z,v=Math.hypot(ct,C),z=Math.atan2(Math.sin(Math.atan2(ct,C)-D.arah),Math.cos(Math.atan2(ct,C)-D.arah)),$=D.mode,at=D.sk,J=Et=>Math.min(1,P*Et),Tt=0,gt=D.arah,It=O.hidupPemain&&v<Math.max(34,D.T*1.7)&&O.pemain.y<D.T*1.7;if($==="jalan"||$==="kejar"){if(O.hidupPemain)D.jx=O.pemain.x,D.jz=O.pemain.z;else if(Math.hypot(D.jx-D.x,D.jz-D.z)<22){let Et=Math.random()*6.283,_t=40+Math.random()*110;D.jx=Math.sin(Et)*_t,D.jz=Math.cos(Et)*_t}if(D.mode=It?"kejar":"jalan",gt=It?Math.atan2(ct,C):Math.atan2(D.jx-D.x,D.jz-D.z),Tt=(D.T<19?5:2.6+D.T*.07)*(It?1.25:1)*(D.rayap?.75:1),D.rayap&&U.every(Et=>Et.potong)&&(Tt=0),It&&v<D.T*.3&&(Tt=.4),D.arah=Xd(D.arah,gt,P*(It?.85:.7)*Math.sqrt(16/Math.max(16,D.T))),Math.abs(Math.atan2(Math.sin(gt-D.arah),Math.cos(gt-D.arah)))>1.2&&(Tt*=.35),D.belakang=It&&Math.abs(z)>1.9&&v<D.T*.55?D.belakang+P:0,It&&D.jeda<=0){let Et=O.pemain.y/D.T,_t=st[2].p.distanceTo(O.pemain),V=et=>U[et].putus<=0,pt=z<0?0:1,k=V(pt)?pt:V(1-pt)?1-pt:-1;!D.rayap&&Et<.22&&v<D.T*.42?(D.sisi=pt,Bt("injak"),O.peristiwa("siap",st[1].p)):k>=0&&_t<(2+4.2*m)*at&&(Math.abs(z)<1.45||D.belakang>2.6)&&(D.sisi=k,D.belakang=0,Bt(O.bisaTangkap&&Math.abs(z)<1.1&&D.langkah++%2===1?"tangkap":"tepis"),O.peristiwa("siap",st[1].p))}}else if($==="tepis"||$==="tangkap"){let Et=U[D.sisi].s,_t=.8,V=$==="tepis"?.32:.26;if(D.tw<_t)D.arah=Xd(D.arah,Math.atan2(ct,C),P*.6),Nt.copy(O.pemain).addScaledVector(O.lajuPemain,.12),F(D.sisi,Nt,$==="tepis"?Et*1.5:Et*.4,$==="tepis"?.2:1.7,J(7));else if(D.tw<_t+V){let pt=(D.tw-_t)/V;if(F(D.sisi,Nt,$==="tepis"?Et*(1.5-2.5*pt):0,$==="tepis"?.05:1.7*(1-pt),J($==="tepis"?26:30)),!D.sudahKena&&O.hidupPemain){let k=st[4+D.sisi*4],et=st[5+D.sisi*4],ut=et.p.distanceTo(O.pemain),bt=k.p.distanceTo(O.pemain);$==="tangkap"&&ut<et.r+1.3?(D.sudahKena=!0,Bt("genggam"),O.tangkap(Pt)):$==="tepis"&&(ut<et.r+.8||bt<k.r+.6)&&(D.sudahKena=!0,O.kena("tepis",st[2].p))}pt<.3&&!D.belakang&&(D.belakang=.01,O.peristiwa("ayun",re(5+D.sisi*4)))}else D.tw>_t+V+.7&&(D.belakang=0,Bt("kejar"),D.jeda=1.1+Math.random()*.9)}else if($==="injak"){if(D.tw>.92&&!D.sudahKena){D.sudahKena=!0;let Et=st[6+D.sisi*4].p,_t=Z(Et.x+Math.sin(D.arah)*at,.2,Et.z+Math.cos(D.arah)*at);O.peristiwa("injak",_t,at),O.hidupPemain&&O.pemain.y<3&&Math.hypot(O.pemain.x-_t.x,O.pemain.z-_t.z)<D.T*.36&&O.kena("injak",_t)}D.tw>1.7&&(Bt("kejar"),D.jeda=1.4)}else if($==="genggam"){Mt.set(0,0,0);let Et=Z(Math.sin(D.arah),0,Math.cos(D.arah));F(D.sisi,st[1].p.clone().addScaledVector(Et,2.1*at).add(Z(0,-.3*at,0)),0,1.15,J(5))}else if($==="kaget")D.tw>.9&&(Bt("kejar"),D.jeda=Math.max(D.jeda,.5));else if($==="mati"&&(D.tw>2.4&&D.ry<.5&&D.tw-P<=2.4&&O.peristiwa("tumbang",Z(D.x+Math.sin(D.arah)*D.T*.5,.5,D.z+Math.cos(D.arah)*D.T*.5),at),D.tw>7.6)){D.aktif=!1,D.mode="hilang",e.visible=xt.visible=!1;return}D.laju+=(Tt-D.laju)*J(3);let dt=D.x,mt=D.z;if(D.x+=Math.sin(D.arah)*D.laju*P,D.z+=Math.cos(D.arah)*D.laju*P,D.hidup){let Et=Math.min(4.6,1.75*at);for(let V of ki){let pt=D.x-V.x,k=D.z-V.z,et=Math.hypot(pt,k),ut=V.a+Et;if(et>=ut||et<1e-4)continue;let bt=ut-et;D.x+=pt/et*bt,D.z+=k/et*bt;let ft=-k/et,lt=pt/et,St=Math.sin(gt)*ft+Math.cos(gt)*lt;Math.abs(St)>.12&&(D.samping=Math.sign(St)),Tt>.5&&(D.x+=ft*D.samping*D.laju*P*.9,D.z+=lt*D.samping*D.laju*P*.9)}for(let V of rt)if(V!==Pt&&V.S.hidup){let pt=D.x-V.S.x,k=D.z-V.S.z,et=Math.hypot(pt,k),ut=Et+Math.min(4.6,1.75*V.S.sk);et<ut&&et>1e-4&&(D.x+=pt/et*(ut-et)*.5,D.z+=k/et*(ut-et)*.5)}let _t=Math.hypot(D.x,D.z);_t>vn&&(D.x*=vn/_t,D.z*=vn/_t)}let vt=Math.floor(D.fase/Math.PI);D.fase+=Math.hypot(D.x-dt,D.z-mt)/(2.3*at)*1.5,Math.floor(D.fase/Math.PI)!==vt&&O.peristiwa("langkah",Z(D.x,0,D.z),at),Ft(P),Ot(P)}};function re(P){return st[P].p}return Pt}function Kd(i,t){let n=new jn(new Bn(1,0),new Le({color:"#fff"}),420),s=90,r=new jn(new kn(1,14),new Le({color:"#4e070b",transparent:!0,opacity:.86,depthWrite:!1}),s);n.frustumCulled=r.frustumCulled=!1,i.add(n,r);let a=Array.from({length:420},()=>({p:Z(),v:Z(),r:0,umur:9})),o=Array.from({length:s},()=>({x:0,z:0,r:0,umur:99,a:0,s:1})),l=0,c=0,h=0,u=["#8e0d14","#6a0910","#b3161c","#4a060b"].map(T=>new Vt(T));for(let T=0;T<420;T++)n.setColorAt(T,u[T%4]);let p=Array.from({length:70},()=>{let T=new Fn(new Tn({map:cs,color:"#e8ddd6",transparent:!0,depthWrite:!1}));return T.visible=!1,i.add(T),{s:T,v:Z(),umur:9,lama:1,r:1}}),m=0,_=[],y=new he,g=new Ue,f=new he().makeScale(0,0,0),E=Z(0,0,1),S=new Ue().setFromAxisAngle(Z(1,0,0),-Math.PI/2),b=t.getContext("2d"),A=0,w={jumlahPotongan:()=>_.length,muncrat(T,L,M,x,R){for(let N=0;N<M;N++){let B=a[l++%420];B.p.copy(T),B.v.copy(L).multiplyScalar(.5+Math.random()*.7).add(Z(Math.random()-.5,Math.random()-.4,Math.random()-.5).multiplyScalar(x)),B.r=R*(.4+Math.random()),B.umur=0}},genang(T,L,M){let x=o[c++%s];Object.assign(x,{x:T,z:L,r:M,umur:0,a:Math.random()*6,s:.6+Math.random()*.5})},uapkan(T,L){let M=p[m++%p.length];M.s.position.copy(T),M.v.set((Math.random()-.5)*2,3+Math.random()*3,(Math.random()-.5)*2),M.umur=0,M.lama=1.4+Math.random(),M.r=L},lempar(T,L,M,x,R){T.updateWorldMatrix(!0,!0);let N=new ee,B=Z(),H=Z();T.matrixWorld.decompose(B,g,H);let Y=L.clone(!0);Y.visible=!0,Y.children.forEach(X=>{X.userData.daging&&(X.visible=!0)}),Y.position.copy(M).negate(),Y.quaternion.identity(),Y.scale.setScalar(1),N.add(Y),N.position.copy(M).applyMatrix4(T.matrixWorld),N.quaternion.copy(g),N.scale.copy(H),i.add(N),_.push({g:N,v:R.clone(),sumbu:Z(Math.random()-.5,(Math.random()-.5)*.6,Math.random()-.5).normalize(),putar:4+Math.random()*5,r:x,umur:0,pusat:M,skala:H.x,pantul:0})},layarKena(T){let L=t.width=Math.round(innerWidth/2),M=t.height=Math.round(innerHeight/2);A=1;for(let x=0;x<26*T;x++){let R=Math.random()*6.283,N=.36+Math.random()*.4,B=L/2+Math.cos(R)*L*N,H=M/2+Math.sin(R)*M*N,Y=4+Math.random()**3*46;b.fillStyle=["#7d0a10e0","#5a070ce8","#9a1016d0"][x%3],b.beginPath(),b.arc(B,H,Y,0,7),b.fill();for(let X=0;X<7;X++){let ht=Math.random()*6.283,U=Y*(1.1+Math.random());b.beginPath(),b.arc(B+Math.cos(ht)*U,H+Math.sin(ht)*U,Y*.18*Math.random()+1,0,7),b.fill()}Y>16&&(b.fillRect(B-Y*.12,H,Y*.24,Y*(1.2+Math.random()*2)),b.beginPath(),b.arc(B,H+Y*2,Y*.16,0,7),b.fill())}},bersih(){_.splice(0).forEach(T=>i.remove(T.g)),a.forEach(T=>T.umur=9),o.forEach(T=>T.umur=99),A=0},perbarui(T,L,M){a.forEach((x,R)=>{if(x.umur>2.2){n.setMatrixAt(R,f);return}if(x.umur+=T,x.v.y-=24*T,x.p.addScaledVector(x.v,T),x.p.y<.05){h++%5===0&&w.genang(x.p.x,x.p.z,x.r*(2.5+Math.random()*3)),x.umur=9,n.setMatrixAt(R,f);return}let N=x.v.length();g.setFromUnitVectors(E,x.v.clone().divideScalar(N||1)),n.setMatrixAt(R,y.compose(x.p,g,Z(x.r,x.r,x.r*(1+N*.07))))}),n.instanceMatrix.needsUpdate=!0,o.forEach((x,R)=>{x.umur+=T;let N=x.umur>16?0:x.r*Math.min(1,.4+x.umur*1.5)*Math.min(1,(16-x.umur)/3);if(N<=0){r.setMatrixAt(R,f);return}r.setMatrixAt(R,y.compose(Z(x.x,.06+R*6e-4,x.z),S,Z(N,N*x.s,1)))}),r.instanceMatrix.needsUpdate=!0,p.forEach(x=>{if(x.umur+=T,x.s.visible=x.umur<x.lama,!x.s.visible)return;let R=x.umur/x.lama;x.s.position.addScaledVector(x.v,T),x.s.scale.setScalar(x.r*(1+R*2.5)),x.s.material.opacity=.4*Math.sin(Math.PI*Math.min(1,R+.15))});for(let x=_.length-1;x>=0;x--){let R=_[x],N=R.g;if(R.umur+=T,R.umur>7.2){i.remove(N),_.splice(x,1);continue}R.v.y-=24*T,N.position.addScaledVector(R.v,T),g.setFromAxisAngle(R.sumbu,R.putar*T),N.quaternion.premultiply(g);for(let B of ki){let H=N.position.x-B.x,Y=N.position.z-B.z,X=Math.hypot(H,Y),ht=B.a+R.r*.8;if(X<ht&&X>.001){N.position.x=B.x+H/X*ht,N.position.z=B.z+Y/X*ht;let U=(R.v.x*H+R.v.z*Y)/X;U<0&&(R.v.x-=1.5*U*H/X,R.v.z-=1.5*U*Y/X)}}if(N.position.y<R.r){N.position.y=R.r,R.v.y<-3?(R.pantul++<3&&(M(N.position.clone(),R.r),w.muncrat(N.position,Z(0,5,0),10,9,.16*R.skala),w.genang(N.position.x,N.position.z,R.r*1.3)),R.v.y*=-.34):R.v.y=0;let B=Math.exp(-T*1.1);R.v.x*=B,R.v.z*=B;let H=Math.hypot(R.v.x,R.v.z);H>.3?(R.sumbu.set(R.v.z/H,0,-R.v.x/H),R.putar=H/R.r):R.putar=0}R.umur<2.5&&Math.random()<T*26&&w.muncrat(N.position,R.v.clone().multiplyScalar(.3),1,3,.15*R.skala),R.umur>4.5&&(Math.random()<T*7&&w.uapkan(N.position,R.r),N.scale.setScalar(R.skala*Math.max(.01,1-(R.umur-4.5)/2.6)))}A=Math.max(0,A-L*.4),t.style.opacity=String(Math.min(1,A*1.6))}};return w}var ae=i=>document.getElementById(i),Mn=new URLSearchParams(location.search).get("uji"),tr=.35,E_=2.6,T_=8,w_=7.6,A_=27,ff=.9,er=12,ra=new Map;function R_(){ra.clear(),na.forEach(i=>{let t=Math.hypot(i.a,i.b)+8;for(let e=Math.floor((i.x-t)/er);e<=Math.floor((i.x+t)/er);e++)for(let n=Math.floor((i.z-t)/er);n<=Math.floor((i.z+t)/er);n++){let s=e+","+n;ra.has(s)||ra.set(s,[]),ra.get(s).push(i)}})}var pf=(i,t)=>ra.get(Math.floor(i/er)+","+Math.floor(t/er))??[],mf=(i,t,e)=>i.atas+(i.puncak?i.puncak*Math.max(0,1-Math.max(Math.abs(t)/i.a,Math.abs(e)/i.b)):0);function zi(i,t,e,n=.45){let s=0;for(let r of pf(i,t)){if(r.bulat)continue;let a=i-r.x,o=t-r.z,l=a*r.c-o*r.s,c=a*r.s+o*r.c;if(Math.abs(l)<r.a+.2&&Math.abs(c)<r.b+.2&&(r.bawah??0)<e+n+.5){let h=mf(r,l,c);h<=e+n&&(s=Math.max(s,h))}}return s}function tu(i){for(let e=0;e<2;e++)for(let n of pf(i.x,i.z)){if((n.bawah??0)>i.y+1.6)continue;if(n.bulat){let m=i.x-n.x,_=i.z-n.z,y=Math.hypot(m,_)||1e-4,g=n.a*(1-.3*Math.min(1,i.y/n.atas))+tr;y<g&&(i.x=n.x+m/y*g,i.z=n.z+_/y*g);continue}let s=i.x-n.x,r=i.z-n.z,a=s*n.c-r*n.s,o=s*n.s+r*n.c,l=Math.max(-n.a,Math.min(n.a,a)),c=Math.max(-n.b,Math.min(n.b,o)),h=a-l,u=o-c,p=Math.hypot(h,u);p>=tr||mf(n,l,c)<=i.y+.45||(p>1e-5?(a=l+h/p*tr,o=c+u/p*tr):n.a-Math.abs(a)<n.b-Math.abs(o)?a=Math.sign(a||1)*(n.a+tr):o=Math.sign(o||1)*(n.b+tr),i.x=n.x+a*n.c+o*n.s,i.z=n.z-a*n.s+o*n.c)}let t=Math.hypot(i.x,i.z);t>vn&&(i.x*=vn/t,i.z*=vn/t)}var ml=90,C_=95;function fu(i,t,e=ml,n=3){let s=e,r=null;for(let a of na){let o=i.x-a.x,l=i.z-a.z;if(Math.abs(o)>ml+40||Math.abs(l)>ml+40)continue;if(a.bulat){let y=a.a*.85,g=t.x*t.x+t.z*t.z,f=o*t.x+l*t.z,E=o*o+l*l-y*y,S=f*f-g*E;if(g<1e-6||S<0)continue;let b=(-f-Math.sqrt(S))/g,A=i.y+t.y*b;b>n&&b<s&&A>0&&A<a.atas&&(s=b,r=a);continue}let c=[o*a.c-l*a.s,i.y,o*a.s+l*a.c],h=[t.x*a.c-t.z*a.s,t.y,t.x*a.s+t.z*a.c],u=[-a.a,a.bawah??0,-a.b],p=[a.a,a.atas+(a.puncak??0)*.5,a.b],m=0,_=s;for(let y=0;y<3&&m<=_;y++){if(Math.abs(h[y])<1e-6){(c[y]<u[y]||c[y]>p[y])&&(_=-1);continue}let g=(u[y]-c[y])/h[y],f=(p[y]-c[y])/h[y];m=Math.max(m,Math.min(g,f)),_=Math.min(_,Math.max(g,f))}m<=_&&m>n&&m<s&&(s=m,r=a)}return r?{x:i.x+t.x*s,y:i.y+t.y*s,z:i.z+t.z*s,atas:r.atas,h:r}:null}var me=new nl({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!Mn});me.setPixelRatio(Math.min(devicePixelRatio,1.4));me.shadowMap.enabled=!0;me.shadowMap.type=Vr;me.toneMapping=fo;me.toneMappingExposure=1.12;document.body.prepend(me.domElement);var ke=new Ir,Yt=new tn(64,1,.25,1400),gf=()=>{me.setSize(innerWidth,innerHeight),Yt.aspect=innerWidth/innerHeight,Yt.updateProjectionMatrix()};addEventListener("resize",gf);gf();ke.fog=new Cr("#b9c78f",35,265);ke.add(new Or("#e8f2cf","#5c6a3a",1.9));var ps=new Hr("#ffe6a8",2.7);ps.castShadow=!0;ps.shadow.mapSize.set(4096,4096);ps.shadow.bias=-4e-4;ps.shadow.normalBias=.25;Object.assign(ps.shadow.camera,{left:-260,right:260,top:260,bottom:-260,near:50,far:900});ke.add(ps);var pu=Ud(ke);R_();ps.position.copy(pu.matahari).multiplyScalar(420);me.shadowMap.autoUpdate=!1;me.shadowMap.needsUpdate=!0;var xe=Array.from({length:ul.length},(i,t)=>Zd(ke,t)),Ge=Kd(ke,ae("cipratan")),ni=()=>xe.filter(i=>i.S.aktif&&i.S.hidup),d={x:Jt.x,y:Jt.y,z:Jt.z,vy:0,hadap:0,jarak:0,lari:0,jalan:0,udara:0,tekuk:0,t:0,vx:0,vz:0,terbang:!1,naik:null,salto:0,jenis:0,ragam:0,spiral:0,gulung:0,lajuGulung:0,vault:0,sentak:0,debu:0,tempel:!1,hp:100,kebal:0,mati:0,sejakSakit:9,merah:0,jedaTebas:0,genggam:null,tarikan:0,lamaGenggam:0,gas:1,turbo:!1,tahanSpasi:0,batas:38},tt={keadaan:"menu",waktu:0,combo:0,comboMaks:0,tebasLalu:-99,tumbang:0,bersih:0,gugur:0,muncul:0,jedaMuncul:2.5,tamat:0,jedaKaitRks:0,kunci:!1,henti:0,lambat:1,lamaLambat:0,goyang:0},xf=.65,au=.6,_f=.55;function mu(i){let t=[],e=-1;return()=>{if(!t.length){t=[...Array(i).keys()];for(let n=i-1;n>0;n--){let s=Math.floor(Math.random()*(n+1));[t[n],t[s]]=[t[s],t[n]]}t[i-1]===e&&t.reverse()}return e=t.pop()}}var I_=mu(Qr.length),P_=mu(ta.length),ou=mu(Fi.length);function L_(i){d.ragam=i?P_():I_(),d.spiral=(i?ta:Qr)[d.ragam]?.putar?xf:0}var Re=Math.PI,Fe=.32,ti=7,be=new Set,la=(i,t,e)=>i+Math.atan2(Math.sin(t-i),Math.cos(t-i))*Math.min(1,e),sn=null,le=null,ia=null,eu=!1;function D_(){ia||(ia=new AudioContext,sn=Rd(ia),le=Cd(ia,sn.utama)),ia.resume()}var ds=[-.55,.55],Qt=[0,1].map(()=>({titik:null,panjang:0,tahan:!1,cari:0,umur:0,bobot:0,arah:{x:0,y:0,z:0}})),ei=new G,de=new G(0,0,1),Hi=!1,xl=0,lu=0;function yf(){if(tt.jedaKaitRks>0)return null;let i=null,t=1e9;for(let e of ni())e.bola.forEach((n,s)=>{if(!e.bolehKena(n))return;let r=n.p.clone().sub(ei),a=r.length();if(a>C_||a<1.5)return;let o=de.angleTo(r),l=Math.atan(n.r/a)+(s?.02:.2);if(o>l)return;let c=o-l+a*6e-4-(s?0:.35);if(c>=t)return;let h=r.normalize();if(fu(ei,h,a-n.r-1))return;t=c;let p=n.p.clone().addScaledVector(h,-n.r*.6);i={x:p.x,y:p.y,z:p.z,atas:p.y,rks:{r:e,i:s,off:p.sub(n.p)}}});return i}function cu(i,t=3){if(!Hi)return null;let e=yf();if(e)return e;let n=i?-1:1;for(let[s,r]of[[.04,0],[.12,0],[.12,.14],[.25,.08],[.05,.3],[.42,.18],[.25,.42],[.65,.3],[-.2,.2],[.9,.4]]){let a=de.clone().applyAxisAngle(Z(0,1,0),s*n);a.y+=r,a.normalize();let o=fu(ei,a,ml,t);if(o)return o.y=Math.max(o.y,Math.min(o.atas-.4,d.y+9)),o}return null}function fs(i){if(d.mati>0||d.genggam)return;let t=Qt[i],e=!t.tahan;t.tahan=!0,t.titik=cu(i,e?3:14),t.cari=.15,t.titik?(e&&L_(!!Qt[1-i].titik),d.salto=d.gulung=0,d.sentak=Math.max(d.sentak,e?1:0),t.umur=0,t.arah=t.titik,sn?.tembak(ds[i]),sn?.nyangkut(ds[i],.1),t.panjang=Math.hypot(t.titik.x-d.x,t.titik.y-d.y,t.titik.z-d.z)):e&&sn?.kosong(ds[i])}var gu=i=>Math.max(i.atas,zi(i.x,i.z,999,0));function vf(i){let t=gu(i);d.vault=_f,d.salto=0,d.naik={x:i.x,z:i.z,atas:t,r:Math.min(i.a,i.b)*.45},d.vy=Math.max(d.vy,Math.sqrt(2*Mf*Math.max(1.5,t-d.y+2.2)))}function sr(i,t=!1){let e=Qt[i].titik;if(e&&!t&&sn?.lepas(ds[i]),Qt[i].tahan=!1,Qt[i].titik=null,!(!e||Qt[1-i].titik||t)){if(e.h?.bulat&&d.tempel){let n=d.x-e.h.x,s=d.z-e.h.z,r=Math.hypot(n,s)||1,a=de.clone(),o=(a.x*n+a.z*s)/r;o<.35&&(a.x+=n/r*(.35-o),a.z+=s/r*(.35-o)),a.normalize(),d.vx=a.x*19,d.vz=a.z*19,d.vy=Math.max(4,a.y*19+7),d.jenis=ou(),d.salto=Fi[d.jenis].lama,d.debu=.5;return}e.h&&!e.h.bulat&&d.terbang&&Math.hypot(e.x-d.x,e.z-d.z)<9&&gu(e.h)-d.y<9?vf(e.h):d.terbang&&!d.naik&&d.salto<=0&&d.vy>-7&&Math.hypot(d.vx,d.vy,d.vz)>9&&d.y-zi(d.x,d.z,d.y)>4&&(d.jenis=ou(),d.salto=Fi[d.jenis].lama)}}function Vn(){sr(0),sr(1)}var Mf=17,U_=30,N_=52,F_=58,Qd=11,k_=38,B_=44,nu=68,O_=60;function z_(i){if(Qt.forEach((l,c)=>{let h=l.titik;if(!h?.h||!h.h.bulat&&!Qt[1-c].tahan)return;let u=h.h.bulat,p=u?h.h.a:1.5,m=(u?h.h.x:h.x)-d.x,_=(u?h.h.z:h.z)-d.z,y=Math.hypot(m,_)||1,g=Math.hypot(d.vx,d.vz),f=Math.hypot(de.x,de.z)||1,E=(m*de.x+_*de.z)/y/f,S=g>5&&(m*d.vx+_*d.vz)/y/g<.15;if(Qt[1-c].tahan&&y<p+4.5){let b=-_/y,A=m/y,w=Math.sign(b*de.x+A*de.z)||1,T=(d.vx*m+d.vz*_)/y;T>0&&(d.vx-=m/y*T,d.vz-=_/y*T),d.vx+=b*w*12,d.vz+=A*w*12,l.titik=null,l.cari=.05,sn?.lepas(ds[c]);return}(y<p+11&&E<.8&&(S||y<p+4)||S&&y<26)&&(l.titik=null,l.cari=.05,sn?.lepas(ds[c]))}),Qt[0].titik?.h&&Qt[1].titik?.h){let l=Qt[0].titik,c=Qt[1].titik,h=(l.x+c.x)/2-d.x,u=(l.z+c.z)/2-d.z;(Math.hypot(h,u)<5||h*de.x+u*de.z<0)&&(Qt.forEach((p,m)=>{p.titik=null,p.cari=.12,sn?.lepas(ds[m])}),d.vx+=de.x*5,d.vz+=de.z*5)}let t=Qt.filter(l=>l.titik),e=t.some(l=>l.titik.rks),n=!1;if(t.length){let l=t.reduce((f,E)=>f+E.titik.x,0)/t.length,c=t.reduce((f,E)=>f+E.titik.y,0)/t.length,h=t.reduce((f,E)=>f+E.titik.z,0)/t.length,u=l-d.x,p=c-(d.y+1),m=h-d.z,_=Math.hypot(u,p,m)||1,y=e?F_:t.length>1?N_:U_,g=t[0].titik.h;if(!e&&t.length===1&&g?.bulat&&Math.hypot(g.x-d.x,g.z-d.z)<g.a+1.6){let f=(be.has("KeyW")?1:0)-(be.has("KeyS")?1:0);n=!0,d.tempel=!0,d.hadap=la(d.hadap,Math.atan2(g.x-d.x,g.z-d.z),i*12),d.vx*=Math.exp(-i*14),d.vz*=Math.exp(-i*14),d.vy+=(f*9-d.vy)*Math.min(1,i*7),d.y>g.atas-6&&(d.vy=Math.min(d.vy,0)),t.forEach(E=>{E.titik.y=d.y+2.4})}else if(!e&&g&&!g.bulat&&Math.hypot(u,m)<3.2&&p<3){if(gu(g)-d.y<6)return vf(g),Vn(),!1;n=!0,d.tempel=!0,d.hadap=la(d.hadap,Math.atan2(u,m),i*12),d.vx*=Math.exp(-i*12),d.vz*=Math.exp(-i*12),d.vy+=(13-d.vy)*Math.min(1,i*8),t.forEach(f=>{f.titik.y=Math.min(f.titik.atas,Math.max(f.titik.y,d.y+2.5))})}else{let f=e?Qd*.4:Qd;d.vx+=(u/_*y+de.x*f)*i,d.vz+=(m/_*y+de.z*f)*i,d.vy+=(p/_*y+Math.max(-.2,de.y)*f+(e?9:5))*i,d.y<3&&p>0&&(d.vy+=26*i),t.forEach(E=>{let S=E.titik,b=d.x-S.x,A=d.y+1-S.y,w=d.z-S.z,T=Math.hypot(b,A,w)||1;E.panjang=Math.max(1.5,Math.min(E.panjang,T)-(S.rks?26:7)*i);let L=(d.vx*b+d.vy*A+d.vz*w)/T;T>E.panjang&&L>0&&(d.vx-=b/T*L,d.vy-=A/T*L,d.vz-=w/T*L)})}}if(d.turbo&&(d.vx+=de.x*nu*i,d.vz+=de.z*nu*i,d.vy+=(de.y*nu+12)*i),n||(d.vy-=Mf*i),d.naik&&!t.length){let l=d.naik.x-d.x,c=d.naik.z-d.z,h=Math.hypot(l,c);h>d.naik.r?(d.vx=l/h*7,d.vz=c/h*7):(d.vx*=Math.exp(-i*10),d.vz*=Math.exp(-i*10))}let s=Math.exp(-i*(t.length?.55:.25));d.vx*=s,d.vz*=s;let r=Math.hypot(d.vx,d.vy,d.vz),a=e?B_:k_,o=d.batas=d.turbo?O_:Math.max(a,d.batas-22*i);if(r>o){let l=o/r;d.vx*=l,d.vy*=l,d.vz*=l}return!0}var xu=new ee;ke.add(xu);var aa=Array.from({length:8},()=>{let i=new Zt(new Fr(.72,1,40,1,0,2.5),new Le({color:"#dffbff",transparent:!0,side:Ne,blending:yn,depthWrite:!1}));return i.visible=!1,xu.add(i),{m:i,umur:9,putar:0,besar:1}}),uu=Array.from({length:60},()=>{let i=new Fn(new Tn({map:cs,color:"#ffb05a",blending:yn,depthWrite:!1,transparent:!0}));return i.visible=!1,xu.add(i),{s:i,v:Z(),umur:9}}),tf=0,H_=0;function bf(i,t,e){for(let n=0;n<(e>.6?3:2);n++){let s=aa[tf++%aa.length];s.umur=-n*.045,s.putar=Math.random()*Math.PI*2,s.besar=3.2+e*4+Math.random()*1.5,s.m.position.copy(i).add(Z(Math.random()-.5,Math.random()-.5,Math.random()-.5)),s.m.material.color.set(t?"#ffe08a":n%2?"#9fe8ff":"#ffffff")}if(e>1)for(let n of[.8,2.37]){let s=aa[tf++%aa.length];s.umur=0,s.putar=n,s.besar=9,s.m.position.copy(i),s.m.material.color.set("#ffffff")}for(let n=0;n<14;n++){let s=uu[H_++%uu.length];s.umur=0,s.s.position.copy(i),s.s.visible=!0,s.v.set(Math.random()-.5,Math.random()-.2,Math.random()-.5).normalize().multiplyScalar(10+Math.random()*18)}}var V_=Array.from({length:14},()=>{let i=document.createElement("div");return i.className="angka",ae("hud").appendChild(i),{d:i,p:Z(),umur:9}});function G_(i,t){if(tt.keadaan!=="main"||tt.tamat||d.mati>0||d.kebal>0||d.genggam)return;d.hp-=jc(i),xl+=jc(i),d.sejakSakit=0;let e=Z(d.x-t.x,0,d.z-t.z);e.lengthSq()<.001&&e.set(1,0,0),e.setLength(20),d.vx=e.x,d.vz=e.z,d.vy=Math.max(d.vy,9),d.terbang=!0,d.kebal=1.1,d.merah=1,le?.kena(),tt.goyang=Math.max(tt.goyang,.8),Vn(),d.hp<=0&&Sf()}function Sf(){d.genggam?.lepaskan(),d.genggam=null,d.turbo=!1,d.hp=0,d.mati=2.6,Vn(),tt.gugur++,tt.combo=0,d.terbang=!0,d.jenis=3,d.salto=Fi[3].lama,le?.gugur(),tt.gugur>=3&&j_()}function W_(){let i=e=>Math.min(999,...ni().map(n=>n.tengah().distanceTo(e))),t=al.filter(e=>e.y>18&&Math.hypot(e.x,e.z)<95&&i(e)>32).sort((e,n)=>Math.hypot(e.x-d.x,e.z-d.z)-Math.hypot(n.x-d.x,n.z-d.z))[0]??Jt;Vn(),Object.assign(d,{x:t.x,y:t.y+.1,z:t.z,vx:0,vy:0,vz:0,terbang:!1,naik:null,salto:0,hp:100,kebal:2.5,mati:0,genggam:null,gas:1,turbo:!1})}function _u(){if(!d.genggam||(d.tarikan++,le?.mental(),tt.goyang=Math.max(tt.goyang,.25),d.tarikan<8))return;let i=d.genggam,t=i.belakangNya();i.lepaskan(),d.genggam=null,d.vx=-t.x*10,d.vz=-t.z*10,d.vy=17,d.terbang=!0,d.kebal=1.6,d.jenis=0,d.salto=Fi[0].lama,lu++,bf(Z(d.x,d.y+1,d.z),!1,.5),le?.tebas(.5,!1)}function gl(i,t,e){let n=t.bagian==="kepala",s=i.S.sk,r=Z(e.x*.4,11+Math.random()*5,e.z*.4);n?Ge.lempar(i.kepala,i.atas,Z(0,.85,0),.7*s,r):Ge.lempar(i.kepala,i.kepala,Z(0,.45,.1),.95*s,r),i.penggal(t.bagian),Ge.muncrat(t.p,Z(e.x*.3,8,e.z*.3),70,15,.1*s),Ge.layarKena(1),le?.putus(),le?.jerit(1)}function Ef(){if(d.mati>0||d.jedaTebas>0||d.genggam)return;let i=Z(d.x,d.y+.85,d.z),t=Z(d.vx,d.vy,d.vz);for(let e of ni()){if(Math.hypot(e.S.x-d.x,e.S.z-d.z)>e.S.T)continue;let n=e.belakangNya(),s=Qt.some(l=>l.titik?.rks?.r===e&&l.titik.rks.i===0),r=t.length(),a=-1,o=1e9;if(e.bola.forEach((l,c)=>{let h=c<=1;if(s&&!h||!e.bolehKena(l))return;let u=i.clone().sub(l.p),p=u.length();if(p>l.r+(h?1.7:.65)||!h&&t.dot(u)/Math.max(p,.001)>=6)return;let m=p/l.r-(h?.35:0);m<o&&(o=m,a=c)}),a>=0){let l=e.bola[a],c=i.clone().sub(l.p),h=c.length(),u=h>.001?c.divideScalar(h):Z(0,1,0),p=t.dot(u),m=zd(r,l.bagian,e.S.luka,e.S.rayap);if(m.jenis==="mental"){d.x=l.p.x+u.x*(l.r+.75),d.z=l.p.z+u.z*(l.r+.75),p<0&&(d.vx-=u.x*p,d.vy-=u.y*p,d.vz-=u.z*p),r>5&&(le?.mental(),d.jedaTebas=.12);return}let _=l.p.clone().addScaledVector(u,l.r*.8),y=Math.min(1,r/36),g=m.jenis==="maut",f=m.jenis==="potong"?e.potongan(l):null;if(m.jenis==="potong"&&!f&&(m.jenis="gores"),f){let E=l.bagian==="badan";Ge.lempar(f.o,f.o,f.pusat,f.r*e.S.sk,E?Z(t.x*.15,4,t.z*.15):Z(t.x*.35,8+Math.random()*6,t.z*.35)),Ge.muncrat(_,Z(t.x*.2,6,t.z*.2),E?80:40,13,.09*e.S.sk),Ge.layarKena(E?1:.5),le?.putus(),le?.jerit(E?1:.6),tt.lambat=.35,tt.lamaLambat=E?.6:.25,!e.S.rayap&&l.bagian!=="lengan"&&Oi.peristiwa("injak",Z(e.S.x,.2,e.S.z),e.S.sk)}if(e.kena(l,m),bf(_,g,g?1.3:y*.7),tt.henti=g?.13:.05,tt.goyang=Math.max(tt.goyang,g?.9:.3),d.jedaTebas=.25,g?(tt.combo=Hd(tt.combo,tt.waktu-tt.tebasLalu),tt.tebasLalu=tt.waktu,tt.comboMaks=Math.max(tt.comboMaks,tt.combo),tt.tumbang++,le?.tingkat(tt.tumbang<6?0:tt.tumbang<15?1:2),e.S.bersih&&tt.bersih++,gl(e,l,t),le?.tebas(1,!0),tt.lambat=.22,tt.lamaLambat=.85,d.hp=Math.min(100,d.hp+20)):(le?.tebas(y*.7,!1),Ge.muncrat(_,u.clone().multiplyScalar(9),m.jenis==="gores"?8:26,9,.07*e.S.sk),m.jenis==="luka"&&le?.jerit(.45),m.jenis==="gores"&&le?.gores()),g||f)d.vx*=.8,d.vz*=.8,d.vy=Math.max(d.vy*.5,8);else{let E=t.clone();p<0&&E.addScaledVector(u,-1.7*p),E.multiplyScalar(.5).addScaledVector(u,8),d.vx=E.x,d.vz=E.z,d.vy=Math.max(E.y,7),d.x=l.p.x+u.x*(l.r+.9),d.z=l.p.z+u.z*(l.r+.9)}d.terbang=!0,Qt.forEach((E,S)=>{E.titik?.rks&&sr(S,!0)}),tt.jedaKaitRks=.55,d.jenis=ou(),d.salto=Fi[d.jenis].lama*.85;return}}}function X_(i){let t=d.tempel;if(d.genggam){let f=d.genggam,E=f.tangan(f.S.sisi);d.x=E.x,d.y=E.y-.7,d.z=E.z,d.vx=d.vy=d.vz=0,d.terbang=!0,d.hadap=f.S.arah+Math.PI,d.t+=i,d.udara=1,d.lamaGenggam+=i,!f.S.hidup||f.S.mode!=="genggam"?d.genggam=null:d.lamaGenggam>3.6&&(d.merah=1,le?.kena(),Ge.muncrat(Z(d.x,d.y+1,d.z),Z(0,5,0),50,10,.16),Ge.layarKena(1.6),le?.putus(),Sf());return}let e=d.mati<=0,n=e?(be.has("KeyW")||be.has("ArrowUp")?1:0)-(be.has("KeyS")||be.has("ArrowDown")?1:0):0,s=e?(be.has("KeyD")||be.has("ArrowRight")?1:0)-(be.has("KeyA")||be.has("ArrowLeft")?1:0):0,r=n!==0||s!==0,a=be.has("ShiftLeft")||be.has("ShiftRight"),o=a?T_:E_;Qt.forEach((f,E)=>{let S=f.titik?.rks;if(!S)return;if(!S.r.S.hidup){f.titik=null,f.cari=.3;return}let b=S.r.bola[S.i];f.titik.x=b.p.x+S.off.x,f.titik.y=b.p.y+S.off.y,f.titik.z=b.p.z+S.off.z}),Qt.forEach((f,E)=>{f.tahan&&!f.titik&&(f.cari-=i)<=0&&fs(E)});let l=Qt.some(f=>f.titik);l&&(d.naik=null),l&&!d.terbang&&(d.terbang=!0,d.vy=Math.max(d.vy,7));let c=e&&be.has("Space");d.tahanSpasi=c?d.tahanSpasi+i:0;let h=d.terbang||d.y>zi(d.x,d.z,d.y)+.5,u=d.turbo;if(d.turbo=h&&Hi&&(d.terbang||d.tahanSpasi>.22)&&kd(c,d.turbo,d.gas),d.gas=Fd(d.gas,d.turbo,!h||d.tempel,i),d.turbo&&!u){t&&Vn(),d.terbang=!0,d.naik=null,d.vault=d.gulung=0;let f=9;d.vx+=de.x*f,d.vz+=de.z*f,d.vy+=de.y*f+3,d.sentak=1,sn?.lewat(1),tt.goyang=Math.max(tt.goyang,.3)}let p=r?Re+Math.atan2(-s,n):Re,m=d.x,_=d.z;if(d.tempel=!1,d.terbang){z_(i)&&!l&&r&&(d.vx+=Math.sin(p)*10*i,d.vz+=Math.cos(p)*10*i);let E=d.x+d.vx*i,S=d.z+d.vz*i;if(d.x=E,d.z=S,tu(d),Math.abs(d.x-E)>1e-4||Math.abs(d.z-S)>1e-4){let b=d.x-E,A=d.z-S,w=Math.hypot(b,A),T=(d.vx*b+d.vz*A)/w;T<0&&(d.vx-=b/w*T,d.vz-=A/w*T),l&&!d.tempel&&(d.vy=Math.max(d.vy,4))}!d.tempel&&Math.hypot(d.vx,d.vz)>1&&(d.hadap=la(d.hadap,Math.atan2(d.vx,d.vz),i*10))}else if(d.gulung>0){let f=d.lajuGulung*(.35+.65*d.gulung/au);d.x+=Math.sin(d.hadap)*f*i,d.z+=Math.cos(d.hadap)*f*i,tu(d)}else d.hadap=la(d.hadap,p,i*(r?14:8)),r&&(d.x+=Math.sin(p)*o*i,d.z+=Math.cos(p)*o*i,tu(d),d.jarak+=Math.hypot(d.x-m,d.z-_)/ff*.95);d.lari+=((r&&a&&!d.terbang?1:0)-d.lari)*Math.min(1,i*9),d.jalan+=((r&&!a&&!d.terbang?1:0)-d.jalan)*Math.min(1,i*9);let y=zi(d.x,d.z,d.y,d.terbang&&!l?.9:.45);if(!d.terbang&&d.y<=y+.02&&d.vy<=0&&e&&be.has("Space")&&(d.vy=w_,d.gulung=0,sn?.lompat()),d.terbang||(d.vy-=A_*i),d.y+=d.vy*i,d.y<=y&&d.vy<=0){d.vy<-4&&d.udara>.4&&sn?.jatuh(-d.vy),d.vy<-6&&(d.tekuk=Math.min(1,-d.vy/18)),d.vy<-9&&(d.debu=Math.min(1,-d.vy/24));let f=Math.hypot(d.vx,d.vz);!l&&d.vy<-11&&(f>5||d.vy<-18)&&Math.abs(zi(d.x+Math.sin(d.hadap)*4,d.z+Math.cos(d.hadap)*4,d.y+.5)-y)<.5&&(d.gulung=au,d.lajuGulung=Math.max(4,Math.min(8,f)),d.tekuk=0),d.y=y,d.vy=0,l||(d.salto=0,d.vault=0,d.terbang=!1,d.naik=null,d.vx=d.vz=0)}d.udara+=((d.y>y+.08?1:0)-d.udara)*Math.min(1,i*14),d.tekuk*=Math.exp(-i*10),d.t+=i,d.salto=Math.max(0,d.salto-i),d.spiral=d.terbang&&!d.tempel?Math.max(0,d.spiral-i):0,d.gulung=Math.max(0,d.gulung-i),d.vault=Math.max(0,d.vault-i),d.sentak*=Math.exp(-i*6),d.kebal=Math.max(0,d.kebal-i),d.jedaTebas=Math.max(0,d.jedaTebas-i),tt.jedaKaitRks=Math.max(0,tt.jedaKaitRks-i),Ef()}var bi=Z(),Tf=Z(),Oi={pemain:bi,lajuPemain:Tf,hidupPemain:!0,bisaTangkap:!0,kena:(i,t)=>G_(i,t),tangkap:i=>{if(d.kebal>0||d.mati>0||d.genggam||tt.tamat){i.lepaskan();return}Vn(),d.genggam=i,d.turbo=!1,d.tarikan=0,d.lamaGenggam=0,d.salto=d.gulung=d.vault=0,d.naik=null,tt.goyang=.8,le?.kena()},peristiwa:(i,t,e=1)=>{let n=t.distanceTo(bi),s=Math.max(0,1-n/110)**1.5;i==="langkah"?(le?.langkah(s*e*.7),tt.goyang=Math.max(tt.goyang,Math.max(0,1-n/45)*.22*e)):i==="siap"?le?.siap(s):i==="ayun"?sn?.lewat(s*.8):i==="injak"?(le?.ledak(s),tt.goyang=Math.max(tt.goyang,s*.9),_l(t,1.6,20)):i==="tumbang"&&(le?.gemuruh(),tt.goyang=Math.max(tt.goyang,s*1.4),_l(t,2.4,30))}};function q_(i=0){let t=xe.filter(o=>!o.S.aktif);if(!t.length)return;let e=t.find(o=>tt.muncul<2&&o.no===tt.muncul)??t[Math.floor(Math.random()*t.length)],n=i||Od(Math.random(),Math.random(),tt.muncul),s=tt.muncul<2?.5:Math.PI,r=0,a=0;for(let o=0;o<20;o++){let l=Re+(Math.random()*2-1)*(o<10?s:Math.PI),c=95+Math.random()*30;if(r=d.x+Math.sin(l)*c,a=d.z+Math.cos(l)*c,Math.hypot(r,a)<vn-15)break;o===19&&(r=-d.x*.4,a=-d.z*.4)}e.muncul(r,a,n),tt.muncul++,tt.jedaMuncul=2.5,n>40&&(le?.terompet(),le?.raung(1))}function Y_(i){tt.tamat||(tt.jedaMuncul-=i,tt.jedaMuncul<=0&&ni().length<Bd(tt.tumbang)&&q_())}function j_(){tt.tamat||(tt.tamat=performance.now(),tt.lambat=.3,tt.lamaLambat=1.8,Vn(),le?.kalah())}var hu=Array.from({length:40},()=>{let i=new Zt(new Bn(1,0),new Le({color:"#cbb89c",transparent:!0,depthWrite:!1}));return i.visible=!1,ke.add(i),{m:i,v:Z(),umur:9,kuat:0,lama:.6}}),iu=Array.from({length:90},()=>{let i=new Fn(new Tn({map:cs,color:"#f4fbff",transparent:!0,depthWrite:!1}));return i.visible=!1,ke.add(i),{s:i,v:Z(),umur:9}}),$_=0;function _l(i,t,e=18){for(let n=0;n<e;n++){let s=hu[n%hu.length],r=n/e*Math.PI*2+Math.random()*.3,a=(2+Math.random()*2.5)*(.5+t)*(t>1?4:1);s.v.set(Math.cos(r)*a,.5+Math.random()*1.2*(t>1?6:1),Math.sin(r)*a),s.m.position.copy(i),s.umur=0,s.kuat=t,s.lama=t>1?2.4:.6}}var nr=Td(),Cn=new ee,Mi=new ee,yu=new ee;Cn.add(Mi);Mi.add(yu);yu.add(nr.root);var vu=.75;Mi.position.y=vu;yu.position.y=-vu;Cn.scale.setScalar(ff);ke.add(Cn);var Mu=new Zt(new kn(.4,24),new Le({color:"#1a1420",transparent:!0,opacity:.35,depthWrite:!1}));Mu.rotation.x=-Math.PI/2;ke.add(Mu);var ef=i=>{let t=new ee;nr.kepalan(i).add(t);let e=new Zt(new we(.03,.03,.24,8),new Ze({color:"#1d1a24"}));e.position.y=.02,t.add(e);let n=new Zt(new un(.2,.035,.07),new Ze({color:"#d6a640"}));n.position.y=.15,t.add(n);let s=new Zt(new un(.03,1.05,.085),new Le({color:"#e9fbff"}));s.position.y=.7,t.add(s);let r=new Zt(new Ye(.06,.16,4),new Le({color:"#e9fbff"}));r.scale.z=.5,r.position.y=1.3,t.add(r);let a=new Zt(new un(.09,1.15,.16),new Le({color:"#6fe0ff",transparent:!0,opacity:.28,blending:yn,depthWrite:!1}));return a.position.y=.72,t.add(a),t},nf=[ef(0),ef(1)],ir=14,sf=()=>{let i=new Float32Array(ir*2*3),t=new Float32Array(ir*2),e=new Me;e.setAttribute("position",new Te(i,3)),e.setAttribute("alfa",new Te(t,1));{let r=[];for(let a=0;a<ir-1;a++){let o=a*2;r.push(o,o+1,o+2,o+1,o+3,o+2)}e.setIndex(r)}let n=new Zt(e,new ze({transparent:!0,depthWrite:!1,blending:yn,side:Ne,vertexShader:"attribute float alfa; varying float vA; void main(){ vA = alfa; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform float kuat; varying float vA; void main(){ gl_FragColor = vec4(0.55,0.92,1.0, vA * kuat); }",uniforms:{kuat:{value:0}}}));return n.frustumCulled=!1,ke.add(n),{jejakPos:i,jejakA:t,jejakGeo:e,jejak:n,riwayat:[]}},Z_=[sf(),sf()],K_=[0,1].map(()=>{let i=new Zt(new we(.035,.035,1,5),new Le({color:"#23232e"}));return i.visible=!1,i.frustumCulled=!1,ke.add(i),i}),rf=[0,1].map(()=>{let i=new Zt(new Bn(.22,0),new Le({color:"#ffd24a"}));return i.visible=!1,ke.add(i),i}),dn={ayun:0,dua:0,jatuh:0,manjat:0,cepat:0,miring:0,condong:0,hadap:0,guling:0},Rn={w:0,kaki:[Z(),Z()],tangan:[Z(),Z()],tunduk:0,kayuh:0,turun:0},vi=(i,t,e,n=8)=>dn[i]+=(t-dn[i])*Math.min(1,e*n),hl=ti,su=0;function hs(i){Cn.position.set(d.x,d.y,d.z),Cn.rotation.order="YXZ",Cn.rotation.y=d.hadap;let t=Math.hypot(d.vx,d.vy,d.vz),e=Math.hypot(d.vx,d.vz),n=d.y-zi(d.x,d.z,d.y),s=Qt.filter(T=>T.titik),r=d.terbang&&!s.length&&d.salto<=0&&d.vault<=0;vi("ayun",s.length===1&&!d.tempel?1:0,i),vi("dua",s.length===2&&!d.tempel?1:0,i),vi("manjat",d.tempel?1:0,i,12),vi("jatuh",r&&d.vy<-7&&n>6?1:0,i,6);let a=s.length===1&&!d.tempel,o=s.length===2&&!d.tempel,l=d.salto>0?Fi[d.jenis]:null;su=!d.terbang&&!s.length&&d.gulung<=0&&d.jalan<.05&&d.lari<.05&&d.udara<.05?su+i:0;let h=su>.8?Ad[0]:null;vi("cepat",d.terbang?Math.min(1,Math.max(0,(t-10)/16)):h?.3:0,i,d.terbang?4:2);let u=l?l.pose:a?Qr[d.ragam]:o?ta[d.ragam]:h,p=!l&&a&&!!Qt[1].titik;if(u){let T=Rn.w<.05?1:Math.min(1,i*(l?18:9));for(let L=0;L<2;L++){let M=p?1-L:L,x=p?-1:1;Rn.kaki[L].lerp(Z(u.kaki[M][0]*x,u.kaki[M][1],u.kaki[M][2]),T),Rn.tangan[L].lerp(Z(u.tangan[M][0]*x,u.tangan[M][1],u.tangan[M][2]),T)}Rn.tunduk+=((u.tunduk??0)-Rn.tunduk)*T,Rn.kayuh+=((u.kayuh??0)-Rn.kayuh)*T,Rn.turun+=((u.turun??0)-Rn.turun)*T}Rn.w+=((u?1:0)-Rn.w)*Math.min(1,i*(l?16:8)),vi("condong",l?l.condong??0:u?.condong??0,i),vi("hadap",(l?0:u?.hadap??0)*(p?-1:1),i),vi("guling",(l?0:u?.miring??0)*(p?-1:1),i);let m=0;if(s.length===1&&!d.tempel){let T=s[0].titik,L=T.x-d.x,M=T.z-d.z,x=Math.hypot(L,T.y-d.y,M)||1;m=-Math.max(-.7,Math.min(.7,(L*Math.cos(d.hadap)-M*Math.sin(d.hadap))/x*1.3))}vi("miring",m,i,6);let _=d.tempel?0:d.terbang?Math.max(-.4,Math.min(1.1,e/30-d.vy/45))+dn.dua*.45+dn.jatuh*.7+dn.condong:0;Cn.rotation.x+=(_-Cn.rotation.x)*Math.min(1,i*8),Cn.rotation.z=dn.miring;let y=T=>T*T*(3-2*T),g=T=>Math.min(1,Math.sin(Math.PI*T)*1.8),f=l?1-d.salto/l.lama:0,E=d.gulung>0?1-d.gulung/au:0,S=d.vault>0?1-d.vault/_f:0,b=Math.PI*2*y(f);Mi.rotation.set(E?Math.PI*2*y(E):b*(l?.x??0),b*(l?.y??0),b*(l?.z??0));let A=(o?ta:Qr)[d.ragam]?.putar;A&&d.spiral>0&&!f&&!E&&(Mi.rotation[A.sumbu]+=Math.PI*2*A.kali*y(1-d.spiral/xf)),Mi.rotation.y+=dn.hadap,Mi.rotation.z+=dn.guling;let w=Math.sin(Math.PI*S);return Mi.rotation.z-=w*.65,Mi.position.y=vu-(E?Math.sin(Math.PI*E)*.12:0),Qt.forEach(T=>{T.bobot+=((T.titik?1:0)-T.bobot)*Math.min(1,i*(T.titik?22:9)),T.titik&&(T.umur+=i,T.arah=T.titik)}),Cn.updateMatrixWorld(!0),nr.gerak({dt:Math.min(.05,i),lantaiY:d.udara<.5?d.y:void 0,jarak:d.jarak,jalan:d.jalan,lari:d.lari,udara:d.udara,naik:d.vy,tekuk:d.tekuk,t:d.t,ayun:dn.ayun,dua:dn.dua,jatuh:dn.jatuh,manjat:dn.manjat,cepat:dn.cepat,ekstra:Rn,sentak:d.sentak*(d.terbang?1:0),panjat:d.y,vault:w,gulung:E?g(E):0,bidik:Qt.map(T=>T.bobot>.01?{ke:Z(T.arah.x,T.arah.y,T.arah.z),w:T.bobot}:null)}),nf.forEach((T,L)=>{let M=nr.kepalan(L).position.clone().sub(Z(L?-.25:.25,1.28,0));M.lengthSq()>1e-4&&T.quaternion.setFromUnitVectors(Z(0,1,0),M.normalize())}),Cn.updateMatrixWorld(!0),Cn.visible=!(d.kebal>0&&d.mati<=0&&Math.floor(d.t*14)%2===0&&d.kebal<2.6&&d.kebal>.9),Z_.forEach(({jejakPos:T,jejakA:L,jejakGeo:M,jejak:x,riwayat:R},N)=>{let B=nf[N];R.unshift([B.localToWorld(Z(0,.25,0)),B.localToWorld(Z(0,1.35,0))]),R.length>ir&&R.pop(),R.forEach(([H,Y],X)=>{T.set([H.x,H.y,H.z,Y.x,Y.y,Y.z],X*6),L[X*2]=0,L[X*2+1]=1-X/ir});for(let H=R.length;H<ir;H++)T.copyWithin(H*6,(R.length-1)*6,R.length*6),L[H*2]=L[H*2+1]=0;M.attributes.position.needsUpdate=!0,M.attributes.alfa.needsUpdate=!0,x.material.uniforms.kuat.value+=((d.salto>0||t>18?.9:0)-x.material.uniforms.kuat.value)*Math.min(1,i*10)}),d.debu>0&&(_l(Z(d.x,d.y+.15,d.z),d.debu),d.debu=0),Mu.position.set(d.x,zi(d.x,d.z,d.y)+.07,d.z),Qt.forEach((T,L)=>{let M=K_[L];if(M.visible=!!T.titik,!T.titik)return;let x=nr.tanganDunia(L),R=Math.min(1,T.umur/.1),N=x.clone().lerp(Z(T.titik.x,T.titik.y,T.titik.z),R),B=N.clone().sub(x);M.position.copy(x).addScaledVector(B,.5),M.scale.set(1,B.length(),1),M.quaternion.setFromUnitVectors(Z(0,1,0),B.normalize()),rf[L].position.copy(N),M.material.color.set(T.titik.rks?"#ff9a3a":"#23232e")}),rf.forEach((T,L)=>T.visible=!!Qt[L].titik),t}var Bi=Z();function bu(i,t){let e=tt.kunci?Sl():null;if(e){let o=e.bola[0].p.clone().sub(Bi);Re=la(Re,Math.atan2(o.x,o.z),i*4),Fe+=(Math.max(-.9,Math.min(1.2,-Math.asin(o.y/(o.length()||1))+.18))-Fe)*Math.min(1,i*4)}Bi.set(d.x,d.y+2.4,d.z);let n=Z(-Math.sin(Re)*Math.cos(Fe),Math.sin(Fe),-Math.cos(Re)*Math.cos(Fe));hl+=(ti+Math.min(4,t*.1)-hl)*Math.min(1,i*6);let s=fu(Bi,n,hl+.6,.2),r=s?Math.max(1.6,Math.hypot(s.x-Bi.x,s.y-Bi.y,s.z-Bi.z)-.6):hl;Yt.position.copy(Bi).addScaledVector(n,r),Yt.position.y=Math.max(Yt.position.y,zi(Yt.position.x,Yt.position.z,d.y+2)+.5),Yt.lookAt(Yt.position.clone().sub(n)),Yt.rotateZ(dn.miring*.16),tt.goyang>.01&&(Yt.position.add(Z(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(tt.goyang*.9)),Yt.rotateZ((Math.random()-.5)*tt.goyang*.03));let a=64+Math.min(24,Math.max(0,t-8)*.9)+d.sentak*7+(d.turbo?10:0);Yt.fov+=(a-Yt.fov)*Math.min(1,i*5),Yt.updateProjectionMatrix(),Yt.updateMatrixWorld(),de.copy(n).negate(),ei.copy(Bi),Hi=!0}var Sl=()=>ni().sort((i,t)=>i.tengah().distanceTo(bi)-t.tengah().distanceTo(bi))[0]??null;function wf(i){let t=xe[0],e=t.S.T/15*19,n=t.S.arah+.55+Math.sin(i*.15)*.25,s=t.tengah();Yt.position.set(t.S.x+Math.sin(n)*e,3.5,t.S.z+Math.cos(n)*e),Yt.fov=58,Yt.updateProjectionMatrix(),Yt.lookAt(s.x-Math.cos(n)*e*.37,s.y+1,s.z+Math.sin(n)*e*.37),Yt.updateMatrixWorld()}var J_=ae("peta"),Ae=J_.getContext("2d"),af=0,of=0,dl=0,lf=5,Q_=Array.from({length:5},()=>{let i=document.createElement("div");return i.className="panah",i.innerHTML="<i></i><b></b>",ae("hud").appendChild(i),i});function ty(){let t=75/(vn+5);Ae.setTransform(1,0,0,1,0,0),Ae.clearRect(0,0,150,150),Ae.translate(150/2,150/2),Ae.fillStyle="#1d2a14cc",Ae.beginPath(),Ae.arc(0,0,150/2-1,0,7),Ae.fill(),Ae.rotate(Re-Math.PI),Ae.fillStyle="#6f8f4488",ki.forEach(e=>Ae.fillRect(e.x*t-1,e.z*t-1,2,2)),ni().forEach(e=>{Ae.fillStyle="#ff4a2a",Ae.beginPath(),Ae.arc(e.S.x*t,e.S.z*t,4.2,0,7),Ae.fill()}),Ae.save(),Ae.translate(d.x*t,d.z*t),Ae.rotate(-Re),Ae.fillStyle="#fff",Ae.beginPath(),Ae.moveTo(0,6),Ae.lineTo(4,-4),Ae.lineTo(-4,-4),Ae.fill(),Ae.restore()}function Su(i){ae("judulGel").textContent=String(tt.tumbang),ae("nyawa").innerHTML=Array.from({length:3},(a,o)=>`<i class="${o<3-tt.gugur?"":"habis"}"></i>`).join(""),ae("hpPemain").style.width=Math.max(0,d.hp).toFixed(1)+"%",ae("barPemain").classList.toggle("kritis",d.hp<35);let t=Math.hypot(d.vx,d.vy,d.vz);ae("laju").style.width=Math.min(100,t/60*100)+"%",ae("barLaju").classList.toggle("maut",t>=16),ae("gas").style.width=d.gas*100+"%",ae("barGas").className=d.turbo?"nyala":d.gas<.25?"kosong":"";let e=tt.combo>1&&tt.waktu-tt.tebasLalu<9;if(ae("combo").style.opacity=e?"1":"0",e&&(ae("comboN").textContent="x"+tt.combo,ae("comboSisa").style.width=(1-(tt.waktu-tt.tebasLalu)/9)*100+"%"),ae("merah").style.opacity=String(Math.min(.85,d.merah*.7+(d.hp<35||d.genggam?.3+Math.sin(d.t*8)*.12:0))),ae("mati").style.opacity=d.mati>0?String(Math.min(1,(2.6-d.mati)*1.5)):"0",ae("genggam").style.display=d.genggam?"block":"none",d.genggam&&(ae("tarikan").style.width=d.tarikan/8*100+"%",ae("sisaG").style.width=(1-d.lamaGenggam/3.6)*100+"%",(dl-=i)<=0&&(dl=.5,le?.detak())),(af-=i)<=0){af=.08;let a=yf(),o=a?null:cu(0)||cu(1);ae("bidik").className=a?a.rks.i<=1?"leher":"rks":o?"siap":""}let n=Sl(),s=n?n.tengah().distanceTo(bi):999;!d.genggam&&n&&s<n.S.T*.95&&(dl-=i)<=0&&(dl=.45+s/45,le?.detak()),n&&!tt.tamat&&(lf-=i)<=0&&(lf=4+Math.random()*6,le?.geram(Math.max(.12,1-s/90))),(of-=i)<=0&&(of=.06,ty());let r=ni();Q_.forEach((a,o)=>{let l=r[o];if(!l){a.style.opacity="0";return}let c=l.bola[1].p.clone().add(Z(0,2.5*l.S.sk,0)),h=Math.round(l.tengah().distanceTo(bi)),u=c.project(Yt),p=u.z<1&&Math.abs(u.x)<.93&&Math.abs(u.y)<.9,m=u.x,_=u.y,y=-Math.PI/2;p||(u.z>1&&(m=-m,_=-_),y=Math.atan2(_,m),m=Math.cos(y)*.88,_=Math.sin(y)*.8),a.style.opacity=p&&h<l.S.T*1.6?"0":"1",a.style.left=(m*.5+.5)*innerWidth+"px",a.style.top=(-_*.5+.5)*innerHeight+"px",a.firstChild.style.transform=`rotate(${-y}rad)`}),V_.forEach(a=>{if(a.umur>1.1){a.d.style.opacity="0";return}a.umur+=i;let o=a.p.clone().add(Z(0,a.umur*3,0)).project(Yt);if(o.z>1){a.d.style.opacity="0";return}a.d.style.left=(o.x*.5+.5)*innerWidth+"px",a.d.style.top=(-o.y*.5+.5)*innerHeight+"px",a.d.style.opacity=String(Math.min(1,(1.1-a.umur)*3)),a.d.style.transform=`translate(-50%,-50%) scale(${1+Math.max(0,.25-a.umur)*3})`})}function yl(i){if(aa.forEach(t=>{if(t.umur>.3){t.m.visible=!1;return}if(t.umur+=i,t.umur<0)return;let e=t.umur/.3;t.m.visible=!0,t.m.lookAt(Yt.position),t.m.rotateZ(t.putar+e*1.2),t.m.scale.setScalar(t.besar*(.7+e*.6)),t.m.material.opacity=1-e*e}),uu.forEach(t=>{if(t.umur>.55){t.s.visible=!1;return}t.umur+=i,t.s.position.addScaledVector(t.v,i),t.v.multiplyScalar(Math.exp(-i*4)),t.v.y-=12*i,t.s.scale.setScalar(.9*(1-t.umur/.55)+.1),t.s.material.opacity=1-t.umur/.55}),hu.forEach(t=>{t.umur+=i,t.m.visible=t.umur<t.lama,t.m.visible&&(t.m.position.addScaledVector(t.v,i),t.v.multiplyScalar(Math.exp(-i*3)),t.m.scale.setScalar((.1+t.umur*.45)*(.6+t.kuat)*(t.kuat>1?3:1)),t.m.material.opacity=(t.kuat>1?.4:.75)*(1-t.umur/t.lama))}),d.turbo&&i>0)for(let t=0;t<2;t++){let e=iu[$_++%iu.length];e.umur=0,e.s.position.copy(nr.pantatDunia()).add(Z((Math.random()-.5)*.3,(Math.random()-.5)*.3,(Math.random()-.5)*.3)).addScaledVector(Z(d.vx,d.vy,d.vz),-i*t*.5),e.v.set(d.vx,d.vy,d.vz).multiplyScalar(.12).addScaledVector(de,-7)}iu.forEach(t=>{if(t.umur+=i,t.s.visible=t.umur<.75,!t.s.visible)return;let e=t.umur/.75;t.s.position.addScaledVector(t.v,i),t.v.multiplyScalar(Math.exp(-i*3)),t.s.scale.setScalar(.5+e*2.6),t.s.material.opacity=.55*(1-e)*(1-e)}),i>0&&xe.forEach(t=>{if(!t.S.aktif)return;let e=t.S.sk;if(t.S.mode==="mati"){let n=t.S.tw;if(n<3.6){let s=t.semburan(),r=(1-n/3.9)*(.35+.65*Math.max(0,Math.sin(n*11))),a=Math.floor(r*i*170+Math.random());a&&Ge.muncrat(s.p,s.arah.multiplyScalar(5+11*r*Math.sqrt(e)),a,3.5,.085*e),n>2.4&&Math.random()<i*5&&Ge.genang(s.p.x+(Math.random()-.5)*4,s.p.z+(Math.random()-.5)*4,e*(.7+Math.random()))}n>3&&Math.random()<i*14&&Ge.uapkan(t.bola[2+Math.floor(Math.random()*10)].p,e*1.2)}t.tunggul().forEach(n=>{Math.random()<i*40&&Ge.muncrat(n,Z(0,-2,0),1,6,.08*e)})}),Ge.perbarui(i,i,(t,e)=>{let n=Math.max(0,1-t.distanceTo(bi)/90);le?.ledak(n*.35),le?.muncrat(),_l(Z(t.x,.3,t.z),1.1,8),tt.goyang=Math.max(tt.goyang,n*.12*e)})}var Af=Mn==="demo",sa=0;function Eu(i){if(sa+=i,d.genggam){sa>.22&&(sa=0,_u());return}if(d.mati>0)return;ei.set(d.x,d.y+2.4,d.z),Hi=!0;let t=Sl();if(!t){Vn();return}let e=t.bola[0].p,n=t.belakangNya(),s=ei.clone().sub(e),r=s.length(),a=!0,o=a&&r<60?e.clone():e.clone().addScaledVector(n,26).add(Z(0,9,0));de.copy(o).sub(ei).normalize(),Re=Math.atan2(de.x,de.z),Fe=.15,r>14&&d.terbang?be.add("Space"):be.delete("Space"),sa>1.4&&(sa=0,Vn()),Qt[0].tahan||fs(0),!a&&!Qt[1].tahan?fs(1):a&&Qt[1].tahan&&sr(1,!0)}function We(i){if(Af&&tt.keadaan==="main"&&Eu(i),bi.set(d.x,d.y+.9,d.z),Tf.set(d.vx,d.vy,d.vz),Oi.hidupPemain=d.mati<=0&&tt.keadaan==="main"&&!tt.tamat,Oi.bisaTangkap=!d.genggam&&d.kebal<=0,xe.forEach(t=>t.perbarui(i,Oi,xe)),tt.keadaan==="main"){Y_(i);for(let t=i;t>1e-6;t-=1/120)X_(Math.min(t,1/120));tt.tamat||(tt.waktu+=i),d.sejakSakit+=i,d.sejakSakit>4&&d.mati<=0&&(d.hp=Math.min(100,d.hp+7*i)),d.merah=Math.max(0,d.merah-i*1.4),d.mati>0&&(d.mati-=i,d.mati<=0&&!tt.tamat&&W_())}}var cf=performance.now(),vl=0,us=Math.min(devicePixelRatio,1.4),fl=1/60,uf=0;function ey(i){if(fl+=(i-fl)*.03,(uf+=i)<1.5)return;uf=0;let t=us;fl>1/42?us=Math.max(.6,us-.12):fl<1/57&&(us=Math.min(Math.min(devicePixelRatio,1.4),us+.05)),us!==t&&me.setPixelRatio(us)}function du(i){let t=Math.min(.05,(i-cf)/1e3);cf=i,ey(t),tt.goyang*=Math.exp(-t*5),tt.lamaLambat>0&&(tt.lamaLambat-=t,tt.lamaLambat<=0&&(tt.lambat=1));let e=t*tt.lambat;tt.henti>0&&(tt.henti-=t,e*=.06),tt.keadaan==="jeda"&&(e=0),tt.keadaan==="menu"?(vl+=t,We(t)):e>0&&We(e),pu.perbarui(t,i/1e3);let n=hs(Math.max(e,1e-4));tt.keadaan==="menu"?wf(vl):bu(t,tt.keadaan==="selesai"?0:n),yl(e),Ml(),(tt.keadaan==="main"||tt.keadaan==="jeda")&&Su(t),sn?.jalan(tt.keadaan==="main"&&(d.terbang||d.y>4)?n:0,Qt.some(s=>!!s.titik),d.turbo&&tt.keadaan==="main"),tt.tamat&&tt.keadaan==="main"&&performance.now()-tt.tamat>3600&&Tu(),me.render(ke,Yt),requestAnimationFrame(du)}function Ml(){let i=Z(d.x,d.y+.9,d.z);me.getDrawingBufferSize(yi.uRes.value),yi.uDalam.value=tt.keadaan==="main"?-i.clone().applyMatrix4(Yt.matrixWorldInverse).z:0,i.project(Yt),yi.uLayar.value.set((i.x+1)/2*yi.uRes.value.x,(i.y+1)/2*yi.uRes.value.y)}function Tu(){tt.keadaan="selesai",document.exitPointerLock?.();let i=0;try{i=Number(localStorage.getItem(Yc))||0}catch{}if(tt.tumbang>i){i=tt.tumbang;try{localStorage.setItem(Yc,String(i))}catch{}}ae("selesai").innerHTML=`<h1>${tt.tumbang}</h1><p>rekor ${i}</p>`,ae("selesai").style.display="flex",ae("hud").style.display="none"}function Gn(){Ge.bersih(),xe.forEach(i=>i.bubar()),tt.keadaan="main",Object.assign(d,{x:Jt.x,y:Jt.y+.1,z:Jt.z,vx:0,vy:0,vz:0,terbang:!1}),Re=0,Fe=.15,ae("hud").style.display="block",ae("buka").style.display="none",le?.musik(!0),le?.tingkat(0)}addEventListener("keydown",i=>{be.add(i.code),(i.code==="Space"||i.code.startsWith("Arrow")||i.code==="Tab")&&i.preventDefault(),i.code==="Space"&&!i.repeat&&tt.keadaan==="main"&&_u(),i.code==="KeyM"&&sn&&(eu=!eu,sn.utama.gain.value=eu?0:.8),i.code==="KeyF"&&!i.repeat&&tt.keadaan==="main"&&(tt.kunci=!tt.kunci),i.code==="KeyR"&&tt.keadaan==="selesai"&&location.reload();let t={KeyQ:0,KeyE:1}[i.code];t!==void 0&&!i.repeat&&tt.keadaan==="main"&&fs(t)});addEventListener("keyup",i=>{be.delete(i.code);let t={KeyQ:0,KeyE:1}[i.code];t!==void 0&&sr(t)});addEventListener("blur",()=>{be.clear(),Vn()});addEventListener("mousedown",i=>{tt.keadaan==="main"&&document.pointerLockElement===me.domElement&&(i.button===0||i.button===2)&&(i.preventDefault(),fs(i.button?1:0))});addEventListener("mouseup",i=>{(i.button===0||i.button===2)&&sr(i.button?1:0)});addEventListener("contextmenu",i=>i.preventDefault());addEventListener("mousemove",i=>{document.pointerLockElement===me.domElement&&(Math.abs(i.movementX)>250||Math.abs(i.movementY)>200||(Re-=i.movementX*.0026,Fe=Math.max(-.95,Math.min(1.25,Fe+i.movementY*.0022))))});addEventListener("wheel",i=>{ti=Math.max(3,Math.min(30,ti*(i.deltaY>0?1.15:.87)))});var El=()=>{if(tt.keadaan==="selesai"){location.reload();return}D_(),me.domElement.requestPointerLock()};ae("buka").addEventListener("click",El);ae("jeda").addEventListener("click",El);me.domElement.addEventListener("click",El);ae("selesai").addEventListener("click",El);document.addEventListener("pointerlockchange",()=>{let i=document.pointerLockElement===me.domElement;i&&tt.keadaan==="menu"?Gn():i&&tt.keadaan==="jeda"?(tt.keadaan="main",ae("jeda").style.display="none",le?.musik(!0)):!i&&tt.keadaan==="main"&&(tt.keadaan="jeda",ae("jeda").style.display="flex",be.clear(),Vn(),le?.musik(!1))});function ny(){Gn();let i=new Set,t=!1,e=9,n=0,s=0,r=0,a=0,o=[],l=[],c=new Set;for(;s<10800&&!tt.tamat;s++){Eu(1/60),We(1/60);let h=ni();if(n=Math.max(n,h.length),h.forEach(u=>{i.add(u.S.mode+(u.S.rayap?"*":"")),l.push(u.S.T),c.add(u.bentuk)}),l.length>5e3&&l.splice(0,l.length,Math.min(...l),Math.max(...l)),xe.forEach(u=>{u.S.aktif&&i.add(u.S.mode)}),![d.x,d.y,d.z,d.vx,d.vy,d.vz,...xe.flatMap(u=>u.S.aktif?u.bola[0].p.toArray():[])].every(Number.isFinite)){t=!0;break}if(e=Math.min(e,d.mati>0?9:d.y),tt.tumbang!==r&&(r=tt.tumbang,a=tt.waktu),tt.waktu-a>45&&s%300===0&&o.length<5){let u=Sl();u&&o.push(`t${tt.waktu.toFixed(0)} P ${d.x.toFixed(0)},${d.y.toFixed(0)},${d.z.toFixed(0)} v${Math.hypot(d.vx,d.vy,d.vz).toFixed(0)} R${u.no} ${u.S.x.toFixed(0)},${u.S.z.toFixed(0)} T${u.S.T.toFixed(0)} ${u.S.mode} jrk${u.bola[0].p.distanceTo(bi).toFixed(0)} k${Qt.map(p=>p.titik?p.titik.rks?"R"+p.titik.rks.i:p.titik.h?.bulat?"P":"D":"-").join("")} t${d.tempel}`)}}document.title=[`${tt.waktu.toFixed(0)} dtk`,`tumbang ${tt.tumbang}`,`muncul ${tt.muncul}`,`gugur ${tt.gugur}`,`barengan maks ${n}`,`tinggi ${Math.min(...l).toFixed(0)}-${Math.max(...l).toFixed(0)}`,`bentuk ${[...c].join(",")}`,`mode ${[...i].join(",")}`,`sakit ${xl}`,`NaN ${t?"ADA":"tidak"}`,...o].join(" | ")}function iy(){Gn();let i=[],t=d.x,e=d.z;tt.tumbang=99;for(let n=0;n<7200&&i.length<4;n++)Object.assign(d,{x:t,z:e,y:85,vy:0,vx:0,vz:0,hp:100}),We(1/60),ni().forEach(s=>{Math.hypot(s.S.x-t,s.S.z-e)<s.S.T*.6+6&&!i.some(r=>r.startsWith(s.no+":"))&&i.push(s.no+":"+tt.waktu.toFixed(0))});document.title=`sampai ${i.length}/4 (raksasa:detik) ${i.join(" ")} | jarak ${ni().map(n=>Math.hypot(n.S.x-t,n.S.z-e).toFixed(0)).join(" ")}`}function sy(){Gn();let i=0,t=!1;for(let n=0;n<60*300&&!tt.tamat;n++)be.clear(),We(1/60),t&&d.mati<=0&&i++,t=d.mati>0,d.mati<=0&&(d.y=0,d.vy=0);let e=tt.waktu;for(let n=0;n<300;n++)We(1/60);Tu(),document.title=`kalah ${tt.tamat?"ya":"TIDAK"} di ${e.toFixed(0)} dtk, gugur ${tt.gugur}, bangkit ${i}x, layar: ${ae("selesai").querySelector("h1").textContent}`}function ry(){Gn(),tt.jedaMuncul=1e9;let i=0,t=0,e=0,n=0,s=[];de.set(0,.05,1).normalize();for(let r=0;r<840;r++){let a=r/60*.35+1.2;de.set(Math.sin(a),.06,Math.cos(a)).normalize(),ei.set(d.x,d.y+2.4,d.z),Hi=!0,[0,1].forEach(h=>{Qt[h].tahan||fs(h)});let o=d.x,l=d.z;We(1/60);let c=Math.hypot(d.x-o,d.z-l);i+=c,c<.03&&(t++,t%15===1&&s.push(`${(r/60).toFixed(1)}s y${d.y.toFixed(0)} vy${d.vy.toFixed(0)} k${Qt.map(h=>h.titik?h.titik.h?.bulat?"P":"D":"-").join("")} t${d.tempel} naik${!!d.naik}`)),n=Math.max(n,Math.hypot(d.vx,d.vy,d.vz)),e+=d.y}document.title=`ayun 14 dtk: jarak ${i.toFixed(0)} m, diam ${(t/60).toFixed(1)} dtk, tinggi rata ${(e/840).toFixed(0)} m, laju maks ${n.toFixed(0)} | ${s.join(" ; ")}`}function ay(){let i=[];for(let[t,e,n,s]of[["tanah",0,9,0],["udara",17,12,0],["berontak",17,12,1]]){Gn(),tt.tamat=0,tt.jedaMuncul=1e9,tt.gugur=-99,xl=lu=0,d.hp=100,d.mati=d.kebal=0,d.genggam=null,xe[1].muncul(Jt.x,Jt.z+40,26);let r=xe[1],a=new Set,o=0;for(let l=0;l<2400;l++)!d.genggam&&d.mati<=0&&(d.x=r.S.x+Math.sin(r.S.arah)*n,d.z=r.S.z+Math.cos(r.S.arah)*n,d.y=e,d.vx=d.vy=d.vz=0),d.genggam&&(o||(o=1),s&&l%10===0&&_u()),We(1/60),a.add(r.S.mode);i.push(`${t}: sakit ${xl} gugur ${tt.gugur+99} dipegang ${o} kabur ${lu} [${[...a].join(",")}]`)}document.title=i.join(" | ")}function oy(){Gn(),tt.jedaMuncul=1e9,Object.assign(d,{x:0,y:55,z:0,terbang:!0}),be.add("Space");let i=0,t=0;de.set(0,.1,1).normalize(),Hi=!0;for(let r=0;r<300&&(We(1/60),d.turbo);r++){t++;i=Math.max(i,Math.hypot(d.vx,d.vy,d.vz))}let e=d.z;be.clear();let n=0;for(;n<900&&d.gas<1;n++)We(1/60);Object.assign(d,{x:Jt.x,y:Jt.y,z:Jt.z,vx:0,vy:0,vz:0,terbang:!1});for(let r=0;r<60;r++)We(1/60);be.add("Space"),We(1/60),be.clear();let s=!1;for(let r=0;r<40;r++)We(1/60),s||=d.turbo;document.title=`turbo: puncak ${i.toFixed(0)} m/s, nyala ${(t/60).toFixed(1)} dtk, sejauh ${e.toFixed(0)} m, penuh lagi ${(n/60).toFixed(1)} dtk | ketuk spasi = lompat biasa: ${!s}`}function oa(i,t,e=34){let n=i.bola[t],s=Z(d.x,d.y+.85,d.z),r=Z(Math.sin(i.S.arah+1.57),0,Math.cos(i.S.arah+1.57));n.sisi===1&&r.negate(),d.jedaTebas=d.mati=0,d.genggam=null,Qt.forEach(o=>o.titik=null);let a=n.p.clone().addScaledVector(r,-n.r*.2);Object.assign(d,{x:a.x,y:a.y-.85,z:a.z,vx:r.x*e,vy:0,vz:r.z*e}),Ef()}function ly(){Gn(),tt.jedaMuncul=1e9;let i=[];for(let t=0;t<5;t++){xe.forEach(h=>h.bubar()),Ge.bersih();let e=xe[t];e.muncul(0,60,20);let n=h=>{for(let u=0;u<h;u++)Object.assign(d,{x:0,y:200,z:-60,vx:0,vy:0,vz:0,kebal:1,hp:100,terbang:!0}),We(1/60)};n(30);let s=[];for(let h of[4,12,8,13,6,7,10,11,3]){let u=Ge.jumlahPotongan();e.bolehKena(e.bola[h])&&oa(e,h),s.push(Ge.jumlahPotongan()-u),n(12)}let r=e.S.hidup,a=e.bola[0].p.y;n(60);let o=e.S.x,l=e.S.z;n(900);let c=Math.hypot(e.S.x-o,e.S.z-l);oa(e,0),i.push(`${e.bentuk}: lepas ${s.join("")} hidup ${r} merayap ${e.S.rayap} ${c.toFixed(0)}m leher y${a.toFixed(1)} lalu mati ${!e.S.hidup}`),n(30)}document.title=i.join(" | ")}function cy(){Gn(),tt.tumbang=99;for(let r=0;r<840;r++)We(1/60);let i=me.getContext(),t=new Uint8Array(4),e=[],n=[];for(let r=0;r<160;r++){let a=performance.now();Eu(1/60),We(1/60);let o=performance.now();pu.perbarui(1/60,r/60),bu(1/60,hs(1/60)),yl(1/60),Ml(),Su(1/60),me.render(ke,Yt),i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,t),r>20&&(e.push(performance.now()-a),n.push(o-a))}e.sort((r,a)=>r-a),n.sort((r,a)=>r-a);let s=i.getExtension("WEBGL_debug_renderer_info");document.title=`frame median ${e[70].toFixed(1)} ms, p95 ${e[132].toFixed(1)} ms, logika ${n[70].toFixed(1)} ms | ${me.info.render.calls} panggilan ${me.info.render.triangles} segitiga | ${innerWidth}x${innerHeight} | ${s?i.getParameter(s.UNMASKED_RENDERER_WEBGL):""}`}function uy(i){if(i===0){Rf();for(let s=0;s<260;s++)We(1/60),vl+=1/60;hs(.016),wf(vl),me.render(ke,Yt),pl();return}Gn(),tt.jedaMuncul=1e9;let t=xe[i%4],e=Z(Jt.x,0,Jt.z+26);t.muncul(e.x,e.z+8,26),xe[3-i%4].muncul(e.x+24,e.z+50,20);let n=(s,r)=>{for(let a=0;a<s;a++)r?.(),We(1/60),hs(1/60),yl(1/60)};if(i===1&&n(20),i===2){n(10),t.S.arah=0,n(2);let s=t.bola[0].p;Object.assign(d,{x:s.x+2,y:s.y+1,z:s.z-12,terbang:!0,vx:0,vy:2,vz:20}),Qt[0].tahan=!0,Qt[0].titik={x:s.x,y:s.y,z:s.z,atas:s.y,rks:{r:t,i:0,off:Z()}},Qt[0].panjang=13,Qt[0].umur=1,n(9),Re=.35,Fe=.25,ti=7}if(i===9&&(Object.assign(d,{x:Jt.x,y:9,z:Jt.z+2,terbang:!0,vz:20}),be.add("Space"),n(22,()=>{de.set(0,.25,1).normalize(),Hi=!0}),Re=0,Fe=-.12),i===3&&(t.S.mode="genggam",t.S.tw=0,t.S.sisi=1,t.S.arah=Math.PI,d.genggam=t,d.tarikan=3,n(80),Re=.7,Fe=.1,ti=11),i===4&&(t.S.arah=Math.PI,n(2),oa(t,7),n(90,()=>{d.kebal=1,Object.assign(d,{x:t.S.x+6,y:9,z:t.S.z-26,vy:0,vx:0,vz:0,terbang:!0})}),d.kebal=0,Re=-.2,Fe=.12,ti=6),i===13&&(t.S.arah=Math.PI,n(2),oa(t,3),n(70,()=>{d.kebal=1,Object.assign(d,{x:t.S.x+3,y:10,z:t.S.z-30,vy:0,vx:0,vz:0,terbang:!0})}),d.kebal=0,Re=-.1,Fe=.15,ti=6),i===17){xe.forEach(o=>o.bubar());let s=xe[0];s.muncul(Jt.x+1,Jt.z+40,40),s.S.arah=Math.PI,Oi.hidupPemain=!0;let r=()=>Object.assign(d,{x:Jt.x-9.3,y:21.5,z:Jt.z+19,vx:8,vy:6,vz:26,terbang:!0,kebal:1,hp:100,mati:0});r(),s.S.mode="tangkap",s.S.tw=0,s.S.sisi=0;for(let o=0;o<42;o++)r(),s.S.arah=Math.PI,s.perbarui(1/60,Oi,[]);let a=s.bola[0].p;ei.set(d.x,d.y+1,d.z),Hi=!0,de.copy(a).sub(ei).normalize(),fs(1);for(let o=0;o<14;o++)We(1/60),r();s.S.arah=Math.PI,hs(.016),Yt.fov=62,Yt.updateProjectionMatrix(),Yt.position.set(Jt.x-7.5,14.5,Jt.z+8),Yt.lookAt(Jt.x-1.5,35.5,Jt.z+40),Yt.updateMatrixWorld(),Ml(),ae("hud").style.display="none",me.render(ke,Yt),pl();return}if(i===14||i===16){xe.forEach(s=>s.bubar()),[0,1,2,3,4].forEach(s=>{xe[s].muncul(Jt.x+34-s*17,Jt.z+40,[18,20,22,17,16][s]),xe[s].S.arah=Math.PI}),Oi.hidupPemain=!1;for(let s=0;s<25;s++)xe.forEach(r=>{r.S.arah=Math.PI,r.S.jeda=9,r.perbarui(1/60,{...Oi,hidupPemain:!1},[]),r.S.arah=Math.PI});if(Yt.position.set(Jt.x,9,Jt.z+2),Yt.fov=60,Yt.updateProjectionMatrix(),Yt.lookAt(Jt.x,9.5,Jt.z+40),i===16){let s=xe[1].bola[1].p;Yt.position.set(s.x-3,s.y+.3,s.z-19),Yt.lookAt(s.x,s.y-5,s.z)}Yt.updateMatrixWorld(),d.y=-60,hs(.01),ke.traverse(s=>{s.isInstancedMesh&&(s.visible=!1)}),yi.uDalam.value=0,ae("hud").style.display="none",me.render(ke,Yt),pl();return}i===15&&(xe.forEach(s=>s.bubar()),xe[3].muncul(Jt.x+5,Jt.z+55,54),xe[1].muncul(Jt.x-12,Jt.z+30,11),xe[3].S.arah=xe[1].S.arah=Math.PI,n(12),Re=0,Fe=-.25),i===5&&(t.S.arah=1.2,t.kena(t.bola[0],{jenis:"maut",luka:1}),gl(t,t.bola[0],Z(14,0,6)),Object.assign(d,{x:t.S.x+2,z:t.S.z-22,y:20}),n(48,()=>{d.y=20,d.vy=0,d.terbang=!0}),Re=0,Fe=.05),i===10&&(t.S.arah=Math.PI,n(3),t.kena(t.bola[1],{jenis:"maut",luka:1}),gl(t,t.bola[1],Z(12,0,4)),Object.assign(d,{x:t.S.x+1,z:t.S.z-15,y:23}),n(30,()=>{d.y=23,d.vy=0,d.terbang=!0}),Re=0,Fe=.1),i===11&&(t.S.arah=1.2,t.kena(t.bola[0],{jenis:"maut",luka:1}),gl(t,t.bola[0],Z(-10,0,-14)),Object.assign(d,{x:t.S.x+2,z:t.S.z-26,y:12}),n(210,()=>{d.y=12,d.vy=0,d.terbang=!0}),Re=0,Fe=.3),i===12&&(t.S.arah=Math.PI,n(3),oa(t,12),n(26,()=>{d.kebal=1,Object.assign(d,{x:t.S.x+5,y:16,z:t.S.z-17,vy:0,vx:0,vz:0,terbang:!0})}),d.kebal=0,Re=0,Fe=.1),i===8&&(t.S.arah=Math.PI,t.S.mode="tepis",t.S.sisi=0,Object.assign(d,{x:t.S.x+1,z:t.S.z-10,y:9}),t.S.tw=0,n(40,()=>{d.x=t.S.x+1,d.z=t.S.z-10,d.y=9,d.vy=0,d.terbang=!0,t.S.mode="tepis"}),Re=0,Fe=-.02,ti=5),i===6&&(Object.assign(d,{x:0,z:0,y:24,terbang:!0}),Re=2.4,Fe=.3,ti=12);for(let s=0;s<40;s++){let r=hs(.016666666666666666);bu(1/60,r)}yl(.02),tt.tumbang=5,Su(1),Ml(),me.render(ke,Yt),document.title=`panggil ${me.info.render.calls} segitiga ${me.info.render.triangles}`,i===7&&(tt.tumbang=37,Tu()),pl()}function pl(){let i=new Image;i.src=me.domElement.toDataURL(),i.style.cssText="position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:-1",me.domElement.replaceWith(i)}function Rf(){xe[0].muncul(-30,120,24),d.y=-50}Af?(Gn(),requestAnimationFrame(du)):Mn?(ae("buka").style.display=Mn==="foto:0"?"flex":"none",Mn==="bot"?ny():Mn==="jalan"?iy():Mn==="ayun"?ry():Mn==="serang"?ay():Mn==="fps"?cy():Mn==="potong"?ly():Mn==="kalah"?sy():Mn==="turbo"?oy():uy(Number(Mn.split(":")[1]??0))):(Rf(),requestAnimationFrame(du));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
