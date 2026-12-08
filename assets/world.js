(()=>{var Kn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},$n={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Tl=0,ja=1,wl=2;var Ks=1,Al=2,xn=3,cn=0,Ne=1,Oe=2,Ln=0,ci=1,Qa=2,tc=3,ec=4,Cl=5,Xn=100,Rl=101,Il=102,Pl=103,Dl=104,Ll=200,Ul=201,Fl=202,Nl=203,Or=204,Br=205,Ol=206,Bl=207,kl=208,zl=209,Vl=210,Hl=211,Gl=212,Wl=213,Xl=214,ho=0,uo=1,fo=2,li=3,po=4,mo=5,go=6,_o=7,xo=0,ql=1,Yl=2,Un=0,Kl=1,$l=2,Zl=3,Jl=4,jl=5,Ql=6,th=7;var nc=300,xi=301,yi=302,yo=303,vo=304,$s=306,kr=1e3,Wn=1001,zr=1002,ke=1003,eh=1004;var Zs=1005;var ln=1006,Mo=1007;var Zn=1008;var dn=1009,ic=1010,sc=1011,rs=1012,So=1013,Jn=1014,fn=1015,os=1016,bo=1017,Eo=1018,as=1020,rc=35902,oc=35899,ac=1021,cc=1022,en=1023,Xi=1026,cs=1027,To=1028,wo=1029,lc=1030,Ao=1031;var Co=1033,Js=33776,js=33777,Qs=33778,tr=33779,Ro=35840,Io=35841,Po=35842,Do=35843,Lo=36196,Uo=37492,Fo=37496,No=37808,Oo=37809,Bo=37810,ko=37811,zo=37812,Vo=37813,Ho=37814,Go=37815,Wo=37816,Xo=37817,qo=37818,Yo=37819,Ko=37820,$o=37821,Zo=36492,Jo=36494,jo=36495,Qo=36283,ta=36284,ea=36285,na=36286;var ws=2300,Vr=2301,Fr=2302,Wa=2400,Xa=2401,qa=2402;var nh=3200,ih=3201;var hc=0,sh=1,Fn="",Te="srgb",hi="srgb-linear",As="linear",Qt="srgb";var ai=7680;var Ya=519,rh=512,oh=513,ah=514,uc=515,ch=516,lh=517,hh=518,uh=519,Ka=35044,dc=35048;var fc="300 es",an=2e3,Cs=2001;var mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qc=1234567,Gi=Math.PI/180,qi=180/Math.PI;function ls(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[i&255]+Ae[i>>8&255]+Ae[i>>16&255]+Ae[i>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function zt(i,t,e){return Math.max(t,Math.min(e,i))}function pc(i,t){return(i%t+t)%t}function _u(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function xu(i,t,e){return i!==t?(e-i)/(t-i):0}function Ts(i,t,e){return(1-e)*i+e*t}function yu(i,t,e,n){return Ts(i,t,1-Math.exp(-e*n))}function vu(i,t=1){return t-Math.abs(pc(i,t*2)-t)}function Mu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Su(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function bu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Eu(i,t){return i+Math.random()*(t-i)}function Tu(i){return i*(.5-Math.random())}function wu(i){i!==void 0&&(Qc=i);let t=Qc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Au(i){return i*Gi}function Cu(i){return i*qi}function Ru(i){return(i&i-1)===0&&i!==0}function Iu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Pu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Du(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),p=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*_,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*_,o*l);break;case"ZYZ":i.set(c*_,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var nn={DEG2RAD:Gi,RAD2DEG:qi,generateUUID:ls,clamp:zt,euclideanModulo:pc,mapLinear:_u,inverseLerp:xu,lerp:Ts,damp:yu,pingpong:vu,smoothstep:Mu,smootherstep:Su,randInt:bu,randFloat:Eu,randFloatSpread:Tu,seededRandom:wu,degToRad:Au,radToDeg:Cu,isPowerOfTwo:Ru,ceilPowerOfTwo:Iu,floorPowerOfTwo:Pu,setQuaternionFromProperEuler:Du,normalize:Fe,denormalize:Hi},It=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],_=r[a+2],g=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=_,t[e+3]=g;return}if(u!==g||c!==d||l!==p||h!==_){let m=1-o,f=c*d+l*p+h*_+u*g,b=f>=0?1:-1,E=1-f*f;if(E>Number.EPSILON){let w=Math.sqrt(E),A=Math.atan2(w,f*b);m=Math.sin(m*A)/w,o=Math.sin(o*A)/w}let y=o*b;if(c=c*m+d*y,l=l*m+p*y,h=h*m+_*y,u=u*m+g*y,m===1-o){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],_=r[a+3];return t[e]=o*_+h*u+c*p-l*d,t[e+1]=c*_+h*d+l*u-o*p,t[e+2]=l*_+h*p+o*d-c*u,t[e+3]=h*_-o*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),p=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*_,this._y=l*p*u-d*h*_,this._z=l*h*_+d*p*u,this._w=l*h*u-d*p*_;break;case"YXZ":this._x=d*h*u+l*p*_,this._y=l*p*u-d*h*_,this._z=l*h*_-d*p*u,this._w=l*h*u+d*p*_;break;case"ZXY":this._x=d*h*u-l*p*_,this._y=l*p*u+d*h*_,this._z=l*h*_+d*p*u,this._w=l*h*u-d*p*_;break;case"ZYX":this._x=d*h*u-l*p*_,this._y=l*p*u+d*h*_,this._z=l*h*_-d*p*u,this._w=l*h*u+d*p*_;break;case"YZX":this._x=d*h*u+l*p*_,this._y=l*p*u+d*h*_,this._z=l*h*_-d*p*u,this._w=l*h*u-d*p*_;break;case"XZY":this._x=d*h*u-l*p*_,this._y=l*p*u-d*h*_,this._z=l*h*_+d*p*u,this._w=l*h*u+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _a.copy(this).projectOnVector(t),this.sub(_a)}reflect(t){return this.sub(_a.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_a=new R,tl=new tn,Ot=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],_=n[8],g=s[0],m=s[3],f=s[6],b=s[1],E=s[4],y=s[7],w=s[2],A=s[5],I=s[8];return r[0]=a*g+o*b+c*w,r[3]=a*m+o*E+c*A,r[6]=a*f+o*y+c*I,r[1]=l*g+h*b+u*w,r[4]=l*m+h*E+u*A,r[7]=l*f+h*y+u*I,r[2]=d*g+p*b+_*w,r[5]=d*m+p*E+_*A,r[8]=d*f+p*y+_*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,_=e*u+n*d+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return t[0]=u*g,t[1]=(s*l-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=d*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-o*e)*g,t[6]=p*g,t[7]=(n*c-l*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(xa.makeScale(t,e)),this}rotate(t){return this.premultiply(xa.makeRotation(-t)),this}translate(t,e){return this.premultiply(xa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xa=new Ot;function mc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Yi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dh(){let i=Yi("canvas");return i.style.display="block",i}var el={};function Ki(i){i in el||(el[i]=!0,console.warn(i))}function fh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var nl=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),il=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lu(){let i={enabled:!0,workingColorSpace:hi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Qt&&(s.r=Cn(s.r),s.g=Cn(s.g),s.b=Cn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qt&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fn?As:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ki("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ki("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hi]:{primaries:t,whitePoint:n,transfer:As,toXYZ:nl,fromXYZ:il,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:n,transfer:Qt,toXYZ:nl,fromXYZ:il,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),i}var Wt=Lu();function Cn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ci,Hr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ci===void 0&&(Ci=Yi("canvas")),Ci.width=t.width,Ci.height=t.height;let s=Ci.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ci}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Yi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Cn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cn(e[n]/255)*255):e[n]=Cn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Uu=0,$i=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ya(s[a].image)):r.push(ya(s[a]))}else r=ya(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ya(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fu=0,va=new R,Pe=class i extends mn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=ln,a=Zn,o=en,c=dn,l=i.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=ls(),this.name="",this.source=new $i(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(va).x}get height(){return this.source.getSize(va).y}get depth(){return this.source.getSize(va).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kr:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case zr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kr:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case zr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=nc;Pe.DEFAULT_ANISOTROPY=1;var pe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],_=c[9],g=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(_+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,y=(p+1)/2,w=(f+1)/2,A=(h+d)/4,I=(u+g)/4,L=(_+m)/4;return E>y&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=A/n,r=I/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=L/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=I/r,s=L/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-_)*(m-_)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-_)/b,this.y=(u-g)/b,this.z=(d-h)/b,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this.w=zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this.w=zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gr=class extends mn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Pe(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $i(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Gr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rs=class extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wr=class extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _n=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,sn):sn.fromBufferAttribute(r,a),sn.applyMatrix4(t.matrixWorld),this.expandByPoint(sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hr.copy(n.boundingBox)),hr.applyMatrix4(t.matrixWorld),this.union(hr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,sn),sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),ur.subVectors(this.max,xs),Ri.subVectors(t.a,xs),Ii.subVectors(t.b,xs),Pi.subVectors(t.c,xs),Bn.subVectors(Ii,Ri),kn.subVectors(Pi,Ii),ii.subVectors(Ri,Pi);let e=[0,-Bn.z,Bn.y,0,-kn.z,kn.y,0,-ii.z,ii.y,Bn.z,0,-Bn.x,kn.z,0,-kn.x,ii.z,0,-ii.x,-Bn.y,Bn.x,0,-kn.y,kn.x,0,-ii.y,ii.x,0];return!Ma(e,Ri,Ii,Pi,ur)||(e=[1,0,0,0,1,0,0,0,1],!Ma(e,Ri,Ii,Pi,ur))?!1:(dr.crossVectors(Bn,kn),e=[dr.x,dr.y,dr.z],Ma(e,Ri,Ii,Pi,ur))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Sn=[new R,new R,new R,new R,new R,new R,new R,new R],sn=new R,hr=new _n,Ri=new R,Ii=new R,Pi=new R,Bn=new R,kn=new R,ii=new R,xs=new R,ur=new R,dr=new R,si=new R;function Ma(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){si.fromArray(i,r);let o=s.x*Math.abs(si.x)+s.y*Math.abs(si.y)+s.z*Math.abs(si.z),c=t.dot(si),l=e.dot(si),h=n.dot(si);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Nu=new _n,ys=new R,Sa=new R,Rn=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Nu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);let e=ys.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ys,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(Sa)),this.expandByPoint(ys.copy(t.center).sub(Sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bn=new R,ba=new R,fr=new R,zn=new R,Ea=new R,pr=new R,Ta=new R,ui=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ba.copy(t).add(e).multiplyScalar(.5),fr.copy(e).sub(t).normalize(),zn.copy(this.origin).sub(ba);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fr),o=zn.dot(this.direction),c=-zn.dot(fr),l=zn.lengthSq(),h=Math.abs(1-a*a),u,d,p,_;if(h>0)if(u=a*c-o,d=a*o-c,_=r*h,u>=0)if(d>=-_)if(d<=_){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-_?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=_?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ba).addScaledVector(fr,d),p}intersectSphere(t,e){bn.subVectors(t.center,this.origin);let n=bn.dot(this.direction),s=bn.dot(bn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,n,s,r){Ea.subVectors(e,t),pr.subVectors(n,t),Ta.crossVectors(Ea,pr);let a=this.direction.dot(Ta),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zn.subVectors(this.origin,t);let c=o*this.direction.dot(pr.crossVectors(zn,pr));if(c<0)return null;let l=o*this.direction.dot(Ea.cross(zn));if(l<0||c+l>a)return null;let h=-o*zn.dot(Ta);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class i{constructor(t,e,n,s,r,a,o,c,l,h,u,d,p,_,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,p,_,g,m)}set(t,e,n,s,r,a,o,c,l,h,u,d,p,_,g,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=_,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Di.setFromMatrixColumn(t,0).length(),r=1/Di.setFromMatrixColumn(t,1).length(),a=1/Di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,_=o*h,g=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+_*l,e[5]=d-g*l,e[9]=-o*c,e[2]=g-d*l,e[6]=_+p*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,_=l*h,g=l*u;e[0]=d+g*o,e[4]=_*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-_,e[6]=g+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,_=l*h,g=l*u;e[0]=d-g*o,e[4]=-a*u,e[8]=_+p*o,e[1]=p+_*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,p=a*u,_=o*h,g=o*u;e[0]=c*h,e[4]=_*l-p,e[8]=d*l+g,e[1]=c*u,e[5]=g*l+d,e[9]=p*l-_,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,p=a*l,_=o*c,g=o*l;e[0]=c*h,e[4]=g-d*u,e[8]=_*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+_,e[10]=d-g*u}else if(t.order==="XZY"){let d=a*c,p=a*l,_=o*c,g=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+g,e[5]=a*h,e[9]=p*u-_,e[2]=_*u-p,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ou,t,Bu)}lookAt(t,e,n){let s=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),Vn.crossVectors(n,Xe),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),Vn.crossVectors(n,Xe)),Vn.normalize(),mr.crossVectors(Xe,Vn),s[0]=Vn.x,s[4]=mr.x,s[8]=Xe.x,s[1]=Vn.y,s[5]=mr.y,s[9]=Xe.y,s[2]=Vn.z,s[6]=mr.z,s[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],_=n[2],g=n[6],m=n[10],f=n[14],b=n[3],E=n[7],y=n[11],w=n[15],A=s[0],I=s[4],L=s[8],S=s[12],M=s[1],P=s[5],N=s[9],z=s[13],G=s[2],Y=s[6],W=s[10],k=s[14],B=s[3],j=s[7],it=s[11],ht=s[15];return r[0]=a*A+o*M+c*G+l*B,r[4]=a*I+o*P+c*Y+l*j,r[8]=a*L+o*N+c*W+l*it,r[12]=a*S+o*z+c*k+l*ht,r[1]=h*A+u*M+d*G+p*B,r[5]=h*I+u*P+d*Y+p*j,r[9]=h*L+u*N+d*W+p*it,r[13]=h*S+u*z+d*k+p*ht,r[2]=_*A+g*M+m*G+f*B,r[6]=_*I+g*P+m*Y+f*j,r[10]=_*L+g*N+m*W+f*it,r[14]=_*S+g*z+m*k+f*ht,r[3]=b*A+E*M+y*G+w*B,r[7]=b*I+E*P+y*Y+w*j,r[11]=b*L+E*N+y*W+w*it,r[15]=b*S+E*z+y*k+w*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],_=t[3],g=t[7],m=t[11],f=t[15];return _*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*p-n*c*p)+g*(+e*c*p-e*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+m*(+e*l*u-e*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+f*(-s*o*h-e*c*u+e*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],_=t[12],g=t[13],m=t[14],f=t[15],b=u*m*l-g*d*l+g*c*p-o*m*p-u*c*f+o*d*f,E=_*d*l-h*m*l-_*c*p+a*m*p+h*c*f-a*d*f,y=h*g*l-_*u*l+_*o*p-a*g*p-h*o*f+a*u*f,w=_*u*c-h*g*c-_*o*d+a*g*d+h*o*m-a*u*m,A=e*b+n*E+s*y+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return t[0]=b*I,t[1]=(g*d*r-u*m*r-g*s*p+n*m*p+u*s*f-n*d*f)*I,t[2]=(o*m*r-g*c*r+g*s*l-n*m*l-o*s*f+n*c*f)*I,t[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*p-n*c*p)*I,t[4]=E*I,t[5]=(h*m*r-_*d*r+_*s*p-e*m*p-h*s*f+e*d*f)*I,t[6]=(_*c*r-a*m*r-_*s*l+e*m*l+a*s*f-e*c*f)*I,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*p+e*c*p)*I,t[8]=y*I,t[9]=(_*u*r-h*g*r-_*n*p+e*g*p+h*n*f-e*u*f)*I,t[10]=(a*g*r-_*o*r+_*n*l-e*g*l-a*n*f+e*o*f)*I,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*p-e*o*p)*I,t[12]=w*I,t[13]=(h*g*s-_*u*s+_*n*d-e*g*d-h*n*m+e*u*m)*I,t[14]=(_*o*s-a*g*s-_*n*c+e*g*c+a*n*m-e*o*m)*I,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*d+e*o*d)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,_=r*u,g=a*h,m=a*u,f=o*u,b=c*l,E=c*h,y=c*u,w=n.x,A=n.y,I=n.z;return s[0]=(1-(g+f))*w,s[1]=(p+y)*w,s[2]=(_-E)*w,s[3]=0,s[4]=(p-y)*A,s[5]=(1-(d+f))*A,s[6]=(m+b)*A,s[7]=0,s[8]=(_+E)*I,s[9]=(m-b)*I,s[10]=(1-(d+g))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Di.set(s[0],s[1],s[2]).length(),a=Di.set(s[4],s[5],s[6]).length(),o=Di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],rn.copy(this);let l=1/r,h=1/a,u=1/o;return rn.elements[0]*=l,rn.elements[1]*=l,rn.elements[2]*=l,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=u,rn.elements[9]*=u,rn.elements[10]*=u,e.setFromRotationMatrix(rn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=an,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),_,g;if(c)_=r/(a-r),g=a*r/(a-r);else if(o===an)_=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Cs)_=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=an,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),_,g;if(c)_=1/(a-r),g=a/(a-r);else if(o===an)_=-2/(a-r),g=-(a+r)/(a-r);else if(o===Cs)_=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=_,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Di=new R,rn=new oe,Ou=new R(0,0,0),Bu=new R(1,1,1),Vn=new R,mr=new R,Xe=new R,sl=new oe,rl=new tn,hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rl.setFromEuler(this),this.setFromQuaternion(rl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ku=0,ol=new R,Li=new tn,En=new oe,gr=new R,vs=new R,zu=new R,Vu=new tn,al=new R(1,0,0),cl=new R(0,1,0),ll=new R(0,0,1),hl={type:"added"},Hu={type:"removed"},Ui={type:"childadded",child:null},wa={type:"childremoved",child:null},ye=class i extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new R,e=new hn,n=new tn,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Ot}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.multiply(Li),this}rotateOnWorldAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.premultiply(Li),this}rotateX(t){return this.rotateOnAxis(al,t)}rotateY(t){return this.rotateOnAxis(cl,t)}rotateZ(t){return this.rotateOnAxis(ll,t)}translateOnAxis(t,e){return ol.copy(t).applyQuaternion(this.quaternion),this.position.add(ol.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(al,t)}translateY(t){return this.translateOnAxis(cl,t)}translateZ(t){return this.translateOnAxis(ll,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gr.copy(t):gr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(vs,gr,this.up):En.lookAt(gr,vs,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(En),this.quaternion.premultiply(Li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hl),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hu),wa.child=t,this.dispatchEvent(wa),wa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hl),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,zu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,Vu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ye.DEFAULT_UP=new R(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var on=new R,Tn=new R,Aa=new R,wn=new R,Fi=new R,Ni=new R,ul=new R,Ca=new R,Ra=new R,Ia=new R,Pa=new pe,Da=new pe,La=new pe,An=class i{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),on.subVectors(t,e),s.cross(on);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){on.subVectors(s,e),Tn.subVectors(n,e),Aa.subVectors(t,e);let a=on.dot(on),o=on.dot(Tn),c=on.dot(Aa),l=Tn.dot(Tn),h=Tn.dot(Aa),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,_=(a*h-o*c)*d;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wn.x),c.addScaledVector(a,wn.y),c.addScaledVector(o,wn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Pa.setScalar(0),Da.setScalar(0),La.setScalar(0),Pa.fromBufferAttribute(t,e),Da.fromBufferAttribute(t,n),La.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Pa,r.x),a.addScaledVector(Da,r.y),a.addScaledVector(La,r.z),a}static isFrontFacing(t,e,n,s){return on.subVectors(n,e),Tn.subVectors(t,e),on.cross(Tn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return on.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),on.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Fi.subVectors(s,n),Ni.subVectors(r,n),Ca.subVectors(t,n);let c=Fi.dot(Ca),l=Ni.dot(Ca);if(c<=0&&l<=0)return e.copy(n);Ra.subVectors(t,s);let h=Fi.dot(Ra),u=Ni.dot(Ra);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Fi,a);Ia.subVectors(t,r);let p=Fi.dot(Ia),_=Ni.dot(Ia);if(_>=0&&p<=_)return e.copy(r);let g=p*l-c*_;if(g<=0&&l>=0&&_<=0)return o=l/(l-_),e.copy(n).addScaledVector(Ni,o);let m=h*_-p*u;if(m<=0&&u-h>=0&&p-_>=0)return ul.subVectors(r,s),o=(u-h)/(u-h+(p-_)),e.copy(s).addScaledVector(ul,o);let f=1/(m+g+d);return a=g*f,o=d*f,e.copy(n).addScaledVector(Fi,a).addScaledVector(Ni,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},_r={h:0,s:0,l:0};function Ua(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Wt.workingColorSpace){if(t=pc(t,1),e=zt(e,0,1),n=zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ua(a,r,t+1/3),this.g=Ua(a,r,t),this.b=Ua(a,r,t-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(t,e=Te){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){let n=ph[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return Wt.workingToColorSpace(Ce.copy(this),t),Math.round(zt(Ce.r*255,0,255))*65536+Math.round(zt(Ce.g*255,0,255))*256+Math.round(zt(Ce.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.workingToColorSpace(Ce.copy(this),e);let n=Ce.r,s=Ce.g,r=Ce.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Wt.workingColorSpace){return Wt.workingToColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Te){Wt.workingToColorSpace(Ce.copy(this),t);let e=Ce.r,n=Ce.g,s=Ce.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(_r);let n=Ts(Hn.h,_r.h,e),s=Ts(Hn.s,_r.s,e),r=Ts(Hn.l,_r.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ce=new Pt;Pt.NAMES=ph;var Gu=0,In=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=ci,this.side=cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Or,this.blendDst=Br,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=li,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ya,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ai,this.stencilZFail=ai,this.stencilZPass=ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ci&&(n.blending=this.blending),this.side!==cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Or&&(n.blendSrc=this.blendSrc),this.blendDst!==Br&&(n.blendDst=this.blendDst),this.blendEquation!==Xn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==li&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ya&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ze=class extends In{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var xe=new R,xr=new It,Wu=0,Ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ka,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xr.fromBufferAttribute(this,e),xr.applyMatrix3(t),this.setXY(e,xr.x,xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ka&&(t.usage=this.usage),t}};var Ps=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ds=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xu=0,Je=new oe,Fa=new ye,Oi=new R,qe=new _n,Ms=new _n,Ee=new R,De=class i extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mc(t)?Ds:Ps)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return Fa.lookAt(t),Fa.updateMatrix(),this.applyMatrix4(Fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Ee.addVectors(qe.min,Ms.min),qe.expandByPoint(Ee),Ee.addVectors(qe.max,Ms.max),qe.expandByPoint(Ee)):(qe.expandByPoint(Ms.min),qe.expandByPoint(Ms.max))}qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ee.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ee));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ee.fromBufferAttribute(o,l),c&&(Oi.fromBufferAttribute(t,l),Ee.add(Oi)),s=Math.max(s,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<n.count;L++)o[L]=new R,c[L]=new R;let l=new R,h=new R,u=new R,d=new It,p=new It,_=new It,g=new R,m=new R;function f(L,S,M){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,S),_.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(d),_.sub(d);let P=1/(p.x*_.y-_.x*p.y);isFinite(P)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(P),o[L].add(g),o[S].add(g),o[M].add(g),c[L].add(m),c[S].add(m),c[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,S=b.length;L<S;++L){let M=b[L],P=M.start,N=M.count;for(let z=P,G=P+N;z<G;z+=3)f(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let E=new R,y=new R,w=new R,A=new R;function I(L){w.fromBufferAttribute(s,L),A.copy(w);let S=o[L];E.copy(S),E.sub(w.multiplyScalar(w.dot(S))).normalize(),y.crossVectors(A,S);let P=y.dot(c[L])<0?-1:1;a.setXYZW(L,E.x,E.y,E.z,P)}for(let L=0,S=b.length;L<S;++L){let M=b[L],P=M.start,N=M.count;for(let z=P,G=P+N;z<G;z+=3)I(t.getX(z+0)),I(t.getX(z+1)),I(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new R,r=new R,a=new R,o=new R,c=new R,l=new R,h=new R,u=new R;if(t)for(let d=0,p=t.count;d<p;d+=3){let _=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,_=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?p=c[g]*o.data.stride+o.offset:p=c[g]*h;for(let f=0;f<h;f++)d[_++]=l[p++]}return new Ie(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dl=new oe,ri=new ui,yr=new Rn,fl=new R,vr=new R,Mr=new R,Sr=new R,Na=new R,br=new R,pl=new R,Er=new R,me=class extends ye{constructor(t=new De,e=new ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){br.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Na.fromBufferAttribute(u,t),a?br.addScaledVector(Na,h):br.addScaledVector(Na.sub(e),h))}e.add(br)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(r),ri.copy(t.ray).recast(t.near),!(yr.containsPoint(ri.origin)===!1&&(ri.intersectSphere(yr,fl)===null||ri.origin.distanceToSquared(fl)>(t.far-t.near)**2))&&(dl.copy(r).invert(),ri.copy(t.ray).applyMatrix4(dl),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ri)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=d.length;_<g;_++){let m=d[_],f=a[m.materialIndex],b=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,w=E;y<w;y+=3){let A=o.getX(y),I=o.getX(y+1),L=o.getX(y+2);s=Tr(this,f,t,n,l,h,u,A,I,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=_,f=g;m<f;m+=3){let b=o.getX(m),E=o.getX(m+1),y=o.getX(m+2);s=Tr(this,a,t,n,l,h,u,b,E,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,g=d.length;_<g;_++){let m=d[_],f=a[m.materialIndex],b=Math.max(m.start,p.start),E=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,w=E;y<w;y+=3){let A=y,I=y+1,L=y+2;s=Tr(this,f,t,n,l,h,u,A,I,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let m=_,f=g;m<f;m+=3){let b=m,E=m+1,y=m+2;s=Tr(this,a,t,n,l,h,u,b,E,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function qu(i,t,e,n,s,r,a,o){let c;if(t.side===Ne?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===cn,o),c===null)return null;Er.copy(o),Er.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Er);return l<e.near||l>e.far?null:{distance:l,point:Er.clone(),object:i}}function Tr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,vr),i.getVertexPosition(c,Mr),i.getVertexPosition(l,Sr);let h=qu(i,t,e,n,vr,Mr,Sr,pl);if(h){let u=new R;An.getBarycoord(pl,vr,Mr,Sr,u),s&&(h.uv=An.getInterpolatedAttribute(s,o,c,l,u,new It)),r&&(h.uv1=An.getInterpolatedAttribute(r,o,c,l,u,new It)),a&&(h.normal=An.getInterpolatedAttribute(a,o,c,l,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new R,materialIndex:0};An.getNormal(vr,Mr,Sr,d.normal),h.face=d,h.barycoord=u}return h}var Zi=class i extends De{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function _(g,m,f,b,E,y,w,A,I,L,S){let M=y/I,P=w/L,N=y/2,z=w/2,G=A/2,Y=I+1,W=L+1,k=0,B=0,j=new R;for(let it=0;it<W;it++){let ht=it*P-z;for(let Ft=0;Ft<Y;Ft++){let qt=Ft*M-N;j[g]=qt*b,j[m]=ht*E,j[f]=G,l.push(j.x,j.y,j.z),j[g]=0,j[m]=0,j[f]=A>0?1:-1,h.push(j.x,j.y,j.z),u.push(Ft/I),u.push(1-it/L),k+=1}}for(let it=0;it<L;it++)for(let ht=0;ht<I;ht++){let Ft=d+ht+Y*it,qt=d+ht+Y*(it+1),jt=d+(ht+1)+Y*(it+1),$t=d+(ht+1)+Y*it;c.push(Ft,qt,$t),c.push(qt,jt,$t),B+=6}o.addGroup(p,B,S),p+=B,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Le(i){let t={};for(let e=0;e<i.length;e++){let n=vi(i[e]);for(let s in n)t[s]=n[s]}return t}function Yu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}var mh={clone:vi,merge:Le},Ku=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends In{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ku,this.fragmentShader=$u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vi(t.uniforms),this.uniformsGroups=Yu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ls=class extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=an,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gn=new R,ml=new It,gl=new It,Re=class extends Ls{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qi*2*Math.atan(Math.tan(Gi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z)}getViewSize(t,e){return this.getViewBounds(t,ml,gl),e.subVectors(gl,ml)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gi*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bi=-90,ki=1,Xr=class extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Re(Bi,ki,t,e);s.layers=this.layers,this.add(s);let r=new Re(Bi,ki,t,e);r.layers=this.layers,this.add(r);let a=new Re(Bi,ki,t,e);a.layers=this.layers,this.add(a);let o=new Re(Bi,ki,t,e);o.layers=this.layers,this.add(o);let c=new Re(Bi,ki,t,e);c.layers=this.layers,this.add(c);let l=new Re(Bi,ki,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===an)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Us=class extends Pe{constructor(t=[],e=xi,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qr=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Us(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zi(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:Ln});r.uniforms.tEquirect.value=e;let a=new me(s,r),o=e.minFilter;return e.minFilter===Zn&&(e.minFilter=ln),new Xr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Qe=class extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zu={type:"move"},Ji=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),f=this._getHandJoint(l,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,_=.005;l.inputState.pinching&&d>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zu)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ji=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var di=class extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Yr=class extends Pe{constructor(t=null,e=1,n=1,s,r,a,o,c,l=ke,h=ke,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fs=class extends Ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zi=new oe,_l=new oe,wr=[],xl=new _n,Ju=new oe,Ss=new me,bs=new Rn,Ns=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ju)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zi),xl.copy(t.boundingBox).applyMatrix4(zi),this.boundingBox.union(xl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zi),bs.copy(t.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(n),t.ray.intersectsSphere(bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zi),_l.multiplyMatrices(n,zi),Ss.matrixWorld=_l,Ss.raycast(t,wr);for(let a=0,o=wr.length;a<o;a++){let c=wr[a];c.instanceId=r,c.object=this,e.push(c)}wr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yr(new Float32Array(s*this.count),s,this.count,To,fn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Oa=new R,ju=new R,Qu=new Ot,je=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Oa.subVectors(n,e).cross(ju.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Oa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qu.getNormalMatrix(t),s=this.coplanarPoint(Oa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},oi=new Rn,td=new It(.5,.5),Ar=new R,Qi=class{constructor(t=new je,e=new je,n=new je,s=new je,r=new je,a=new je){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=an,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],_=r[8],g=r[9],m=r[10],f=r[11],b=r[12],E=r[13],y=r[14],w=r[15];if(s[0].setComponents(l-a,p-h,f-_,w-b).normalize(),s[1].setComponents(l+a,p+h,f+_,w+b).normalize(),s[2].setComponents(l+o,p+u,f+g,w+E).normalize(),s[3].setComponents(l-o,p-u,f-g,w-E).normalize(),n)s[4].setComponents(c,d,m,y).normalize(),s[5].setComponents(l-c,p-d,f-m,w-y).normalize();else if(s[4].setComponents(l-c,p-d,f-m,w-y).normalize(),e===an)s[5].setComponents(l+c,p+d,f+m,w+y).normalize();else if(e===Cs)s[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(t){oi.center.set(0,0,0);let e=td.distanceTo(t.center);return oi.radius=.7071067811865476+e,oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ar.x=s.normal.x>0?t.max.x:t.min.x,Ar.y=s.normal.y>0?t.max.y:t.min.y,Ar.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fi=class extends In{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Kr=new R,$r=new R,yl=new oe,Es=new ui,Cr=new Rn,Ba=new R,vl=new R,Zr=class extends ye{constructor(t=new De,e=new fi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Kr.fromBufferAttribute(e,s-1),$r.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Kr.distanceTo($r);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(s),Cr.radius+=r,t.ray.intersectsSphere(Cr)===!1)return;yl.copy(s).invert(),Es.copy(t.ray).applyMatrix4(yl);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let g=p,m=_-1;g<m;g+=l){let f=h.getX(g),b=h.getX(g+1),E=Rr(this,t,Es,c,f,b,g);E&&e.push(E)}if(this.isLineLoop){let g=h.getX(_-1),m=h.getX(p),f=Rr(this,t,Es,c,g,m,_-1);f&&e.push(f)}}else{let p=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let g=p,m=_-1;g<m;g+=l){let f=Rr(this,t,Es,c,g,g+1,g);f&&e.push(f)}if(this.isLineLoop){let g=Rr(this,t,Es,c,_-1,p,_-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Rr(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Kr.fromBufferAttribute(o,s),$r.fromBufferAttribute(o,r),e.distanceSqToSegment(Kr,$r,Ba,vl)>n)return;Ba.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ba);if(!(l<t.near||l>t.far))return{distance:l,point:vl.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ml=new R,Sl=new R,ts=class extends Zr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ml.fromBufferAttribute(e,s),Sl.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ml.distanceTo(Sl);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var es=class extends Pe{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Os=class extends Pe{constructor(t,e,n=Jn,s,r,a,o=ke,c=ke,l,h=Xi,u=1){if(h!==Xi&&h!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $i(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Bs=class extends Pe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var pi=class i extends De{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new R,h=new It;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(o,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ks=class i extends De{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],_=0,g=[],m=n/2,f=0;b(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(p,2));function b(){let y=new R,w=new R,A=0,I=(e-t)/n;for(let L=0;L<=r;L++){let S=[],M=L/r,P=M*(e-t)+t;for(let N=0;N<=s;N++){let z=N/s,G=z*c+o,Y=Math.sin(G),W=Math.cos(G);w.x=P*Y,w.y=-M*n+m,w.z=P*W,u.push(w.x,w.y,w.z),y.set(Y,I,W).normalize(),d.push(y.x,y.y,y.z),p.push(z,1-M),S.push(_++)}g.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){let M=g[S][L],P=g[S+1][L],N=g[S+1][L+1],z=g[S][L+1];(t>0||S!==0)&&(h.push(M,P,z),A+=3),(e>0||S!==r-1)&&(h.push(P,N,z),A+=3)}l.addGroup(f,A,0),f+=A}function E(y){let w=_,A=new It,I=new R,L=0,S=y===!0?t:e,M=y===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),_++;let P=_;for(let N=0;N<=s;N++){let G=N/s*c+o,Y=Math.cos(G),W=Math.sin(G);I.x=S*W,I.y=m*M,I.z=S*Y,u.push(I.x,I.y,I.z),d.push(0,M,0),A.x=Y*.5+.5,A.y=W*.5*M+.5,p.push(A.x,A.y),_++}for(let N=0;N<s;N++){let z=w+N,G=P+N;y===!0?h.push(G,G+1,z):h.push(G+1,G,z),L+=3}l.addGroup(f,L,y===!0?1:2),f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ir=new R,Pr=new R,ka=new R,Dr=new An,zs=class extends De{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Gi*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let _=0;_<c;_+=3){a?(l[0]=a.getX(_),l[1]=a.getX(_+1),l[2]=a.getX(_+2)):(l[0]=_,l[1]=_+1,l[2]=_+2);let{a:g,b:m,c:f}=Dr;if(g.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),f.fromBufferAttribute(o,l[2]),Dr.getNormal(ka),u[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let b=0;b<3;b++){let E=(b+1)%3,y=u[b],w=u[E],A=Dr[h[b]],I=Dr[h[E]],L=`${y}_${w}`,S=`${w}_${y}`;S in d&&d[S]?(ka.dot(d[S].normal)<=r&&(p.push(A.x,A.y,A.z),p.push(I.x,I.y,I.z)),d[S]=null):L in d||(d[L]={index0:l[b],index1:l[E],normal:ka.clone()})}}for(let _ in d)if(d[_]){let{index0:g,index1:m}=d[_];Ir.fromBufferAttribute(o,g),Pr.fromBufferAttribute(o,m),p.push(Ir.x,Ir.y,Ir.z),p.push(Pr.x,Pr.y,Pr.z)}this.setAttribute("position",new le(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Jr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new It:new R);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new R,s=[],r=[],a=[],o=new R,c=new oe;for(let p=0;p<=t;p++){let _=p/t;s[p]=this.getTangentAt(_,new R)}r[0]=new R,a[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(zt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,_))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(zt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],p*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function _c(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Lr=new R,za=new _c,Va=new _c,Ha=new _c,Vs=class extends Jr{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Lr.subVectors(s[0],s[1]).add(s[0]),l=Lr);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Lr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),za.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,_,g,m),Va.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,_,g,m),Ha.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,_,g,m)}else this.curveType==="catmullrom"&&(za.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Va.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ha.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(za.calc(c),Va.calc(c),Ha.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Pn=class i extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,p=[],_=[],g=[],m=[];for(let f=0;f<h;f++){let b=f*d-a;for(let E=0;E<l;E++){let y=E*u-r;_.push(y,-b,0),g.push(0,0,1),m.push(E/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let b=0;b<o;b++){let E=b+l*f,y=b+l*(f+1),w=b+1+l*(f+1),A=b+1+l*f;p.push(E,y,A),p.push(y,w,A)}this.setIndex(p),this.setAttribute("position",new le(_,3)),this.setAttribute("normal",new le(g,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Hs=class i extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new R,d=new R,p=[],_=[],g=[],m=[];for(let f=0;f<=n;f++){let b=[],E=f/n,y=0;f===0&&a===0?y=.5/e:f===n&&c===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let A=w/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+E*o),u.y=t*Math.cos(a+E*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+E*o),_.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(A+y,1-E),b.push(l++)}h.push(b)}for(let f=0;f<n;f++)for(let b=0;b<e;b++){let E=h[f][b+1],y=h[f][b],w=h[f+1][b],A=h[f+1][b+1];(f!==0||a>0)&&p.push(E,y,A),(f!==n-1||c<Math.PI)&&p.push(y,w,A)}this.setIndex(p),this.setAttribute("position",new le(_,3)),this.setAttribute("normal",new le(g,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mi=class extends In{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hc,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},jr=class extends In{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qr=class extends In{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ur(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ed(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var gi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},to=class extends gi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wa,endingEnd:Wa}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xa:r=t,o=2*e-n;break;case qa:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xa:a=t,c=2*n-e;break;case qa:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,_=(n-e)/(s-e),g=_*_,m=g*_,f=-d*m+2*d*g-d*_,b=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*_+1,E=(-1-p)*m+(1.5+p)*g+.5*_,y=p*m-p*g;for(let w=0;w!==o;++w)r[w]=f*a[h+w]+b*a[l+w]+E*a[c+w]+y*a[u+w];return r}},eo=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},no=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ye=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ur(e,this.TimeBufferType),this.values=Ur(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ur(t.times,Array),values:Ur(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new no(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new to(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ws:e=this.InterpolantFactoryMethodDiscrete;break;case Vr:e=this.InterpolantFactoryMethodLinear;break;case Fr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ws;case this.InterpolantFactoryMethodLinear:return Vr;case this.InterpolantFactoryMethodSmooth:return Fr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&ed(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fr,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,p=u+n;for(let _=0;_!==n;++_){let g=e[u+_];if(g!==e[d+_]||g!==e[p+_]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ye.prototype.ValueTypeName="";Ye.prototype.TimeBufferType=Float32Array;Ye.prototype.ValueBufferType=Float32Array;Ye.prototype.DefaultInterpolation=Vr;var qn=class extends Ye{constructor(t,e,n){super(t,e,n)}};qn.prototype.ValueTypeName="bool";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=ws;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends Ye{constructor(t,e,n,s){super(t,e,n,s)}};io.prototype.ValueTypeName="color";var so=class extends Ye{constructor(t,e,n,s){super(t,e,n,s)}};so.prototype.ValueTypeName="number";var ro=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)tn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Gs=class extends Ye{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ro(this.times,this.values,this.getValueSize(),t)}};Gs.prototype.ValueTypeName="quaternion";Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Yn=class extends Ye{constructor(t,e,n){super(t,e,n)}};Yn.prototype.ValueTypeName="string";Yn.prototype.ValueBufferType=Array;Yn.prototype.DefaultInterpolation=ws;Yn.prototype.InterpolantFactoryMethodLinear=void 0;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends Ye{constructor(t,e,n,s){super(t,e,n,s)}};oo.prototype.ValueTypeName="vector";var Nr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ao=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],_=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},gh=new ao,ns=class{constructor(t){this.manager=t!==void 0?t:gh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ns.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vi=new WeakMap,co=class extends ns{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Nr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Vi.get(a);u===void 0&&(u=[],Vi.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Yi("img");function c(){h(),e&&e(this);let u=Vi.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Vi.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),Nr.remove(`image:${t}`);let d=Vi.get(this)||[];for(let p=0;p<d.length;p++){let _=d[p];_.onError&&_.onError(u)}Vi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Nr.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var Ws=class extends ns{constructor(t){super(t)}load(t,e,n,s){let r=new Pe,a=new co(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},is=class extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Xs=class extends is{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ga=new oe,bl=new R,El=new R,$a=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;bl.setFromMatrixPosition(t.matrixWorld),e.position.copy(bl),El.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(El),e.updateMatrixWorld(),Ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ga,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Dn=class extends Ls{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Za=class extends $a{constructor(){super(new Dn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_i=class extends is{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new Za}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},qs=class extends is{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var lo=class extends Re{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var xc="\\[\\]\\.:\\/",nd=new RegExp("["+xc+"]","g"),yc="[^"+xc+"]",id="[^"+xc.replace("\\.","")+"]",sd=/((?:WC+[\/:])*)/.source.replace("WC",yc),rd=/(WCOD+)?/.source.replace("WCOD",id),od=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yc),ad=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yc),cd=new RegExp("^"+sd+rd+od+ad+"$"),ld=["material","materials","bones","map"],Ja=class{constructor(t,e,n){let s=n||ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nd,"")}static parseTrackName(t){let e=cd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ld.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ce.Composite=Ja;ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray];ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c_=new Float32Array(1);var ss=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ys=class extends mn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function vc(i,t,e,n){let s=hd(n);switch(e){case ac:return i*t;case To:return i*t/s.components*s.byteLength;case wo:return i*t/s.components*s.byteLength;case lc:return i*t*2/s.components*s.byteLength;case Ao:return i*t*2/s.components*s.byteLength;case cc:return i*t*3/s.components*s.byteLength;case en:return i*t*4/s.components*s.byteLength;case Co:return i*t*4/s.components*s.byteLength;case Js:case js:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qs:case tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Io:case Do:return Math.max(i,16)*Math.max(t,8)/4;case Ro:case Po:return Math.max(i,8)*Math.max(t,8)/2;case Lo:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ko:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Go:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $o:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zo:case Jo:case jo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Qo:case ta:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ea:case na:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hd(i){switch(i){case dn:case ic:return{byteLength:1,components:1};case rs:case sc:case os:return{byteLength:2,components:1};case bo:case Eo:return{byteLength:2,components:4};case Jn:case So:case fn:return{byteLength:4,components:1};case rc:case oc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function zh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function dd(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<u.length;p++){let _=u[d],g=u[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){let g=u[p];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pd=`#ifdef USE_ALPHAHASH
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
#endif`,md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_d=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yd=`#ifdef USE_AOMAP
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
#endif`,vd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Md=`#ifdef USE_BATCHING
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
#endif`,Sd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Td=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Ad=`#ifdef USE_BUMPMAP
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
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nd=`#define PI 3.141592653589793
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
} // validated`,Od=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bd=`vec3 transformedNormal = objectNormal;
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
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tf=`#ifdef USE_GRADIENTMAP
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
}`,ef=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rf=`uniform bool receiveShadow;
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
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,af=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uf=`PhysicalMaterial material;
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
#endif`,df=`struct PhysicalMaterial {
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
}`,ff=`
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
#endif`,pf=`#if defined( RE_IndirectDiffuse )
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
#endif`,mf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_f=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bf=`#if defined( USE_POINTS_UV )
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
#endif`,Ef=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Af=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rf=`#ifdef USE_MORPHTARGETS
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
#endif`,If=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Df=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ff=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nf=`#ifdef USE_NORMALMAP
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
#endif`,Of=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jf=`float getShadowMask() {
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
}`,Qf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tp=`#ifdef USE_SKINNING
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
#endif`,ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,np=`#ifdef USE_SKINNING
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
#endif`,ip=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,op=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ap=`#ifdef USE_TRANSMISSION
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
#endif`,cp=`#ifdef USE_TRANSMISSION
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pp=`uniform sampler2D t2D;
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`#include <common>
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
}`,vp=`#if DEPTH_PACKING == 3200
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
}`,Mp=`#define DISTANCE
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
}`,Sp=`#define DISTANCE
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
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ep=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tp=`uniform float scale;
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
}`,wp=`uniform vec3 diffuse;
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
}`,Ap=`#include <common>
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Rp=`#define LAMBERT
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
}`,Ip=`#define LAMBERT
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
}`,Pp=`#define MATCAP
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
}`,Dp=`#define MATCAP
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
}`,Lp=`#define NORMAL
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
}`,Up=`#define NORMAL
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
}`,Fp=`#define PHONG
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
}`,Np=`#define PHONG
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
}`,Op=`#define STANDARD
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
}`,Bp=`#define STANDARD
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
}`,kp=`#define TOON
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
}`,zp=`#define TOON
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
}`,Vp=`uniform float size;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Gp=`#include <common>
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
}`,Wp=`uniform vec3 color;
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
}`,Xp=`uniform float rotation;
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
}`,qp=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:fd,alphahash_pars_fragment:pd,alphamap_fragment:md,alphamap_pars_fragment:gd,alphatest_fragment:_d,alphatest_pars_fragment:xd,aomap_fragment:yd,aomap_pars_fragment:vd,batching_pars_vertex:Md,batching_vertex:Sd,begin_vertex:bd,beginnormal_vertex:Ed,bsdfs:Td,iridescence_fragment:wd,bumpmap_pars_fragment:Ad,clipping_planes_fragment:Cd,clipping_planes_pars_fragment:Rd,clipping_planes_pars_vertex:Id,clipping_planes_vertex:Pd,color_fragment:Dd,color_pars_fragment:Ld,color_pars_vertex:Ud,color_vertex:Fd,common:Nd,cube_uv_reflection_fragment:Od,defaultnormal_vertex:Bd,displacementmap_pars_vertex:kd,displacementmap_vertex:zd,emissivemap_fragment:Vd,emissivemap_pars_fragment:Hd,colorspace_fragment:Gd,colorspace_pars_fragment:Wd,envmap_fragment:Xd,envmap_common_pars_fragment:qd,envmap_pars_fragment:Yd,envmap_pars_vertex:Kd,envmap_physical_pars_fragment:of,envmap_vertex:$d,fog_vertex:Zd,fog_pars_vertex:Jd,fog_fragment:jd,fog_pars_fragment:Qd,gradientmap_pars_fragment:tf,lightmap_pars_fragment:ef,lights_lambert_fragment:nf,lights_lambert_pars_fragment:sf,lights_pars_begin:rf,lights_toon_fragment:af,lights_toon_pars_fragment:cf,lights_phong_fragment:lf,lights_phong_pars_fragment:hf,lights_physical_fragment:uf,lights_physical_pars_fragment:df,lights_fragment_begin:ff,lights_fragment_maps:pf,lights_fragment_end:mf,logdepthbuf_fragment:gf,logdepthbuf_pars_fragment:_f,logdepthbuf_pars_vertex:xf,logdepthbuf_vertex:yf,map_fragment:vf,map_pars_fragment:Mf,map_particle_fragment:Sf,map_particle_pars_fragment:bf,metalnessmap_fragment:Ef,metalnessmap_pars_fragment:Tf,morphinstance_vertex:wf,morphcolor_vertex:Af,morphnormal_vertex:Cf,morphtarget_pars_vertex:Rf,morphtarget_vertex:If,normal_fragment_begin:Pf,normal_fragment_maps:Df,normal_pars_fragment:Lf,normal_pars_vertex:Uf,normal_vertex:Ff,normalmap_pars_fragment:Nf,clearcoat_normal_fragment_begin:Of,clearcoat_normal_fragment_maps:Bf,clearcoat_pars_fragment:kf,iridescence_pars_fragment:zf,opaque_fragment:Vf,packing:Hf,premultiplied_alpha_fragment:Gf,project_vertex:Wf,dithering_fragment:Xf,dithering_pars_fragment:qf,roughnessmap_fragment:Yf,roughnessmap_pars_fragment:Kf,shadowmap_pars_fragment:$f,shadowmap_pars_vertex:Zf,shadowmap_vertex:Jf,shadowmask_pars_fragment:jf,skinbase_vertex:Qf,skinning_pars_vertex:tp,skinning_vertex:ep,skinnormal_vertex:np,specularmap_fragment:ip,specularmap_pars_fragment:sp,tonemapping_fragment:rp,tonemapping_pars_fragment:op,transmission_fragment:ap,transmission_pars_fragment:cp,uv_pars_fragment:lp,uv_pars_vertex:hp,uv_vertex:up,worldpos_vertex:dp,background_vert:fp,background_frag:pp,backgroundCube_vert:mp,backgroundCube_frag:gp,cube_vert:_p,cube_frag:xp,depth_vert:yp,depth_frag:vp,distanceRGBA_vert:Mp,distanceRGBA_frag:Sp,equirect_vert:bp,equirect_frag:Ep,linedashed_vert:Tp,linedashed_frag:wp,meshbasic_vert:Ap,meshbasic_frag:Cp,meshlambert_vert:Rp,meshlambert_frag:Ip,meshmatcap_vert:Pp,meshmatcap_frag:Dp,meshnormal_vert:Lp,meshnormal_frag:Up,meshphong_vert:Fp,meshphong_frag:Np,meshphysical_vert:Op,meshphysical_frag:Bp,meshtoon_vert:kp,meshtoon_frag:zp,points_vert:Vp,points_frag:Hp,shadow_vert:Gp,shadow_frag:Wp,sprite_vert:Xp,sprite_frag:qp},ot={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},yn={basic:{uniforms:Le([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Le([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Le([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Le([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Le([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Le([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Le([ot.points,ot.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Le([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Le([ot.common,ot.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Le([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Le([ot.sprite,ot.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Le([ot.common,ot.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Le([ot.lights,ot.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};yn.physical={uniforms:Le([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var ia={r:0,b:0,g:0},Mi=new hn,Yp=new oe;function Kp(i,t,e,n,s,r,a){let o=new Pt(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function _(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?e:t).get(y)),y}function g(E){let y=!1,w=_(E);w===null?f(o,c):w&&w.isColor&&(f(w,1),y=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,y){let w=_(y);w&&(w.isCubeTexture||w.mapping===$s)?(h===void 0&&(h=new me(new Zi(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:vi(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Mi.copy(y.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yp.makeRotationFromEuler(Mi)),h.material.toneMapped=Wt.getTransfer(w.colorSpace)!==Qt,(u!==w||d!==w.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new me(new Pn(2,2),new un({name:"BackgroundMaterial",uniforms:vi(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(w.colorSpace)!==Qt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,p=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function f(E,y){E.getRGB(ia,gc(i)),n.buffers.color.setClear(ia.r,ia.g,ia.b,y,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,y=1){o.set(E),c=y,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,f(o,c)},render:g,addToRenderList:m,dispose:b}}function $p(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,P,N,z,G){let Y=!1,W=u(z,N,P);r!==W&&(r=W,l(r.object)),Y=p(M,z,N,G),Y&&_(M,z,N,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,y(M,P,N,z),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,P,N){let z=N.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let Y=G[P.id];Y===void 0&&(Y={},G[P.id]=Y);let W=Y[z];return W===void 0&&(W=d(c()),Y[z]=W),W}function d(M){let P=[],N=[],z=[];for(let G=0;G<e;G++)P[G]=0,N[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:z,object:M,attributes:{},index:null}}function p(M,P,N,z){let G=r.attributes,Y=P.attributes,W=0,k=N.getAttributes();for(let B in k)if(k[B].location>=0){let it=G[B],ht=Y[B];if(ht===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor)),it===void 0||it.attribute!==ht||ht&&it.data!==ht.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function _(M,P,N,z){let G={},Y=P.attributes,W=0,k=N.getAttributes();for(let B in k)if(k[B].location>=0){let it=Y[B];it===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(it=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(it=M.instanceColor));let ht={};ht.attribute=it,it&&it.data&&(ht.data=it.data),G[B]=ht,W++}r.attributes=G,r.attributesNum=W,r.index=z}function g(){let M=r.newAttributes;for(let P=0,N=M.length;P<N;P++)M[P]=0}function m(M){f(M,0)}function f(M,P){let N=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;N[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),G[M]!==P&&(i.vertexAttribDivisor(M,P),G[M]=P)}function b(){let M=r.newAttributes,P=r.enabledAttributes;for(let N=0,z=P.length;N<z;N++)P[N]!==M[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function E(M,P,N,z,G,Y,W){W===!0?i.vertexAttribIPointer(M,P,N,G,Y):i.vertexAttribPointer(M,P,N,z,G,Y)}function y(M,P,N,z){g();let G=z.attributes,Y=N.getAttributes(),W=P.defaultAttributeValues;for(let k in Y){let B=Y[k];if(B.location>=0){let j=G[k];if(j===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),j!==void 0){let it=j.normalized,ht=j.itemSize,Ft=t.get(j);if(Ft===void 0)continue;let qt=Ft.buffer,jt=Ft.type,$t=Ft.bytesPerElement,K=jt===i.INT||jt===i.UNSIGNED_INT||j.gpuType===So;if(j.isInterleavedBufferAttribute){let J=j.data,ft=J.stride,Dt=j.offset;if(J.isInstancedInterleavedBuffer){for(let St=0;St<B.locationSize;St++)f(B.location+St,J.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let St=0;St<B.locationSize;St++)m(B.location+St);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let St=0;St<B.locationSize;St++)E(B.location+St,ht/B.locationSize,jt,it,ft*$t,(Dt+ht/B.locationSize*St)*$t,K)}else{if(j.isInstancedBufferAttribute){for(let J=0;J<B.locationSize;J++)f(B.location+J,j.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let J=0;J<B.locationSize;J++)m(B.location+J);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let J=0;J<B.locationSize;J++)E(B.location+J,ht/B.locationSize,jt,it,ht*$t,ht/B.locationSize*J*$t,K)}}else if(W!==void 0){let it=W[k];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(B.location,it);break;case 3:i.vertexAttrib3fv(B.location,it);break;case 4:i.vertexAttrib4fv(B.location,it);break;default:i.vertexAttrib1fv(B.location,it)}}}}b()}function w(){L();for(let M in n){let P=n[M];for(let N in P){let z=P[N];for(let G in z)h(z[G].object),delete z[G];delete P[N]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let N in P){let z=P[N];for(let G in z)h(z[G].object),delete z[G];delete P[N]}delete n[M.id]}function I(M){for(let P in n){let N=n[P];if(N[M.id]===void 0)continue;let z=N[M.id];for(let G in z)h(z[G].object),delete z[G];delete N[M.id]}}function L(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:g,enableAttribute:m,disableUnusedAttributes:b}}function Zp(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_];e.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<l.length;_++)a(l[_],h[_],d[_]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let _=0;for(let g=0;g<u;g++)_+=h[g]*d[g];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Jp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==en&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let L=I===os&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==dn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==fn&&!L)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=_>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:w,maxSamples:A}}function jp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new je,o=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let _=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,E=b*4,y=f.clippingState||null;c.value=y,y=h(_,d,E,p);for(let w=0;w!==E;++w)y[w]=e[w];f.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,_){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,_!==!0||m===null){let f=p+g*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let E=0,y=p;E!==g;++E,y+=4)a.copy(u[E]).applyMatrix4(b,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Qp(i){let t=new WeakMap;function e(a,o){return o===yo?a.mapping=xi:o===vo&&(a.mapping=yi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===yo||o===vo)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new qr(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var us=4,_h=[.125,.215,.35,.446,.526,.582],Ei=20,Mc=new Dn,xh=new Pt,Sc=null,bc=0,Ec=0,Tc=!1,bi=(1+Math.sqrt(5))/2,hs=1/bi,yh=[new R(-bi,hs,0),new R(bi,hs,0),new R(-hs,0,bi),new R(hs,0,bi),new R(0,bi,-hs),new R(0,bi,hs),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],tm=new R,oa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=tm}=r;Sc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sc,bc,Ec),this._renderer.xr.enabled=Tc,t.scissorTest=!1,sa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xi||t.mapping===yi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:os,format:en,colorSpace:hi,depthBuffer:!1},s=vh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=em(r)),this._blurMaterial=nm(r,t,e)}return s}_compileMaterial(t){let e=new me(this._lodPlanes[0],t);this._renderer.compile(e,Mc)}_sceneToCubeUV(t,e,n,s,r){let c=new Re(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(xh),u.toneMapping=Un,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let g=new ze({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),m=new me(new Zi,g),f=!1,b=t.background;b?b.isColor&&(g.color.copy(b),t.background=null,f=!0):(g.color.copy(xh),f=!0);for(let E=0;E<6;E++){let y=E%3;y===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[E],r.y,r.z)):y===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[E]));let w=this._cubeSize;sa(s,y*w,E>2?w:0,w,w),u.setRenderTarget(s),f&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===xi||t.mapping===yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new me(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;sa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Mc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=yh[(s-r-1)%yh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new me(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ei-1),g=r/_,m=isFinite(r)?1+Math.floor(h*g):Ei;m>Ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);let f=[],b=0;for(let I=0;I<Ei;++I){let L=I/g,S=Math.exp(-L*L/2);f.push(S),I===0?b+=S:I<m&&(b+=2*S)}for(let I=0;I<f.length;I++)f[I]=f[I]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:E}=this;d.dTheta.value=_,d.mipInt.value=E-n;let y=this._sizeLods[s],w=3*y*(s>E-us?s-E+us:0),A=4*(this._cubeSize-y);sa(e,w,A,3*y,2*y),c.setRenderTarget(e),c.render(u,Mc)}};function em(i){let t=[],e=[],n=[],s=i,r=i-us+1+_h.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-us?c=_h[a-i+us-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,_=6,g=3,m=2,f=1,b=new Float32Array(g*_*p),E=new Float32Array(m*_*p),y=new Float32Array(f*_*p);for(let A=0;A<p;A++){let I=A%3*2/3-1,L=A>2?0:-1,S=[I,L,0,I+2/3,L,0,I+2/3,L+1,0,I,L,0,I+2/3,L+1,0,I,L+1,0];b.set(S,g*_*A),E.set(d,m*_*A);let M=[A,A,A,A,A,A];y.set(M,f*_*A)}let w=new De;w.setAttribute("position",new Ie(b,g)),w.setAttribute("uv",new Ie(E,m)),w.setAttribute("faceIndex",new Ie(y,f)),t.push(w),s>us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function vh(i,t,e){let n=new gn(i,t,e);return n.texture.mapping=$s,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function nm(i,t,e){let n=new Float32Array(Ei),s=new R(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Mh(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Sh(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Fc(){return`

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
	`}function im(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===yo||c===vo,h=c===xi||c===yi;if(l||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new oa(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new oa(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function sm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ki("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function rm(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let _ in d.attributes)t.remove(d.attributes[_]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER)}function l(u){let d=[],p=u.index,_=u.attributes.position,g=0;if(p!==null){let b=p.array;g=p.version;for(let E=0,y=b.length;E<y;E+=3){let w=b[E+0],A=b[E+1],I=b[E+2];d.push(w,A,A,I,I,w)}}else if(_!==void 0){let b=_.array;g=_.version;for(let E=0,y=b.length/3-1;E<y;E+=3){let w=E+0,A=E+1,I=E+2;d.push(w,A,A,I,I,w)}}else return;let m=new(mc(d)?Ds:Ps)(d,1);m.version=g;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function om(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function l(d,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,d*a,_),e.update(p,n,_))}function h(d,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,_);let m=0;for(let f=0;f<_;f++)m+=p[f];e.update(m,n,1)}function u(d,p,_,g){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,g,0,_);let f=0;for(let b=0;b<_;b++)f+=p[b]*g[b];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function am(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cm(i,t,e){let n=new WeakMap,s=new pe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let S=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],E=0;p===!0&&(E=1),_===!0&&(E=2),g===!0&&(E=3);let y=o.attributes.position.count*E,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*w*4*u),I=new Rs(A,y,w,u);I.type=fn,I.needsUpdate=!0;let L=E*4;for(let M=0;M<u;M++){let P=m[M],N=f[M],z=b[M],G=y*w*4*M;for(let Y=0;Y<P.count;Y++){let W=Y*L;p===!0&&(s.fromBufferAttribute(P,Y),A[G+W+0]=s.x,A[G+W+1]=s.y,A[G+W+2]=s.z,A[G+W+3]=0),_===!0&&(s.fromBufferAttribute(N,Y),A[G+W+4]=s.x,A[G+W+5]=s.y,A[G+W+6]=s.z,A[G+W+7]=0),g===!0&&(s.fromBufferAttribute(z,Y),A[G+W+8]=s.x,A[G+W+9]=s.y,A[G+W+10]=s.z,A[G+W+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new It(y,w)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];let _=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function lm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Vh=new Pe,bh=new Os(1,1),Hh=new Rs,Gh=new Wr,Wh=new Us,Eh=[],Th=[],wh=new Float32Array(16),Ah=new Float32Array(9),Ch=new Float32Array(4);function fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Eh[s];if(r===void 0&&(r=new Float32Array(s),Eh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ca(i,t){let e=Th[t];e===void 0&&(e=new Int32Array(t),Th[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function hm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2fv(this.addr,t),Me(e,t)}}function dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ve(e,t))return;i.uniform3fv(this.addr,t),Me(e,t)}}function fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4fv(this.addr,t),Me(e,t)}}function pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(ve(e,n))return;Ch.set(n),i.uniformMatrix2fv(this.addr,!1,Ch),Me(e,n)}}function mm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(ve(e,n))return;Ah.set(n),i.uniformMatrix3fv(this.addr,!1,Ah),Me(e,n)}}function gm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(ve(e,n))return;wh.set(n),i.uniformMatrix4fv(this.addr,!1,wh),Me(e,n)}}function _m(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2iv(this.addr,t),Me(e,t)}}function ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;i.uniform3iv(this.addr,t),Me(e,t)}}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4iv(this.addr,t),Me(e,t)}}function Mm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2uiv(this.addr,t),Me(e,t)}}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;i.uniform3uiv(this.addr,t),Me(e,t)}}function Em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4uiv(this.addr,t),Me(e,t)}}function Tm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bh.compareFunction=uc,r=bh):r=Vh,e.setTexture2D(t||r,s)}function wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gh,s)}function Am(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wh,s)}function Cm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hh,s)}function Rm(i){switch(i){case 5126:return hm;case 35664:return um;case 35665:return dm;case 35666:return fm;case 35674:return pm;case 35675:return mm;case 35676:return gm;case 5124:case 35670:return _m;case 35667:case 35671:return xm;case 35668:case 35672:return ym;case 35669:case 35673:return vm;case 5125:return Mm;case 36294:return Sm;case 36295:return bm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return Cm}}function Im(i,t){i.uniform1fv(this.addr,t)}function Pm(i,t){let e=fs(t,this.size,2);i.uniform2fv(this.addr,e)}function Dm(i,t){let e=fs(t,this.size,3);i.uniform3fv(this.addr,e)}function Lm(i,t){let e=fs(t,this.size,4);i.uniform4fv(this.addr,e)}function Um(i,t){let e=fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fm(i,t){let e=fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Nm(i,t){let e=fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Om(i,t){i.uniform1iv(this.addr,t)}function Bm(i,t){i.uniform2iv(this.addr,t)}function km(i,t){i.uniform3iv(this.addr,t)}function zm(i,t){i.uniform4iv(this.addr,t)}function Vm(i,t){i.uniform1uiv(this.addr,t)}function Hm(i,t){i.uniform2uiv(this.addr,t)}function Gm(i,t){i.uniform3uiv(this.addr,t)}function Wm(i,t){i.uniform4uiv(this.addr,t)}function Xm(i,t,e){let n=this.cache,s=t.length,r=ca(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Vh,r[a])}function qm(i,t,e){let n=this.cache,s=t.length,r=ca(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gh,r[a])}function Ym(i,t,e){let n=this.cache,s=t.length,r=ca(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Wh,r[a])}function Km(i,t,e){let n=this.cache,s=t.length,r=ca(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hh,r[a])}function $m(i){switch(i){case 5126:return Im;case 35664:return Pm;case 35665:return Dm;case 35666:return Lm;case 35674:return Um;case 35675:return Fm;case 35676:return Nm;case 5124:case 35670:return Om;case 35667:case 35671:return Bm;case 35668:case 35672:return km;case 35669:case 35673:return zm;case 5125:return Vm;case 36294:return Hm;case 36295:return Gm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return Km}}var Ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Rm(e.type)}},Cc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$m(e.type)}},Rc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},wc=/(\w+)(\])?(\[|\.)?/g;function Rh(i,t){i.seq.push(t),i.map[t.id]=t}function Zm(i,t,e){let n=i.name,s=n.length;for(wc.lastIndex=0;;){let r=wc.exec(n),a=wc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Rh(e,l===void 0?new Ac(o,i,t):new Cc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Rc(o),Rh(e,u)),e=u}}}var ds=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Zm(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ih(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Jm=37297,jm=0;function Qm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ph=new Ot;function tg(i){Wt._getMatrix(Ph,Wt.workingColorSpace,i);let t=`mat3( ${Ph.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(i)){case As:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Dh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Qm(i.getShaderSource(t),o)}else return r}function eg(i,t){let e=tg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ng(i,t){let e;switch(t){case Kl:e="Linear";break;case $l:e="Reinhard";break;case Zl:e="Cineon";break;case Jl:e="ACESFilmic";break;case Ql:e="AgX";break;case th:e="Neutral";break;case jl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ra=new R;function ig(){Wt.getLuminanceCoefficients(ra);let i=ra.x.toFixed(4),t=ra.y.toFixed(4),e=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function rg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function og(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function er(i){return i!==""}function Lh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(i){return i.replace(ag,lg)}var cg=new Map;function lg(i,t){let e=Vt[t];if(e===void 0){let n=cg.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ic(e)}var hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fh(i){return i.replace(hg,ug)}function ug(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function dg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ks?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Al?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xn&&(t="SHADOWMAP_TYPE_VSM"),t}function fg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xi:case yi:t="ENVMAP_TYPE_CUBE";break;case $s:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case yi:t="ENVMAP_MODE_REFRACTION";break}return t}function mg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xo:t="ENVMAP_BLENDING_MULTIPLY";break;case ql:t="ENVMAP_BLENDING_MIX";break;case Yl:t="ENVMAP_BLENDING_ADD";break}return t}function gg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function _g(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=dg(e),l=fg(e),h=pg(e),u=mg(e),d=gg(e),p=sg(e),_=rg(r),g=s.createProgram(),m,f,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(er).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(er).join(`
`),f.length>0&&(f+=`
`)):(m=[Nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),f=[Nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Un?"#define TONE_MAPPING":"",e.toneMapping!==Un?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Un?ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,eg("linearToOutputTexel",e.outputColorSpace),ig(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(er).join(`
`)),a=Ic(a),a=Lh(a,e),a=Uh(a,e),o=Ic(o),o=Lh(o,e),o=Uh(o,e),a=Fh(a),o=Fh(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let E=b+m+a,y=b+f+o,w=Ih(s,s.VERTEX_SHADER,E),A=Ih(s,s.FRAGMENT_SHADER,y);s.attachShader(g,w),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function I(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(w)||"",G=s.getShaderInfoLog(A)||"",Y=N.trim(),W=z.trim(),k=G.trim(),B=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,A);else{let it=Dh(s,w,"vertex"),ht=Dh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Y+`
`+it+`
`+ht)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(W===""||k==="")&&(j=!1);j&&(P.diagnostics={runnable:B,programLog:Y,vertexShader:{log:W,prefix:m},fragmentShader:{log:k,prefix:f}})}s.deleteShader(w),s.deleteShader(A),L=new ds(s,g),S=og(s,g)}let L;this.getUniforms=function(){return L===void 0&&I(this),L};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,Jm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jm++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=A,this}var xg=0,Pc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dc(t),e.set(t,n)),n}},Dc=class{constructor(t){this.id=xg++,this.code=t,this.usedTimes=0}};function yg(i,t,e,n,s,r,a){let o=new Is,c=new Pc,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,P,N,z){let G=N.fog,Y=z.geometry,W=S.isMeshStandardMaterial?N.environment:null,k=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),B=k&&k.mapping===$s?k.image.height:null,j=_[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let it=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ht=it!==void 0?it.length:0,Ft=0;Y.morphAttributes.position!==void 0&&(Ft=1),Y.morphAttributes.normal!==void 0&&(Ft=2),Y.morphAttributes.color!==void 0&&(Ft=3);let qt,jt,$t,K;if(j){let Zt=yn[j];qt=Zt.vertexShader,jt=Zt.fragmentShader}else qt=S.vertexShader,jt=S.fragmentShader,c.update(S),$t=c.getVertexShaderID(S),K=c.getFragmentShaderID(S);let J=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),Dt=z.isInstancedMesh===!0,St=z.isBatchedMesh===!0,Gt=!!S.map,we=!!S.matcap,C=!!k,he=!!S.aoMap,Nt=!!S.lightMap,Ct=!!S.bumpMap,gt=!!S.normalMap,ue=!!S.displacementMap,_t=!!S.emissiveMap,kt=!!S.metalnessMap,be=!!S.roughnessMap,_e=S.anisotropy>0,T=S.clearcoat>0,x=S.dispersion>0,O=S.iridescence>0,q=S.sheen>0,Z=S.transmission>0,X=_e&&!!S.anisotropyMap,Mt=T&&!!S.clearcoatMap,st=T&&!!S.clearcoatNormalMap,xt=T&&!!S.clearcoatRoughnessMap,yt=O&&!!S.iridescenceMap,et=O&&!!S.iridescenceThicknessMap,lt=q&&!!S.sheenColorMap,At=q&&!!S.sheenRoughnessMap,vt=!!S.specularMap,at=!!S.specularColorMap,Bt=!!S.specularIntensityMap,D=Z&&!!S.transmissionMap,nt=Z&&!!S.thicknessMap,rt=!!S.gradientMap,dt=!!S.alphaMap,Q=S.alphaTest>0,$=!!S.alphaHash,mt=!!S.extensions,Lt=Un;S.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Lt=i.toneMapping);let re={shaderID:j,shaderType:S.type,shaderName:S.name,vertexShader:qt,fragmentShader:jt,defines:S.defines,customVertexShaderID:$t,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:St,batchingColor:St&&z._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&z.instanceColor!==null,instancingMorph:Dt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:hi,alphaToCoverage:!!S.alphaToCoverage,map:Gt,matcap:we,envMap:C,envMapMode:C&&k.mapping,envMapCubeUVHeight:B,aoMap:he,lightMap:Nt,bumpMap:Ct,normalMap:gt,displacementMap:d&&ue,emissiveMap:_t,normalMapObjectSpace:gt&&S.normalMapType===sh,normalMapTangentSpace:gt&&S.normalMapType===hc,metalnessMap:kt,roughnessMap:be,anisotropy:_e,anisotropyMap:X,clearcoat:T,clearcoatMap:Mt,clearcoatNormalMap:st,clearcoatRoughnessMap:xt,dispersion:x,iridescence:O,iridescenceMap:yt,iridescenceThicknessMap:et,sheen:q,sheenColorMap:lt,sheenRoughnessMap:At,specularMap:vt,specularColorMap:at,specularIntensityMap:Bt,transmission:Z,transmissionMap:D,thicknessMap:nt,gradientMap:rt,opaque:S.transparent===!1&&S.blending===ci&&S.alphaToCoverage===!1,alphaMap:dt,alphaTest:Q,alphaHash:$,combine:S.combine,mapUv:Gt&&g(S.map.channel),aoMapUv:he&&g(S.aoMap.channel),lightMapUv:Nt&&g(S.lightMap.channel),bumpMapUv:Ct&&g(S.bumpMap.channel),normalMapUv:gt&&g(S.normalMap.channel),displacementMapUv:ue&&g(S.displacementMap.channel),emissiveMapUv:_t&&g(S.emissiveMap.channel),metalnessMapUv:kt&&g(S.metalnessMap.channel),roughnessMapUv:be&&g(S.roughnessMap.channel),anisotropyMapUv:X&&g(S.anisotropyMap.channel),clearcoatMapUv:Mt&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:st&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:et&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:At&&g(S.sheenRoughnessMap.channel),specularMapUv:vt&&g(S.specularMap.channel),specularColorMapUv:at&&g(S.specularColorMap.channel),specularIntensityMapUv:Bt&&g(S.specularIntensityMap.channel),transmissionMapUv:D&&g(S.transmissionMap.channel),thicknessMapUv:nt&&g(S.thicknessMap.channel),alphaMapUv:dt&&g(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(gt||_e),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Y.attributes.uv&&(Gt||dt),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:z.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Ft,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Lt,decodeVideoTexture:Gt&&S.map.isVideoTexture===!0&&Wt.getTransfer(S.map.colorSpace)===Qt,decodeVideoTextureEmissive:_t&&S.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(S.emissiveMap.colorSpace)===Qt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Oe,flipSided:S.side===Ne,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:mt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&S.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function f(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(b(M,S),E(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function E(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let M=_[S.type],P;if(M){let N=yn[M];P=mh.clone(N.uniforms)}else P=S.uniforms;return P}function w(S,M){let P;for(let N=0,z=h.length;N<z;N++){let G=h[N];if(G.cacheKey===M){P=G,++P.usedTimes;break}}return P===void 0&&(P=new _g(i,M,S,r),h.push(P)),P}function A(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function I(S){c.remove(S)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:w,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:L}}function vg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Mg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Oh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,_,g,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=_,f.renderOrder=u.renderOrder,f.z=g,f.group=m),t++,f}function o(u,d,p,_,g,m){let f=a(u,d,p,_,g,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,_,g,m){let f=a(u,d,p,_,g,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||Mg),n.length>1&&n.sort(d||Oh),s.length>1&&s.sort(d||Oh)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Sg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Bh,i.set(n,[a])):s>=r.length?(a=new Bh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function bg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Pt};break;case"SpotLight":e={position:new R,direction:new R,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function Eg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Tg=0;function wg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ag(i){let t=new bg,e=Eg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let s=new R,r=new oe,a=new oe;function o(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,_=0,g=0,m=0,f=0,b=0,E=0,y=0,w=0,A=0,I=0;l.sort(wg);for(let S=0,M=l.length;S<M;S++){let P=l[S],N=P.color,z=P.intensity,G=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*z,u+=N.g*z,d+=N.b*z;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],z);I++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,B=e.get(P);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=P.shadow.matrix,b++}n.directional[p]=W,p++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(N).multiplyScalar(z),W.distance=G,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[g]=W;let k=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,k.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[g]=k.matrix,P.castShadow){let B=e.get(P);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.spotShadow[g]=B,n.spotShadowMap[g]=Y,y++}g++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(N).multiplyScalar(z),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=W,m++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let k=P.shadow,B=e.get(P);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,B.shadowCameraNear=k.camera.near,B.shadowCameraFar=k.camera.far,n.pointShadow[_]=B,n.pointShadowMap[_]=Y,n.pointShadowMatrix[_]=P.shadow.matrix,E++}n.point[_]=W,_++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(z),W.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[f]=W,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==p||L.pointLength!==_||L.spotLength!==g||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==b||L.numPointShadows!==E||L.numSpotShadows!==y||L.numSpotMaps!==w||L.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=y+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=I,L.directionalLength=p,L.pointLength=_,L.spotLength=g,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=b,L.numPointShadows=E,L.numSpotShadows=y,L.numSpotMaps=w,L.numLightProbes=I,n.version=Tg++)}function c(l,h){let u=0,d=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let f=0,b=l.length;f<b;f++){let E=l[f];if(E.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(E.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(E.isRectAreaLight){let y=n.rectArea[_];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function kh(i){let t=new Ag(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Cg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new kh(i),t.set(s,[o])):r>=a.length?(o=new kh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Rg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ig=`uniform sampler2D shadow_pass;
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
}`;function Pg(i,t,e){let n=new Qi,s=new It,r=new It,a=new pe,o=new jr({depthPacking:ih}),c=new Qr,l={},h=e.maxTextureSize,u={[cn]:Ne,[Ne]:cn,[Oe]:Oe},d=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:Rg,fragmentShader:Ig}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let _=new De;_.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new me(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ks;let f=this.type;this.render=function(A,I,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ln),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=f!==xn&&this.type===xn,G=f===xn&&this.type!==xn;for(let Y=0,W=A.length;Y<W;Y++){let k=A[Y],B=k.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let j=B.getFrameExtents();if(s.multiply(j),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,B.mapSize.y=r.y)),B.map===null||z===!0||G===!0){let ht=this.type!==xn?{minFilter:ke,magFilter:ke}:{};B.map!==null&&B.map.dispose(),B.map=new gn(s.x,s.y,ht),B.map.texture.name=k.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let it=B.getViewportCount();for(let ht=0;ht<it;ht++){let Ft=B.getViewport(ht);a.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),N.viewport(a),B.updateMatrices(k,ht),n=B.getFrustum(),y(I,L,B.camera,k,this.type)}B.isPointLightShadow!==!0&&this.type===xn&&b(B,L),B.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,P)};function b(A,I){let L=t.update(g);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new gn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(I,null,L,d,g,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(I,null,L,p,g,null)}function E(A,I,L,S){let M=null,P=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)M=P;else if(M=L.isPointLight===!0?c:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let N=M.uuid,z=I.uuid,G=l[N];G===void 0&&(G={},l[N]=G);let Y=G[z];Y===void 0&&(Y=M.clone(),G[z]=Y,I.addEventListener("dispose",w)),M=Y}if(M.visible=I.visible,M.wireframe=I.wireframe,S===xn?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:u[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=i.properties.get(M);N.light=L}return M}function y(A,I,L,S,M){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===xn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let z=t.update(A),G=A.material;if(Array.isArray(G)){let Y=z.groups;for(let W=0,k=Y.length;W<k;W++){let B=Y[W],j=G[B.materialIndex];if(j&&j.visible){let it=E(A,j,S,M);A.onBeforeShadow(i,A,I,L,z,it,B),i.renderBufferDirect(L,null,z,it,A,B),A.onAfterShadow(i,A,I,L,z,it,B)}}}else if(G.visible){let Y=E(A,G,S,M);A.onBeforeShadow(i,A,I,L,z,Y,null),i.renderBufferDirect(L,null,z,Y,A,null),A.onAfterShadow(i,A,I,L,z,Y,null)}}let N=A.children;for(let z=0,G=N.length;z<G;z++)y(N[z],I,L,S,M)}function w(A){A.target.removeEventListener("dispose",w);for(let L in l){let S=l[L],M=A.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Dg={[ho]:uo,[fo]:go,[po]:_o,[li]:mo,[uo]:ho,[go]:fo,[_o]:po,[mo]:li};function Lg(i,t){function e(){let D=!1,nt=new pe,rt=null,dt=new pe(0,0,0,0);return{setMask:function(Q){rt!==Q&&!D&&(i.colorMask(Q,Q,Q,Q),rt=Q)},setLocked:function(Q){D=Q},setClear:function(Q,$,mt,Lt,re){re===!0&&(Q*=Lt,$*=Lt,mt*=Lt),nt.set(Q,$,mt,Lt),dt.equals(nt)===!1&&(i.clearColor(Q,$,mt,Lt),dt.copy(nt))},reset:function(){D=!1,rt=null,dt.set(-1,0,0,0)}}}function n(){let D=!1,nt=!1,rt=null,dt=null,Q=null;return{setReversed:function($){if(nt!==$){let mt=t.get("EXT_clip_control");$?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),nt=$;let Lt=Q;Q=null,this.setClear(Lt)}},getReversed:function(){return nt},setTest:function($){$?J(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function($){rt!==$&&!D&&(i.depthMask($),rt=$)},setFunc:function($){if(nt&&($=Dg[$]),dt!==$){switch($){case ho:i.depthFunc(i.NEVER);break;case uo:i.depthFunc(i.ALWAYS);break;case fo:i.depthFunc(i.LESS);break;case li:i.depthFunc(i.LEQUAL);break;case po:i.depthFunc(i.EQUAL);break;case mo:i.depthFunc(i.GEQUAL);break;case go:i.depthFunc(i.GREATER);break;case _o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=$}},setLocked:function($){D=$},setClear:function($){Q!==$&&(nt&&($=1-$),i.clearDepth($),Q=$)},reset:function(){D=!1,rt=null,dt=null,Q=null,nt=!1}}}function s(){let D=!1,nt=null,rt=null,dt=null,Q=null,$=null,mt=null,Lt=null,re=null;return{setTest:function(Zt){D||(Zt?J(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(Zt){nt!==Zt&&!D&&(i.stencilMask(Zt),nt=Zt)},setFunc:function(Zt,Mn,pn){(rt!==Zt||dt!==Mn||Q!==pn)&&(i.stencilFunc(Zt,Mn,pn),rt=Zt,dt=Mn,Q=pn)},setOp:function(Zt,Mn,pn){($!==Zt||mt!==Mn||Lt!==pn)&&(i.stencilOp(Zt,Mn,pn),$=Zt,mt=Mn,Lt=pn)},setLocked:function(Zt){D=Zt},setClear:function(Zt){re!==Zt&&(i.clearStencil(Zt),re=Zt)},reset:function(){D=!1,nt=null,rt=null,dt=null,Q=null,$=null,mt=null,Lt=null,re=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],_=null,g=!1,m=null,f=null,b=null,E=null,y=null,w=null,A=null,I=new Pt(0,0,0),L=0,S=!1,M=null,P=null,N=null,z=null,G=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,k=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(B)[1]),W=k>=1):B.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),W=k>=2);let j=null,it={},ht=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),qt=new pe().fromArray(ht),jt=new pe().fromArray(Ft);function $t(D,nt,rt,dt){let Q=new Uint8Array(4),$=i.createTexture();i.bindTexture(D,$),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<rt;mt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,Q):i.texImage2D(nt+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Q);return $}let K={};K[i.TEXTURE_2D]=$t(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=$t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=$t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=$t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(li),Ct(!1),gt(ja),J(i.CULL_FACE),he(Ln);function J(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function ft(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Dt(D,nt){return u[D]!==nt?(i.bindFramebuffer(D,nt),u[D]=nt,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=nt),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function St(D,nt){let rt=p,dt=!1;if(D){rt=d.get(nt),rt===void 0&&(rt=[],d.set(nt,rt));let Q=D.textures;if(rt.length!==Q.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let $=0,mt=Q.length;$<mt;$++)rt[$]=i.COLOR_ATTACHMENT0+$;rt.length=Q.length,dt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,dt=!0);dt&&i.drawBuffers(rt)}function Gt(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let we={[Xn]:i.FUNC_ADD,[Rl]:i.FUNC_SUBTRACT,[Il]:i.FUNC_REVERSE_SUBTRACT};we[Pl]=i.MIN,we[Dl]=i.MAX;let C={[Ll]:i.ZERO,[Ul]:i.ONE,[Fl]:i.SRC_COLOR,[Or]:i.SRC_ALPHA,[Vl]:i.SRC_ALPHA_SATURATE,[kl]:i.DST_COLOR,[Ol]:i.DST_ALPHA,[Nl]:i.ONE_MINUS_SRC_COLOR,[Br]:i.ONE_MINUS_SRC_ALPHA,[zl]:i.ONE_MINUS_DST_COLOR,[Bl]:i.ONE_MINUS_DST_ALPHA,[Hl]:i.CONSTANT_COLOR,[Gl]:i.ONE_MINUS_CONSTANT_COLOR,[Wl]:i.CONSTANT_ALPHA,[Xl]:i.ONE_MINUS_CONSTANT_ALPHA};function he(D,nt,rt,dt,Q,$,mt,Lt,re,Zt){if(D===Ln){g===!0&&(ft(i.BLEND),g=!1);return}if(g===!1&&(J(i.BLEND),g=!0),D!==Cl){if(D!==m||Zt!==S){if((f!==Xn||y!==Xn)&&(i.blendEquation(i.FUNC_ADD),f=Xn,y=Xn),Zt)switch(D){case ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qa:i.blendFunc(i.ONE,i.ONE);break;case tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ec:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,E=null,w=null,A=null,I.set(0,0,0),L=0,m=D,S=Zt}return}Q=Q||nt,$=$||rt,mt=mt||dt,(nt!==f||Q!==y)&&(i.blendEquationSeparate(we[nt],we[Q]),f=nt,y=Q),(rt!==b||dt!==E||$!==w||mt!==A)&&(i.blendFuncSeparate(C[rt],C[dt],C[$],C[mt]),b=rt,E=dt,w=$,A=mt),(Lt.equals(I)===!1||re!==L)&&(i.blendColor(Lt.r,Lt.g,Lt.b,re),I.copy(Lt),L=re),m=D,S=!1}function Nt(D,nt){D.side===Oe?ft(i.CULL_FACE):J(i.CULL_FACE);let rt=D.side===Ne;nt&&(rt=!rt),Ct(rt),D.blending===ci&&D.transparent===!1?he(Ln):he(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let dt=D.stencilWrite;o.setTest(dt),dt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),_t(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function gt(D){D!==Tl?(J(i.CULL_FACE),D!==P&&(D===ja?i.cullFace(i.BACK):D===wl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),P=D}function ue(D){D!==N&&(W&&i.lineWidth(D),N=D)}function _t(D,nt,rt){D?(J(i.POLYGON_OFFSET_FILL),(z!==nt||G!==rt)&&(i.polygonOffset(nt,rt),z=nt,G=rt)):ft(i.POLYGON_OFFSET_FILL)}function kt(D){D?J(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function be(D){D===void 0&&(D=i.TEXTURE0+Y-1),j!==D&&(i.activeTexture(D),j=D)}function _e(D,nt,rt){rt===void 0&&(j===null?rt=i.TEXTURE0+Y-1:rt=j);let dt=it[rt];dt===void 0&&(dt={type:void 0,texture:void 0},it[rt]=dt),(dt.type!==D||dt.texture!==nt)&&(j!==rt&&(i.activeTexture(rt),j=rt),i.bindTexture(D,nt||K[D]),dt.type=D,dt.texture=nt)}function T(){let D=it[j];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function st(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function lt(D){qt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),qt.copy(D))}function At(D){jt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),jt.copy(D))}function vt(D,nt){let rt=l.get(nt);rt===void 0&&(rt=new WeakMap,l.set(nt,rt));let dt=rt.get(D);dt===void 0&&(dt=i.getUniformBlockIndex(nt,D.name),rt.set(D,dt))}function at(D,nt){let dt=l.get(nt).get(D);c.get(nt)!==dt&&(i.uniformBlockBinding(nt,dt,D.__bindingPointIndex),c.set(nt,dt))}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,it={},u={},d=new WeakMap,p=[],_=null,g=!1,m=null,f=null,b=null,E=null,y=null,w=null,A=null,I=new Pt(0,0,0),L=0,S=!1,M=null,P=null,N=null,z=null,G=null,qt.set(0,0,i.canvas.width,i.canvas.height),jt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:ft,bindFramebuffer:Dt,drawBuffers:St,useProgram:Gt,setBlending:he,setMaterial:Nt,setFlipSided:Ct,setCullFace:gt,setLineWidth:ue,setPolygonOffset:_t,setScissorTest:kt,activeTexture:be,bindTexture:_e,unbindTexture:T,compressedTexImage2D:x,compressedTexImage3D:O,texImage2D:yt,texImage3D:et,updateUBOMapping:vt,uniformBlockBinding:at,texStorage2D:st,texStorage3D:xt,texSubImage2D:q,texSubImage3D:Z,compressedTexSubImage2D:X,compressedTexSubImage3D:Mt,scissor:lt,viewport:At,reset:Bt}}function Ug(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new It,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,x){return p?new OffscreenCanvas(T,x):Yi("canvas")}function g(T,x,O){let q=1,Z=_e(T);if((Z.width>O||Z.height>O)&&(q=O/Math.max(Z.width,Z.height)),q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let X=Math.floor(q*Z.width),Mt=Math.floor(q*Z.height);u===void 0&&(u=_(X,Mt));let st=x?_(X,Mt):u;return st.width=X,st.height=Mt,st.getContext("2d").drawImage(T,0,0,X,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+X+"x"+Mt+")."),st}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){i.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,x,O,q,Z=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let X=x;if(x===i.RED&&(O===i.FLOAT&&(X=i.R32F),O===i.HALF_FLOAT&&(X=i.R16F),O===i.UNSIGNED_BYTE&&(X=i.R8)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.R8UI),O===i.UNSIGNED_SHORT&&(X=i.R16UI),O===i.UNSIGNED_INT&&(X=i.R32UI),O===i.BYTE&&(X=i.R8I),O===i.SHORT&&(X=i.R16I),O===i.INT&&(X=i.R32I)),x===i.RG&&(O===i.FLOAT&&(X=i.RG32F),O===i.HALF_FLOAT&&(X=i.RG16F),O===i.UNSIGNED_BYTE&&(X=i.RG8)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RG8UI),O===i.UNSIGNED_SHORT&&(X=i.RG16UI),O===i.UNSIGNED_INT&&(X=i.RG32UI),O===i.BYTE&&(X=i.RG8I),O===i.SHORT&&(X=i.RG16I),O===i.INT&&(X=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGB8UI),O===i.UNSIGNED_SHORT&&(X=i.RGB16UI),O===i.UNSIGNED_INT&&(X=i.RGB32UI),O===i.BYTE&&(X=i.RGB8I),O===i.SHORT&&(X=i.RGB16I),O===i.INT&&(X=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),O===i.UNSIGNED_INT&&(X=i.RGBA32UI),O===i.BYTE&&(X=i.RGBA8I),O===i.SHORT&&(X=i.RGBA16I),O===i.INT&&(X=i.RGBA32I)),x===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),x===i.RGBA){let Mt=Z?As:Wt.getTransfer(q);O===i.FLOAT&&(X=i.RGBA32F),O===i.HALF_FLOAT&&(X=i.RGBA16F),O===i.UNSIGNED_BYTE&&(X=Mt===Qt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function y(T,x){let O;return T?x===null||x===Jn||x===as?O=i.DEPTH24_STENCIL8:x===fn?O=i.DEPTH32F_STENCIL8:x===rs&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Jn||x===as?O=i.DEPTH_COMPONENT24:x===fn?O=i.DEPTH_COMPONENT32F:x===rs&&(O=i.DEPTH_COMPONENT16),O}function w(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==ke&&T.minFilter!==ln?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function A(T){let x=T.target;x.removeEventListener("dispose",A),L(x),x.isVideoTexture&&h.delete(x)}function I(T){let x=T.target;x.removeEventListener("dispose",I),M(x)}function L(T){let x=n.get(T);if(x.__webglInit===void 0)return;let O=T.source,q=d.get(O);if(q){let Z=q[x.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(T),Object.keys(q).length===0&&d.delete(O)}n.remove(T)}function S(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let O=T.source,q=d.get(O);delete q[x.__cacheKey],a.memory.textures--}function M(T){let x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(x.__webglFramebuffer[q]))for(let Z=0;Z<x.__webglFramebuffer[q].length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[q][Z]);else i.deleteFramebuffer(x.__webglFramebuffer[q]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[q])}else{if(Array.isArray(x.__webglFramebuffer))for(let q=0;q<x.__webglFramebuffer.length;q++)i.deleteFramebuffer(x.__webglFramebuffer[q]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let q=0;q<x.__webglColorRenderbuffer.length;q++)x.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[q]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let O=T.textures;for(let q=0,Z=O.length;q<Z;q++){let X=n.get(O[q]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(O[q])}n.remove(T)}let P=0;function N(){P=0}function z(){let T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function G(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function Y(T,x){let O=n.get(T);if(T.isVideoTexture&&kt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){let q=T.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(O,T,x);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function W(T,x){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){K(O,T,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function k(T,x){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){K(O,T,x);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function B(T,x){let O=n.get(T);if(T.version>0&&O.__version!==T.version){J(O,T,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}let j={[kr]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[zr]:i.MIRRORED_REPEAT},it={[ke]:i.NEAREST,[eh]:i.NEAREST_MIPMAP_NEAREST,[Zs]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Mo]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},ht={[rh]:i.NEVER,[uh]:i.ALWAYS,[oh]:i.LESS,[uc]:i.LEQUAL,[ah]:i.EQUAL,[hh]:i.GEQUAL,[ch]:i.GREATER,[lh]:i.NOTEQUAL};function Ft(T,x){if(x.type===fn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===ln||x.magFilter===Mo||x.magFilter===Zs||x.magFilter===Zn||x.minFilter===ln||x.minFilter===Mo||x.minFilter===Zs||x.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,j[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,j[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,j[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,it[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,it[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ht[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ke||x.minFilter!==Zs&&x.minFilter!==Zn||x.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function qt(T,x){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",A));let q=x.source,Z=d.get(q);Z===void 0&&(Z={},d.set(q,Z));let X=G(x);if(X!==T.__cacheKey){Z[X]===void 0&&(Z[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Z[X].usedTimes++;let Mt=Z[T.__cacheKey];Mt!==void 0&&(Z[T.__cacheKey].usedTimes--,Mt.usedTimes===0&&S(x)),T.__cacheKey=X,T.__webglTexture=Z[X].texture}return O}function jt(T,x,O){return Math.floor(Math.floor(T/O)/x)}function $t(T,x,O,q){let X=T.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,O,q,x.data);else{X.sort((et,lt)=>et.start-lt.start);let Mt=0;for(let et=1;et<X.length;et++){let lt=X[Mt],At=X[et],vt=lt.start+lt.count,at=jt(At.start,x.width,4),Bt=jt(lt.start,x.width,4);At.start<=vt+1&&at===Bt&&jt(At.start+At.count-1,x.width,4)===at?lt.count=Math.max(lt.count,At.start+At.count-lt.start):(++Mt,X[Mt]=At)}X.length=Mt+1;let st=i.getParameter(i.UNPACK_ROW_LENGTH),xt=i.getParameter(i.UNPACK_SKIP_PIXELS),yt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let et=0,lt=X.length;et<lt;et++){let At=X[et],vt=Math.floor(At.start/4),at=Math.ceil(At.count/4),Bt=vt%x.width,D=Math.floor(vt/x.width),nt=at,rt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),e.texSubImage2D(i.TEXTURE_2D,0,Bt,D,nt,rt,O,q,x.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,st),i.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function K(T,x,O){let q=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(q=i.TEXTURE_3D);let Z=qt(T,x),X=x.source;e.bindTexture(q,T.__webglTexture,i.TEXTURE0+O);let Mt=n.get(X);if(X.version!==Mt.__version||Z===!0){e.activeTexture(i.TEXTURE0+O);let st=Wt.getPrimaries(Wt.workingColorSpace),xt=x.colorSpace===Fn?null:Wt.getPrimaries(x.colorSpace),yt=x.colorSpace===Fn||st===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let et=g(x.image,!1,s.maxTextureSize);et=be(x,et);let lt=r.convert(x.format,x.colorSpace),At=r.convert(x.type),vt=E(x.internalFormat,lt,At,x.colorSpace,x.isVideoTexture);Ft(q,x);let at,Bt=x.mipmaps,D=x.isVideoTexture!==!0,nt=Mt.__version===void 0||Z===!0,rt=X.dataReady,dt=w(x,et);if(x.isDepthTexture)vt=y(x.format===cs,x.type),nt&&(D?e.texStorage2D(i.TEXTURE_2D,1,vt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,vt,et.width,et.height,0,lt,At,null));else if(x.isDataTexture)if(Bt.length>0){D&&nt&&e.texStorage2D(i.TEXTURE_2D,dt,vt,Bt[0].width,Bt[0].height);for(let Q=0,$=Bt.length;Q<$;Q++)at=Bt[Q],D?rt&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,at.width,at.height,lt,At,at.data):e.texImage2D(i.TEXTURE_2D,Q,vt,at.width,at.height,0,lt,At,at.data);x.generateMipmaps=!1}else D?(nt&&e.texStorage2D(i.TEXTURE_2D,dt,vt,et.width,et.height),rt&&$t(x,et,lt,At)):e.texImage2D(i.TEXTURE_2D,0,vt,et.width,et.height,0,lt,At,et.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){D&&nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,vt,Bt[0].width,Bt[0].height,et.depth);for(let Q=0,$=Bt.length;Q<$;Q++)if(at=Bt[Q],x.format!==en)if(lt!==null)if(D){if(rt)if(x.layerUpdates.size>0){let mt=vc(at.width,at.height,x.format,x.type);for(let Lt of x.layerUpdates){let re=at.data.subarray(Lt*mt/at.data.BYTES_PER_ELEMENT,(Lt+1)*mt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Lt,at.width,at.height,1,lt,re)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,at.width,at.height,et.depth,lt,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,vt,at.width,at.height,et.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,at.width,at.height,et.depth,lt,At,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,vt,at.width,at.height,et.depth,0,lt,At,at.data)}else{D&&nt&&e.texStorage2D(i.TEXTURE_2D,dt,vt,Bt[0].width,Bt[0].height);for(let Q=0,$=Bt.length;Q<$;Q++)at=Bt[Q],x.format!==en?lt!==null?D?rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,at.width,at.height,lt,at.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,vt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?rt&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,at.width,at.height,lt,At,at.data):e.texImage2D(i.TEXTURE_2D,Q,vt,at.width,at.height,0,lt,At,at.data)}else if(x.isDataArrayTexture)if(D){if(nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,vt,et.width,et.height,et.depth),rt)if(x.layerUpdates.size>0){let Q=vc(et.width,et.height,x.format,x.type);for(let $ of x.layerUpdates){let mt=et.data.subarray($*Q/et.data.BYTES_PER_ELEMENT,($+1)*Q/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,et.width,et.height,1,lt,At,mt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,lt,At,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,vt,et.width,et.height,et.depth,0,lt,At,et.data);else if(x.isData3DTexture)D?(nt&&e.texStorage3D(i.TEXTURE_3D,dt,vt,et.width,et.height,et.depth),rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,lt,At,et.data)):e.texImage3D(i.TEXTURE_3D,0,vt,et.width,et.height,et.depth,0,lt,At,et.data);else if(x.isFramebufferTexture){if(nt)if(D)e.texStorage2D(i.TEXTURE_2D,dt,vt,et.width,et.height);else{let Q=et.width,$=et.height;for(let mt=0;mt<dt;mt++)e.texImage2D(i.TEXTURE_2D,mt,vt,Q,$,0,lt,At,null),Q>>=1,$>>=1}}else if(Bt.length>0){if(D&&nt){let Q=_e(Bt[0]);e.texStorage2D(i.TEXTURE_2D,dt,vt,Q.width,Q.height)}for(let Q=0,$=Bt.length;Q<$;Q++)at=Bt[Q],D?rt&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,lt,At,at):e.texImage2D(i.TEXTURE_2D,Q,vt,lt,At,at);x.generateMipmaps=!1}else if(D){if(nt){let Q=_e(et);e.texStorage2D(i.TEXTURE_2D,dt,vt,Q.width,Q.height)}rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,At,et)}else e.texImage2D(i.TEXTURE_2D,0,vt,lt,At,et);m(x)&&f(q),Mt.__version=X.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function J(T,x,O){if(x.image.length!==6)return;let q=qt(T,x),Z=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);let X=n.get(Z);if(Z.version!==X.__version||q===!0){e.activeTexture(i.TEXTURE0+O);let Mt=Wt.getPrimaries(Wt.workingColorSpace),st=x.colorSpace===Fn?null:Wt.getPrimaries(x.colorSpace),xt=x.colorSpace===Fn||Mt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let yt=x.isCompressedTexture||x.image[0].isCompressedTexture,et=x.image[0]&&x.image[0].isDataTexture,lt=[];for(let $=0;$<6;$++)!yt&&!et?lt[$]=g(x.image[$],!0,s.maxCubemapSize):lt[$]=et?x.image[$].image:x.image[$],lt[$]=be(x,lt[$]);let At=lt[0],vt=r.convert(x.format,x.colorSpace),at=r.convert(x.type),Bt=E(x.internalFormat,vt,at,x.colorSpace),D=x.isVideoTexture!==!0,nt=X.__version===void 0||q===!0,rt=Z.dataReady,dt=w(x,At);Ft(i.TEXTURE_CUBE_MAP,x);let Q;if(yt){D&&nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Bt,At.width,At.height);for(let $=0;$<6;$++){Q=lt[$].mipmaps;for(let mt=0;mt<Q.length;mt++){let Lt=Q[mt];x.format!==en?vt!==null?D?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,mt,0,0,Lt.width,Lt.height,vt,Lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,mt,Bt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,mt,0,0,Lt.width,Lt.height,vt,at,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,mt,Bt,Lt.width,Lt.height,0,vt,at,Lt.data)}}}else{if(Q=x.mipmaps,D&&nt){Q.length>0&&dt++;let $=_e(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Bt,$.width,$.height)}for(let $=0;$<6;$++)if(et){D?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,lt[$].width,lt[$].height,vt,at,lt[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Bt,lt[$].width,lt[$].height,0,vt,at,lt[$].data);for(let mt=0;mt<Q.length;mt++){let re=Q[mt].image[$].image;D?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,mt+1,0,0,re.width,re.height,vt,at,re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,mt+1,Bt,re.width,re.height,0,vt,at,re.data)}}else{D?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,vt,at,lt[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Bt,vt,at,lt[$]);for(let mt=0;mt<Q.length;mt++){let Lt=Q[mt];D?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,mt+1,0,0,vt,at,Lt.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,mt+1,Bt,vt,at,Lt.image[$])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),X.__version=Z.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ft(T,x,O,q,Z,X){let Mt=r.convert(O.format,O.colorSpace),st=r.convert(O.type),xt=E(O.internalFormat,Mt,st,O.colorSpace),yt=n.get(x),et=n.get(O);if(et.__renderTarget=x,!yt.__hasExternalTextures){let lt=Math.max(1,x.width>>X),At=Math.max(1,x.height>>X);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,X,xt,lt,At,x.depth,0,Mt,st,null):e.texImage2D(Z,X,xt,lt,At,0,Mt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),_t(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,Z,et.__webglTexture,0,ue(x)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,Z,et.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(T,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let q=x.depthTexture,Z=q&&q.isDepthTexture?q.type:null,X=y(x.stencilBuffer,Z),Mt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=ue(x);_t(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,X,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,X,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,X,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,T)}else{let q=x.textures;for(let Z=0;Z<q.length;Z++){let X=q[Z],Mt=r.convert(X.format,X.colorSpace),st=r.convert(X.type),xt=E(X.internalFormat,Mt,st,X.colorSpace),yt=ue(x);O&&_t(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,xt,x.width,x.height):_t(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,xt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,xt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(x.depthTexture);q.__renderTarget=x,(!q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Y(x.depthTexture,0);let Z=q.__webglTexture,X=ue(x);if(x.depthTexture.format===Xi)_t(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(x.depthTexture.format===cs)_t(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Gt(T){let x=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let q=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),q){let Z=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,q.removeEventListener("dispose",Z)};q.addEventListener("dispose",Z),x.__depthDisposeCallback=Z}x.__boundDepthTexture=q}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let q=T.texture.mipmaps;q&&q.length>0?St(x.__webglFramebuffer[0],T):St(x.__webglFramebuffer,T)}else if(O){x.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[q]),x.__webglDepthbuffer[q]===void 0)x.__webglDepthbuffer[q]=i.createRenderbuffer(),Dt(x.__webglDepthbuffer[q],T,!1);else{let Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,X)}}else{let q=T.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Dt(x.__webglDepthbuffer,T,!1);else{let Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,X)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function we(T,x,O){let q=n.get(T);x!==void 0&&ft(q.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Gt(T)}function C(T){let x=T.texture,O=n.get(T),q=n.get(x);T.addEventListener("dispose",I);let Z=T.textures,X=T.isWebGLCubeRenderTarget===!0,Mt=Z.length>1;if(Mt||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=x.version,a.memory.textures++),X){O.__webglFramebuffer=[];for(let st=0;st<6;st++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[st]=[];for(let xt=0;xt<x.mipmaps.length;xt++)O.__webglFramebuffer[st][xt]=i.createFramebuffer()}else O.__webglFramebuffer[st]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let st=0;st<x.mipmaps.length;st++)O.__webglFramebuffer[st]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let st=0,xt=Z.length;st<xt;st++){let yt=n.get(Z[st]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&_t(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let st=0;st<Z.length;st++){let xt=Z[st];O.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[st]);let yt=r.convert(xt.format,xt.colorSpace),et=r.convert(xt.type),lt=E(xt.internalFormat,yt,et,xt.colorSpace,T.isXRRenderTarget===!0),At=ue(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,At,lt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,O.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,x);for(let st=0;st<6;st++)if(x.mipmaps&&x.mipmaps.length>0)for(let xt=0;xt<x.mipmaps.length;xt++)ft(O.__webglFramebuffer[st][xt],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,xt);else ft(O.__webglFramebuffer[st],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);m(x)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let st=0,xt=Z.length;st<xt;st++){let yt=Z[st],et=n.get(yt),lt=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(lt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,et.__webglTexture),Ft(lt,yt),ft(O.__webglFramebuffer,T,yt,i.COLOR_ATTACHMENT0+st,lt,0),m(yt)&&f(lt)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(st=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,q.__webglTexture),Ft(st,x),x.mipmaps&&x.mipmaps.length>0)for(let xt=0;xt<x.mipmaps.length;xt++)ft(O.__webglFramebuffer[xt],T,x,i.COLOR_ATTACHMENT0,st,xt);else ft(O.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,st,0);m(x)&&f(st),e.unbindTexture()}T.depthBuffer&&Gt(T)}function he(T){let x=T.textures;for(let O=0,q=x.length;O<q;O++){let Z=x[O];if(m(Z)){let X=b(T),Mt=n.get(Z).__webglTexture;e.bindTexture(X,Mt),f(X),e.unbindTexture()}}}let Nt=[],Ct=[];function gt(T){if(T.samples>0){if(_t(T)===!1){let x=T.textures,O=T.width,q=T.height,Z=i.COLOR_BUFFER_BIT,X=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(T),st=x.length>1;if(st)for(let yt=0;yt<x.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);let xt=T.texture.mipmaps;xt&&xt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let yt=0;yt<x.length;yt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[yt]);let et=n.get(x[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,O,q,0,0,O,q,Z,i.NEAREST),c===!0&&(Nt.length=0,Ct.length=0,Nt.push(i.COLOR_ATTACHMENT0+yt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Nt.push(X),Ct.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ct)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let yt=0;yt<x.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[yt]);let et=n.get(x[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ue(T){return Math.min(s.maxSamples,T.samples)}function _t(T){let x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function kt(T){let x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function be(T,x){let O=T.colorSpace,q=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==hi&&O!==Fn&&(Wt.getTransfer(O)===Qt?(q!==en||Z!==dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function _e(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=Y,this.setTexture2DArray=W,this.setTexture3D=k,this.setTextureCube=B,this.rebindTextures=we,this.setupRenderTarget=C,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=_t}function Fg(i,t){function e(n,s=Fn){let r,a=Wt.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Eo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ic)return i.BYTE;if(n===sc)return i.SHORT;if(n===rs)return i.UNSIGNED_SHORT;if(n===So)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===os)return i.HALF_FLOAT;if(n===ac)return i.ALPHA;if(n===cc)return i.RGB;if(n===en)return i.RGBA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===To)return i.RED;if(n===wo)return i.RED_INTEGER;if(n===lc)return i.RG;if(n===Ao)return i.RG_INTEGER;if(n===Co)return i.RGBA_INTEGER;if(n===Js||n===js||n===Qs||n===tr)if(a===Qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ro||n===Io||n===Po||n===Do)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lo||n===Uo||n===Fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lo||n===Uo)return a===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===No||n===Oo||n===Bo||n===ko||n===zo||n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Ko||n===$o)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===No)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ko)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ho)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Go)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ko)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$o)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zo||n===Jo||n===jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zo)return a===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qo||n===ta||n===ea||n===na)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ta)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===na)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ng=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Og=`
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

}`,Lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Bs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new un({vertexShader:Ng,fragmentShader:Og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uc=class extends mn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,_=null,g=typeof XRWebGLBinding<"u",m=new Lc,f={},b=e.getContextAttributes(),E=null,y=null,w=[],A=[],I=new It,L=null,S=new Re;S.viewport=new pe;let M=new Re;M.viewport=new pe;let P=[S,M],N=new lo,z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let J=w[K];return J===void 0&&(J=new Ji,w[K]=J),J.getTargetRaySpace()},this.getControllerGrip=function(K){let J=w[K];return J===void 0&&(J=new Ji,w[K]=J),J.getGripSpace()},this.getHand=function(K){let J=w[K];return J===void 0&&(J=new Ji,w[K]=J),J.getHandSpace()};function Y(K){let J=A.indexOf(K.inputSource);if(J===-1)return;let ft=w[J];ft!==void 0&&(ft.update(K.inputSource,K.frame,l||a),ft.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",k);for(let K=0;K<w.length;K++){let J=A[K];J!==null&&(A[K]=null,w[K].disconnect(J))}z=null,G=null,m.reset();for(let K in f)delete f[K];t.setRenderTarget(E),p=null,d=null,u=null,s=null,y=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",W),s.addEventListener("inputsourceschange",k),b.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(I),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Dt=null,St=null;b.depth&&(St=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=b.stencil?cs:Xi,Dt=b.stencil?as:Jn);let Gt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new gn(d.textureWidth,d.textureHeight,{format:en,type:dn,depthTexture:new Os(d.textureWidth,d.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ft={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new gn(p.framebufferWidth,p.framebufferHeight,{format:en,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(K){for(let J=0;J<K.removed.length;J++){let ft=K.removed[J],Dt=A.indexOf(ft);Dt>=0&&(A[Dt]=null,w[Dt].disconnect(ft))}for(let J=0;J<K.added.length;J++){let ft=K.added[J],Dt=A.indexOf(ft);if(Dt===-1){for(let Gt=0;Gt<w.length;Gt++)if(Gt>=A.length){A.push(ft),Dt=Gt;break}else if(A[Gt]===null){A[Gt]=ft,Dt=Gt;break}if(Dt===-1)break}let St=w[Dt];St&&St.connect(ft)}}let B=new R,j=new R;function it(K,J,ft){B.setFromMatrixPosition(J.matrixWorld),j.setFromMatrixPosition(ft.matrixWorld);let Dt=B.distanceTo(j),St=J.projectionMatrix.elements,Gt=ft.projectionMatrix.elements,we=St[14]/(St[10]-1),C=St[14]/(St[10]+1),he=(St[9]+1)/St[5],Nt=(St[9]-1)/St[5],Ct=(St[8]-1)/St[0],gt=(Gt[8]+1)/Gt[0],ue=we*Ct,_t=we*gt,kt=Dt/(-Ct+gt),be=kt*-Ct;if(J.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(be),K.translateZ(kt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),St[10]===-1)K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let _e=we+kt,T=C+kt,x=ue-be,O=_t+(Dt-be),q=he*C/T*_e,Z=Nt*C/T*_e;K.projectionMatrix.makePerspective(x,O,q,Z,_e,T),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ht(K,J){J===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(J.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let J=K.near,ft=K.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),N.near=M.near=S.near=J,N.far=M.far=S.far=ft,(z!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,G=N.far),N.layers.mask=K.layers.mask|6,S.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let Dt=K.parent,St=N.cameras;ht(N,Dt);for(let Gt=0;Gt<St.length;Gt++)ht(St[Gt],Dt);St.length===2?it(N,S,M):N.projectionMatrix.copy(S.projectionMatrix),Ft(K,N,Dt)};function Ft(K,J,ft){ft===null?K.matrix.copy(J.matrixWorld):(K.matrix.copy(ft.matrixWorld),K.matrix.invert(),K.matrix.multiply(J.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=qi*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(K){return f[K]};let qt=null;function jt(K,J){if(h=J.getViewerPose(l||a),_=J,h!==null){let ft=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Dt=!1;ft.length!==N.cameras.length&&(N.cameras.length=0,Dt=!0);for(let C=0;C<ft.length;C++){let he=ft[C],Nt=null;if(p!==null)Nt=p.getViewport(he);else{let gt=u.getViewSubImage(d,he);Nt=gt.viewport,C===0&&(t.setRenderTargetTextures(y,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(y))}let Ct=P[C];Ct===void 0&&(Ct=new Re,Ct.layers.enable(C),Ct.viewport=new pe,P[C]=Ct),Ct.matrix.fromArray(he.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(he.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),C===0&&(N.matrix.copy(Ct.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Dt===!0&&N.cameras.push(Ct)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let C=u.getDepthInformation(ft[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(St&&St.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let C=0;C<ft.length;C++){let he=ft[C].camera;if(he){let Nt=f[he];Nt||(Nt=new Bs,f[he]=Nt);let Ct=u.getCameraImage(he);Nt.sourceTexture=Ct}}}}for(let ft=0;ft<w.length;ft++){let Dt=A[ft],St=w[ft];Dt!==null&&St!==void 0&&St.update(Dt,J,l||a)}qt&&qt(K,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),_=null}let $t=new zh;$t.setAnimationLoop(jt),this.setAnimationLoop=function(K){qt=K},this.dispose=function(){}}},Si=new hn,Bg=new oe;function kg(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,gc(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,E,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),_(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,b,E):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ne&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ne&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let b=t.get(f),E=b.envMap,y=b.envMapRotation;E&&(m.envMap.value=E,Si.copy(y),Si.x*=-1,Si.y*=-1,Si.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),m.envMapRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(Si)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,b,E){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=E*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ne&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let b=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,E){let y=E.program;n.uniformBlockBinding(b,y)}function l(b,E){let y=s[b.id];y===void 0&&(_(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",m));let w=E.program;n.updateUBOMapping(b,w);let A=t.render.frame;r[b.id]!==A&&(d(b),r[b.id]=A)}function h(b){let E=u();b.__bindingPointIndex=E;let y=i.createBuffer(),w=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,y),y}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let E=s[b.id],y=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,I=y.length;A<I;A++){let L=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,M=L.length;S<M;S++){let P=L[S];if(p(P,A,S,w)===!0){let N=P.__offset,z=Array.isArray(P.value)?P.value:[P.value],G=0;for(let Y=0;Y<z.length;Y++){let W=z[Y],k=g(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,N+G,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,G),G+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,E,y,w){let A=b.value,I=E+"_"+y;if(w[I]===void 0)return typeof A=="number"||typeof A=="boolean"?w[I]=A:w[I]=A.clone(),!0;{let L=w[I];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return w[I]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function _(b){let E=b.uniforms,y=0,w=16;for(let I=0,L=E.length;I<L;I++){let S=Array.isArray(E[I])?E[I]:[E[I]];for(let M=0,P=S.length;M<P;M++){let N=S[M],z=Array.isArray(N.value)?N.value:[N.value];for(let G=0,Y=z.length;G<Y;G++){let W=z[G],k=g(W),B=y%w,j=B%k.boundary,it=B+j;y+=j,it!==0&&w-it<k.storage&&(y+=w-it),N.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=k.storage}}}let A=y%w;return A>0&&(y+=w-A),b.__size=y,b.__cache={},this}function g(b){let E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=48,E.storage=48):b.isMatrix4?(E.boundary=64,E.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),E}function m(b){let E=b.target;E.removeEventListener("dispose",m);let y=a.indexOf(E.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var aa=class{constructor(t={}){let{canvas:e=dh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=new Uint32Array(4),g=new Int32Array(4),m=null,f=null,b=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=Te;let A=0,I=0,L=null,S=-1,M=null,P=new pe,N=new pe,z=null,G=new Pt(0),Y=0,W=e.width,k=e.height,B=1,j=null,it=null,ht=new pe(0,0,W,k),Ft=new pe(0,0,W,k),qt=!1,jt=new Qi,$t=!1,K=!1,J=new oe,ft=new R,Dt=new pe,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gt=!1;function we(){return L===null?B:1}let C=n;function he(v,U){return e.getContext(v,U)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",Q,!1),C===null){let U="webgl2";if(C=he(U,v),C===null)throw he(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Nt,Ct,gt,ue,_t,kt,be,_e,T,x,O,q,Z,X,Mt,st,xt,yt,et,lt,At,vt,at,Bt;function D(){Nt=new sm(C),Nt.init(),vt=new Fg(C,Nt),Ct=new Jp(C,Nt,t,vt),gt=new Lg(C,Nt),Ct.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),ue=new am(C),_t=new vg,kt=new Ug(C,Nt,gt,_t,Ct,vt,ue),be=new Qp(y),_e=new im(y),T=new dd(C),at=new $p(C,T),x=new rm(C,T,ue,at),O=new lm(C,x,T,ue),et=new cm(C,Ct,kt),st=new jp(_t),q=new yg(y,be,_e,Nt,Ct,at,st),Z=new kg(y,_t),X=new Sg,Mt=new Cg(Nt),yt=new Kp(y,be,_e,gt,O,p,c),xt=new Pg(y,O,Ct),Bt=new zg(C,ue,Ct,gt),lt=new Zp(C,Nt,ue),At=new om(C,Nt,ue),ue.programs=q.programs,y.capabilities=Ct,y.extensions=Nt,y.properties=_t,y.renderLists=X,y.shadowMap=xt,y.state=gt,y.info=ue}D();let nt=new Uc(y,C);this.xr=nt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let v=Nt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Nt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(v){v!==void 0&&(B=v,this.setSize(W,k,!1))},this.getSize=function(v){return v.set(W,k)},this.setSize=function(v,U,V=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=v,k=U,e.width=Math.floor(v*B),e.height=Math.floor(U*B),V===!0&&(e.style.width=v+"px",e.style.height=U+"px"),this.setViewport(0,0,v,U)},this.getDrawingBufferSize=function(v){return v.set(W*B,k*B).floor()},this.setDrawingBufferSize=function(v,U,V){W=v,k=U,B=V,e.width=Math.floor(v*V),e.height=Math.floor(U*V),this.setViewport(0,0,v,U)},this.getCurrentViewport=function(v){return v.copy(P)},this.getViewport=function(v){return v.copy(ht)},this.setViewport=function(v,U,V,H){v.isVector4?ht.set(v.x,v.y,v.z,v.w):ht.set(v,U,V,H),gt.viewport(P.copy(ht).multiplyScalar(B).round())},this.getScissor=function(v){return v.copy(Ft)},this.setScissor=function(v,U,V,H){v.isVector4?Ft.set(v.x,v.y,v.z,v.w):Ft.set(v,U,V,H),gt.scissor(N.copy(Ft).multiplyScalar(B).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(v){gt.setScissorTest(qt=v)},this.setOpaqueSort=function(v){j=v},this.setTransparentSort=function(v){it=v},this.getClearColor=function(v){return v.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(v=!0,U=!0,V=!0){let H=0;if(v){let F=!1;if(L!==null){let tt=L.texture.format;F=tt===Co||tt===Ao||tt===wo}if(F){let tt=L.texture.type,ct=tt===dn||tt===Jn||tt===rs||tt===as||tt===bo||tt===Eo,pt=yt.getClearColor(),ut=yt.getClearAlpha(),wt=pt.r,Rt=pt.g,Et=pt.b;ct?(_[0]=wt,_[1]=Rt,_[2]=Et,_[3]=ut,C.clearBufferuiv(C.COLOR,0,_)):(g[0]=wt,g[1]=Rt,g[2]=Et,g[3]=ut,C.clearBufferiv(C.COLOR,0,g))}else H|=C.COLOR_BUFFER_BIT}U&&(H|=C.DEPTH_BUFFER_BIT),V&&(H|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",Q,!1),yt.dispose(),X.dispose(),Mt.dispose(),_t.dispose(),be.dispose(),_e.dispose(),O.dispose(),at.dispose(),Bt.dispose(),q.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",pn),nt.removeEventListener("sessionend",Yc),ei.stop()};function rt(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let v=ue.autoReset,U=xt.enabled,V=xt.autoUpdate,H=xt.needsUpdate,F=xt.type;D(),ue.autoReset=v,xt.enabled=U,xt.autoUpdate=V,xt.needsUpdate=H,xt.type=F}function Q(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function $(v){let U=v.target;U.removeEventListener("dispose",$),mt(U)}function mt(v){Lt(v),_t.remove(v)}function Lt(v){let U=_t.get(v).programs;U!==void 0&&(U.forEach(function(V){q.releaseProgram(V)}),v.isShaderMaterial&&q.releaseShaderCache(v))}this.renderBufferDirect=function(v,U,V,H,F,tt){U===null&&(U=St);let ct=F.isMesh&&F.matrixWorld.determinant()<0,pt=uu(v,U,V,H,F);gt.setMaterial(H,ct);let ut=V.index,wt=1;if(H.wireframe===!0){if(ut=x.getWireframeAttribute(V),ut===void 0)return;wt=2}let Rt=V.drawRange,Et=V.attributes.position,Ht=Rt.start*wt,te=(Rt.start+Rt.count)*wt;tt!==null&&(Ht=Math.max(Ht,tt.start*wt),te=Math.min(te,(tt.start+tt.count)*wt)),ut!==null?(Ht=Math.max(Ht,0),te=Math.min(te,ut.count)):Et!=null&&(Ht=Math.max(Ht,0),te=Math.min(te,Et.count));let ge=te-Ht;if(ge<0||ge===1/0)return;at.setup(F,H,pt,V,ut);let ae,ne=lt;if(ut!==null&&(ae=T.get(ut),ne=At,ne.setIndex(ae)),F.isMesh)H.wireframe===!0?(gt.setLineWidth(H.wireframeLinewidth*we()),ne.setMode(C.LINES)):ne.setMode(C.TRIANGLES);else if(F.isLine){let Tt=H.linewidth;Tt===void 0&&(Tt=1),gt.setLineWidth(Tt*we()),F.isLineSegments?ne.setMode(C.LINES):F.isLineLoop?ne.setMode(C.LINE_LOOP):ne.setMode(C.LINE_STRIP)}else F.isPoints?ne.setMode(C.POINTS):F.isSprite&&ne.setMode(C.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ki("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ne.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))ne.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Tt=F._multiDrawStarts,de=F._multiDrawCounts,Yt=F._multiDrawCount,Ge=ut?T.get(ut).bytesPerElement:1,Ai=_t.get(H).currentProgram.getUniforms();for(let We=0;We<Yt;We++)Ai.setValue(C,"_gl_DrawID",We),ne.render(Tt[We]/Ge,de[We])}else if(F.isInstancedMesh)ne.renderInstances(Ht,ge,F.count);else if(V.isInstancedBufferGeometry){let Tt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,de=Math.min(V.instanceCount,Tt);ne.renderInstances(Ht,ge,de)}else ne.render(Ht,ge)};function re(v,U,V){v.transparent===!0&&v.side===Oe&&v.forceSinglePass===!1?(v.side=Ne,v.needsUpdate=!0,lr(v,U,V),v.side=cn,v.needsUpdate=!0,lr(v,U,V),v.side=Oe):lr(v,U,V)}this.compile=function(v,U,V=null){V===null&&(V=v),f=Mt.get(V),f.init(U),E.push(f),V.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),v!==V&&v.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();let H=new Set;return v.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let tt=F.material;if(tt)if(Array.isArray(tt))for(let ct=0;ct<tt.length;ct++){let pt=tt[ct];re(pt,V,F),H.add(pt)}else re(tt,V,F),H.add(tt)}),f=E.pop(),H},this.compileAsync=function(v,U,V=null){let H=this.compile(v,U,V);return new Promise(F=>{function tt(){if(H.forEach(function(ct){_t.get(ct).currentProgram.isReady()&&H.delete(ct)}),H.size===0){F(v);return}setTimeout(tt,10)}Nt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let Zt=null;function Mn(v){Zt&&Zt(v)}function pn(){ei.stop()}function Yc(){ei.start()}let ei=new zh;ei.setAnimationLoop(Mn),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(v){Zt=v,nt.setAnimationLoop(v),v===null?ei.stop():ei.start()},nt.addEventListener("sessionstart",pn),nt.addEventListener("sessionend",Yc),this.render=function(v,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(U),U=nt.getCamera()),v.isScene===!0&&v.onBeforeRender(y,v,U,L),f=Mt.get(v,E.length),f.init(U),E.push(f),J.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),jt.setFromProjectionMatrix(J,an,U.reversedDepth),K=this.localClippingEnabled,$t=st.init(this.clippingPlanes,K),m=X.get(v,b.length),m.init(),b.push(m),nt.enabled===!0&&nt.isPresenting===!0){let tt=y.xr.getDepthSensingMesh();tt!==null&&ma(tt,U,-1/0,y.sortObjects)}ma(v,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(j,it),Gt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Gt&&yt.addToRenderList(m,v),this.info.render.frame++,$t===!0&&st.beginShadows();let V=f.state.shadowsArray;xt.render(V,v,U),$t===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,F=m.transmissive;if(f.setupLights(),U.isArrayCamera){let tt=U.cameras;if(F.length>0)for(let ct=0,pt=tt.length;ct<pt;ct++){let ut=tt[ct];$c(H,F,v,ut)}Gt&&yt.render(v);for(let ct=0,pt=tt.length;ct<pt;ct++){let ut=tt[ct];Kc(m,v,ut,ut.viewport)}}else F.length>0&&$c(H,F,v,U),Gt&&yt.render(v),Kc(m,v,U);L!==null&&I===0&&(kt.updateMultisampleRenderTarget(L),kt.updateRenderTargetMipmap(L)),v.isScene===!0&&v.onAfterRender(y,v,U),at.resetDefaultState(),S=-1,M=null,E.pop(),E.length>0?(f=E[E.length-1],$t===!0&&st.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function ma(v,U,V,H){if(v.visible===!1)return;if(v.layers.test(U.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(U);else if(v.isLight)f.pushLight(v),v.castShadow&&f.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||jt.intersectsSprite(v)){H&&Dt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(J);let ct=O.update(v),pt=v.material;pt.visible&&m.push(v,ct,pt,V,Dt.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||jt.intersectsObject(v))){let ct=O.update(v),pt=v.material;if(H&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Dt.copy(v.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Dt.copy(ct.boundingSphere.center)),Dt.applyMatrix4(v.matrixWorld).applyMatrix4(J)),Array.isArray(pt)){let ut=ct.groups;for(let wt=0,Rt=ut.length;wt<Rt;wt++){let Et=ut[wt],Ht=pt[Et.materialIndex];Ht&&Ht.visible&&m.push(v,ct,Ht,V,Dt.z,Et)}}else pt.visible&&m.push(v,ct,pt,V,Dt.z,null)}}let tt=v.children;for(let ct=0,pt=tt.length;ct<pt;ct++)ma(tt[ct],U,V,H)}function Kc(v,U,V,H){let F=v.opaque,tt=v.transmissive,ct=v.transparent;f.setupLightsView(V),$t===!0&&st.setGlobalState(y.clippingPlanes,V),H&&gt.viewport(P.copy(H)),F.length>0&&cr(F,U,V),tt.length>0&&cr(tt,U,V),ct.length>0&&cr(ct,U,V),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function $c(v,U,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new gn(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?os:dn,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));let tt=f.state.transmissionRenderTarget[H.id],ct=H.viewport||P;tt.setSize(ct.z*y.transmissionResolutionScale,ct.w*y.transmissionResolutionScale);let pt=y.getRenderTarget(),ut=y.getActiveCubeFace(),wt=y.getActiveMipmapLevel();y.setRenderTarget(tt),y.getClearColor(G),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),Gt&&yt.render(V);let Rt=y.toneMapping;y.toneMapping=Un;let Et=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),$t===!0&&st.setGlobalState(y.clippingPlanes,H),cr(v,V,H),kt.updateMultisampleRenderTarget(tt),kt.updateRenderTargetMipmap(tt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let te=0,ge=U.length;te<ge;te++){let ae=U[te],ne=ae.object,Tt=ae.geometry,de=ae.material,Yt=ae.group;if(de.side===Oe&&ne.layers.test(H.layers)){let Ge=de.side;de.side=Ne,de.needsUpdate=!0,Zc(ne,V,H,Tt,de,Yt),de.side=Ge,de.needsUpdate=!0,Ht=!0}}Ht===!0&&(kt.updateMultisampleRenderTarget(tt),kt.updateRenderTargetMipmap(tt))}y.setRenderTarget(pt,ut,wt),y.setClearColor(G,Y),Et!==void 0&&(H.viewport=Et),y.toneMapping=Rt}function cr(v,U,V){let H=U.isScene===!0?U.overrideMaterial:null;for(let F=0,tt=v.length;F<tt;F++){let ct=v[F],pt=ct.object,ut=ct.geometry,wt=ct.group,Rt=ct.material;Rt.allowOverride===!0&&H!==null&&(Rt=H),pt.layers.test(V.layers)&&Zc(pt,U,V,ut,Rt,wt)}}function Zc(v,U,V,H,F,tt){v.onBeforeRender(y,U,V,H,F,tt),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),F.onBeforeRender(y,U,V,H,v,tt),F.transparent===!0&&F.side===Oe&&F.forceSinglePass===!1?(F.side=Ne,F.needsUpdate=!0,y.renderBufferDirect(V,U,H,F,v,tt),F.side=cn,F.needsUpdate=!0,y.renderBufferDirect(V,U,H,F,v,tt),F.side=Oe):y.renderBufferDirect(V,U,H,F,v,tt),v.onAfterRender(y,U,V,H,F,tt)}function lr(v,U,V){U.isScene!==!0&&(U=St);let H=_t.get(v),F=f.state.lights,tt=f.state.shadowsArray,ct=F.state.version,pt=q.getParameters(v,F.state,tt,U,V),ut=q.getProgramCacheKey(pt),wt=H.programs;H.environment=v.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(v.isMeshStandardMaterial?_e:be).get(v.envMap||H.environment),H.envMapRotation=H.environment!==null&&v.envMap===null?U.environmentRotation:v.envMapRotation,wt===void 0&&(v.addEventListener("dispose",$),wt=new Map,H.programs=wt);let Rt=wt.get(ut);if(Rt!==void 0){if(H.currentProgram===Rt&&H.lightsStateVersion===ct)return jc(v,pt),Rt}else pt.uniforms=q.getUniforms(v),v.onBeforeCompile(pt,y),Rt=q.acquireProgram(pt,ut),wt.set(ut,Rt),H.uniforms=pt.uniforms;let Et=H.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Et.clippingPlanes=st.uniform),jc(v,pt),H.needsLights=fu(v),H.lightsStateVersion=ct,H.needsLights&&(Et.ambientLightColor.value=F.state.ambient,Et.lightProbe.value=F.state.probe,Et.directionalLights.value=F.state.directional,Et.directionalLightShadows.value=F.state.directionalShadow,Et.spotLights.value=F.state.spot,Et.spotLightShadows.value=F.state.spotShadow,Et.rectAreaLights.value=F.state.rectArea,Et.ltc_1.value=F.state.rectAreaLTC1,Et.ltc_2.value=F.state.rectAreaLTC2,Et.pointLights.value=F.state.point,Et.pointLightShadows.value=F.state.pointShadow,Et.hemisphereLights.value=F.state.hemi,Et.directionalShadowMap.value=F.state.directionalShadowMap,Et.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Et.spotShadowMap.value=F.state.spotShadowMap,Et.spotLightMatrix.value=F.state.spotLightMatrix,Et.spotLightMap.value=F.state.spotLightMap,Et.pointShadowMap.value=F.state.pointShadowMap,Et.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Rt,H.uniformsList=null,Rt}function Jc(v){if(v.uniformsList===null){let U=v.currentProgram.getUniforms();v.uniformsList=ds.seqWithValue(U.seq,v.uniforms)}return v.uniformsList}function jc(v,U){let V=_t.get(v);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function uu(v,U,V,H,F){U.isScene!==!0&&(U=St),kt.resetTextureUnits();let tt=U.fog,ct=H.isMeshStandardMaterial?U.environment:null,pt=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:hi,ut=(H.isMeshStandardMaterial?_e:be).get(H.envMap||ct),wt=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Rt=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Et=!!V.morphAttributes.position,Ht=!!V.morphAttributes.normal,te=!!V.morphAttributes.color,ge=Un;H.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ge=y.toneMapping);let ae=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ne=ae!==void 0?ae.length:0,Tt=_t.get(H),de=f.state.lights;if($t===!0&&(K===!0||v!==M)){let Ue=v===M&&H.id===S;st.setState(H,v,Ue)}let Yt=!1;H.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==de.state.version||Tt.outputColorSpace!==pt||F.isBatchedMesh&&Tt.batching===!1||!F.isBatchedMesh&&Tt.batching===!0||F.isBatchedMesh&&Tt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Tt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Tt.instancing===!1||!F.isInstancedMesh&&Tt.instancing===!0||F.isSkinnedMesh&&Tt.skinning===!1||!F.isSkinnedMesh&&Tt.skinning===!0||F.isInstancedMesh&&Tt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Tt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Tt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Tt.instancingMorph===!1&&F.morphTexture!==null||Tt.envMap!==ut||H.fog===!0&&Tt.fog!==tt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==st.numPlanes||Tt.numIntersection!==st.numIntersection)||Tt.vertexAlphas!==wt||Tt.vertexTangents!==Rt||Tt.morphTargets!==Et||Tt.morphNormals!==Ht||Tt.morphColors!==te||Tt.toneMapping!==ge||Tt.morphTargetsCount!==ne)&&(Yt=!0):(Yt=!0,Tt.__version=H.version);let Ge=Tt.currentProgram;Yt===!0&&(Ge=lr(H,U,F));let Ai=!1,We=!1,_s=!1,fe=Ge.getUniforms(),$e=Tt.uniforms;if(gt.useProgram(Ge.program)&&(Ai=!0,We=!0,_s=!0),H.id!==S&&(S=H.id,We=!0),Ai||M!==v){gt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),fe.setValue(C,"projectionMatrix",v.projectionMatrix),fe.setValue(C,"viewMatrix",v.matrixWorldInverse);let Be=fe.map.cameraPosition;Be!==void 0&&Be.setValue(C,ft.setFromMatrixPosition(v.matrixWorld)),Ct.logarithmicDepthBuffer&&fe.setValue(C,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&fe.setValue(C,"isOrthographic",v.isOrthographicCamera===!0),M!==v&&(M=v,We=!0,_s=!0)}if(F.isSkinnedMesh){fe.setOptional(C,F,"bindMatrix"),fe.setOptional(C,F,"bindMatrixInverse");let Ue=F.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),fe.setValue(C,"boneTexture",Ue.boneTexture,kt))}F.isBatchedMesh&&(fe.setOptional(C,F,"batchingTexture"),fe.setValue(C,"batchingTexture",F._matricesTexture,kt),fe.setOptional(C,F,"batchingIdTexture"),fe.setValue(C,"batchingIdTexture",F._indirectTexture,kt),fe.setOptional(C,F,"batchingColorTexture"),F._colorsTexture!==null&&fe.setValue(C,"batchingColorTexture",F._colorsTexture,kt));let Ze=V.morphAttributes;if((Ze.position!==void 0||Ze.normal!==void 0||Ze.color!==void 0)&&et.update(F,V,Ge),(We||Tt.receiveShadow!==F.receiveShadow)&&(Tt.receiveShadow=F.receiveShadow,fe.setValue(C,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&($e.envMap.value=ut,$e.flipEnvMap.value=ut.isCubeTexture&&ut.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&($e.envMapIntensity.value=U.environmentIntensity),We&&(fe.setValue(C,"toneMappingExposure",y.toneMappingExposure),Tt.needsLights&&du($e,_s),tt&&H.fog===!0&&Z.refreshFogUniforms($e,tt),Z.refreshMaterialUniforms($e,H,B,k,f.state.transmissionRenderTarget[v.id]),ds.upload(C,Jc(Tt),$e,kt)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ds.upload(C,Jc(Tt),$e,kt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&fe.setValue(C,"center",F.center),fe.setValue(C,"modelViewMatrix",F.modelViewMatrix),fe.setValue(C,"normalMatrix",F.normalMatrix),fe.setValue(C,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Ue=H.uniformsGroups;for(let Be=0,ga=Ue.length;Be<ga;Be++){let ni=Ue[Be];Bt.update(ni,Ge),Bt.bind(ni,Ge)}}return Ge}function du(v,U){v.ambientLightColor.needsUpdate=U,v.lightProbe.needsUpdate=U,v.directionalLights.needsUpdate=U,v.directionalLightShadows.needsUpdate=U,v.pointLights.needsUpdate=U,v.pointLightShadows.needsUpdate=U,v.spotLights.needsUpdate=U,v.spotLightShadows.needsUpdate=U,v.rectAreaLights.needsUpdate=U,v.hemisphereLights.needsUpdate=U}function fu(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(v,U,V){let H=_t.get(v);H.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),_t.get(v.texture).__webglTexture=U,_t.get(v.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,U){let V=_t.get(v);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0};let pu=C.createFramebuffer();this.setRenderTarget=function(v,U=0,V=0){L=v,A=U,I=V;let H=!0,F=null,tt=!1,ct=!1;if(v){let ut=_t.get(v);if(ut.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(C.FRAMEBUFFER,null),H=!1;else if(ut.__webglFramebuffer===void 0)kt.setupRenderTarget(v);else if(ut.__hasExternalTextures)kt.rebindTextures(v,_t.get(v.texture).__webglTexture,_t.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Et=v.depthTexture;if(ut.__boundDepthTexture!==Et){if(Et!==null&&_t.has(Et)&&(v.width!==Et.image.width||v.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(v)}}let wt=v.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(ct=!0);let Rt=_t.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Rt[U])?F=Rt[U][V]:F=Rt[U],tt=!0):v.samples>0&&kt.useMultisampledRTT(v)===!1?F=_t.get(v).__webglMultisampledFramebuffer:Array.isArray(Rt)?F=Rt[V]:F=Rt,P.copy(v.viewport),N.copy(v.scissor),z=v.scissorTest}else P.copy(ht).multiplyScalar(B).floor(),N.copy(Ft).multiplyScalar(B).floor(),z=qt;if(V!==0&&(F=pu),gt.bindFramebuffer(C.FRAMEBUFFER,F)&&H&&gt.drawBuffers(v,F),gt.viewport(P),gt.scissor(N),gt.setScissorTest(z),tt){let ut=_t.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+U,ut.__webglTexture,V)}else if(ct){let ut=U;for(let wt=0;wt<v.textures.length;wt++){let Rt=_t.get(v.textures[wt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+wt,Rt.__webglTexture,V,ut)}}else if(v!==null&&V!==0){let ut=_t.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ut.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(v,U,V,H,F,tt,ct,pt=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=_t.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ct!==void 0&&(ut=ut[ct]),ut){gt.bindFramebuffer(C.FRAMEBUFFER,ut);try{let wt=v.textures[pt],Rt=wt.format,Et=wt.type;if(!Ct.textureFormatReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=v.width-H&&V>=0&&V<=v.height-F&&(v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+pt),C.readPixels(U,V,H,F,vt.convert(Rt),vt.convert(Et),tt))}finally{let wt=L!==null?_t.get(L).__webglFramebuffer:null;gt.bindFramebuffer(C.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(v,U,V,H,F,tt,ct,pt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=_t.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ct!==void 0&&(ut=ut[ct]),ut)if(U>=0&&U<=v.width-H&&V>=0&&V<=v.height-F){gt.bindFramebuffer(C.FRAMEBUFFER,ut);let wt=v.textures[pt],Rt=wt.format,Et=wt.type;if(!Ct.textureFormatReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ht),C.bufferData(C.PIXEL_PACK_BUFFER,tt.byteLength,C.STREAM_READ),v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+pt),C.readPixels(U,V,H,F,vt.convert(Rt),vt.convert(Et),0);let te=L!==null?_t.get(L).__webglFramebuffer:null;gt.bindFramebuffer(C.FRAMEBUFFER,te);let ge=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await fh(C,ge,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ht),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,tt),C.deleteBuffer(Ht),C.deleteSync(ge),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,U=null,V=0){let H=Math.pow(2,-V),F=Math.floor(v.image.width*H),tt=Math.floor(v.image.height*H),ct=U!==null?U.x:0,pt=U!==null?U.y:0;kt.setTexture2D(v,0),C.copyTexSubImage2D(C.TEXTURE_2D,V,0,0,ct,pt,F,tt),gt.unbindTexture()};let mu=C.createFramebuffer(),gu=C.createFramebuffer();this.copyTextureToTexture=function(v,U,V=null,H=null,F=0,tt=null){tt===null&&(F!==0?(Ki("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=F,F=0):tt=0);let ct,pt,ut,wt,Rt,Et,Ht,te,ge,ae=v.isCompressedTexture?v.mipmaps[tt]:v.image;if(V!==null)ct=V.max.x-V.min.x,pt=V.max.y-V.min.y,ut=V.isBox3?V.max.z-V.min.z:1,wt=V.min.x,Rt=V.min.y,Et=V.isBox3?V.min.z:0;else{let Ze=Math.pow(2,-F);ct=Math.floor(ae.width*Ze),pt=Math.floor(ae.height*Ze),v.isDataArrayTexture?ut=ae.depth:v.isData3DTexture?ut=Math.floor(ae.depth*Ze):ut=1,wt=0,Rt=0,Et=0}H!==null?(Ht=H.x,te=H.y,ge=H.z):(Ht=0,te=0,ge=0);let ne=vt.convert(U.format),Tt=vt.convert(U.type),de;U.isData3DTexture?(kt.setTexture3D(U,0),de=C.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(kt.setTexture2DArray(U,0),de=C.TEXTURE_2D_ARRAY):(kt.setTexture2D(U,0),de=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,U.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,U.unpackAlignment);let Yt=C.getParameter(C.UNPACK_ROW_LENGTH),Ge=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Ai=C.getParameter(C.UNPACK_SKIP_PIXELS),We=C.getParameter(C.UNPACK_SKIP_ROWS),_s=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ae.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ae.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,wt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Rt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Et);let fe=v.isDataArrayTexture||v.isData3DTexture,$e=U.isDataArrayTexture||U.isData3DTexture;if(v.isDepthTexture){let Ze=_t.get(v),Ue=_t.get(U),Be=_t.get(Ze.__renderTarget),ga=_t.get(Ue.__renderTarget);gt.bindFramebuffer(C.READ_FRAMEBUFFER,Be.__webglFramebuffer),gt.bindFramebuffer(C.DRAW_FRAMEBUFFER,ga.__webglFramebuffer);for(let ni=0;ni<ut;ni++)fe&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_t.get(v).__webglTexture,F,Et+ni),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_t.get(U).__webglTexture,tt,ge+ni)),C.blitFramebuffer(wt,Rt,ct,pt,Ht,te,ct,pt,C.DEPTH_BUFFER_BIT,C.NEAREST);gt.bindFramebuffer(C.READ_FRAMEBUFFER,null),gt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(F!==0||v.isRenderTargetTexture||_t.has(v)){let Ze=_t.get(v),Ue=_t.get(U);gt.bindFramebuffer(C.READ_FRAMEBUFFER,mu),gt.bindFramebuffer(C.DRAW_FRAMEBUFFER,gu);for(let Be=0;Be<ut;Be++)fe?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ze.__webglTexture,F,Et+Be):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ze.__webglTexture,F),$e?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ue.__webglTexture,tt,ge+Be):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ue.__webglTexture,tt),F!==0?C.blitFramebuffer(wt,Rt,ct,pt,Ht,te,ct,pt,C.COLOR_BUFFER_BIT,C.NEAREST):$e?C.copyTexSubImage3D(de,tt,Ht,te,ge+Be,wt,Rt,ct,pt):C.copyTexSubImage2D(de,tt,Ht,te,wt,Rt,ct,pt);gt.bindFramebuffer(C.READ_FRAMEBUFFER,null),gt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else $e?v.isDataTexture||v.isData3DTexture?C.texSubImage3D(de,tt,Ht,te,ge,ct,pt,ut,ne,Tt,ae.data):U.isCompressedArrayTexture?C.compressedTexSubImage3D(de,tt,Ht,te,ge,ct,pt,ut,ne,ae.data):C.texSubImage3D(de,tt,Ht,te,ge,ct,pt,ut,ne,Tt,ae):v.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,tt,Ht,te,ct,pt,ne,Tt,ae.data):v.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,tt,Ht,te,ae.width,ae.height,ne,ae.data):C.texSubImage2D(C.TEXTURE_2D,tt,Ht,te,ct,pt,ne,Tt,ae);C.pixelStorei(C.UNPACK_ROW_LENGTH,Yt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ge),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ai),C.pixelStorei(C.UNPACK_SKIP_ROWS,We),C.pixelStorei(C.UNPACK_SKIP_IMAGES,_s),tt===0&&U.generateMipmaps&&C.generateMipmap(de),gt.unbindTexture()},this.initRenderTarget=function(v){_t.get(v).__webglFramebuffer===void 0&&kt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?kt.setTextureCube(v,0):v.isData3DTexture?kt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?kt.setTexture2DArray(v,0):kt.setTexture2D(v,0),gt.unbindTexture()},this.resetState=function(){A=0,I=0,L=null,gt.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return an}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}};var Xh={type:"change"},Oc={type:"start"},Yh={type:"end"},ha=new ui,qh=new je,Vg=Math.cos(70*nn.DEG2RAD),Se=new R,Ve=2*Math.PI,ee={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Nc=1e-6,ua=class extends Ys{constructor(t,e=null){super(t,e),this.state=ee.NONE,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Kn.ROTATE,MIDDLE:Kn.DOLLY,RIGHT:Kn.PAN},this.touches={ONE:$n.ROTATE,TWO:$n.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new tn,this._lastTargetPosition=new R,this._quat=new tn().setFromUnitVectors(t.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ss,this._sphericalDelta=new ss,this._scale=1,this._panOffset=new R,this._rotateStart=new It,this._rotateEnd=new It,this._rotateDelta=new It,this._panStart=new It,this._panEnd=new It,this._panDelta=new It,this._dollyStart=new It,this._dollyEnd=new It,this._dollyDelta=new It,this._dollyDirection=new R,this._mouse=new It,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Gg.bind(this),this._onPointerDown=Hg.bind(this),this._onPointerUp=Wg.bind(this),this._onContextMenu=Jg.bind(this),this._onMouseWheel=Yg.bind(this),this._onKeyDown=Kg.bind(this),this._onTouchStart=$g.bind(this),this._onTouchMove=Zg.bind(this),this._onMouseDown=Xg.bind(this),this._onMouseMove=qg.bind(this),this._interceptControlDown=jg.bind(this),this._interceptControlUp=Qg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xh),this.update(),this.state=ee.NONE}update(t=null){let e=this.object.position;Se.copy(e).sub(this.target),Se.applyQuaternion(this._quat),this._spherical.setFromVector3(Se),this.autoRotate&&this.state===ee.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ve:n>Math.PI&&(n-=Ve),s<-Math.PI?s+=Ve:s>Math.PI&&(s-=Ve),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Se.setFromSpherical(this._spherical),Se.applyQuaternion(this._quatInverse),e.copy(this.target).add(Se),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Se.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new R(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new R(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Se.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ha.origin.copy(this.object.position),ha.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ha.direction))<Vg?this.object.lookAt(this.target):(qh.setFromNormalAndCoplanarPoint(this.object.up,this.target),ha.intersectPlane(qh,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Nc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Nc||this._lastTargetPosition.distanceToSquared(this.target)>Nc?(this.dispatchEvent(Xh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ve/60*this.autoRotateSpeed*t:Ve/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Se.setFromMatrixColumn(e,0),Se.multiplyScalar(-t),this._panOffset.add(Se)}_panUp(t,e){this.screenSpacePanning===!0?Se.setFromMatrixColumn(e,1):(Se.setFromMatrixColumn(e,0),Se.crossVectors(this.object.up,Se)),Se.multiplyScalar(t),this._panOffset.add(Se)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Se.copy(s).sub(this.target);let r=Se.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ve*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ve*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ve*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ve*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ve*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ve*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ve*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ve*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new It,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Hg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Gg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Wg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yh),this.state=ee.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Xg(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Kn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ee.DOLLY;break;case Kn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ee.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ee.ROTATE}break;case Kn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ee.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ee.PAN}break;default:this.state=ee.NONE}this.state!==ee.NONE&&this.dispatchEvent(Oc)}function qg(i){switch(this.state){case ee.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ee.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ee.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Yg(i){this.enabled===!1||this.enableZoom===!1||this.state!==ee.NONE||(i.preventDefault(),this.dispatchEvent(Oc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Yh))}function Kg(i){this.enabled!==!1&&this._handleKeyDown(i)}function $g(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case $n.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ee.TOUCH_ROTATE;break;case $n.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ee.TOUCH_PAN;break;default:this.state=ee.NONE}break;case 2:switch(this.touches.TWO){case $n.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ee.TOUCH_DOLLY_PAN;break;case $n.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ee.TOUCH_DOLLY_ROTATE;break;default:this.state=ee.NONE}break;default:this.state=ee.NONE}this.state!==ee.NONE&&this.dispatchEvent(Oc)}function Zg(i){switch(this._trackPointer(i),this.state){case ee.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ee.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ee.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ee.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ee.NONE}}function Jg(i){this.enabled!==!1&&i.preventDefault()}function jg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Qg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ir=[-114,115],nr=1.19;function Ti(i){return 2.6*Math.sin(i*.037)+1.3*Math.cos(i*.068)}function Xt(i,t){return Ti(i)+t*(13+1.5*Math.sin(i*.052+t))}function sr(i,t){return Xt(i,t)+t*.85}function Kh(i){let t=new Vs(i,!0,"centripetal");return t.arcLengthDivisions=3200,t.updateArcLengths(),t}function $h(){let i=[],e=(n,s)=>i.push(new R(n,0,Ti(n)+s));for(let n=-90;n<=90;n+=5)e(n,-5.15);for(let n=1;n<16;n++){let s=Math.PI*n/16;e(90+5.15*Math.sin(s),-5.15*Math.cos(s))}for(let n=90;n>=-90;n-=5)e(n,5.15);for(let n=1;n<16;n++){let s=Math.PI*n/16;e(-90-5.15*Math.sin(s),5.15*Math.cos(s))}return Kh(i)}function Zh(){let i=[];for(let t of[-1,1]){let[e,n]=t===-1?ir:[ir[1],ir[0]],s=Math.sign(n-e),r=a=>i.push(new R(a,1,Xt(a,t)+t*2.05));r(e+s*1.1);for(let a=e+s*3;(n-a)*s>2;a+=s*4)r(a);r(n-s*1.1),i.push(new R(n-s*.28,1,Xt(n,t)+t*1.84)),i.push(new R(n,1.02,Xt(n,t)+t*1.51)),i.push(new R(n,nr,sr(n,t))),i.push(new R(n,nr,Xt(n,t))),i.push(new R(n,nr,Ti(n))),i.push(new R(n,nr,Xt(n,-t))),i.push(new R(n,nr,sr(n,-t))),i.push(new R(n,1.02,Xt(n,-t)-t*1.51)),i.push(new R(n-s*.28,1,Xt(n,-t)-t*1.84))}return Kh(i)}var Jh="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAASABIAAD/4QBMRXhpZgAATU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAADkKADAAQAAAABAAABAQAAAAD/wAARCAEBA5ADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9sAQwACAgICAgIDAgIDBQMDAwUGBQUFBQYIBgYGBgYICggICAgICAoKCgoKCgoKDAwMDAwMDg4ODg4PDw8PDw8PDw8P/9sAQwECAgIEBAQHBAQHEAsJCxAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQ/90ABAA5/9oADAMBAAIRAxEAPwDjfGvjTwlrXw++H9lourwLNp3iHTjcIZkaa2gt4AGeTByqrjBY4FfdcPxz+DEup29va+INz3gYRlF8yMArt3swOAmT97pX5zWl3ockFxf6ulvbWulx39rIywBLhlmbcI5R/EATiKKTEYXB3VJJLrCafYaX/wAI9NDrMkLfaXnkE6NvINuhCHLvtBJA4XjFfmdXIpzikfQf64uDSue1fHnRrN/2hfEfhzUJGb/hIPD1pLZPbjyria6hDZSGRuE/do29z8qxli2MZrze5t9Rh8QyeF0Glaj4ha3s4TJFIEWwtvJXeypnzNtuCo5XJzg9K9P8UXPg7UfA0eqXPh4X15FexabHqV9exq0NnN8plj3N5mAWRJVX5+DwMNXgksNjJbWHhLT706lHDPDLb2EG2O4uYpYNw8yT76FQ+ZNxXdu55U19DlmElSiotHxvEeYLEVeZM6CO2tPCerFdTma707Q1BubrSZApKzFlhMbyfIxeUqCikkDOPm4qlq95dHw9qmq6rqFu2n6lZi2EMNpl9V1GbbCI0gI82EIFxaPjcpRmmxvFZmiLf6dov9nxiHw8J1EF1JAwk8lLe6jkiU7+HHBbzSfl6KScik1smLT59avIh/wkMs+nHSDpzOYZrPMq6j9p8ok7pRcDcMA4II5Bx7zaSPno1Xe0tit5i+F/Cmi3njKK4vp5mbS7DSEkW4ntIYXOZS6j5riR924gfJ07VDeeLdJub+78Qatqj6Zql9cxPe6NpyvcTSplIoYBJt2yyOqglV5Ql81Z8UW3hPTdH0q28MLcXsuo2wW5kbKWcDh2HkK8mTLKigAEHcRjvXFRahqmg6jGdPkC+JGLJY+eF8rS7WUAS3EiYBa4JCiPPcsRXn4l2Vz6bJcuVeaudJa6eunibw1aeZYlJppdYmkICWFurF005WXjKht0vORuUHqK8yv2uPiZ4gsPDXhuxjs9NjlSRw2RKYY25kYH7idlDc5xVXxL4x8JeGPCV74U0xZ5NTunIuJmd2DM7DeWY/efPJPcEDtXoPwPaxju9Zut8bz/ACJGwYFjBgEsfQA9a+drTlJ7H7hhcnVHD3Z7pceKLP4f+MdF8cWlq7T6PBftBD5ZkW4fyfJghkHZXdxvI5CBj0FfaXgPwZq2iajcTeKdQS/1zU4LbU9Wv0ywvruZd2yEn5Vs4FIjiAPYk18U2HhDUfih4hstCsxzarJJIS21VVhtO71yjEgd+vavpL4X2fx1tvh1bxeHNctJ/DUbzx2k2qxpPPFDCSpKMSoABHy5P4V5dSUktjxppt3PquxGsXsj6lZ22YzmNVj6KQOM+gbt71k+JfEei+G9OuNU8RXtnpMQiMTXd5cIIUdwQYpEJBIA5PqBXz3f+GrqHwRN8SPir4ovLt7a3lZYLe5EBZg22LyFjZUaQtjapzn0NVvCHwSt/FUUGo+JLST7INjWtjPLvUrt80faZH/eSyZAbYAI0IAz2Odjgq1b6I6rwvrXiT4oxtd2mLbwtGrW0F7bsJFulTgz26sR5YH8Akx7V7B4T8EWmjpdXU3+lXd1hWkn3zDaO6lwArf7uRnvW7o2iTaaylo2kUKAJGKqygdE2r8u2uttbVDPmdiTjIVefzxVROBxsWUjKIqYJx3X26VO0Vw6c7nU/wAORVhVOSoBwOenb1qTzVQEkgBep9K0iNBANkGCnlj8zTMA9B+lWE/fRl1G9O+Oa8t8VfGv4YfD+QweIfENq11tZhbWyPdXIVeGJii3DA7n860lSBndyG3gmy4DmRgihBglj/CM96glT7TaxRQWzRidyxcHdkDkAEd/Wvl7Uf2r/tXnL4E8Ky3qOizpdak4SIRA4aUQDdIQPZhgeleTan8Rvi14s0/ULTWfEkmiWqxrJLb6MEtWihYgQ3aSjc7wuuA4DZH8XNcypTuHKfX2rWHhq8vIrl44leNWzPJPDEELHIC4fjdnO5vWruiQ6/pdu7ST3LfbsRQQeYskSMoyu1h1OOWPcdK+I/Dmh6VoV1FrGkRRprgSWUzvJLdSFJPmkmiJOyaB8/NGQWXnnivpfwB8RdM0yK3061tojbTb5YbSJPOEagbpLjT8/wCtgGS8tsSZIyWIGBVqV9C7s9R0/wCImsaPf3L+JFiZoljtxBb/AH5HOCXSNuSPQjNerRa/pdyrb5TExIJjmiaNst056Y965e1i0TxHplvquk3cU9pefNFcJiRHB7pjkDtzyOh5yK4L4j+N9F+HmmT2kUcCau0f7qPAZEXOPtE7NuwqnomAzHAHWrihNHxF+1Tp8ngDxm0tvbpdaKBB5bm2e5TTJ7iVi0BWHLyyzjJjXoOSxr5/j8ZeBrySWYvp9rIHdQ1w9zZfKGIBy64BJODjjPAr6A1rUbvxPNNNIpdDcuFuBiO4vHZQtyG3HbHlBukfhY4VEY+bNeRavZabqt3cXc8dpc2bjbHK1uChjAWGK6Ef3gJFURWqdduZDkEmr5blwgdDpesaeiN/Y149tdKm5Ws9SYoSMc5YIvTpmu1j+KvxC0ayll0rxlqQdJRkSmG4QcDIDIxya4K00SezsIrGylCG3MiL5r+TDC6Rlvs+5PvRWybp7mYH5vkiHU1k6tZao0cb2lwl0l0IYYfPgERmhkhJjE4QjYZmU3LLn93bKn8TiuqnUtoaSpI+jdL/AGjvjDFNm31qzlTYDjULZ4c+6svBrt7f9qP4iT20tnq+kaHq0EyYIhvFRiCepWQ8gjI455z2NfEGnWJN3cXqPFcoYoyssrTxvJGwCrLGN7g+dJnyo8Z8vaxBzXS6Y3iZEuoLmW1uYohPIyJukJaBdkigzbRjzWjt1YMC7EhcYNXKroZ+yW57hb/EO58OXFxDdeGbpvDlhIbrSlSZbm7sppv9bDgfLJbHOGDcYPHOKzbDxv4MlupZ9TXVLW1kDwpYQwhSttMPmt2upRgwg/MvdCAQeK8Y8UaPNp1w0mmmaOWNxC6COKYb4yqv8okZiBK3lg5OXVl+8CKxp/HfiSZJre6s5biKGMfII7iBHwwXJViy8MR268da2ptNajcUz7B0Xxr8N9VhmfTfFem+AfKbyrprhXN9MwwI2FxMTvUKMbkx75B5+i/h/wCEvgRBEmr2mt2XjHU2w0l3dXUc0v5E4x+Ar8nofG63WqJZ3OmpDdRq0fktDE53I2x1PmgDKsdpzyGwOta95f6QTGNa0CJDIdsIW0Ks8hyACbdwfvf3R2NHKkiHQXc/Y7xt8RPhbpeipp3inU7T+zNYkXT44V23Bma4/dhFjiyR1644618tSeFovDWqXvwk8Sxm+uLO3e40CaVSBdaYMu6AdprN/wB5H/eAx0rxX4F/DeO91jQfE3i3wgH+xXfmSX08v2q5eSAh4/sUJ2uYVP33kBYDgA19z/ErSLb4l2Vr4k8DX1vJ4o8LSNcWUbgLIofiSCRTyVdRjn1rn5jkqQ5XofEsW3RL+bw/fWzuEdliit23LOG+Yxg9gM74D6HHatDSLuw3SzziZS4jlM0YO/yVOLbUFTruT/VXKYOPvGtnxtP4cuoLLxz9pj0+yuI3RrYKY5shvmt1UchonJMffacdq8xguvEkunteTzDwno9zcvJHeXGGv5XmGyQQxn5YYrhOHDYCtyMH5qk0UWzrPF3jjwz4P1aCPWLiSz1gXMotdPhge9uzcSLm5sjbRAyG3nHzQyYwp71bsfF2j+K7OC40SO4jhmT7MizW0kcrPBy9scgf6VB1VsfP2rxqOCC807UNH+D4bRLbVdkF54hvUD6lcxNLuKDbtnmjP+rUh0jOcbjXc+Pbj4gaBcJosX2OTRb6KOG21G2tXhlE6dAEQMtrcDjcxOx+maU0bRVj1HS9OmvpUvLcrb3EBE7uh8y3eKQbBcgD71vcD93cIOYpPmJFM1mz8I+Fr6HVdRktrZLhbiOKzvplIjlJIn02b0OObdz14wTXj1h4K+IPjd4E1HxHr18EmYk6eILWCOZ1xKkIgilZIrg5LruAU9MV1Xhf9lHULxAlr4btlS6wWm1R3vjMI+Fd/tkkuSv8PyLjsBU+zCVS+hn3nxx+D2nzC3OuPfTKrxQWskR3XEScvps7ADbIn3oJjxnArNHxyjkYL4V8B6pfxD97bzzRLDGQ+ctc/aCoUSZ2zr6gSJ1r3PTv2Q9chvnTVNdis4yQ4SyhWJdh4O0W8cZJGOjE16Pon7LPga1kjl8R3Ump+YwQBlSIyDOFLOCxJOCOtHsyVI+EL742fE/xbqY0Lw54ftLcwbILi2mmNxNaoBuUi5TKTFM4VkJwAN1TwnxTqVzjxD411mCT7R839kac0Kwygbd0k0+EyUba+AVYYOcmvbf2gtK8NWWsWfhv4e6LZWjwKkk93Kxnu44YmwFtPMZ40VyCrgjLEH2rlbDxBf6REkurCF7diQzEMCHBAIwjLgLuVSAMBuPSrNoK55np0WheHPsUHhSR5dQa6uLWSG+Z3jaEKNs5kKqB5qNJGR0UBK6m3vNe0i7itbrxJodmLmNUSFRKzj7Md1rOCoYB1ICyAkEiuu1TW/tXlLYDT7uSaKVlPmlWJXcuza4c5DA9COeMZBzzaSyuBGuhWc4cCTdHLFJkP6Plep+tUomthtx4W8X32lXk8/imB1nZpEkgG0xpIyz/AHmCgtFcp5kajnaSvetzTfgv4/1XSZRp2uXeoQzXTv5cMJdIVutsl3GroCDHLMPMXH3TxWM+l2t4gmk8MSC3YDgtuHbldrEDPHXrxikXW9LskXT7efV9KjJwFjmlijyOwcgDirSKSPR774D/ABIvYRBHret+a3ksjRQlXjlhYbW3MAB8uUJPUE1z/jv4OXvhZbY68muX8Hm3EhkWaOONEuVUMm/gBA6MwXGQSCKwbbx3PaXC2lj8R9Q04Lhtkt2s2PQhSRk8VifFXxh8RblbOEePri8hkt5EZvIjRTFtLNv3NwMA5P0xVRWtjGtLQxtZs/2fptDFrc6nJba9frDFbQtO0st66kqBEVUg4IxIy5r4g1rxVo3w+8T6rdarFDaxRXA0+eSGSW6k8x+JNqMNmIVOQjAEnkdMVueM/BPjmXWLDV2vrmyghtNjtPcyCG3aYf6xY4Ru8oDnA5GayPEaeLNW0VNcu4vtmnaEttpN5HIGuhPLNk2ktqkyfK0uCyvIeGC5zjFe9hcMrani1qtnY+2P2evh34B8dW1n4o8I+IIZtPvXkim+2oI42nVQo8xHj2o6c4wxJ+gNe1eNP2afh5oFyNe8beMbfRbO4niS2aCGPZHKSAGaTYBGCf4iQPevjL4P/HfwHaaPo/gew0o+Hz4e8q2gtokKNqF79q2O8iyFRHLs2TSsW5LNsPGK6j4yfEm28W6zeXUbnxFYXsb2EU8rTCNY8bHe1iDkqyHIJkG1iOODU1cHaXMtjlVZs+ffiX4ItLW58QaF8NTY6j9ovpzJNc7U1F7pZ1MLQ4YIiGUp5e0kEHc5C5NcjceF18SaPfap4vgjksfDFwLfUL/T38j7SkAVUKCTKSzuzbFCHOQzfdINd7ov9tpZyrDbRpFD9pjN1LEhkO+NsOATyYmReQODgdcV0dxpWoWetW1i0NujtGHsYUVvsdrL0LRwu2JLh26udyqcdOAvsYavFRFKnzanyn4h8Bw+GNPls/EVzMsOqH7bpsyrNJciNVLKG+Xy9wBAcZyOozXWaBovw0t9OtvGvhbXZJ/EumWxuobaSB4v3mCJAFbBIjHK469q9q134MzTxyLdX0+h20sPn6t5/wC9+2TlhgmE/N5fOCyIAuehrJ1P4cat4S8VQTaPdR+E1gjMUChvNuBcRy+S0Ue7Ia4lH3zyExz7d9DExPOxFGV7Gt8GfiTo/ghlOsLfyQPZyG7uYpA0TFm+Zd65DlOhDHjoapeI/iB4Z1m6vtd8IQ2zrbW8+ZLuVGZVgj3q62yEt5jZ8tSRg9Rk8V5bqy6x4j1m1/4RW1XQNUv7d7m7trhFeC5uLcBXYn5su/UgkAmuJ8G2767rEnh7U/C2lQz2zvdXVw2/z2jYZmVQGIzg7to+7xXoSo0mua4oUmj3f4Ffs6eMPidNBb+Ghb6HrNtOZbyynuY7eSG1LCRJ0Y53pGHBO3sQK/Qnxz8MvhR4Q8HWujWly3i/xTGiR3N3DMFEZx1Vz96MdMdQBzX59afZ614buNV13w5YTv4etTBb27NOyXo0+6hx+7LNHLhBvU+XwCig7uK9U1bxtqw03wzr1xNc3emW8QtJtNkVmu7a2XCpPFLtXdtUZZWAZq8DH1UvgOuK01JPF+lJbXniIT/YNSj1PSIP7TitiTLBZW1wYokte0vmvhZm/hALdOa87tvhibDxNHL4n1exvdV0IiNTp873Xnlz5ynG0IgeN1+QOcj5u9e2eOzp0uoaJd+G9VTWr/ULGeCCdCoh8i5UGMzQ8lHUq2A2BntnmsrQtOtJ9FneWSSHSpwZjBEo/wBe3ytICSCu7kkg454x0Hiyx9RaGkYXPXf2cvgtafF3UfFFzZGDT7rTioZJ1YQu8gISSAEkK69G7c8V9SXPxktPgfpSeB9PsoriTQkEVwfL2vJNgBY1RuecSduflPevlnQvGV34Y+H9z4LTTrGz8I6phbi8LMsjMFZlVZA+8seflz9K+b/GfjbUrrRdO07wxp1wmnWtmurva6ijNLdyR7wzW75ZgVjCsu7BPXOOaV3UaTHTi09T9n5/2ofhT4c0LSNU1+efSE1S0N6tm1s0lwICdvmuqDKhehJ6HOawfBP7X/wX8cancabaas0MMDN5c8hPlyshG0pj1XBx37V/PXeatpGr2/hmwuLO7tZbi4S6hERi+03FvPIfMeeeba6kYURrucbSTnkAfbPgWPU9N8eXb+HdMsoXsmSQQ3kcdwIG8oeUY9kinYyjdJnOXPFdU8uSjzXOyMrH6s23xH+HVx4Y03R7jxDYQ3DyXM4WZmjckmTj58f3h+YrzjxP4tltvG2tR+Gbm31G3ulVzJFc27BQoHQF8k+1fOWq+I/Et5MupX3hfRL4yEi5+zrdwN5gC7uVLL/EuB2z7iuSvb7w5eSvb3Xw0+ySE7JJLW8WSQ/7JiucflXzGIpXdkehRsz6on8aeMp9Mskt9Pur6CSUSs6RLjEef4/u4zgda971H4oXE+nJY3WhXRaaJd2JIuGdTknnqDX5t2d54FjnbQI9H1bR7c5kVd6Lhk6kR2zIOOcksR6jOMaUnj97PfZ2/i7WdPjgYo8c0LuqhMZyGkkIxkdV7j1rzalGqtkevSw9Br32fTtpqp0jwffeGrLQ7/7fdrMVuWeM5lb7hJzzg9K0dO+J+peJ/D9r4Pkt5YJ7CCKTVpmwxls7ZgogUg4866kKxKnUhiQDXy3b+O/FxaK5t/iTYz27OqxQXNph2Yn7pZoyB+Qqr43+NPxD8KeGf7Pa207WLvVtRlddWgUb4o7UKAwhD5JTd8mF4bDgcV24SMvtE4qNCMfdOK+PPjHxDqnjy+8KaiHZdHIt7lbeQxW/2+bMkiNKvG5MqiqOSM1x3gvx3qPgOBorqZ5rK/ZmutEGX82KFd6PBMfkjUSricsc+XuxXBNc6pG0svlWt+L0yGS4gZ3kmmZgRJK82HMqZwZQMDOK1Drl1a38egg3K3DeXc+T5rOPJ3eXNiQKeDn58dj9K9L2V0fH4jGck2on09o3xCvtb0zXLOx0lbbxFpVnJcw2/wBoWZby7WFpI0hYD95JLO5uvLXLeSiHG0g18WajJpvhCy0zxHqslvGmsXCJP9oDvdu8/wB6dd3DLuyRnntivbvBnjO3+GXiV/Hl5A9/d6PaXrWSKyQx2lwCYxP5RG5AI3LlUBLhyP4ePHfGdrY6TYWGlalZHVCI0ljv4Rt3i4Xe6ALyjNu6gZXviunDUEjlliJTep10l8LN9Hk8g3JvpJLfT0juXgW98i3I2ZAMfkxkt5kjsFXaeOK9F+GVu9nqL3t1HK7f2dvjErmG/k3jzjdPj93EY7ZPKESknBD8E4rwTQdBdNNhutNlBfelzbC4kdtWultcSNLbnlY0iQtD5ShTcg7m4rr/AAqlvq3j2ZLOeSeWW5F1LcRJstTFazCWS2htzhoPJUhHzy2doNdrgik9UfXP2G8+yaVq1/JPpeq3v7tkjkkWOKS5bIZgwb5YYgXI6jGelZWr6hNpdsLvXtVljt98ckAkit52uCIWmk25RC0iweWgHUvx14rubo3U19LJrNvuF3kSoxKKpkXfNLz9zZCrAZ9a8E+J+m6zf3Ph1YvNgtjc3F9K0LCP7Td7hcXcETP8qbLYhcHqQcdKxVJHa7JDfDmt+CPG9vdRXetSaWmyG4mkmtIxpzQtCpkDspb94W+7HkMeSARXA6Bf/Cs+IJV8AtosOpyCWMapJDcWMMChGed/LuVJOY1UKFCs75AOMVnW2l2+r3VjbWs8Oo6lrN+LWKxuVb+yo0JYiOMWy7Lidfvbi+RnBGK9F8bfDPSvBz6dZ/ErxsNMkuImmaNdOjbW4TC7C3jikQvbxkuAY2ZiQDlu4Gi0POrWWp5NYSWkmjyatrWpHVX161iu7a9tomieazdg8rLC7FoUiKlHLfL8pwa3bHWbOX+wPiX4Tu7i+0vS76C0t4NRvIEhn1NiJFihZFBVUVlZ2JwQdvUV1jT+C2uXW88B2Nnrtz5q3F9qV3NdalJf2ah3neSzddweN0V0YrGZFcICgBrgL3xx8QNT8KLpWpS3UNnbw/2tbxaZpdjb2cVyZWBea1EbMriQFS0jAsoBJ5zSciKZoa5beENX1m/8dXWtacLPUHhWa50mWWO3sbyZmR1itZmMr7wEz8oSMnOd3FcXpnhHW9P8UXEfiK3udes9jeTBexPd3FvLGR+9AUKsjGNv3Ush2r8+8A4rqNOiXTYdd1zxFKGYRD+1WksrS1tfsAZmumMVoMSssroAR1PljPykCrq4u4ftN5EszlY7GQTSzG0tZ8NmOFd5RzOX+cxg+Qzq2/qKTCvBNHfeG/Bl9Ya3beHtA0+21PW7Z/MnCpgPFIpKXFzPaB4I27IqfPnAwM5Hseo+Gl8AeH9H8FeDL/8AtLxXrlxHFeX32ZrlwIELTRW0MGSdmS9w8eUiQnkl814HZeM/GXgm9v7Twndm1M376ePPnw3LzACSRlhAMc3ZVhULx3JzXc+LtdPhi30vwr4O8TyrrGuWaXGoa/pxEslssWGitYbtMiJJEDF4lYPvXDA7jiZxU1Zo7sDUVJaHvVl4W+LOk6/ZabcWNlqEUtszW93o8+0XDoct9ljlJDIE+8Cdw6YrjfFENl4j1e/PjBprVdAiNxFmOVnsbcLuuJHgK4aR9u1SvAHHWvHfht4l8WaLrVtaeH445fDQmSK60uaN1tIXlOVZInIMEjZ3xyRqWTJBzk4+hfjp8bH0yK18H22rXGoaVYXO6Z2Cy3AmjjMixyTBQssEZwem7cF3Hgg/P43LIKdz1oY573PnAaeNUCa5PpOfOVBAInkjlGDuUFFQlZdmCynGOckd79n8RPFmjyv/AMI34g1Oz+Y7YpnaWJB32n5wfYcV3lhrOg63p1n4h0V1gtg+A9vM9tKz4DmCbDDKgfvpzjD/ACqDxipdTTXdQeSza486SIoI/tttDPES6ghpHGGLPn5VzlRjIrnlg4djo/tGVyDTf2gviZbxGDztN1xYzl1vreOJmCnLKGjfcSenIrS8Q/FvwvrGnLpeueBLjwxfXDiUXdkftZVvvBVhx/y0wRyeAd3avOtY8PwNDJ5Flplk8gZ5HgeS2Robb/j6mcFTgI2EU5wWbrXAm3fSpPOV7/RGSZIJI2YXMZnQcq219w2gqWyuVYqDjIrJYCHNqbxx0rH3L8CPjL8N9AubjU/FvjpYL1oTGdNkSVreFVI5eRgB5g7gHivtrwx4t8MeLLi9k8O6rZ6ra3TOyNb3MUhOUwDsDbhz7da/Gi10TxB4gMv2DULC+awfLRzfK7uRuZWV1yCO/pWdc6HqOhWxvNa8OXMbuysJtIuHPmK2SAPL4G4A4JUj2OK9P6rD7Jwyk5O5+32nxTvcW1vLGymGMjBBB6+hrRcbNWW5m/dpFHIu48DJxgV+MPhf42eNNCUWuiePNU0vHMUWqRNeRRL/AHTtD+mM7BX0ToX7XnxbiiiE+n6B4phHytPa3RsZ2XpuCytHz6gYq/YR5dSlJ3PfPGvw20Q6vc2ENlc20FwBePLG224Fw02RIk5IK59GB4rmtW8Qab8PsaJo2mi91toPNTTkdI7l4z1uLq4mZVijHd5HUt2Q5ryvx1+0b4gngW9/4RbU/D1hDbKs8lpMk085jfISEPmOM9/Ny0lfNsnjfRdUEk/iA2+n6f5vmfYbiKV9Ptbhj/r75uZtQum/vSYRTjHSvncThbyPVw9S61PQPEfxC1PxbctZW4F5c6jCdjQ5gtbhYzh1gkOHh02P/l4uXAknICwgg16f4e8GXNtpNpbFhPfTf6+7MYglYnnAj+7HCg4jj7LgHkVN4b8OR29pJdsGd7wRStNlXe62qNpk7Mqj7iDCivT7XQLoG3kCt5ZCkFjjIIBHTiuapBKNmj04Yi+iJ9N0eDTVS1jy7IoLyP2A4yT/AFrqvAtgb3xj4kuny8GlQWlhG3YPMxllXPqBtyO3Ga5u4v59OvJ5SyCHTh5j7mGHC87Tntmu48EC70jwxZ3l5CTfa3JLqdx84U5lYvGpH+yhUYrDD4VJ3ZtiqqUdD0aS0t4JXEESsqnAqzavayH50AI446V51ba7evKZZYBGZGY5Lg/pVi31uZmKTNuUk4C8mu5RSWh57qHoWoX9tCVjiXBr5x/aS+Ifiv4dfCK98a+C5IrO+tbiOOS8lIIgjcgMwQ8OTz1Nerlb6YF5YQi8kfNk4964L4lz2jfDXV9N1HTYdXTUlEUFpOgkWefPA6jG0c9DXXRg2RUldH//0PJd9k/iy9utL1zd4d8i8sZri+gDxX1rJsbD9fNaEbQMjOelc7qmn6l4Q1JbXWPEd0PFU8w86S4JeOKCSF40KgZzKsTNgDocV9veG/CPgPwtok9zra2Yaz33Fxe3ihhHfRDdF8yf6tI2J2KOVGB2r5K1VYbrVJ9c0iJo/GenSRaiqtC14kyWe6aRoUch5VlVRHguHO7pXx+CzeNVaHLnGRypQuzE8PxR2h0C41vT7u+aGGf7YzL+5je5LW0s8O7gMlwkLSH+7k81ah0fxFN40vbiWztrTVRpkLXN1aSiSNE3lDIFHMs2F+cKDzk9KsaH4l0p9H0W1t/GUDTa8Jrb7NFslu4FmJlCvHIAYllcNGx5KogJPeud0q10+Pxhrf8Ap1hpT6Xarp1ndW8nm2kiRITIyyqArB+mck5zgV9DBaHyNLR6k9/qbXsp1Ga9g8QXWkN9ngYHdp1oJ2VVe9PQoR9yM8l93Fa1hps3h2ynkiuI/sWg6oY7jMohuDczbJEgWU4UruZGdVJCxlQecgW4b7X7Cx0zU4NNtvC0d/FFLYXNu++5nuGkMEUCKVXbJMDIwaQnAXKjIqjq1taWN9BdXvhqDVJXS8t40Lfa5YhZlk88bmDyQylmDO8ZLzgDO1RhTw9+pdaVonTeHtH17xFpej3Os2EMOm2j/b769j53zjl9yj76DGVIzkV45pOseHZ9SuvEb3YubSe5kkdpOZL4LtKRRejSFfLRDjHfFegX99ZzaRfPqMsmk3P2CKGHw9ama4MgAwu541wqk/ePVDkHgV876zr194V1uzk0m4RJrHU5pmgikU+TcRrEwVVdGOGXI3qpXgk4JBrlqU7rlPquE8Wle72OxT4deH4PGN7ceJ9TJ0qzuxd/ZIhumie6AdLeXj7yN8jD2x3r1630RtYtvJ0C0O7UJVmu3QeTLaDB2RoBjJbAyp45pYNcsbDSNH8WR2NnpWtXP2e8tIVuGvbSLzsARM4y0cs7EH5mYjaegAI6bX9VufE/i29Qx3mn+J9aUQJptiSNtuE/0n7QCD5FyUyVcHKr8wyazhglbU6My4vxXtOW+i8zsfg/4r8O/DHwr4m8b66l/JHfGSJHePzNz237sJuUkK7ZKgE13Vl4mu9J0Sy8PeHrefVdYSNTNZXp8q3063n/AHiSsc7WDbugyTg8V80XVrf2GubLWW0019SW6eS0k+eKK2s2QW5BjYmSaWSSNZJBxKxDfwtXa6ZLfa1rVxoti91e38Pkwta28gjj0y6h2rcRRYYrk8FkfqenevExuHVm0aZTxBVqT5ZH1T8NPhp4t8T65b+L/iTfQeIF08t5UU5K2tpHtO028ZGCexOO5r7D0yJPKSOxIaANnIHGQCGA9uRUGgWlrDosMrJI8REYEJUom5VA3yL94EHJJ6YFaPiHxPoPhPTYtT8Q3UVhFcMEgGGZ5zkfLbwojyP7KFyT6dR4jVz66dSzsXwMffXPr2/I1HqU8Wj6e93ruoWthGgZxLM20oqjJYt6Ac18oeOv2gfFl7q3/CLfD6xlsLq4ISC3WFbzWZWb7peHd5ForHvKxcdSnavN/EvhjxBfS6XrXxR0bUrTTpo5lXWJb6S8azlZSJEu7SUmKWIjqgVCRwtOMWZcx9O6/wDtO/C7w7dGy0ZLnXGgRnlOm25IjUDkk8ZBPQ9O9eK+Lf2l/iS1rK3hfQbPSFWIyyy3f7+ZLY/8t9qFvkHG70rjbXT/APhG7i10CdYrAabbi4TyJTItvDMpEV7YzvhrjTrjhZkwJIHJVjs5rpLWIWNkLVJYtNXSFEolT94bJ3P+uVc/PZyZxIvvW8FYlq55ZqmueMPFkEieN/GOoThkjt51tnaKK0upf9XLuyP9Fn52v61x2oeHbKztzqwb/hH/ACZ0EknO7SdRk4UtkZa0uxxkZGTzXY3+nWnhW7IZBCIrhdOktJZ/MgsnuvmWymbb/wAg69Hz2U//ACyf5KvWj6RLZWNxocixYQW0Dar8yxsP9bpGsD+Jh/y7y/SuxDijmNH8yxfyL9DaatDMElLcrptzLyiH1srpfmLDgFhmuzka00x4WtxLZQ6betI4dMtot9OOIZv72n3GflxkDIrIkttPYLqcWdEtrNjYTLrBzJpzTMpFnqC/N5mnTnmGbHyEr6V09pcXujmCXUr+302300Lp2/URvawuJFwmn60f4rK4XDWV90IKnvVXOlTTVjnJbBjC7eTc6Yloxku7aEZuNJuGAJmgA+9aMT27HpWklnp8N7by3SNGYidQuo9PbcxCDaur6fjuh/18Y5xniqt34o0XQNVXTvDRuLu7tkOy3tY5LvUdKmP/ACwkA4nsH/hcdARXFeK/E3jSysY4LqxsPASXW6S4s4Zn1C8hvm5jutLEIeS3EmQskcm1DyD61i6SeoXR9GeH/Fninw/erf6XcW9zJexG6uvMz/ZtxAeIdUhxxHO3R4iAWPQGsPXUttVE1zq012vnyCaV3+ad3cEZCclncnEUfUZyQMV826T448c+HNIi0tPEGmQXBljlSPUbSa2cXMuTLNcIyyRuw/5YRqwWNiX4rp3+IvxQudPP2fRdI1L7KroJdN1SJHDg/MkLNIds0q5LXLBVTkKckVjy62JbsWLm21LVNSOg2GivqFvduIPs0Qy17cw7WTTQ33TFEF8/UZs7QFK5J4qld6fPDqEt68huY5DLP9vjH7u5ZmMc14ifwwqf3FkuOU+YDFY0Pj7UdMivT4j8KX1vDqREUjQeYLJkUK8VpEy7ZINJXBa8lXdNdS5UDDVM3xz8IM7Q6hdXelWaSI0t09k4kjadcLKIlzskkwY7eEY+zwgM4Ds1UoMcJ2ZpmO2e0isYrLfb28kMUiSN8sssZ82300H+6xBnvW6BEAJ7Vka7f6PJam28i4ujqCfaA7go8llNMVLIO0upXKiGEdrdT0FdUvjD4beJba3tNK1KBhIxs0S7JhSd5CD9jjkPTp5t9dnpENn8VF0dE1dZLiDUV1O2BVra7tTuldpH+yllT+GScgwadH/BAGn7VfKa+1PNbO4vdTlkW3O2UGR2njGYkYHbcXSZx+6h/wBRAB3XIFeg26WNl5enaasmnywsNisCzwtCmV8z/YsLcvcy46zOvU102g+GLaa9ut2qwyQxsziZUzBIbX5G2f3bO1I8uM/8tHUv/FXUjR7GzmiabThfFWR7dLiXzHuSAZbeynHZ7hwbm5/uwIvrRIj2hw8sVs9jEmn2dxG+I1tlkXEiwqpS0En+3Fb77qf/AKayqTzUVz5qWcMVlp0ouLeeJIhcDCC5P/HpHIfRP9bJ/u121lpSvKSlzLrpkKSRqV3G5+0FmWXqObuQGb/r2iSp4oUs4Tb3cMiRmKQu8bfvprdjsluSuP8AW3GdkfPRqhNhe54/b6Tp7wXBsreS8WIRW2njZuee8xILRy3/AE0lE183qiqevFex+CvB2gWYt9d0SxE6aZBHDZvPyzqw8u2YA9Xl3STN7MK5qGHT7e+nsyoS2UzxM8Sl1imkXF08SjHywRkWsXPDbj2rroPHtpotzNoui417xfpSs93pkLDMd/PtUCVxgIllBmMZzy2K15mQz6E0f4f6R8R5p5PEU0tpaaEkcEUsMvkMtyOZSCOgHGa8/wDFOtX/AIXgj0r4e6rb+JBaEg3l4SstkVPU3a8Pt6hScnpXnHjP4pWVloVjpfi++gDKcyWWnzMkcjH/AJ7uPnYk8YHWvKrO58X/ABJspYtDU6ZYI/lwQbltjAR90Fm2pGz8bcksfrVco1G4X/jLRNA8VaqumyN4k8VXoE7Pt/dRzHOWRT9xfc4rI0fwfrni2+Ot+Pb5b23WITCMSb7dFA4l28+eob/WMmdvevUPDfhbw2bF/wCy4ZpohkyQrGUu53U/P5Kt927gP30bhhgjrW/H4geBJ9SVre7kVjdJOqb45oh8q3kEG7lF+7qFt/yzH7ysuY0VkallHoNvcSx6EqRBj9mKzDbsubgeZJYyv2inX95bMMjdxT/7QWxmtUWWbVbS7AgW1lRi99Cv3raQMAEuYeq+vrWdfz2YB2pCbaTdYm1mG61I+8ljPN/DHL9/Trz/ALZ1lxXlvqV2+n3brdXGryeRH5kv2b7R5XItbp/+XTUI/wCF/wCM4FEpXMG+x9mfDf4jWV3DYaPqUtuX1GKb+zblAFhv4kOCuf4bmADbLGQCME17VgCayQSecdsnzZzuOVyfxr83v7Y01rGaLUp7S4sL66RDPIz2sa6hAcKl0z86Vqykfu7hv9HuPuk5avVtJ/ac0nwvONI+KF4be2lnNpb6xInkTRS7tvl6pakrNaSA8LKgeCTkgqBiqM1Ta1PtiYgN9o6bcr9OK8L+K/jG18MaL/ZQn8u51KFjIw+9a2YciaZfRjlY4vWRgK7u+8TabYeHm1yBvt0WxZYPKYZuSw+RIyCNwb+/gYGTXw74wu9Q1fUr3XbuYtO5juGMa+YodXKxwRLn51hfckK8b5tz7uMUwjBydjzW6F1rHipru9by32MkcOctF5aBdje1tHt3f7ZNZ2v6Ck1g+m2V7vclSszZ2whEzl/91HaeT/aCd62rex2X9zqV4wsFUfvcS+Ykzxklo45+8cRJ3P8A8tJS3pXcWED3f2iZTiS6jCJBv3xD5RLm6f3A82f+6gRafKenCkl1PO4dDjLWVnJeRWKpGFjYqNyAId5Y/wB5Ij5j/wC1IO9aGo6YluXnaVbaacL9n+XEYYrjt2t0+c+4qWbU7ea5WIN56y4XzJuJiknzFpfTeQbh/wC6vljvTb+9h1pE05bdLhxgXCycSJC3KxP6PP8A8tB2TNVYdSCWtzjtPtIpr62l015YB5sYhZnIjEIRvKLj/YhaS8b/AHox14roL7SY0vdRl1a7RHmljCITkQQqMMvPRlGxH/22NdFbH7BbpdXDpceb8u1Bhdlx88bxjsTsMjDtDEB2rm/Funz6lol1pi3K2puIpHE0qs/zqN6IwXnoGncjnOMd6qDtJGcWeSeLdV+Ddq1xpsSxS3MrACdYy0YlkIVgHx1U7QB/tGuHlj+HPjPUTpnl3cV6oEG10YRK4G3GQDz0fnjap9a8F8Q6t4VtPE9heabcmbUrceTbySTtJDdSKdroB/C5ZgyL14wcZzXqu65gS2is7G4luLiRkkgjjIWS5EMjGXkojMh+VwwIXdn5iBj6HDYGDfM2cOKk3oX9YbQre4/svw9dXlzDffara2+2OGsBND8rGKQnlg3LqBwMV883ektqNv8A2J4H1+BvFgkS1lsBNI5vplJUmJGULvi3boW7BWI6V3fh/wABzajp1hoviny7K7tphc21ysojlsRI5ZPLiIVJA7dZBuUehqvqmjeIL2a+nks9O0uW3mSaXVbi5b7SkdvKyyXMiKN7hsgqAF5I2ZGQfXlKMVZI8KrRbe5kQeCvDNn4c17VLWFksIZY7XWoLso97ZajGP3j202cyW8pzIjISc4Br0Xw7o0F14V06xn06W004xf6Pes0aLP5fzRByzAqGYAOSM8mq2i23iTV0m0OKBrPULiVTZWiKsylpuI5wedrT/fKjgdeoNeu678J7+0ZzrOhxmS7iET6pbzqhluF4cKqruBU8HFeViMV02KpUuVGFoknwt03wpPoXjX+1ba9u5LiSxure3aXRtOlw7osnG6SOQgGRtpwuSKt+HUuJriMaJLa67corIt3pDjU71TIpET5GY4InHzMjMGGOma+ofg38H7+z8E2yeOIpYodEuo7izl/1ljJhgypI8WZlZjgEsMDknit+Xxz8MPAcfiuLQ9RRU0eQGeKw3LZxzzoOTLDFsYA9GX5ieOuK8yWIvsdUY6Hx4/jLxL4Ri1M3vhjTr671G2nt7yfWZd+p3yLjdDAeVTYPmVVbsK878RaFqOl6BpfiXw5E2q2GrNBNpXiKWQyRW00TiYWt0G/1UzEMXJH70cAmvVfGHir/hKdRg1GaRtPkVjKkwtY1MSKu4CQKQkCydskTS/xZ5WuTtL280rUL17O7j8G3ur26PdWk587TbxPn3/bohiEyf7aHf7V0YXEPqy3BM4rwtf39j4qgN/ay2No/msJlizHc2bAO6Qv02PJlg2elXLPTU1zX4JYvD32Unydt7tHn28V1ctiaFkyGdx8m3P3cV9K6L4Gt10N5fFvguOSDURdW+kajpXnzWU88YxDHthm8uz2fPiRWeGTPODxWN8OtD0V9LtLpY7tTHmzma4YNNa3MDHzQ6rlTtcEw4bGzHNe0sS2tDjr0+U7rSfh7cXaWQ0vT31SaENbjYBKIUt1A2yMOANjBzz1NfPXxI8Qx+Hb3dcl/tE7Ow+yYliaAHCKWXj5lxkV9Z2+p6bZX40yaK9tLcWsDz6lbXghWaTec2uNxMAnPyy7z8w6Cvj7xJqVhqOv6pf21oPCObmS3t7O3iNzH5wYqsUZxksAMAIm8etebVcn0MVqZ1hcWdld23ie0uLO3tLeezNzFanc4aeSRCTEBzIigBR3JNdnbzz6rZQmJbzS7WUeTDbQkf2tdIGIlOzOILaAj77FSzNwDXZaR4N1GPR28NWSJY3cUkd/qMYKy3VmbuMx21uWQFozAiiUksCpk28YwPofwP8ABXwnptpq/ja6e50vTbQCSZJY2ilZ4lG95WYyMUdm3RqCFcnd1Jrz5R11O+NNW3PjjVbfVLS9OoaB4fstJh0WPfBNExmYEf6yW8HTe4yAfU1y3inVNStli1SC4vrRNA1C21e4uHXzppoHiaOOMAE7REJRFsON29a978TaZrX2/WdP07R7650qe28w3UrFZts/KhV+9v2gsFyMAc8V8u+LXXxBo+p3fw51ePWNZhFvJJNt3LJHHJ5LoWBIkiEQSUsOjAr1U13YCXvbETtYxvh1rGha/rEnhzxN4cvLiXws8k9r5kYaOH7SeIbleSqLyemAwNfa3w7n+GdvNqJsrX/TZbM207zoss5to/mmlh7s7FvJt0HJ54wK/NbSdR+IfizxdfeM9K1fRtNufD9pHHITJ9igu0gJTbDEQfPwFwQOa+mfh34017R9T0v4l6P9jgubktHcXFyXNrAxUgyRlgpATl9ucKR717eK1pmULs+5J7O20i0u9Y1fRYLHWNVmjt1t7T5ESbygLexyvBNvARNctnAkIXORWxpc+qSW1tPoms3lvbMm65uVbeWgiOJLlg3PmMciMdTXlvjHxL52o6TYW9pc2KSWS3C2drn7RFZXhWMLJjn7Tq1wAyYXPlA9s16np9t5Fv8A2Y8nm3MTA3Fzx9nN3CMuOOPJsh8r4H3h618XUhaeh309EZkOkXGpI8y3BjnvDKLVnhVNjxKWnJkGSYoIQHl/6aN7V5/r3gvUhYwywliZDuitpcl3aZl+w27kckuA8khbpGQe1eg3l9BqMhlsg6W5S0jgtW/1ktpPMPs9p3/ealcLvk6fuEqxqrJJELvVNSjcwJNNNc9kO4x3t4OvyklbS259awnOS0N1U6HlrWebeG5vtFiCBZTt0+f5JRCPndQcAIX2xr6swrlviNb6Zpaw6ZZ2Emmy+ZNPbySSR+dE1nJGJJFKscASShMfxEAdK9+09b+31CBdTVIbhwPNhf7trtUvAqZBz9mQNKwxjdtFfFUq23iBda+23z6dPp8lwLgys6ILWSUbbaZl+b92NjLHlfnY788Zqm7vU8vMKsktDB8U+DrDVLea81ZZr26tIStxc2a4uXiLAN8g+VOVJD5wfWueh1CXR/7WvkvVt5dFtxC9jfTb/NtipnhKyjIheQgqGzjeFFdadI1HR8ay2rQ6Z4atYzZXaxwx3N2UgYxq1sF3De3ChHwOeai8F/C3w3p9q+vappV5q+rw+aJFltvJ+xSO4lhheMAwhGhDO820rG2NoZua9WDSR83BSlK7KWneI9I19ZtV0xIJL2GxVraBlJmjLHFuwRh8o2ZjkY4yxFdDd3NpqviG2FnYS6rqFjLHptpc2wCwyzFQZpVlYhZJPmwFB7VueJbGxuXHinUdHvrXVLWBPNuNPs7sStYTSiKOKctG0cisEIhmVwUjyxTcAK5f4jaVq7w6VYR6lJZxx30dsiXkc8dnpcjYKs7mMAK+cOT945zTo1UnY7oRaPXfg58JItf8Q2+sajb38PhbR7p4dSuZJBKG+zF2eGZYyxjkI2rvxj3rZv8Axx4I+H95qOl/C/wjaXOkmERLqF+xNzetFOZpfKmA/wBXlo0D5+YDmvLNG8Sav4bhl0W3u9S0bxBt8m7s4sxyNBGZ2UXIX955Tl/kdMReV/y1rEjv7TTrX7LHF9rt9Kef/QreARzop285t/Oj5/hT/W12XNT7x8L3WheP9MsvGFs8os5JBb36nnyo7b/SL5nUZBIjjKA85Br4pTxLJ4ivNZ8WPPcXtjNHd3EcLuZYDc3k3nQwlBnY5iZY5lx0z2pdC8b+I5NQi1T4Uw6u+lXVl9ouEuFWC3kjjcB1XG35Wxh/48Z3Liuc8Ra3eXdzpvhmy0az0e/8WCJLPUGvVu2kjWIny2tId6bwu5bYgn95ndioZTkzq7FNb8KXlpFaatE2v2EVvHa3Ft8sMdrMTI0sAbHz7nMccnZUwTVWyuL291DVPtImu21Iztc213/pc2p28KlfJKqWIlZzlD0+Uc1laJb6d4R0zV4dW1G91TWYPNs7y21FXt/7HgZhg3WCYvtCAbZYEJUAADiuj0LxR4V0fX2k1/RFufDeuWwstSaCF22LG8fl3FjPCVaA8LheQzkD2qeY5pwuUNUvoNAubeVre4ia4b7XYagkJkvbueSKMTQ36jJG0KI4R2ZWziuT03R7TSdEv/7ag1GfWrmBb020xYC/hl+eKSdhwRM5IKMflFfQVh4W+HsmqQG5/ttfIEckdlqiRRmQuA08hkgIn8qGEhSyrn5irZAyfT/ENp8HdK8Pnwpo3gqy1HxZqx3XdrHM4srBW+aLzQp+do1KnYflXoSOtRJlQVj5P1fVo7qw0201uGS80hTp72r6aoHlX0ClXi6jhJJF68Sbd3O01Lf6fdTPbwvayGXSt0C6nJH9thtrou32jEpyFDZ80HozM2MmvQNS8RNp+k6h4K0IW148vlW9/ezgLFi8bY1tbxgCV5DvJ2qMkEN0IrzGz0fQtbt5brTIdSiTVLO+VViJW3uLOKSMxLJHPhYrmHAYEcbMZ7VmRVlY5DVdfhg1mfR76C40C2AHmXVpGol3ghi8YzlEcDJJxzx3rrNK1eb+2LVnsRf6pd+fFJpNzGqt/Z0mJbi9kVcgzQgYhbPcisPWtSn8PWtr4jldPEMcZFjOIpvPuJ45iBmJC6pJniOVkztQtjpUGoeH9Lu9Q03xoRJo8HhC4mTUFsbVreMpdRgrGIkdp0gt9wgjuJsRttOO9ddKK7mKqmTa+MY7K/to7XUJblpHK6fqN9C7+Zb3LEJFOwB2/KuEJ716dY25TSr+byLdruBzbzQwsXYLJjMmSOg4BI5ya8x0rUfEL3FrpupaM0fnLGbaG3ZULxmFDCIQ7KPJfbuBbKFQxXmvY7MSXOlreS6gdO0u3DRG6mntzbLfKRI6RpaKJHiX5UChs7ixPAFcGYNM7KDdztfg1oWtaxfa7DHHaXzQNZyK1md1vPPKGypzjGAodxj7gNe3ahYNYWZjMTwDJk83BKyGQ4aYY/vEbYx6Yrj/AIHeHdT8/wAU6nbxN9lj8qz85W8n7TcuPMaBV+6V2kme5zlYcgnjFeyf20bq7a4ttYV0QGWOUEGMrjYbtQeiZ/d26c7lAbjNeQ3oerTeup8n+KtTuI7wizsIEv8AzghtrvCw+dboZI4D2+z2sYa4uj0LhRyar2GjafG8AsbWeaHSy0Nkt5/rp5ud084PVgW8+QnnAXuBX0JdeGH1O/gso1t7WeASwM906vBbxxHzpRJIPveSP31439/y0rZk8PafrFos9g0wt5okhtImXfNLb3IJiV4v4Zr9h5jn+CAVlzNnZzWR84Wtt4fsdMktl3yWkURiZ2G6SZGI8y4x384/IhPPzVQn0m0nuzG1xNY3SxyS3H2WRkWFmIaUhB2TasEY92r1RtA2XklxbawvmAhkuWhxE8kRw0sa9rSDpEf432jvT5/Cd28seo6cnkXqMsdysx5gWL5pLlzzlbVHLTDPzXEqL3roptpBE8ilstbt0Fob1L2GNd7NeRll+Y4mZcA8K4WJPfJrktd0mDWpwusaCI7lsQp9hYLukX5nABwPljyzntXvj6HfK9zJHIm5GIVJoMNEgOVjb0ZE+eX/AKaMKs2/hu5kntruHZJ5rrFFGfvMJfuw/wDAz+8l/wBhDQqprBdTxye3sdDsLeWw8QX9vHP8zLNuRE+TzgN3QfLW3p3gfxV8QdNu9RufEOl6Z/aLm2hlmjLvIkPQxeWrArgctnrmvZItJuLpxYQ/v/3bzSbfuPGZfkuPrO//AJCSvqXwZ4X0RrDRNSvrOKSw0xxBbl48gPj9634tmsqsVI1dSx5Z4EstR8O6LZQ6xYG/TTIIo1ntGM4kAULuKjnnGeldxe+OvBEy/ZIdUW1kg/1iTAwycdipA59RX0Bd+ENDvNXt4jpn2ZpYpCSJWibO9c7AO3p7V4h+0NpGjeF/Aklwt1LHd3Mgt7eKQrdA7VG4mQruTC8Y7Vy1sLzIdPFODueeaF4gj+Ifih/C6WM8egbjM+oiRVWcRHJgXJzlz0GK+lltYbiWeaaLzfMztBYHygBgLn2Ffnn8NvD82geJNJ1jUzdS6vqLpdQWFuwuA1rAfM3NBIYyY+OsR3n0avsXTfiX4P16ze8ml+wJA5Et1F5klrDIzHctydhltm9FlReMdsGolh7Rsjf603qzaFvDpqNbOLeR1cneW+Ybq34J7PT4FkuGL56HbwKhh0a3vlXUY7t5bCUAxMsqMrL03Ax7lIPUc5x1AORU39m2kHzRQCfHdzk/TtWcaeup1xaavccmoqxf+yF86aRCVHUEoen68/Svn34ieHdb+J8uq2mka3caLY+EoNhu7XcWN5cf60KFHVUCj6k17T4j8UWfg3w1qHiea3VIrBABGP8AlvPIwS3hX3klK/lVP4f6Pc+E/Clvo18De3t08099Iq7nlu52Mk34h2IH0qva8uo3G6P/0fR/hTDF4muf7Z8b615Wm30MiWFmrrLduq/IJrnGAn/TOPA2dgK8n+J3gCbwNZWOnaprUWqaRe3Dwy/uyLyOPaWjxLFyGB/javqifw94Yj8N3tx478ER2GrxxyP9q02dJTIV6vmP5hu6/dPWvk7UdT0tb9p9C1VBpGpKtx5V3uZ0v0+YW7uQD86qwClR1r8nyirTg9T6ritOUHYw7/VvBuk6JcQf8Iray6drl5drZ6yYg1yZriLyZjflR5qlHJMDj73J71y+gapDoHiHXPD/AIZnsfEumT6Wb1I5ITDbw3QIilAjlwWCAMye53d67NtN8YRy6n9lsZTfW9sNV1kCEzRRWEcpS0CBcbTHIzswOW2jgY5rhdd8L+H/ABFqcetaRrcmyEyWj6nBbM0MwKK/leYp2ozkFl3dE4PNfeUcwpSVkz8qjg56toi0uKc+LtLttLuY9RtPDlj/AGv5Vy8v2p7nLC3WadeGdfmZM/cjyg++a1Lm80X+24bjw3qEunT6z5f2i8uInFzc3i75LeVcjC+SwDKhO1FZVxuBNYnhzSbzw745me+d9L8WNZfa4ZZPlsL62xsjmAP/ADyGd2epxgV0t3ca/wCLNQabVJ4LRdM8RWmgKlyn7u3vNQhQs0kSnzBCpTJk6MeBXouacVImWG5lZMtJ4gsdOWHTE0+fUEebz5dZkUPfHU5BmaOIBlK+Yfm3EELnI5rldS8O21tDa6rFo0dpDYTw6iZ5ZW8+6dSY9yKcmeCMyANE/wA2QWGAxz23i2G5S31O/wBUMJtI7rGmW9iwN7Jf24ETMu3OPMZdyxlc4IBNVL6LQpb3RIrjXbi71jUoZoIBcQN5WlyXqi3VpkO0rsLAu2RgEuAQDjmptORxwpVKL0Li6k2latq8mh6OtzDd75ZWk8rZHqFwFJGUAdThg5AwAhUDnNYFvrimLXPOC2kTxolxdXB826uLmMg74AcOFCArycCqmsS6Zb2Ju9QN7p/iPVrd3t9Ji/fJdXCGO3kmleMDfGwjAWVcKdpCk4Ndx8NvAniXWdV03RfB2lweJ7CDej6tdSKsVqbj5JFYEl9se7PPcVnmGI9nA7sJhXiJ3bOXfwlZrp9v4y07Q7fU9LW4gtZ5rz/j+Mk/yrM0nHyoU8lGwNiyluozXoXwoj8R3XxHs7uz8OWT6nYebp5t9LlNvbJbeYrNLOw+82MBSeTznpX2v8OfgzF4L8NWfhXxA51gQLIs7sgIllmfe2Qc5VSBs9jXs9n4X0TwlFLPb6bbabaTqWmY+XASuM5Z+OnvXw1THyleCPtMJk6ptSPNvHfxRfSHn0nwDZxvdQFFubm6j3Q27lcJiEYM754QH92CQzdKyPBHwX8R+MPK8U67q19b3upQMt1qF1Ms2qzxlvmjjcDyraAj5RHCiYGQc9TJ4h+Pn7P/AIY1q0u2vYL/AFS0jdZWska/cKUby1cxKQGZ8KCRjJGSBzXG+Iv2qvFOoM+heDvDUfhh4oAtxcapKvn2hnbCM1rG24xsSWD5wMjNa0qTtqe+3c+uNF8BeFPhnpNro3gzTbXTLOeUJM6rukk3H5maT7xY/wB41y/if4p/BrwSlzY+I9VtY0dWVrGLNy0iMMOjRKCrKf4hjJr88/EWp+K/E0l7P451nU7y9s8RXltbTeXNYAD5biGJSfOtyPmOOeTXKato9ut9Kkth9pmlhE6RQFfM1CBRxc6fKf8AlvGcb42IOexrpjSsB6/d+M/DWqMLLwKk76LbvNfeHrq4KRDT3lUrNawbcM9vJnEsM2cgkqOgF3wX4n0XxTDaDw5ClpdWjvbiO+GCsxyXsJ85zbyjJjYjCtivPPCFtHaCGdbaPxQ+tWp+yKv7m01qCPId4d2PJ1G253xtjdjjrV668HaZcxQ66Lv+zpLpWhj1xtyx27r0tdVh6oAekg9ua2jC40j0CQ6VdacJILK3msJ47jTbWC+G/bEvF1oWofj81tLXkyeNfCeiapb2kM0mv29zAQLZQS+oWyji1vBj93f2R4SbpJHgZqtp2g6rf6ldeHPiPPqd94leCObVtKsYhbQXKRnba3ZunJE7IuNskKsD/E1fS/hL4Fa6YRPFp9t4N01tz3DzKFuJSRjzGZsu3pllStPZ3Bux4NJr/iiSW38SaWlrpjeV5Nvf60puJbrTWbEmnX1mgYuUPzRv8uMDmnDwRD4j+yW2j2d748v/ACmtII7+RhYxWkx8xYfKUhZYEyNizOxUADHFfRcZ+C3hF0toYp/GmsNMqmRk2w+md5yDjofnrvLfWfHmpaLaJ4V0NdEhmMqt9nQW0ZaIEvl5NpIOOCowR0rKa5Rc1zyrRvhLr8OixxePdbsvA9lHiBoLFFSVo0+VdvlYKq2OABgV7t4S+Afw18CXGi3GmaXFqUpldlurpjLIQykg4bgflXmfw5lbxCl7rniGCC5u7u3jaIMTLsGRgFmGCR6gCvr27tGuo7K4jtwBbKQRnvtrB1L6IrlZwutaboeqatqEeq2FtcRpaWyLHLbxuATKe5BrgvG/gP4C2rJb654TtA80nkK0EYjzMVJA+XHXFd7KsceuX0k8ZO6K1gRAcjcWD5/WuB8a6bpd3r+mQzCSSefWi5XypJlBiif+GMcZ9c1SQzz3/hQ3wMuZobrw/qWo6K1zbi6KW93JEixJw8h3cfKwxj2FPn/Z11O8Kf2T46TUrYqGt476GK4UBhuBJIycg9a4zxjd+GtAto5dV1TTLCW502+VEN+tu5aaQqIxHMNzFtvEYGSc46GvJm+NOiJHPa+D7fVtYkFnDbpIio1vK8Iy6JchlQbfTGRjaSTTbRpGJ6Zq/wCy14kuLKSCPTPDuqidXidpLbyiELKz4C4BBKg49R1ryDxP+zK2j/aNX1TwFNIZ5TJ9tstTaBgzqEDIuVKkhSoAyQDjOCa2tE+KXxPv7mCW2ZNKfUYwLGKKbzxcrGreco3FVScDkKzDOOM0so1+8vLSPX9XvdblmhE9rcST7PtcQJJKxA4SeDABUn5ucUi1E8QtPDGs6CyXmgXOt2UMgGfMRbiLehxHCyYGIIuojBI3c9TU+s+JviHpOoCxu/FNtd5VwJb23ZC/nIWumYjP7y6CiJjj5IQyqRur768G+PZYpYIZobebVJ0/0YKwWy1UDr87cRXH95WxyK6278e+D9agln1rwTa6gbd2iljCxNNbTKMmOVTjBGOozkdKEcVWb5rWPgLRPi18T7C1u76/TQdde+lMsj2BNvI0DBEZAmB9+NRbRjpHFz1JqxqHx9SCEtqvg2ZXSUKPs5ErrdniBUQHBgh9D1IB7V9LePB8EIb240v/AIRO30ZRbwyzakzR20cZuEZlWIcs5UIQ20HBIzivAfD/AIw8EeH5pLH4Y6BLqGpyj5Zrz5HX1lk34EcZH/LRsA5wBkirR0UloN8cxatrOnyS+MZT4K8IXUdtJbW9vMP7VniiIYG6lX/V+Y5LuF6kL6V5jN441DUtOtvCHwl0OPQ/DqXDu80W1nlYjDM+755ZG65k49BXoXhb4Yt4i1bUPF3xDuG1eW9jDlfnFtbQ7wHKo2Xco2CWIUFAdoPBru7TQdG8O+Ib7T4NPURTFlSKIrtWRceZEHOBlOHiOfmXdjJFTUnbQ1UdTz3wf8N9MtrgX2vv9svCMJIwYsqj5+Q3yqExudBwRwOa94t7XTZYIRotvasgfyntXGI5VcZa2kPH7l+Xtzk7HrC1DVY9OWdtizi1RJrqUY/1WdqXUanqEPEq8nHOMVo2rS2E0cH9liefzDBJbq4w0zLlrUN3RlPn2kgyvBUnNYqodMEkjL1rTJ7hv7Qt7576SdfPe2jxFLcCM4WdWx+6vYMbXP8Ay0AFQ2Wr2zRPMnnwTwAapNNaosbQSfd/ta0j7s33L61/i6gV26DTJZhqi2rahZagnmSvEQkronBliGciZTxIpHOKzPEdjqVg0usaUr30UUC3UU1gFaeaH5t17Zoes0P/AC82x+aVfujNTzHHXfY5q8ES2cti1vaWM9kgEsWwXWnyWV2/mbNp+eTT5j80Q+/aTccLWebOCaxvbvX2F3bWqm1la+UOrQDpaalsGZlT/l2u4jvzgk1ynjLx74V8NrBr15crbC9iiu7eOwIk82O4+VdQ0oHmSznPF3Zv+8iPOM1heAtJ+L3xE8XRazoiRaDp2mB0g0+6BmtLeNgdzyEld8YHMaNytXY1oYd2uzH8ZfEXWNM0tNd03w3Nby38P2O3u9UeO5ju7Ffl+x6vApxcBMZgmIMiAcksTVP4c/Bz4c+Iri3+IXxK8cCeO1Ta1tNNLJKYYeWt03AN5SY2xbssFxVbXYNU8F+IIrOe2vdc8NujzQzlN0Re6kBSdYycwJJKHSFHJMgHmL8hFcnqN/pmqvIbbSHS5laKSS1ktjHOYtuVmjQnLRtHggrnIwas15Ej6HuP2yPDyXY0vX/Dr6Z4atytrp7210hc27ZjQhc5SSTaBIzfdjzjk1zC/tIfB7xLcwWcX27e7h96yCJIsARl4gf4sjyIQf8AVopk+8xr52Gn+F9SuAo0vyo1DqzXELxBgeyh0LZ9eK5W88P/AAtvtqSRwfagdhCTKoDDjgkr168irsXh5Q5rPQ+uV+OXwu1C/jT7dFYQ2ecQLCfJUx/IxA3fcjI2xKQcsCx61uf8LT8B3Ym+y39nJEhWNoXGwMkvzJC7ZywdiJbluAAFQcV8bWfwT8BajO8l1NdCVwu1YLiCQADpgBifenXHwB0a3Se5s77UFbchBmtCY8PwRuB5zjn1p9D0/wB13PtSTXPD2pwiHQJbW5nu5IWhG/a3zAASyZOVknkRpZP7sSonevSbPw1plvoywNGupTTnzLuZ5QJ7lpT0QDGGmPB/uxk1+aU3w88XaZfO9jqtrcJNvLsEeNzwqnvnoEH5ip7Lwl8U4ytzb6vArQ5APnzDaeh+bBAPpzT1KlTptaM/RabR4re8mvLiGO4eVSHIbcriQ+Q7D0jyEt4xg7YQ7YGeOUvtF04zNb6nCs0Ui4ncFgZY5yQUKDPE75c5ziBI1z2r4Qks/jjaS3bJdtdsQMLBfR4VBgFVQsD8yjaR2Dk1sj4nfGjw+LlTZ3ZYKxaQxB0bKqF5DHhECxrjstBi8NFqyZ9OP+z38PtQ1ey1C8S4uLTTZxcWschXECryyqQMiP8AiK+ij1rkPi18MdDszJ4h8MwNA08qvJYSS71UScxzFf8AnpHHmSQ/89GHpXh1n+1P8RYJ1tBpy34mQedBNG6B9v3wrdsjgnn5c8Vn3+oy6zqt34nuPFN9b3d3IrtFtP2e5hmUvPNbyEBdoKKgQ/N8h4611UJ1L6M8vGYfkV7m4r6VpSCzlWJ4danFla6kU81ZZY+u4NzsGdvHcVT1fw/dy3kM+ovHGmj29w8r28hlGoJDKjpbszZKiIruVc/exVLwdF4Tj8broOr+IfsP9p5a3Oo28hjVXXKrGV+QKerEc5NS3U2keGdYg1RrpY/sLXFoICrCzluElzHJAzEAh1yzls8D14r2Y1e7PnW7ssrYX2jX8l5o/iaw0u7gnhkjvmgxOIrpyF2tjgJGzIT/AAnmv1v+F+u+BvFnhu20qy0FbOLTbXnz282EIBksZeCd4G7Jz1r8o9L+Hdv4+83w3q/ivTNOvn36vcvMQsVvahSRMW6CANhTHu3knIGK9W1rxtLpHhu00TT7+5XwfpsbQrewI0T6uMYwUPJiZuIwOVGC3FZ4iknqaKB778cP2jH1iyuPAnwwuP7D8MRsY9U1aFSrzKh2tDZrnIQnKkgAlcjhea+VdN0jVPFkix3ifZvD1m+23t49ilCy7RO0ceMtnq6nbGOEAPNV/Buhya+YNd8TMthoAjWXT7NG2SLBu2G4uCQRHZM3yvOR+8c7EHOa+hJre5sZJ/tZi03VLZBPcRwR7vstmf8AlrbhcmexZeSEy6nO4V4tSydkzeMNDyHUPAV5ZGOxs0Y3kSFn02dgLe8gP/LezlHMjqOWEvPpXO6d8Ob7XWis73WLdEvIWfRruSNzaNdD/Wo8P/Ltc+v96vfpZIdait444hcvGPPgWNv3RjXk3GlzHhnxzJAcN24q7Db2X26Ub7fVNS1iaKKRrdWa21AJ/wAt5LcfPaXER+/Ixwe9ODdymrHnGpajeP4c0vQwbtLXw/qMM9zeTyYntbQEs7QbeN29ufasu8+Iul/DvX9f0M61Fe2WoaqJLS6YxvsgvYvPbz1K7t74yGX8a4L4j/8ACcX2oXd7bafNqcGlamIlsbaQKh091LJJK/3GDDoQxBFfOmt+CRp2tXOsa9HFqth4rlLRx2nzvZXVmu+C3JyQ3BwVXnA4r6PL6TluzKrHQ+z/AIjaFP4tgtPFF/dX0fhr7D9khtIblba2nug2Ylu4MeuCoHTpXz74W+J2teGtd1Gw8V28o8XaZazWdjf2sP2qcXFwdzPD5+UgdFxskUZ71xdj4pv/AB54Q19viBqfmaN4ca4sba4AkhuTcrlrVJ0zw7NwpIzxW34IMVzpPhSe28TC48T2AkfVoZR5ht7X+A7+POk2Y+UcgcV7Cpx+E862p0vhT4gaD4K8QWnjDwlfXV++qTvY+RdtvIiIDTyXcYC7nlk3s0gOck44r6bGrfEq8nthb+MZINMt7mTV7K2vAZbUXE3EaFPm3qmTsyflPPWvn74cap4cuVjTxHpttCBqJWJz0lt5XJifAXfAjKwI83tx1r6y+IZGsW+k+DvC1tFbw2sqqLwDybmVolUG2jDcCLcSoc9SCRxXg49pHRBNlC81L4tyaXrg8Uapp+rpf2ptXito9s5juVJn2MTGwdgAGYnPTFfJl9relQaS19oGkGOGz0kWFmBmJmSN5ZWi8kuyPbvtPnxsp38Ek1714o+Hfiy1afVo3eSS2RgsUWoQs0uFwyoo5yp+XBIySMGvL5/hreNoFvqD2s1jJZJJHGAwk+0W7HZcFufluI2UFccMu4DJzXBhK9pHROi2jzTTruLUdY03x1oQt7GWCT+3NLitUjhubJ4wPOs1jCrGkT7tyABiAcCvqfwr8VPhz4j0i88X614cmEs0wuL2KJCI2wru0Ee/LrLcyYSaQkDy9wXANeW+HPh54Y0L7OqS2dtqNgoup2vJflilmJEbSIBuYSR8oFPGfavVPDVlcb7vw/4VvtLure4aOSZbfUoIp8tuIUpPySpDKQORgZ6ivTqZgnHlHTo6HW6R8TvB895JrMuokanfsZ5bqWArLJdyRD7TqDKP4LK0QWNjFzhhu5zWlc+OvC16yWlpeeTpkohH9mLlSLZz/o2mpJ63Bw102eCTyKx9a8RX/hoJaa5olu12DHAzMsN2D5nMaKYmGWOOB0znpXX6P4d1TUbq1EPw9mvZt+8r9l8nySOS0jhnCfX9a8CpK8rm8YnQTpp0EF5q+ramsCuL2YXJf940xjWPUrqIfwG3hC2enj+HLNznIu6PHa6ogvdPmVLJZw1tCrJ5cU0UINtaJjkw6ZETJLn707Gvm74i6z4Q1Caa1vPD9xbzWrtCIknZdsgbPRo8GPgkEcZxUXh+78Ga9NbW0F5dWcmlrIIYIZIyrCfmdiCyctgbu575qeddikfSF9FZQLFbYkvbe22tM04PmzRTMNiOwx81zIB5vby1INeSftDQeA9Mg8O6rpaQz+I9Y+1zXE8LsouNNUrA09ywJAuWlZfszgExgelc/o8vhhvFl3b6zql4NGCKxm2Ss8tyfkjWMLlCqhjuJbCjJroT8OfDviDw99lsPE0VlpEN/PexW/krcTr5pVRH5kbt8gAJCHuemayb7GeJpqUTxeO1trPWluoLe11bWNNKTia+WORg7lo2ZJ2TcxQKNy92BbvVjwp4pXT9ctfF2mFr+7srkXE8V8jPZQC2MkZa2hZgRLhyysQVzjIxXplz8Dr6WS3l0PxdYzxIMtFdLJH1QLygUkEsOuaytA8Gw+E/GWmf8LNt7WPTlIcS28pnea+tWEsULSDCBJiAhUjJBxWkKjPIhhrM/QnwnbQ+O9bhsJY5f7EtbNri6tnAVQZk2WluyL/chYsw/vFq+VP2i/gTo3wjt4/FPhrULrStJ1HMM2m+Z9pBk52lUPOwjHfivv8A+G3h/WPD/hd9X1aLy9X1t1vbrZgBPMGETJ/ujHXpXxh+25eSX954e1rRi97pdin+k3MEySLE+WYx7VOQ5B4zXZTppamtSB8I6nHZ2WmrpOv2CrpNj5dzLLDJLLKsdx8k2nXl8D9qGnTREMEjLlZExt28VZ0bTZvB0GoeEEsrtLqJ4dRRTPDHN5Un72O5jngx50YyPJQnzOu6jSr9IXhnWc/2VpxaRFaRZ49TmZSIoyifNvUvtkU8L1rodT03ULrT/CnhbQNPLiHSNMmguLRGEmpXUsJbzI0k+eNLY5jAJGfmI4xXbF3RxnjXhzw2bTxPqyaBcPaiVo786jI7z60koU7xCsh8rY44JYZr0rUrc61o0egeIlkkmGoW0KwWFtbWstzdITBBO0+Fa1RIj5cu0/vDnGc5qbwPp134j+JVv4Q0OyS0a/tEW2vluEvJHktDvnadkA2W4AIcnpXLaRq1+y6iuo2F7JbWq/2nc7F+2SX0cjCayihMf3YQ377a2XEZGabZLdjrtOttY8c3Wm6PokGnzafpV9d21nH8kIYyyESRKjqVkKMPLXeTkDPOa+qvB3wB+I9/fQ6L8TJE8H+F1czShntBFcLgRiKCGNB5T4GS647nvXxl4KvLjwRHa+MNEtV1bUIdSd4mBHlrC0pkjWG1Pzk5ZlaRtuQo27hzXrvxN8ZeJfitrktx4wivJftCRxWa2MsghQyNhXjJTy4wjIwZZHBJ6Vk5GbkeqfG7w98G/CmuQeEPhM16+saezedfrevNa2O5B5ilmJZ2ZPn4JChuAXAC+StHBB/Znh3wykpsZriOKaaMKsktyeRljwScggZKA8tk5ryOwsdUjL6hod9Athd5tZ5FYzJ5ty/mQyTPHlXmRMREr8qqCTyK9C8LeOL/AMO6pHeacEutOsJJILnTtQbaI4nYlt3APmyEloioxtK057BCSOP/ALLuLTVbvw7qOhMdct7xJY4yUtTc3AuVISefhZDtK5bIwc4yMVb1LS7200NtT8N2L2/he3u7uCxElwyWViWtxJOkCrtnld2XDSOMHGB8or7JuLTTNc0NEv7AuIyu3+0WWETNNho7a5c58mfkfZ5j+7YjaTkV8w/FmKTVPHep2viyK/fSvCH2VZ00+B4tQt7Z4iqmS3wUcb3Mbzx7lPUDrXDKWtjudGM4nlWveA9J8Sag9t4m0+SCa/Eds81jLG11cRcTbIozsiQgJyeRjqK6TS1t7y80y88RX0l7epMLO2CP/wATB9NlRJoozebUEotsZCt9wM4Xis6DRxf3VpaiyFkNQkhsrMp5hnnjkcKQkzBQJEzmTC52givavHvhjT/hPrUvhnXLiyvL2znt9Ujc280YEQh+ymGI4KpBMrfLIxGTuz2qfaMzWEjblPnnStHsNNS71S40NruK63WaWl5MtxPcl5mVbmGQkPDHEI2VlLY6EDmvbPDPh+bxBOtvYzpBDpqNKptNMUzQTxoYo2jlAUMB5hEvyneCOeKzYNL0++n1CZBJFZTPtXULSIzWGmxM2DLeTHAEF2EAAQkxsAx4Ndn4B+L174Q8ZXmp+DXh1y0mgW2n2sJLK08krsW1mBUSq4BZnAOCQuOtLmVtTWnQs7Hd3nhz4g6doun+GNI1m3n0iBIbdrK8t9qS2+S7RyPGFZRcStmVgvzRgoeCauR+KfG/hyzZta8IRjyiZRNpjwzLn7vn7HC7SF/dRRgYRQDXplr+2F8PJXXSfGfheSPeMGeELLHtHGD8qsTycD0zXumha5+z78QbVV0jUY7K4mXJjY/Zn4/2HHP51KhFnaqR8RT/ABK0mUWVjf2yaTqE08cb2l5akxNHCweGCeUZBgRs3N65/wBbxGOtdPaeJLfWvs+paXfx6tp+oiSVbhxtvZhdEo9zjjy5r04jiXjybcEYAOB9Wal8BtF1KKeSPVYtStXRwVu4w67WAyu9MjBxjnrwK8o8Z/swD7RNqOk6GWW4eRjLpswjkjX5VXy1bAyBkLxxnisvZI0jFrcxdA8RXct9Npt9JYyaivJXZlYlgGQsa/8APC3A+TpukC81V1hGd7MiNRaMQUhc7g1zF++hEz8/u7Yq91K2fmmCrXH2fwd8U+Eb24v7W/vNPvJovJWS8tywKoQ0cZYfwKwDE9yKwr3XPiTok5a78P2viGzhjdgLW5EbzQB8kSRNlgHceZcADO0bR1q+XSxomdfFDdyRRW907XdzFHFJcCY5aSGbLRQyHvcOf9IuG9cCuottPSJJZo7SQnbsWMt83kt/rnH/AE1mH7pf9kmvFIvjT8O9GlFn4hTU9L1RAbuaK9gfzpnm6MzBdoeY4OP4UFeveE/iZ4d8VTIdI1ODVryB42aKCQO3nMcb+OdlquWbisI0La3LjUsdbFot/b6umjhkGoX7iGYw9PtTcso/6YwQfu1r6E0MfYdOl0a0/wCPCwu2Fuf9mvJvhTdLqepy+NHj+zxN9ptLFGAYlEG6afr8oduFJr1+xxbxSH+AyZrNClO53pV2u7CcAs6B3Rz0UdTX56fF7xcfiZ8UHsYZdmkaGstuQ3CtFCP3zEd90nI+lfVXxg8czeDfh5dPbLMb/U1a2s8beDJkSuOc4VBXwBpzJZeHLfS7iPbfeIo2eV7nCtbabEyb5JGB4jLEIXP8THrWsYme5uaPOmvyXXiOOLi+Hl21q8SGXyE5R06c4H8DLL6Gq8l3K+vw6nNc3MdwUEEOpwTS2txKzfMYbiVRudRkhUvI5U45atotMiWum2tuby+i3t5UcbG7SEKcTLAMNcxj/npbFmHXbgGpT4r8O6jpypqbW8bXBEKTS3McAuWQ7SIr9swCXIx5FyI5CRgc4yvkbutpY29KtLjTyXhS80+aaXaj6fd/2U4cnr5A87TZpW6s2xM+gOa6jw/8V/GFv8R7D4bToniC3kYvfz3FotvqNsACUXzbeTyJiSDkgAe1cDrmqWWixPYQCe2vtm8WVy66TcbkA8sxx3uba7Z8lt8EwH48V6H8KJNH+GfgLX/jJ4lt5ols4ZJniukAuHkbbviAVnG7oF2kjniuWUG2bQm0r3OtuPGOn/FD4nz/AAusNJubS18ESJf6xHLtZWupl/0VMqxBOAz5r2uSxillU3UhkdQFDYzlQPlP5V8+/sf3Kax8N/EPjq9uVk1zxJ4jmutRYD/VSlAEg3dSIowoHOBk4619ET67YxhSAMsOo9uOPyrhxUbe6d9Otpsf/9L9QdD0nStGKzwwm6udu1rm6fzZCO/zHJA9hxXNeOvh/wDDDxjYXyeItKglbUDGJJoMRzK6n5ZA4G4MvZs5HY1p6rr8XllY2CKw+b1GK82u/HSQym1mtw8Q5BA5bHrX4AqzWx+mVKSn8SKGl6X4O+F2jz6J8O9Plhd5vNa4MzTXc9wmQj3Dty4CnAyTxXyv8XdWiaOTwdb6fZJZXgWe4huVSOGRxkzeXGF2hlBGG+7yABkmvsKPw/q3iq4ivIolsNOdMfaCcMwP3kHQg5Bwa5Xxxpnw0u/DsXhvWbBLy3in37rk870zz5h5+XsPXmtMFiKqqqSd0efjMDScOWK1PzLv/CcXiTV7SC2vbzwrdxRLcQWsTosjSSP5cDvdMcRqFVnZR/eTtS+AF8NjWtD0eTw4b/V7PVLK4+0QKzm403COLq5T5vMkZwyM+Ng2DAznP054i8H/AAx8RyiDTbu38LW9o8kr6hsFzLe71VHhnQ8theYs5wy5Havle58QWPhvxJpg8OPqNp4stYDp+nGFXhS+lEr2ohupAeUljVSobgMPSv1XBVZVI32PzrGYL2Mnc9J0fxF4WsNctvFmq2cWiQzXNzc3OolhcDUpWc7FkI/e5xhcKQWIqr4t1vWb20k/0pbnw/rMsohW8dVv1Nqou5pWMY2KJE/cJHj92hKkku2eLtdRtXu9V0GHThrWkR2cV2rInkm1ndRvtQg+VUjbO7jJOSetXornw1NIulaTezLqNut4HglR2jMVvGZPKjydixA4Rdo5zg5wK6pRcdTxquITfKy7ei+8OSvo97dQ6fskkga9aKGW4zBG+LeB49siWyfMqJyinoBXsvwJu7fTNRvrrw5okniW0ihDLJJqUOnRzzSEZiHmx7ZGxnPlFWPQnrXl3gXwt4t8b+I9PtPBGmQ6zrF7HJcC7vEUf2fbs7BzKDj5d7lxyC7DnpX6ReA/2efAmiLpelanA/iG7SJzeXM2FjmlPVki+6gHQY6968fMMVzrkZ7+TYeKaaPmHxT8fvi9/wAJLd6bqeqReDo7IiIQfYSzRRzEFYbuWbdLAXIAS4BMYJAI+YY8U8RalD4smuf+EslvdfktJMNLq95JIsEr/wDLrdwgtEYz1iljXkda+wPi34PTwla2mneI7xk0m7ka30fX5oxLLpsshKpZXYbPnWchOHRvlAweoBr46udMvvDuqT6Lq8Y0q+sJDa3kRG6K0mflYMj/AFmnzD5om/g6A1wxw0I6pH1U00y5obaF4btvP061/sWGx3CeXDGWyMo2iK+i24n0+TPDrkoSDxjNdj4atrG51O3t4rO3sRZ+YIzMokW0nuN48iQjcJrCePmOUlimQCBis3QkR7KO1knbR20qVoxdXP782FxIpKWl4jf66yuAeM8LnGa19BjuLa9Sz0pH0qfSxLbXlrdOZl0y4kRpDazZ/wBfpd5ndGxz5LMADxWid2Tex1GoCw0V7dr/AO3aWNAlUxz25Ml7o753CAqM+dZOTkEEgKcY7mzfeHNH8R3Npo2qaUYLm3Dah9i09t32aSQY/tTS5DlTG4/1tvgDOcg10EGswzR/atR/4kE2llLbzDma80yZ+VtLz/nvYy5yrcbVbHau20KWexBg/shrfT9O/wBJvLC2cmfRpDyLyxk6SWzD52ixjd3rZRKTuYK2lqz2s620Grx+IATJDAphstVngIH261DDdY6pEo/eIeHx8vJrqdPtwsdz4g0y7Sa4nXyDe3i7ba9UcG11aAY8tx0WUAE4FbGs6x4b0rVbq48Q6nDa3c7LLNbqglttWtx8xuFjHMcsagkuDuJFeV+KPjJ4Ls7tbvwvb3V5q+qjyNMaWH/RtTHe2vt3A6Ha7cjA5rWETSEW3ZI9G0gDSQlpbx3mnW+hcK+HbU9BlYYwisdt3pjj+DoPSvaYPiN4duIoNE8ZXltDrOtWj/Y5ftOLbUYU6zRF/uk9424Havzy1jxf8Ydcv7bT7zVJ/CMFmHMNvpY8y9thNv2263A5eP0UjHFT+EP2aH13x/oms+IdPuD4fBnlea5kJZ5LX7gSI8Rg+wpyj2O54GSjds/U/wAJeAvAfhW2tZdF0pVuGjDiZ1WV0ZuT5ZbJHOelaniuW3jvtD89RI89xNGC6jdxbS5+nIBq7pt3btp9uYQQkcaKqtzhQOBXDePtZFtPol/OAlvBcXMhd+ibbaVTj+9uPbrmuSKcm0eYovmPB/g8gm0fWCx8xobWDbjjacjPNfU3iTxh4S8I6Ol74r1W00iN1Xa9xIoLnb0CZVjn15/KvgHw18RLi00650e1imtBqVtGipGoS9fbjDEKAEHHU5NZnjjwFPJLH4x8VWMlut2Ibc3rKZ54j5aqkpMpffgjDpgAryCDSnR5dTY7zxd+2f4S0q9ll+HHhu+8VzSOsf2lwun2kckXDRhply52jcu0AnoD3Pzj4z+MXxQ+Jd9a3GoaxJ4c0w3JltotDDWzyyEEMklyXSRJQCQRnBrGv7fxDpniUaFqTw3E8TCJxsPlSsUEqwq2T8s0REtu5JZDlcmt7U7SzgjjntUa+jvlSW4WMbZZ7ZOWdX6rdQkA+rAGk2noXCN2cLY+GfBE0Sz3GmNq0kgOy9lBmvhFGQZpLad97rcW7/O43DcrcHrXWJd28ovtPktRqfmOk0kttEu2ZAB5d/Zo3Bc42yrknKmltdQkFlcWstytrbzFbmS4tlzIiRkmDU7cewO2eP61J9qvrWVZL/NhcwkXA+yAkQBgAt7ZgEZinHMkXRTk1i30Ov2Vlc1vtcd5bXML2cOoLIqz3MMOY5JxF928snK/LdRZ+aPAz2Na1nf2eqwWkttp73a3EiYaCNMXjru3XUCsT5N+nHmocZAGOtQ31lrV/Ytc6hZFpwRfNY2zFRdQr/zENOf/AJZXMZwWjH3hxXZaJpN+1rFctZrqH9qxLcHysRR6nCM7ruH/AJ4X8QxvUfePaqS0uYp2ZYt4jBbmOJredLxixdi0enakOzN8oa3uxj5sAAkV67p2r6kkMF9BHfSarAw+xC3cDU0ONqW86ZCXFsOcvLuCj5sZFZOhyT3FwfsirrFxcWwFvJjy7a5VD9++h+6kyfxPwWIrvvh/4R1bxTcNJfXskmlkeXeX+Sr3j9RbwDP7u2ToVHD8E9K1hTuzOTW9ia00XXPiDPFqeo2OnanrNgGeISok+k6XJkZhtGkQSSzSHPmzEeynGa881vR/Dt5Z3NvoegQWPkS5lV4m22+oMcMGY9YZMlQeikg9q+5tPt7LTI0sLeBYbeJQERBwmONufavIPit4Q1OZJ/GPhW2TUr+CEpLZS48q8gPDRMD6joexwaqcbGalZnxT/bMum6peGZpLedXAUmESPF5ON08ikHdLBzHKvSSJw3JFJqOrafNaSx/2YLe3jaOLDOR5UoGUgGCu5CD5ltLg7eU4Gak1e+k1i0h8SeH55Gm8v7RDI8YeUxwcSRyo3LXVk3ynPMkWc9Kx0e5uPLh+zKvmKqIQ37uJZAX8hmGMxXHLxt/Aw21y1KbepvGfUrxtbOUv2+VpPNkM/l+Y7bV2yzCLAwQhKzQ4AdTvBOK621i02006xtoNKEcNvGsaq0j+XZw3D5W3LuSXsp2+eCX70MvTbgVlzstiPIi3O7iOeLyo1+0SGD7yZx8tzCOQ3/LVMq2RXK+IPjBZ+AYbOOcDVtdurNZtP0uCLDGGZsIXAyBa3B+V425ik5BA4rJK56NGzR38V9p1vJfG/dooTkTpOREHliY4fexURXEY4LKpWYYINeVan8cLXX2j8G/CWFpbOWcNJre0wxpdDlZrWJhlLkD5ZEUlZc5BrlfC/wAMfif8cvECaz4yQ3qQHa1oW2WNhDyUhfnEwXtnpX2f4Q8JWHhe9EHgaCDUtVt1P2vU7gCOC2WEY2RR8IOOAxzj34w+UxrSgjwTwd+zf4c0mW48d/EWWU3ep7rxvKIS/uJZjmeWOIFlhjkPJKhCe5Hfc8VfEC3/ALCFtoli2i+GIUeWz0wFYP7ZMXWa6lYebFZx4BkmJzJyFFbvjfx7o0UM66RH/bCzQiZLq5Zw18lufnuLiRiXjsIeqr96ZvlUheK8Nuv7c8QR3V/rRkaxkEd281zErS3Lbh5MkluAAIgcfZrUcKcbs1vGF9RSxF42SOG1u5spbyafUY5L976MyuuPLeYNvclolx5Ek0bDeB/x62KKqYmmohttHugblvJvJpGR0aWMwN5rgyxFkPKKwzPJH92K2WOMcuwrU1FrtLmCG6tooroNLZ2qTEMsk0LGeZJn6NBb7VnvZiMyuFiBAUAPtYolWC+vIpNaRhJhnH7y7jup2ePeTk77+T53B/1cIVegFPlOdyuc08GnSRzNdWf2tCu8eTK0dxLbFhulRh8wlvZQsFuOsSB2GAasXjRAnTJ0m+03En76G1mYwm4kmYOIFPyrG1ywgiA48uKWTuKuabc2sr3uoXjmIwzTSNKB8qMq7ZZYz12WaYS3A/5aOSOldNprfY302W4dInhkMAKRhDayRwk3Rcj732CxAx/02lYjkmnzGXsNbs4TUvh74Ut7yOO5tY5JgollvUhjBxD/AKxwQM/vnO2NegAyKnsPAWkFvs13cnT7Vnkl843M5KrDE0tx8qnBSMPHCB3lbjpXXfaby/1CbUJLVbSFzFM8Cj7skw/0OBT/ANMYcSt/tPXQQeIdO01oJdjX0Gm5uJN43GeONsQRlT1NzdncT6Jz0pmlkeWS+E5Wkt7XT9bns72QwWksO4LE80kIlltyXRyn2ZcGWRSAWJHrWEugT/2Smr2+o+VbiOW42TxRzqFhbb5gIEZKSnhBtPPeu+8SXuoWCzWutPFI32e4spLmMYZWnzc61OcdSuVto/px6V1I1ie1sbaGGxhWdoLVktmAbZKwAsbUZHAj4d/YV2U60UtitUtzzmG61vSDc2SzqjkMpUCWJHla3FwVdrabKbI9245wCoHU1h6Z4o1S3C/ZrK6uHmRPMaMRCJVKl0wl4kkqjblmUknHzfxV0niDUYL27WSQNcWKtItxIuQZLKA7tQuF6/8AH3eMtqgH8GeorR1OPR2a4SYo+oz3Fwt3Ix3GCVYkOpSxn+FYUCWcWOgBA44rlqTTZn7eXc89vp2vdQt9ZsYUF1pzxTSNaxwvtiLZ3yeV5TgZHQAgnjHNdhFJouvpfaXNeTrcCSWSzTyJWuJkdzlGBxGsq7tvLgEMozuUY7bQtR0pWtroWkbvaG2ZLVV4I3FLGJvULIxlb3wa97+H/hLSYdOstO0mziF345v5bISBQjDR9OdnuZVdcGMzTkkkYLELmqjXsrIzq1HJannfwI/Zx0Px1eQeItS1Wzgi0C4YWlnbmQ6pCkn+sg1Hzc7NpHymNVwCeTnNaX7UnwC8GWury3K3iaNp2rRRQMJVjaN7pCCGtHY5DFcgqSAc55NXPjJZeIvgT8QtEt7e/kudFvInNhrd6zpd2VwP9XbNeRkF4mJC7ZQeOM18rfFX4g+MfEurSt8UryLVPE+nshj05YwbCFJyBHPESWWQuvCj++QzZAxVxxD3POjRs7m5bfDP4IeEdb0HVfHmpWu1njna3062SVIlhQqu4ByWkk4CMELMSS3QYZP4J0vWPFMWqGd9Z0Wa5ZtK0e6TasECPnZKCdizADIg5GeGxzUHw7+FSvdDVfFCzJPeSzwx3EbhLhbwDNxZq3JjudpDwzD72Ng617Iuh6W8E9laWpeWCJpGtYQIP7UjjG4XUfB8m8hA3Pt5dwT1NVUxrasjVR6l2CKHTUOraXqEup3VzK88l48KmS4aJCvnxxFhlol/dy2bfu9gOwZNYWoXGnX11p0e42867pdNu7P9zc2R/jm09mc7kJ/1ttL0GcZFY1pby6zotxoula7a2mq67pzX1rqdwGY6iitsi8tAV2XtvJhC/XocVh/2FruhTWkni7StStPEN/qa2klpE/nWUcSxr5UDP1F1O+R5oIKN1rk2NYxujrotF1ITfZtaEFpb6hKVGoKpXSNQbGfMmRfn068HXzUwjNnPFQeNPE2j+E/C93PLrepWni/UYIdOh+zwiFp4ru5xfJqLnJuGRPuzKcgd69w8HeJodSVdHvHGizahefYpbLUrJZnaKMHz4riXgSOiglDj65r5b+Pdl/wjfxBl0/w/vtNJsrFILeVpCyxxTSY/dOedjDgqOK0p1VcUqZheOrvw+PCkV54DjUW09q9vY6BfzyPHZ2VsMC5W7yWufOb5kTjAOK+LtRtfHnhXRr3x9aWUsumypDY3JvgEZJb4jyns4IiTG0bIdrY3sDya+m7Pw7o1m1tYDTJ43ntZwFWR1M6BiHuEYHBiQ/u9p/iBbJJo0fTPD+o6Zc6VaSXBu7SXSryG8lYvBLd2sxFqt8D8xSPJUFSuQeegr6nC1o9DjlO+g74PeJk8TQz6dGtv4b1q/jSa5ZLZHWC6tlZzmBh+9cjjzXO+L7qYAArT8QeBin9j+LfCAmSfxc1xeXMElsscV1ChwUhcgE7/ALyseVzk810ngX4fajr/AIQPxY+BWlXOs6tFPqNn4l0yW4VryOV3bayXJAkdIskgkkvEQpPy5r1HWrOy8L2fwlj8cRXFjovhvQri5SBWRpZb1AGljlIXgrztQ9aWKxbi9Bxp3OOh+HM9/qOneItQeOK3+xm2lW3JD7ImJQyuMCaZMbZHOflBcc4rv7rR/EmqXDeO9A3JcadAq6mjgxWwghAVLhXHdImYhCCWc7+tbnj341/DvSPA3h3XNQR72+l23E+mWwMcV1bSgvCA2CIijFXlwMg7gMCofAHjbwLq/hm18R3eo3Wiw6VOk2uwfbDLNeXNx81vaxgDHlw7sBsElQM8814GJlOSuzoVLQ6SC8tNc0szS3E8NhFGvmtIWMgQAkFM8sCMkEdW2iuF8WaPoF7dRzeIbJ9N+zT2zKqzvELSG3iO5WVBg/Y4mSNz/wAtLiZj1WvULrWrc6heazJK+tJbmFrOVjvSW5uG22dmG77HIZz6LzVaaTR11ZZfE09te2l1FF9hs7lfNm1nyJyTAqn/AJ7XQeSVyOU2A/dFYR0Wp0OloePX9vpKapb6ZZ2rQRXDw3FxHHMZJZLp1xaJLIcMy28AzLngu3cjiPxDqWk+GtRub+WwtrtbK1D20bjzZ5WkmCxrjBJe6u8NgYYInpkn0/xt4G8L6PYXWsX88GgeIbZpdRu5IX8x1aaVmfTIk/hDHbyK5vStFs18V6d4l1y/k0cQXNjeTzGFZ3W5ulAgsxGwIzFbjOezN2xSlN9CoUyvp3w/8RX3hoeIJfDUH2W1SSyuLJYtuoQRGQzXd05jx5TTTsAu394kYVc4JrqvBvxauPCvhfVdH17R4V0rREOni7gma30kebl91+zuHeUDgImS/Irur5/HcnhuF9Hnn8QQazqs8WhRWL+XeOtx5gfUNSfJMvlKjYUgchRXzNfN8OdH+MWj2Xgq71Dx5a+GZFv9QtTI4ha7iAwDHgxu+/LMSCe1ara5xufvWPZ9V8Nap4y8dafPq2pqdW1XSludHnt7I27yWsSbVgSzV28mIyMMtJzhenNYkfgTxH4SvLvwy+qR6xrVmsbtcwxxGzm+1/LFZxAguWLt88meAh5r2nwRL8S/7La+1zTINJ1fWBdX1naaM7AxLK+9prmV2Yh5EG0IuAOeKpQbfEOu6d4psNOj0wWtglzDZKcyB5pClkjHoT80j9BjA9KyZpE0PAvgiHwRqt3deGo3tnAj0u1beJ7eS8m+a6kEMmYxsUFSQMkEjPNeiar8OfEOg6nbXMeiQ2FzGTu1Dw6yWM8xIyzPbuDDJkdeeme+K9J+H+gwQa5/ZqAPY6DEV3kZD3dwMys3qccZr24+XHGHWMNEpGUPC89OvAx1zUlvY+PLrWkivIoNZvtAvrcyAuuv2j6VeKe/7xB5Uh9zxVPx/efCDw2uja94i8NiAvqdpPE1mUvLWUwyKzOwiYFsAfKXB5rV+Nnxz0FHuPB3hq2std1QAx3D3KB7S1BHG8kYkIP8PSvgPUZja6xCNJni1LUL1ZJLhlCpFGqjG6JPuIq9QAOTVqAo00e8fGn48eI/iBYXultO/hnw0paCSzS8EV5chhhjcN95E28hF4YYDGrv7JQ+G+o+G/FHh/xf4MVbK8nYXV7qEMK6dPtVRGu0yM6SbcYZhn0NfP2i+HLOa3a7sLoX1xcpHNJqcycx+Z0aBD/D5mIJWPzKTnNet6FeaXoVnJoqWaf2feRtbXVpcOGaSIcT2Upx808fJjkPJGMV1qZjXw91dHiXxy0z4eXHxC1DTvhJe2OnaVPZTWMF/aLI/ly3kextqvwDvdRvHPI/u1x+oalpvjOTw9r2gS3djpGq6Jp+Vk1CZJs6TF9ku7Wdxy0qNGFBUANGd+M1U8a+EP8AhWXiKy0K7v7jUPBOrn7To17bRI9xsVv3Nu5IIMbOGWQNyrAMMYFYF3LqOg+CYNC1FEt9E8O+NNTQ6hAzPL9reP7Q0s2CRJ8p+zlcYNd1Fpo8udPm2PRdC1K30bxtrfi+IzXeieE/D0sk8wMMiyNf/wCjx2HnxKpMGZA21wZARnOK5F544tKu9AnfUpr2SN2jMNonkySWym3kMMseGj8xAVbZgFeRuztHYaxp95ZfDTUL6e1m0HUfibqMSJtI8g2TY8xpLIcK8Uas8Z4IYAjmuS1Oxvlu4btLBhKLRsu940ix2UwZWkijJw02AGwflDZGMYobOeVJmd4RtbeHVpv+EdVoLK7t7eae+ZzYTxSRFo4oAXzCiS/NI+7Oeveur8Pf2fqF7qkg1OWRbWOc/YY5DbaZPEEIlv1nk3Am1b5gEClmBA4rBfwpqfhTRZvsV1YP9sEU9lYQs6kXM65KttbapUKPkIxljxjAq/f+ANS8SaVPDewTF57Y+fZ21zHBeQrEA8jxgLjacZK45qGjnr03HU4Y6udeVNNtLa6tFksElluNVP2dLqzuiR9ut4Im8ttxBKxy7Bg5JyTn0uG4ea307SBp23T4bcPLfPHDdQ3NmD8kdpHJ5bQzMOGKsQhyFJABrybULT4kXb+H9LXyLqw1OeKWRbrbHeQW1sQ0IvZBhTH5YO2PaAQeRmvSIo7u9up5dP8ALbSJHaON7KIlowDgRQBydqd2IGCDSqSuctKbb2PsPwtq+heK9MvLvSDPA+mMYpLJwt5c6Wm0DyWSTMd5byLhmg5KbiyHJNXvFHgfw74xh0yz1rSH/tGC2NppzW+pPaTeW7+YTpGoOSsyAjcbC74Qj5Oorzf4GeG/ED6pqFxi2uLSI2kCxQSqA1xOZJYxEyY8uUIFcNz97bXo/wARZptDtrjxS17Bp+mzFFudRuYvN0y8nbGLfUrAYEVwOFjuI9rE8mvOqRd7nqUbmVoWleCfg5c3/jK4ub6XUbUEXOvahDNePFuGGiv9MdnlhVuAZbfO7jsSK8m1Xwz45uZ73XdI02W31PXp7HUZLOO9Drpc9vylqRP/AMfcD2JEjxy7RFNJGMbuka6hr3xD1211DXrGX+y9Eu4YLPTZ7gzo2qSc20cF0fnKNneykkKgYV7NYaE+n6lbRwXw1RrqYTs0gAa5uL2Z3WTJzgTTo9yy9PJgiU8AUJnoQj1PIx8P9e1rWP7a8SyG10dipmLbmuLiCBm+z8xkxp8rKrKxIJPQYNdLqnhbw/rU6wXtlBcwRXA8qMhIlhdk53PAFBCjaPdjz0r1E6fZO92dJkbybponCz/M6iUN9jTLesO65f3cZ5rjddtbKxiRdJm81ZIixZxnZ5bFIh7eZLvkI/uoKwlKzO2NNNHD3vwoh1C6naCe70tpRtnkCx3MBYEBYiW+aFG2swMfPAGOa46/8CeJrG4ax02e3uX2HZLb/uCgHXCsUaT6nIr1S4vJJomtop/3U4inERH8Rj8zavpst1B/35CetdE9tN5d1cawkSwMyxxCMA4CgO+30y5K49BimpGyp6Hz1pPj/wCJfw8khu7W81HTorZtsvmfvoTtBDPLIuwopB6KGr3zQf20PHNvdrDqNvZa5EB5kTBikki+kZfyHx77WP8AOsWLw3f2pbT9LvCF85nAODBM7fOweI/KFWRlQZzwK4TV9N0hNOtb/VtMtL6PUnl27QIJ1hjctkSIB1AAAPByB0rYiyPtDwz+2H8P7+3I8U2d5pgk+R0lUTImeoXeo3fmfxrt4fFn7O/jLWLa8tLvT/ttyhV3LmwuXT+7vUrvPtuGTxkV+b58LeGkgnsNP8TyaVIjsv2HUYPPG7usTx7Bw2FBINc3qPhDxTAf7c0XSLfV4INwMmnOFQBWGfNQ+oySMdKCHA/UHxZ8DfDniSwmms9Qnt0unDwFwlwu7GAyvvXJA7licetfLnjn9lrUPBWl3HirTdRtA2k2paV7ONor6SCZwLhCFKqPNTg889818s6P8Q/GHg62gtPBfiPVrZryZy9v5skarGBndHHnaMt8oGK+jvhhqEGm+EvHup/ErxHfDxLrmn/aDZ6wGE9vaRMGASXJUhm6KoXmnFXRElY+0IbLTdOjh+w2H9n2um2IigjQjasaruCADgKDzjpmtPwu02pwxxXy7RcM0mT/AHPWrsNg2r2D3OmFGhurJGi8twxYlOnPOT3ryT4z+Mrr4SfD2KTTJ2l1nVCLaxQrlgD945/PjpWPsrMTaR4p8Y/FUXjHxwnhDTmkbTNLSRGuAojWKHBMjh3ymZGGzceR1r5X07x3fanJFrPhWFrO11C4i+1zXIJheG2BUQwyeesyiEDd5yBRK2VKlARUOvale6vo2teFLK33XUqTyXk7yYW8lhiWRYYcDckcTZMrhsuflGKr20l9p3iTUtegsLJ7XUIbedo7wK6SqikyvIhUBGEnzKyY2jAAwBW0UYuoem2vxC025he1szd30FtJ5pglt1wjKcK7wK+HGP8AlrbTRSdwvapV8d+DvEsupJLdyPezllX+1AbW8lgABJtNSSJlnT0gv4ZmI4J7141c6o3iu9M3i3TLfTdCst4cWHlvc3FyAQryXAQKUXPG5SfevVvBnxC8IaN8OrTwxqHgeC5fSxLJGstvE8NzH82Zo5dm6KZePmDdckccV1yw6auhRd2c5rOveExHp2ix6q8fhyRllubaGIW6SOj4RJLMmW1JUnIe2EG9idy8YHt3xX+JPhDV9T8OfCq3vJfB/h/RHtdQ1Ga8tRK0y7lCQeUm5VJxu25OOK+TfCnxT8D+L/jAy+PrS5Tw3oHm36qYEeV7yNkiiify0UlLfkAnqffJP1J8Vf2r/gxo+jzeN7TTrjWrwzW9tHDc2SxvJJHKk2DIyE7Sitx6d6r+zpSmoQV2T9a5Hqa/wH8c+Ffh/wDD74g6hercT+G/+E1uZEngjAjjguYovs7xoATt2gblAAGTXph/aE/Z+tQsV/4mS3lUZWN4Zz+qow59ia8a+D/7TfwT0X4b2N5qL3FwupXOr6nNaw6fvWCS7mzDFhVw3lx4Gfw7V6hN+1N8CBpMcRtri38sKB5mluWIx1HHA7V4mbYV05uMtz18FVUlc//T+w/Cmg6/r8jSBmeFeJHJ+THsa9VtfCvhbSCk97cCeQfcDdFPr/8ArrmfEvxW0rT9O8u3MWnRRjCOiZWQ44IWM4w3XHPWuP8ADsXjfx/GjabZPbpI3726ddsSoe6q2a/BlgKktj9JeJiju/Gfj3RNGsEmub2CBLdWwrOmxsc5EYG4kn5RjocE8Zr8/Pif8R5fG7nUWuguiatF9lVhF8qXSuyhPlHMjKN24YAXg5PNfpj4K+CXhbRdeTxJr2da1ZAcM+TBDxgbEJwdy43ZHcjpXk/xD/ZQ8Nahda74i8L+KrjwpZ3CmeS3+xrdJBIATJLb+Y4IL8gqcgdFAHFe3luDcHeR87nFSc1am7H5ZadrGgeHNbFpf29vaX9xb3FlHC1vNc3Tqy5W5mCkghT90x7WRWDHvW3YawmoSvoureNIZBLaNcQ7oygWKGFPMZ2fOWg8sqjA/OzMRgliOiv76G3uLVPCcbWWkaDFMIbyO5SS+nE29J5mYI3lzngCNSAsY25BYVB4o8F69N4P0hvF3gsatbeLv32lPYyLaPLbWBDtGsUiq8SiNBKA2WO9sEsd1ffYbEUkj4XFYWu9ZO5yGmaHcTaI9ja+J3gvvEt2NQ+weUqXDx3bbSZpCqASPjoeFXBIrrtP8SaPcFteWITQakh0vw/Yw3Ah+137SK58+Eo0kVu2xWMo+Uge4rntWt9aCyTeENCsL/SL/fJb2145N3FbyMTgTANhm6ASZKrgMTXRa34pPjTRNP1LVrLGpWV3Jpd/DDHHDLYWrxM0EUskGBNFvywaIIwCqjfLgVviK0JRsmebDBP2nvHuXwe+LeofCy81LSbzR7a8lluUW+nW5iEkxZiTEGAUlkJbyYmCjG4nrX6X+GNWsfEMEOsaTMrQNGwI6OhJB2yL/CR064/nX5v/AA/+CFx8T/EcHiGzttPPhxnihubaYkXCSxApvnhDKBcsD8kuPujDZ4r9KfBvgPTPAPh+y8PeH9yWOnB0jQg87m3Mzf7Wf7vFfO1qDbufW5fHlRravpGjeJNFu/DPiO2jvdMvYnie3mXcr5B4z1B9GzkEcHOK/PD4mfCWfQ1tdD1S4jERL2mia3c5YTQBiBpV+cjMQOAjtkqQOeTX238TPiH4H+F9pa+IvHWsx6TZGdY0Vw5EszK22ILGGb5gCRnjjscV8G/FT9sC38X2F54F8B+Ebe/07Lm4vvEH30D5zNFaQ4YgE8MHyMdKze57kaxy3g3TNRknms5LNdN1HTrkabcSav8APveVCU06+BwJI5AQ1vN90fKu6um8Qf8ACMaNqmmRTao2napbLLp9v8ourmHOXk0nUIwSLmzcg+UxYFMjaeK+c57jxf4oe3h8Q6kfEt95CwRwmZ447u1Q7xHG6kb3jxlEmLHjb0OK9X8M6Wlyh1y1a1uG1Jkt5ZHh+zJePGMLa3SxhRFcRDhZAAuQPetoJM13OmuPF8+mNa6lpehRWbrG0C39/ON65PzWlxH96S3/AOee/JVcDdxWNreu+NdUv4Vsr59Oi04xmKCL5IbVWILLORmRrST1DfLz0ru5rHS7TT5IbW0jkv2BDXk0ZCK2P+PPUFX539BKTjGK4+00q+XUFQWn2b7IcGV0NxPalv4ZEz+/sm7DnAJrYDzbTksbW9eOxE63tghN3bOvmanpTZ3G4gkPy3Ni33iFyQM5Neiwx3V1eQB0stVk1Rdy24+XS9YjUf8ALtLuPk3S4+6OODXSSeHIdUtrGKy8yzutEd57ae1PmyWrOeXs5Tnz7Mnma3bJVdwAqGfwtdefNZXlppyXWpEB9Mfenh/Vj2kspgC9jee+5Fzn1qojiutz2z4LeJPCvhfSYI9asVn0yaUwRak0LrcWMqtxZ6ihG+3dSdqTHEZ/iYV9O+LltHurCSA7jJFcrG6kbWOFwQMEOOfvDivhHT7u7uZZdTvGvbaS2ieG6vBEk15biEbRa+ILMqI7+BOq3a5YjknPNQ618TvEHha1TTLXXoNLltf3aaUga+Jt2A3Pp9+u5kibA+STLD2rTlNvaytufe+ueMNC8KaRBBcyrLqDQKy26kbztUcluirnuR+Hevnl/D/xN+OGqwzzEaPolsxf7QylliIBUG2hzlnYEgtIcf3a8di+LZK2lzpfhHU9XmjxIrXkkcFvMw4/eysWkbb656flXA/ED9o3x5KHh8ReOIvCWmxkp/Z3h1AsoUcZa5kPcdRGAPQCkoIyaP0PSw+Gnwt0OOTW9RsdPlijBlutReNLiQjqzFiWAbrgV4d4z/a0+DD2jadoX2vxvJJC6Nb2FtKYGPJDGWRQpx0DANj1r4R0fXYvGDi68AfDy68YzyHjUtYV5oH2feIku2VEI68MfasyLwd8R9e+Ktt4O8aeI4tP0HW7B57S2gVpIZpon+ayQQ7FWZRySxKFMYBPJJJCZ2thrGmeO9Tute1S/u7XWrh2itNBgj8uKGzt41bEkhXZvjA3oc72kYbMLkVas9ak1SC21DTJ5BHcZkR4NrNcCLrPGu3Md5H/AMtYG5YbsCvrv4Q6HJffD9vhz461AaqNSV5dLvVt44ZLc27FfIIRAo8kjMYPzFTnng18r+OfDHir4e+MLqK+gWC5u/3r28bCGC/ZT8s9tNkrBej+CU438rJy2a86rTa1Q1PsUbG5is7qK8lG2GYNcBrKESNBH1e+06Pnz4ef9JtB83UgV6RBa2V3LbWyReelyftdtJYfvgiMADdaaSObaQD99bPl4m3DAGK8ouviVplqtno+kaTPq94ZVmlgtFXT0gkgJladJnwLG+jLgPEpaOXsCCCY72/+MPxB1BdPMkXhtLotcm20mEqzMeRcKy7nt7h0KicRYjkxyvWudU5bmzqu1ja+Jms6h8N9UH2/xFA0dzNAFsgfJtLaKXcUvLWYFmgcbSHXGOg476l58S/EY0u2fGlSecnn5gmd4ZJAR5V2BHs8qbg5ZNqtnkcGvFPFXw0sPBpjttY0+STUJ2V9y+S91dvJkYabHmRQg8uisgdtqgDJrl9D8F6rrYu72a5kW20+RrZdzyLG0UGTczRohGYohiJQD89ydqnYCDql0IUj6m8O/FfU49Ql1DVdJiudOuQr3sMMxikuph/y0kfoUP8AdGBnqK96X9sKXTrdU/4V5JFDCoESx3kCDA6AAhQB7A18G2/ggxQzi50WG88ySOGGBb/UbdGnf5lgLxzgbo4yGnfhVbKiusk8AeGJ7pYj4dmukgMcKbdav7X7SzkbCGeVyoMYkmbgbY0HQtz20mkO59eS/tv3Vq8CzfDe9jD4yRf2e3J78uOa2l/bP0uOVTc+EbqBSMsWvrIqPwWQn8hXwLqnw+8PNdRyWNlq1iH2gCXXbmSJEbd5cjBlyB5C/aX5+UMidTWdL8NLYEwQ3Or+fMYjGi6gxKvOf3MLl42wGX5nJGQB1rWTixcp9Aax8ZLPWfFT6t4I8N3Fhp+p3Qu9ViF5bhorrBjhvbUKT+8LFQ45DLkMDVy58ZI2pw20Hh+SNlyD5EyyW0Uzkb4gmObeT78Y6xvnGBxXzqvguOe38zSta1ZJImQxSmdV3Rq5ZJCjWyjb5UbzHHRQndqveJV8T6Pocl5YanqvnRW8k8cH2iE+URhpPPPlDd5e5VODksxUcDFc7gVsevfETx/441snRfBulLbPcqqz3Vw22ax2HAkjCYMk4z8jc/7WRUXwu8JeHtNX+1PGVpdPc3Aa6vZ0zJfXkucsBJtHlo44KJtyTn73NfO3ha18WeNNF0rXp9cu7Wa6id5G2wKdoGTInyfKpbbGo6ksc5xXrEPgDxfo0ZGp63qGoXEUEjTIsyhgUbahUgZy85MATpsXfyTWFSmlsbQmfYGsfFrwneW+m+HdC8P6xp/h2zkLXcMUCxrJFgbQT16j1z61xfijx/d63pyabZ6NPZaQ0ggWy2Bo1ZvuvKEdWupTxtjBEa8b2NeIWXhDxlPdXMkup3A0y33zLJHKpk2hiqrhk2tvIOzI5AzUWpfDvxA9yLafUriO8t2uZIJWnGSEiEkpCoAuN7JCBjDOxyDiolYHFdS9qfjGOG+le+0DVl3OqSP9lW8uXdH/ANHDj/Vz3L9YhgW9oOUVjzWZZ+O7vWbnw4ulWUzDX76aFZJD5V3IVGZPsgkfcXUffvJNqf3MVkwfAX4mXOtXFjB4yubC3i+0iaQq7CGGElrkoUccO5EUfuteneJf2TE8H6MlrpoV9MuYE3XGownUI5wOfKnJJnt0zyFjcRg/w1VLYy5lsSa3deH00/T7rXmtf7FuNoia2hAt9Rhicqiw7nYxabFJ/C/7y9n5yUxTJdZ0rUJXWW732UoWLDwtBcI0pxKvy8fbJSMMRhIIsADOa8S8RfBbx3ZafY6nc6doovdfkCIlpeST7HnXyzcz28h2tFbKMIyBQvG0A81g/wDCP/ETRNPu9I8O3C65p8UiBfPkljYlD0iJbc8hJwCSwLcZwCS2WtT6Ge68NXuuWel2V9p8FvbsyRpckRxyNCpY5B4FraD94zkHzpCFHIq3cWtvFBYtY28eo29oIJvJYhLq6e6ZfsNmqMV3XGoSA3FznO2AKG9K+ZbGPxbpt+EvdER/tDOsn2dkdiAAzBnkyT5fV1BKEkAAmu0e9sbue0m1VF0+6t5jP5jCVJI3ddj7WXau4HagbJdFkIDAg1ktTQ9ki0KeK8vptSXzJLWS4kkuQw8h7h2xeyoO67gIbfHDbTjiuSnm1621p5005YLsSxi3ifAjiufLPkrJ/sWNuWuJuweRR1FcNd6pCL+BbaxeT7GsbRM07rE0ak+T8qSbDs+8vy/eJPWsnxT4r1aGyWCO4muYZD5c0YQfdaTzZF88qX/fMB57A72UBM7citNiGdjdyGK8S60i3+2QbLWO3SdBmdJJD9jBDcF7+ZWuZM8CAAnrTUtri6FxeyXby3d4Jyt/GvyxQpxdagVxj98uY7UAYLEYFcGniK6vRb2+qXqXTCO4mlWNXWVnvHTcVZWVUKwqIIQoAjiDbQpyw9rsdXv7eyeZIoEnCxznp5ayxD/R4mQLj7PaD54kGNzgeZkVk5mM5dCnaaNfW7S3kmlxWK2TJZiGTO2GaCAzJG+ODHYW5a8uicL5pAOSMVyOg2iq9rdabpZu4r2CIxQSEecbOZj9g35yTJqEwkuWB58tUJ4PPXjx7pWqNLpup6XfXmkLFJHLDI8SS3dqmLg2uduRNql6AbuQ/dtx5YxnA0tP8eeFI7uaXUJJm1S8uGa6vYo3S3W8uIV+13AycpFZwhbOyTgAjdjBo5iEQeHvD95P4g07Q7S2Fve3t60L3MeAIm2E3twN2RstoeM4wHK4r6x+CmteGZNO1H4zeIZU0zw/Yq+h+H0uRtc6baP5bXC4BLNdOA2UUk9O5r5Kbxvp+uaVq/hvwksVhqeuW39k/absSFNH0Z3+aZzHte5vLps5SN1JAXJIGK+ivhf4R1nXoLKHwhdTPYabbrYx+Jb6JEUG3RF2aZpysUtgF3fvWAlLZBY5pkyLfxr+Kej+Jbf/AIRHxvazWWh6tt8nQ4bdZ9X1YNjYXiAYW6N1BYBiORivE18H6N4MvNMh8QeArfwPNdy+V4Zu7+RrzTnEqFfsOpuS4tjNnYrcFXYY9K++vh58FPBXgBp7m0tZtR1S7czXGp3xM11JI3ORIcsvthhXbeJvCnh3xlot/wCFPEdkL7TNUjMc6SKzdRxIN2cSIQGVh82QCDnBqr6GTi7H5RNPdeDtXv8Aw/qFlNaQWTwwXdnqDq0+nSTNvhgvZFwssBkwbDVIjsX5IpcE16JBLDryNFqEEguLeVAFncQyCTPyZIH7mfOPLkHySnGTg1W+JnhzVPgy2neC/ihqE17oxdrbQPFzw+d9iS4YAafqy4/fWE3Ec0chZWB3feAYczpZ1Kx1SDRLy3iiu7GJi+lTBp2tIWH+s06Rsrf6a6/N5JzJAhwpyoFUqbauZwmdHpFhp/8AaMniSbw/ZX92gksIftjNFO0qnzPKiJKixuywBL7VD8EMTW/qr+JbDUbXUWstZs7nVLCW20/TnPln+3CSDO0vKbA0gQyNneeQe9Y1p4svZtStdO0m7tbC+nvzpMk+upNho1jMy/apSqpPb4H+itKFmJ4DYGK4O98FeJZLkpf+F4bK9vLG+ik1DT9anvLWaSaTe1/NCZFFtZA52RK2/A2nKfLXJWq2djop1EjqfA+j+J9Au9Ng8XandxrY27WWqw3lyl0H1G8lAWWwePcnmAnY5dhhSeleh+K7Hwf8XdMj8Dz21m1xbX0ujm2lC/a0ZhmWWxjLAAK/DksyL/DivF9SvPEfgKKy8K6rr+leKPCOjacHj0wxRWSX97dRkblhRfOkVCch1YHuQa870745+HvDGqy6Jb+D9Om0bT9Mnt7NNSgu7S+t9PuP9JubSMwhgHM3zBT8/k96KcW3c2clY65NH1nxj8Sdd8MWsJ0u6glgsbaeKUvpMCw2y+dpdtg/Pvc+Y8ikKGJ61T1PwPZaP8NvEdzoqnRreyZY9Svr4rJFbPZOJTDb3S/u2jLcksCRkqBW18LfiFb+Hra40nxLrmh21n4h2Xlrf2INxbT3c/3Y2d1/0QRngqyfMON1eRftGeFfGOp+G9as7rUzcWbz20kEdjF9j0nUbqZlR7lLLBV5ImIAfA8xdzAAAmvTw9VqRzVKKex4T4A+Lc2mx2+t/C/VTp3jOymudUvzb21wiXMOwXFw7wRKybELOqB9qhTxnqfsfwxqmhfH/wCHt9o1tYW/hrX4b2DX90KzXC3spzIZB57FUDZ5RWwc+lfOHgHwLJF4N/4T/wAcyWmmavrl9HDBYmzFrG9s8Rs/tMU8KsI7aZAImZ8ZkG8c817L+zJ49k8K3upfCtne/wDFU263Mk0skkMRtiUSKISfKw2Yw/DHrXbWkm7scKR85eItKl0fxjKbIudL1Sa+juVmuFlS1E5CNEykvFG5XDqikyFCORkis3TPGWg/C2LVdL8FaVZalqFqxsjf3Sh0iidQXeOJUPzy9Qzj5ckAgV9AN8I9S8S23iHwh9lgl1eCfcbGa42wQ2uqSKsF3bI25ftpmDAMAAqDnrXtfwB0K2+Hfh34kr40sTfzaR4h+xzyppybriRIEUELMr/u9+S2DyclcKQK462KTVj1MFXhTlecbo+P9A/ar1bRraz0eHStPt7bS0cQNsIWKa5UrJcBFkG50UtsJXq2eCK+k/hN8Wk8Z+OtL8UpFZeFntFlfQ21W3eZ75bRfIGnac74Uylv3szKwYGQDkAkfTdr8Ovg54wmim8afC6O0exMU8uomxht1vPN4jhRIdrENn5hjbxk5pLjRL/wlrKfDP4U+KNDtrfRb9o/sWraZ+80XT79C0qW90zDzXllXCtk8cc7QK4pV47G+MxVKorQhY4fx3oOo+IfE2iXniAab4U1SK4N3EJIWuo7tn+aK2vHTcq3G45OGGPUis3xTrd54ZNhpOrappK6/cpcs5N8kEVnf3Ug+03N7KSwUQWwPkqAT1yARzw8E+j+II9S8EeEb+90bXlhVryysY3XQPsSMw8ye5KGR5pid7Sghuq7uK1dOtvBnwwH/C073WdG1M+HLFLCKyttOVUvkvJF+1Ha6MZbhFXCyB8v0c7WIMU6yT1PNvYf4zv7nwboWv8AjHw7d6Ut9f3emadYa5o07/ZdPjmtHWQG2LMwiYhwZSSZJCpGOCNH4a/ET4G/DPwLpeneCtenuYtTiO+38qaTUdSvJHKySzxooeKIMSp+bOOeTzWb4bOp/Fewu9H8Xaibjwr4YvG022sZDFYTz2l2EaF7lLc+W2oRKyw4KeXHEhbmRi1cL4f+J3xjk8V3fgT4GeD9B8NaxpN6+n3l9ZTIYHigG1Q0ci8R7Ry65Zjkjmuh1OxvhMD7W7R9W6bbQXcB1dNWkn0PQ7cpbanGkltJNeyyubm3gX5TOIlCogKHufU12PhrUNIe1vPHKPEIEuTeSRj5Xs5SnkW1tIp+beAS205xXns974g8SanY3ms6jYN4h0yEnTrqHzbbQ9J1WVgjyMJN4uZdrMyhh03DKHaa878cfGaJdVt7DwZbad4guk1K41fVLqMyf2e90iLBC6sObght7FAyqh4O7ipTucdai4SsffdtrXhj4UeCUu/GerR6ZFOpmnmlILvI3O2NR8zNzwACT0HNfEnxl/aU1nxrpnkaPOfDfhhgVQs4S9vQD8zPg4jhKg9Mk9Dydh+SPG+saj4+1MXviDWpPEWvx7mZJJGWBGbj5U4SMKvqn41Q0nwvdQXiXOq3T3dwgkeKRgXS2EWFmFpEc77tY2LxmUOpVSUGcY1USVE6SA/bYt0bTCzK+ZbQwjMksOcGY8ALFuO0ux75xWhF4Liu54Y9Ut0VI0fdaoSrqAN7KQpBeZFBmi/hkUFQC1df4T0KHS7J4rJLY3LFRKksjN9slYHbNJIxI8uZDymQA/8ACMV1FtYRNpj2zW4FsEzJciUm5WG3fzCqOCW8+yYb4wGw0eVxXQkWZWoQj+y4buG8jiuY2DXBGDF5dyNscqgD/j2vVB8zHCTDPGRTkhtJxE7m4eC9kO53x5u+HgOwYEi7gxh16yADHWuwPhq9t8wstpb3PnGO1MhX7Gksse77POy/e06/UBoSP9TINo28VunStF0jSk1C7haKAsEKXLsblrpf+XaQ53C/i6RTDh127i3NNgeaePj4csrfTrC81YXVvaRT3Vvo1lJGPtNzIP8Aj+tFkicFXUEmFyArKTmvJEbQGnSfSdQNsIJGmCCz3w/agc+dsgk2FyeSduTXqfjK/sZGu9PF8beKKSS8v7yNgUgMKB7y4iRUw88abLS34O64kcjnmuQXQRLMks1rE93chzPDLFHdJaOT5ksKuoUsYF2W+SSTMz5zhcNSa2MalOK2MB7Xw42pXt7faql5qVxIpa9mut8y8Y2xrKnygjghWA7GspPh/CtnI8Yk2SpNFDJHGZ5FjkJztCSThd3Uj5eeoBr0S28PxXNydFv9HtoTC+0mzmdEiwNzsd7MjeWvLggjPArnLnw7p/2e2vIrZraxlmiQbpiZka5VpBu2bdojVdz4wFjZf4ua15jmUYnIy2sGheG7W28KaiLLUm81dUi1aJJvtF1JtzcLGohdWKBQFGcYxVDV/DesNqc+sXMxmsby1gRJ7GC4s5ZnibLliUlkJQDA2HDdGyAa9Et9D1iy02yutI1e1vInffEt4ZBKVcbo9yzrt5TGQS2PUnJqK0g8RRF5ptCtDdu+3zbQoskhYn/lpbSKxB6D0xS9oc9SgpHnurw6PJbSRa+0MZlnExNxeeTDLJt4tjDIomd44SG8wgRtIdiAKBXQeat5KNRivjZuZEa0jiDefeJGgC+WkLMsIkUDKuMD0FbMl9PZXRhvrW906S3zG7HfMY4g3KBLhXGOh6+hHbGfPZ+BrqQ3KWOnIzSZR/K+yz7h0PmW+zBNT7TuYRwiTPYvgRZ23h99e8Y3aw6X4XjtRb3EryhNNmvpZfNEbTRqTDLCpwkzfLvynFUPiR4tt/ivqVqdOkvLTRrGV41gVDbajf3jOxUXhcG3khSJlKynHzbQvzHFc28niLXNAHhlfFN5a6Mo2GxS9X7M8QLMYTE6urRkksVPBPOM4r0DRNQ8a+FZ4HOnaf4i0e2tPs4t9RhhkSNJEHyqIDECAoO1Sp2lmYHLnPPOojqhRsVtE1Twh4YvLfRvEOlX/hGzgQwWNpdkbIhOcSGV4wy/bLknYrA4SNjznkdPFrnh3xPNb2ugapbPOcssltIAGVSqN5K5BUTuI7O1ByfJWV+A2+vM4vErafpMdl4m024itVd492l+Z5Z3HKgWx82MEDjcADXIwQfCjU9fjtLu1u/Dl1cyiG0lRDbkzyARAP5DEb9hxEzQqIyAVZWwaiMkb+z7H13cX5sY1/t5Io2aSZpJYgRkK4WeVexVpNttb/7Abbxglljb6NcabqP9oMmbyfzpinQOqKnlR/8AXOErGP8AprIe9eK6z8PfiB4Ujh0yHUWuJINg3akjOqPAClvGPKyPLgjLNggb5X3uWIrBXxx4u0KG207xdoUSQJLEyXFrKWVZTIUiZ9u7JV3NzLhFUqirnOBUypts6Iysj2u/8PWt1fwC0iEt1BMuPL6NcNJ86/7hnIgH+xG/pVG58Pf2dbw2Nq7Xslgphb5sGRixUMO3zPu/AVkaX8RvAuqGw/4R3Ujp/wDZzHynu2KeYrRGOB5CQFAERubw5OQXUNk4r1TRJPDmt6bG+k3kcs8jebuRvMVSVARg/AISMAkYI3EnrRGDQOV9jhNQsNMfSRaWsrPPJbvalyRjz5GeJJOndjI4/wB0H0rzHxPosOjXyx2Ep1G1iSO1TzCcR+THE7DA4+bMIJ9ScmvoGabTGtorxbMWtqVEhQICY12cPkjcW8pDgcgNLxzXhdzoeq3GpiytJYp7hZisr8bftEsmJVx90qJ3cKf7sA524J1EvMxNOjeWwabSpIpEWSJIJZCmTj5EbcPl/wBYVbg5OKx7+1sI9QWPSb4QAmZjJuaItGGaKFvkIyfs0Usg7ksM84x6zqHhOPUtPjstEtIrKytdiRR4Akc/6uN2HUfKTIeB93tXnU2hS3scbRWqm91FkxDg7VjYjyow38IBW3QsOcOwz1oHzHQeBbdbS0h1/wAUG2leF72+IuPne3tbYC1VV/i/e3LPtBz9zI719CaB+zrc654K07Vj4uuUvdRJvJbe8RLq0dZBlFlRld8Keg4HtXF3XhiC9k0rwvpVp/p2qXEVh5jbHaWy0hTb+Z0AxJP50uf4vlJzX6CaBY2umPHplzb7YbW1EXnMdqgR9WJGOtVDsY1Wfnzqvw8+N3ww0vVvE1/caJcaXZt5ovrWW5sJFU8RILcyMvJ+UBV6da+dPiF4z8f/ABS1240fUZZr5bK/i0+yvrCLdFN9njHnwwZcdG3bp/unkLXuP7Sv7Rd1qWu614J8I2qT6Lp7WxM1rh7qaeR9uwFhhWx9xFwEHzt6V80aVpmorqtzrGm+HBLbzEWSPiIRW4TkQRrCcLEp6gLvY53+tdCp9Ti531PQ/CWh+NfB1uLf+wbp5tRZg7G1nNwhOXtvJct+4RM7syBo3ByxLHNc/rOl+L/ilpVpoOraZdzQaOVl1MWNuyBmErRRzKSp8qLIKyoincw3DC4qlf8Ai7xx49v73wIRcLui+zXsNnbRPGEwHdfPFwWWB1O64jTcFBG1VbNd3Y2fjHwlc2OjaB8OzJFokSo7R3Eaz3fGwS6XcRSLJnGCYi7Jt4ZBUcqZjKdjltMu9WXwx4l8Kad4dW/sLKCSDUbuCWOyKLj5PNimjZXPA+fAbPevQvGM/iDwp+zX4P0CWyXTrTVYJZmtyRPdR27xoIxcsFYAyPjaUwc/jXO6jpfj+y8WWvjK38NQ6H/bbDRrseTB/pEF7wWuvIXykkjOCGaMMWHLV9A+I/HvxK8H+Kl8DLpcXi/QfD1vbWMd5/x6vNPaxLJJ5gVjGcDb0BG7kAHIpyqtKxvQTZ8h/s5aPq/gbxf8VfiBfpDqsHh+PybjzH3TPcXFxkwshG4OrKQONuAK5L9r74g23xH0jwvpPmjw9HJdz6q0WrEW0ZaSNY1jjaNDvKEE9COepr6o+D9j42/4THxdpOseF1tG+IOuy6/Letcq8VssKbhFJuBdyxOcDgE18Iftga7F8TfiBYTSavaeH/7HgNktvfPOzSFZWYTReVG4WJiO/Iwc8V9lwlXjOunbY5cypuKufWP7IfxP0zwZ8KdC8NDT7nxJLbDVFnn0uATxKTKHCFvUA57cMOK+wZv2lfDSRw/2l4V8SF9g3OmjtIAB0BwMZFfGX7I99pPwu8IaJcafoGueJJpLnUIr++0RRNp0wlwsfkmQxsWUIN2VJ6cngD3X4cftIeLrS9k0H4myavo6XBuJLLUryGG3tY4kdtiXKxHg7QArdSetfOcZQX1uTR6OWNuNkf/U/Sjwr8DfBHhTR47gA65OHDo85BU554HSvabZra2QW8ACRgcIibVHtxwRXzPqXxK8Bfs/6I+n+NfFFvc3lwcRaUCZLxlHQRQRmRyxHQHarfeBxxXz54j/AG0vG2rkQfD7wxa6FZyEpDPrEjNcTn+5Hbo6iOX0WRvSvy+g5dj7Kauz9CdW1bStDil1XVLqOwtYly8sriKJQP4t5wCB6D6VwHhH4ufD/wAe31zonh/xNaa5PAxMiQuOg+XKZ++oHUjPOa/LLW7nxX8UbiO78b6tfeIHkmLW9tMxispJUHzwRRJhY7mPBOyQurj+Ek5q3o2hR6fqVnPaWasszlrOa0hWzl80N8yqFCmO4Q8lNrK55xniut3MXFH6H6j+z78GrvxXc+MI9KRriUQs8EbYti8LFlbysY3buSep4rz34/wWOo6l8KfDMrrBqFxrU7wQxJ+/a0trORpSCOQMsm49+KTQPj+vhazkf4jXH9o6RDGRaeIFtXhZrlf+XXUIBl4puyyFVUjBIGQT836f4q8VfHX4saTreoagmjWGkzj7JDbyB7mKdnV9qv8AKWWZFVZwuVjQoWIZiBnUTa0ZjWUbbHI6z4d8HeKvhjpXjnSdIvdN17VdTksZZLWQxWsX2Y7ZLlwAAFyMnnk5rg9Ctb7R7/SfElrYoZYfF0VlC0y7obpDYSjUJ5QOXSIMshPRdorNuNd1TV9N1fw54s1a8fRrO7vpP7PRVUW1w0rhPKCmHLdsncvfHeunt30RPAnh34f6HAuoeI9FS7kl+y3ci2pF+sj3Y+0H5ZLjaUEkKNl84GMclCbg9WfPSw3NU5kjc+GnjV/C3xU0vxFouoS6k+rXDtftH+7juILmQIJRH1KnClR/Cp96/TL4vfHbwV4Dt7SxN9HJrV8VWC1ikJKkKclsZx7A8k4r8YL7StQ1C/sL3Ub9JHliT7Pb6Yslq0vlxrEroGdmWaNFAe33ZOAc10um+FNLnguJbWNZTftiT53FveSoON07kyWl3xhQXKn05rsdbm2PSpYdo9+k+O82uambk2q6o13eGG0+1qJBMy53xOjcRsMZAbGce4rhfHPg3w/4qk1Lxl8M43tr7TnMmoaVCoR7R1HzSQjgmP8AvKBjniuT03TPEssi61pGrraJdkW109zErRSbTg2Wqpj9xLgfu7oYDAccnNereHfCN1c63c39sJbVdLI3xJLv1OwAAIzzi7tzyQfvAYG6osdPs2jxPw1rkEghjI3xTB5nigXIPlA5ntSuQZoyMsv3uDX054XtLDX7zT9W0q+jv7DUbMiEsAkGrqpxJvXolyh67uciufvfAsWo6kL3ShBb3GouJYRasE06/mi/jtJm+S21BQD+7J2uRtYc5rnbbX/GmleJtP0fT7a01bQNVt5Hkkux9h8zUonw0dwhZfsl0q5yvCS9QWB2nanLQpN3Pd7QWotZEnuJXdA0Mssyn7Qo7QXkfVox0Eh4A71cs9KcqjSTXGny2O1vtCMd9muQfLY9ZbZx+AzXk198QviXHpErXEeiWN5bxkx3vnia7gtjkFJYY3Z3RfdVUjpXi6a9pV9m78SeJNT8TtJG0Rit/wDRrGNOT5UcaBpjnJ4ZwD7VstTZyR9Va/42+H+iSXNhJqTWV0jxFtPsP3hExOVubNkB2eYcb1796x7rxhrWsWF5DYaDEdIuYykjajgQE/3zCcAP/tCvCb/UfG9jceX4U0a28IWR+aISFC0Y258lAwkZm7nkH3qbR/AnjDxFPO3iHWbrUHaEy7LctGZAP+ebEsOO421rGLLRu6r4vsbfS7c+KfFdxf3FtCbcpa5OYGOPszznIlHbqeKn0XUZZr61/wCEG8LFbeaQs1zdYj2s3o743ewFd7o/hDQvCkdvfRWkNxJZyRPdXLL5sslpcDC3UDPuCNE3+s2jp0ArXvrKytZI9OvLl5bF5PsTNJK0nk3MPMNwnO1RKO6gD6VpJg2eX63omoajLdWPibXbm+mlk3Gx0ZWchEHIE3KKf7wzUPhnwn4X8LXzXmk+GLXzt0Nws12gvJntmP76dWYYDI/DAdDX0KJLnUtOnlmSNL1pYopmkAVbW8gGUkIXb8ssQwSOCSM1yNlaXS6naaBZXGHjS5utCjZsxpdxEjUNHl56E7pIxuG4YA5qHfoHMaTSNcTTyajfy6nHAF2KzEL9lmGUlC9Aea+fvFPgr4lfEHRvEvxJi1+LQ7b4Y5FokY3TzEBXSVsHjcpVDnqte72Fnpa2Wnano907xnebYT4DsYyQ9pKDtIZOduQOMVS8K6ppXhfxJrvhq4KXXh/4iwpBLNMcG0aeMxK8gAGEhnBhl64VkbgVi5Dab2LngDxudYtUuNZnbS0vJ7ez1CMH/kE6n5Ya3uCB/wAs7gYwRwQwyeK+pL608L/GDwleeC/GsATUNPiKzxqNs8LKPluIWxyD2K9jXwvDoPib4d2EHir+x11K70uH7DLaIAy6jpiLi40+72Ftt1ZPultpCFLrhMEjNfQHgvxPa6p4e0/W/CGsreQIqvpOpyHH2cYx9h1BB86A52ZYjaetYObuKVOS3MrwB+zFDNp48R+LdYN3HfSo9tDap5e+JAqKZ5D34Oa9O+KXjHwJ8A9A/sLw1awx6xdN5bRxAecAwLfO6jJYrlsnoufWtp/iTLo/huPSNKBtvEHl4mgulJi07c4TzcbsyMzsyW8a/NM2CAFBI+P9Z8Orqdxeaj4h824DyyJPM1ykr3Dwv88QkbcpjjYA3Mo4DbYEztJMTqaaCszxGSC41q5vfFOuTzxrqrFxKF3CDTl6Txr1LSSlYoF6l23Y+WtGW4la8W4ghkiWJUhEecx2v2RMuP8AbSyEm6Ruj3LKnVcV1niSxCW8s1kL20kRVnM0GHeFpyI4hDGDhryc/urO3AygZ5n4XIz/APhH9I0oR6jG39meXDbhCrl7W2itJSzIhAbzYbWUkhvvXt+SqqyLkOmrsvlLelwR6fZBbXT7iOysmEJjc5d2kYvHbg95pwRNP6BsGrGmrDrsslwsbzlYJFLwnH7qWYKxHo11IFtoz1WFGPQ1W07SIZ8wJZyrNA0sKWQuwz25kO942kBYNfzZ8y8fGyEHy1KlcU+4gsrB49M09Z7h9T3SuLHIluJZk8iIRJjjeAIbVT91EmmbgZPVyWHYXVb231XWi95DJc2ggA8tW/1ju3loxH9y5uYxGv8A0xhJ+7zVC9k87Tprm2ke6icP5jxkh5yeJZ07kFiIkP8AtcUWuiw20/21JGgTVYTKJgrBZY1P2ZZYQT8kLbfsVgpJJjWWc7twIwtSuYoZFvdTvzHAsnysqiJbaKDIM8TjIMUH3YxtPmSFTg1LdijrbPU7y8nluI0Rip8lQAGUzFz+6B/uO/8Ao6np5UDdjXG+M9YeW3tLDw5aT6vcaxIbezjRT+8GDsLjv5rK8xB6Aj2robOO+CHaTE1szRy2tt8/kpEiG4jDgbS8MLLbL1zPO+D8jCsrxVbzeEZ9L+I4nm+2aXqMdxcpAVCQRyOYbhgCeVWQC3jww+WMkZzmuadVXBmXpuiePPB3ii28HfEHw+uganqaxTWMUbiRZ5QCF+XOEVDmTb03AV6dFqlxeSJfFnRr+KJ7cLu5tyvk2Z92KpLduP4c9q9j/a28A2/jO18N/ETS3ENw6pZvum8pFju1DxM7csrFwApDYB7GvnfQ/FX2rULWDxnYXuna8sstnqafZvLj0+dI1N80bxFwwjt0EcUnCESFcE5NROVzSmj2LwnrX22CV0R1tYGSVUwQZAMpbRj/AICN/wCNaxu4NKkMqXMkz2MLTAyRsxIgYuy9P+Wly649So9Ki0aG6t7W4uFujLJP5ZgGXXyZpBuCbd2R5MZVcdq2PDqDVbP7SbxorjUrpZLdMSNuS2P2ezTaTkrLORK2M5AHSs1I1cTtPhto1zqMP2YwlEu7uKKRiMH7Npu6WfHqHuGI9zX0h8RPiNo3ga1SK6X7ZeXCFIrVFLk+7jB+X69e1fEfjD9qXwV8F9Tk8GCDUXn0uM6cl6lsZoY/s5zOyyHYGlnl5LYKK3XPSuJsf2hfhF4g3axfeLJrV5iNzXEUsM8pPOcsHQIegcqDn7qitHiORakPCTeyIfEeqQ+IfFdxqbyP/aE6tCyxRmJbZI0BMEWeEwvzSEcKPmPJqvqN3pVvbRW4n+zxQMyoApBjj/5Z7VH3Sex7A57128viDwZrUUdp4a8S2ciXEirMTIgKws5YIqylTx1dd2B1kOflFCw0XUTbI+nyrqcVwitDcbTNBIrjiQ5CtsB+4NuZifuhMCuR109TehhJrdHGW8EF7LIsdyIpLiNpDKqbVtYEXLSH1OcbF6yORjOK0bWx0GTWNN0+SVzYqHhAkO9sI5DuSeGkMzbQf4n5H3asWnhWRH+x3E8ihrgmVlUlnuApJ3y4QL5a8kDCwqcrljWRcWOmy6it7cEGSQxSSNGfLKkKRGiYJ2YjJWIE5RN0r4Yit6Uk9iXF3MLxTNoh1a9QxjybJdhEeHULgIcY/ukbFA6kE1jXNv4V1PTLSZb0aUmnGWTzQu07oUUzyuRyyW0XVf45XC9eK0tbtC7zafp168EOIiJbdA2D0UqDyzOMrEMcL87Z3Vmf8I/bz2I0q8uytsWW4Dywny4GjcLCDu/1qRTDcEAJnuSv8CkVpOS2OapTktWV9PtRC0ks96kOJXlZbgbpIWeMGC3c9jFF+/nz9wEA4JFdPcQWs0hmt4rchQrrz5LyCbiEMOu6dsfL/ApyeKyoND2i1muo4lkSNgsU6+ckQiYPPLM4xvKSDzLnGPMmKQqNowepTw/cppplvQLlt0hKOMXrST8EFxhfPuc7ZhgeRGSODzWDZk1pc8x1S+w80WlRRyGzikmjeGZW898iPbGzH5g0+6CLH3tjP0Ga89L+JIVhubW6SdLgxOJNqNH5ZdkV8A52s6tj1AJ6Yr2N7eSUTM7CYo6BY4QF2mVfs8MdvgEKspzbQjH7qITTsTnNdL4U0DSTqC3+oxwS2eluDIE+RbiSRRFFBb5YYVkQQwAkbYUeZj860uYS1NT4Y+DL3VbWW98dzq8WqrK9pZ2pVcxWqb2uixOVAbGM8cVwl1q/ijTNN0q00W2ttHt2in/0eO6/1YDISCFbJfkbiR8p69TWh4t1zUL3Urp45YreOYol00ERmCwRuBFBAGJMiJk4QEfaJSEzsBzbsLSzaEOkFrp62MkoR1jSaOB0O+UeYoHmtA7B2Ix592VjU4TFaR2HynnUviv4w+GZZTanX1iLZ8wXjJAu7n5VJwQtdVpP7VPj3wtOJJfFV9NLswLS6tmkXI4ZvM6EDr7YqTxN4fsHjgt9O09NPdH2wbt0oYr97e6kbRG5Yk9HckAACufn8L3SWsdhHq84vEQGWW4ZUVQoyCykYCgESP3Y7IxhskspQPR7/wDbZ1XxfpFx4T8UR6N4hi1GNo7izdfleMLyWzkK2Bke4rzbSfFXiW+8Lt4W1SCMabpAkudI1JLwC/008skcT53bRwNvQjisnUdPVEvkby5YLcO11HJaQbURT+8G6NFLyIrIoUH5pZAg5U5ZNongfTLBLTVPCGmC4WMgSJPPBOsrje8blZtpa2Q5lYLjcpAHaq57aCnhuqPV9F+Ni61o2j2/jHTZdb1aPVLN9QvRZLJYSLbHy1kdQCHlSLO3J+9g1xrX3w7a8TTNXgk8LQ6c0yWkT+c6aorSGTzL2ZF+RPmwoOAAcdq82HgnwzdNbNDZ30t5IEKN9vEKRLN+/gSVJBgOLRWupyfliiAVm3EVfuPCMU8f2e28Za/GZjEot5NOgZGNwpkhyI5lckxguwKgIhUk5NZcqerIjTPX/C2rfCAtqOo3eq6bNdfabQW19cArd74WOEsxKAYoouhkPysO9ey2nijw1ea7YeJYvEcNpa6Xqt2he6VZPJe4iZWkvB96S4mA2wHHC8dK+NI/A12kMdvaeM9EuPtYUfvNNvoJnywRUeSZXiXc3yrhiCfasuLwPq+qxWl5YWui3kx2Ikia0j3c7EsgUxK8LZMiyKGPpnOOapKxo4n018RvhXezWHh/Wtd8MLp2hQm8fVzoy+ZexJcNuSa8jQHemOSoHy1W8WaTeSaDpOvaneS694OsBpmlRahpJfbb6bG26WWaLlzN5R8oFRlQWHevG7PSPiNpQkn1aw8UWEkqBN8ep7kdRzhRazTM/HJBJyODmsLTfEGpG5m8PaVqF/Eb2UmS7Fuuy1gVh51zCDskM0SnLRDlu/Q1aYuU+wk8R/DXx7qWvp4B1SfxVa2Nl5F9pUkbQ+TpkiqlpbJE4BPkyDexUHJFeXeJtF8O6R8TWjnhmlsvCGjjU/L08iO41q7jC/aHUnkiHkOOTVHwZr/h3w5qq+Jo/ENt4g8Q/D6OW1064triA/27pOouRA8VyIhCl9anl0ljO0HaQGBau8ubjUPi3NYeM/hnrFxpfivSNUD2lrqksd1eho+LiOVYXEUdtM4yz8qwOcYrXmuC0H6NNp1j8d5/EV5ZfafDPxA0KO10a8ZwJC2FnH2ZD92RI2ABwORkV3+s+N/FXw3t7LVfFCRXHhmGa4bUgLhbieKMMI9PknkBP7x1xvPXOc4rx22vdW8ejx74Z+KegCfxn4bsJdW07w/Ph7K4i8tmZrO6i2yohCMo2spAwAcDNcv8K9Ji8HeCPHen6dptrBp/inTdP8Qw6dcF7nUF068WNkitjICJVilWWNlKb1I3Fj1PI6Guo+Y+lPhp4qsfFcek+OT4mMnie3vm89dQcraJYsTgKHwrFYxldpJ4OK8r+O3xO8a3un2mvWnhBVh1nXhbaHrqOpa4EEMoheOE/MIShkdc8EjPWuk8H6lqPiTwFqEGvX2k6/pPhyO2LeF7612W+l2qNunuridASSsW5guCDgjHavMHu7bxp4z0uO28J32o6IJoNS8N6eLtprFYpMxQahOI2ElvascJa2ICSYJZ8KcHN4TUOY9V8Gap8L/AUs2haP4hlttFCIutOluzK2pSIkvkiZRhuG7ZA6V6pcazq8GqWkKaLb65KdNvJLKOOND5dvMAyBuojdkGWY4OFrxbwZ4kddfMPhTxJZTavd3c9nf6dqumPYeGtKWF9r20YYj7TOr5AeKRhjhsEZPtOl+HNBa3i0XW7CzhN3q2Vm8NX8cd1JMSSfODEbbUAncDISo475rCdPldhOR1Xwu8OW3inU4tYn0vT4VbSLe3nSzYE2jRyNIqSHvJLvyx6hQB0Ir5M8N6HZ2OtfEvxpe6muhp4e1+4uIpEgWfYsRZVQBfmcnGNg5PSvvTwdHfaJr11q2qrbWdmls0V/dRzAmS4hK/6RLgR7wyfJGACQE6tnn4m+G3hbx9bT65Bd3lxp8fiXU7q8Wxjgjubt0kmYpJBkN5RIP33HGelddO56OAxsaaaZxXjLxZq3jv+0n1e4Phvw6JpIr22jdm8zaQ6NKB9ySUYzGBlQcNivK/7cGoF9F8P2sltpCbikcUf76eJRuJQqOAihyB1xnFe2ePf2f7HwvrV1qmr6lf2zW8hvrxXnW7kaxvCEMzSMhyttKySThRlo1bJGBiK58MaR4bs4tK0bzbGzQNLNdA+ZJJKDiK6Y4ywhlxHJjCtFIDjHI7IROOvVU5XOI8H+Brm7dpL+xBCMpgjj/1Ugc/uy7d1l5Vs9M16THZWw0hJdxtYrdInWdv9akMcgU3J7lrSQiOZe8bdhWrY214B9k1CLDj92LCCRWYOwJa3R0O3E2N0JAyHAHJOK2rTwzqtzFZ6pHrH2byh9sWQxqI45ZQYItQff1gmDG3vYiuQ2GOOtdEUc9zlbPTEstROjm2SeO4LBY0XeY5ur23HQMD5kJ6EE4rurLQdPSe8+1N5luLZbiJ4YyrSQwnDToP71u3yzjqVPPFcN42vfFvhSSy/s+7GjaMUNo1qYGdI72I5NrdXK5ZNnLW8ygko2MnFUB8aNQSFBfaLdOhkRhfWF7aSJDcqOZY0Z1fLD5Z0I2yrwRk7gDPZRYaVOk2iCH7X9lilt/s648udJB5j20Z6Lu/1tqRwMcZrh77VLPxLfzeIIdQS/sLe3ki0+WROZ4IMh9UnQ/xxNmONjgtsGM1x/iL4t6DB4bntIlvdPtriN1ucW7eYlor7TZWxSSRikshxHOfmgjJ+8BTrLxPBq01+keoacbhponvJY28qDz4FHlWtsrhWNjZKBukIPmuGOOaAuc9YeF5baWwtgkRneWNbOBsH/TghdDKDwYrGH/TpyePNwCQwrItbrTbeKCHSp3extighnkBV5WOXEkwOD8ygXkue7LnnFe0XVxJrMDLd6dJqEdwkMP2eP8A1tzHeXAe30xXQ5EupyYnvHB/dWow2O+JqHhux1GCKG/1UambgPJdTQQFN0Eko8yVAcHGozhYLdArN9njDfdySETdzndI1Hwza+H7qaF2ZCkdxmRTn+y0cDdgj/W3MuFA6kHpWbHPbrpmp3GrKkYaaeK5ONyr52Jb11A/ugJbD349q7VdL1NppftkltdSNdF51WJkiOowJ+7JOcC209QJD2Zl69q57+zLwrGNMQG3uTby2tuy+W8pZmFhBLnq11OGvJjgbVGTgUKqmc3KySCWC4hvZdTuNk9x/oirjcsZYedcOB6QRNHGPfj2rQ07T7W80wSWFmk9zccWkcgx80oMUBIPZEVpD9ah0bw81zaXcranDeRCELHKRhp7GNiDKMYIkvbnew7+WgOO9dRa6dcNdmf7ULUyxPGJ1XEcaooN06ZLEiNAI1JIyxIAoKsjjNQ8MLZTQWmlajL9i+zqgYSNhxJiG1P+9IUedj6daxbrTrVs2r3MV7tB8kvbgtLt/dxnJ5/euDj0Fel6lFqOlwSSs8domxpbgIjbLUlFfYd3ezs1+fHG+TaOa4V4NXvZ/wC15LRUcGP7Orhg8U8qj7OnXGYItsjHGASc+lZSkTynKX2k6PaS3kNpYR3P2Ri8axllWVlkS2VQw+Xc107RgdwuamttAuTdXNxbW9yiwyqxFrMHLkzfZk2qucgvux/sqT0rS09ZdStYrHSpHtYbhVW1dwu6JYkdbWduMZWMTXjZH3imfQprV1bi1j0u1mSykTyzFk7ZIvtFuRC24YO6301HmcHjzbleAeKwbGonAeI9Rja1sU0nUbu/aadXTzo2Eyuz7Pk46buP1r034f2Hir/hK9C1/wCINxFeadH9pk0u11CItDezRyBWFw3Ij8t0HlO2FByc1kadaXk2nRT2NnBZyS3GYIGYsYXwVQAk5wibmOe59a/Rn4J+ErKbwGNY1TbcR6xDHAkMqkx/ZLdnCgJ2Ejl2z15BBFXCOpaR2Phv4ieDvFJi03xDGmlazLGN1jd4BkGSCyMRtlU/3lJzxmuG8RaR8BdX1GbSNRuLe3urOQQM0ieWnmNh1RJGAXIA4wai8Y/s/wB5f2AufhnrFtp5Vy40zV7f7fpJbPJRMrPC3HLRy+nykV8ia346+JHw116Twhc2Vld6teeZNeaXfzHU9I8rAAuobp8PDswMQSbs5JyAK2aFex0f7QXww+G3hXTNL07TWh1LVdelZLGLC70ikB86WTHzbBGpTd0wQPSvIdI1TUtft9I0LwzcGxXTrKaO5bG9WXzWKmNk/gIwCR0HWvNrm/lXVZPCvhC7fVZ7yUSXepwoR5rS/MLeNJSBFCzbQvIUMAWONoPr/wAKYdU+Ds0t14eYTpK5juULCSZZQBujZ5SAko/iiIKOOVxSByLM3iz4h6XCg1TS49WtEuI9ptHVnMhdXWNkUkkF1Uc/w5qr4W8c+Ab/AFoG9mbQfNWQxNcsyo8iB4vmYgAEJ5s2f7zjvX05ovxE+Efje7tvDnjHQI9O1W+uAlpqVpCfst7M2DhJFIeGdOjpIAVPI3JmtXxf+yFoPiKJYdK1mRUt0MccF8iTRnHDhwqI5GABncOg9DkEpHiEmr6ZPaQ3ljq8V1LNIqStHjEYcYYZHXYmV/GugW0ubLUytlp7m/EscCRvz++80xqqqfvK1xc53DgJb+gyPI/F37N/jTwAIr+10q6m+yNvS60mRHCtnPmNG5xnuQWA9xWZ4U8RePYdZj8Df2hJrfiLU7V4NEtXikhkD8wXFxP1CPDHLLKGMmNzMwGMABa1PrT4EaFF4h8fa94wiPnaVoyJoeluT5mFswfMm3Huzkgt3ryv9qz9pEaaYfhn4Av/APSLiU/bZFzLM8Kgh/s69DhsAYzz7ZrpPEnjmy8L+FLb4H/Di5XSbfRlEet6kDt2OpzMiN0dmbIcgn5squcMR8pX2ual8QvENlbaRptrpWhaNKttYCExi4kuGJ2yXFy+/wApZehztVRnnJq4tIfI2eW+E9C8aa+L6zs9NgSZmEUwkuoS6b28wDzt2POfoWznPFdP4h8R+IPDyxeEdUm0/QNMul+z3lzCIyIZsZTfhspctwN3evTPD0epfDb4k6h4PsYbeXw54vT7VbrLCC0N5Av7yEw5G6RXUqyfK5VkdT1zJ8ZdO06TwdqHij7PZT69p1sqw6kcS3MUTtyu9gEuoFzhJARcx9GXiqVQwr4e+xxngjT/ABb4D8IWepWUtvpel6mrxyXVwVMttMMCFZnB/dSSv8wfhSTya9eU/Emw8UaH4c8W3Nj9o1C6h05YpYEJuftEfmrdlQdpkjXA8xM5PWul8Cxy33gDwlBZRH7TqNh5ELlUvDLE7HKKspSK9DnJktZ2SQA7kORXN/Afw1pni/4s23ibToo7bwh4Ku20/RrVZZbm1TUDDuvJbY3LCe1ibJxDJuVT8qnGKSbOR4Rrc1dePxN0XU49P+yS60un6qIrDUmYwvfLGxC29yOrL6buldT4kPjvWPhXc+ObvTUh1nX9eEFrpSPjCFhDPtkB7hOD2FeleOr62jltBdtFBPqZuHgiZSzSzI2V3N0CnHP8X+0K1dWtU0/wN4GtEUGTTQ10+M7VZwnI+jNWFWVmehh6OqR5bqniX48f8JHe67p3wutm+y/abbH2xURfkVTJtJHAGAffmvzJ8VeGJfEXxSvrzxFFHZajYadPPeaYbgykQxpI5kVuVwT1A7Cv1d8Qa9NIvia4uhDKLW1KgOCdzXV24AOGGSQtfBngX4d3fi/9qPxD8NriRbKHxZot/BeNCpEsNtLAwLQMNxRsgckEY6ivq+EaqhVuzmzqi7JI+pf+Ceeu28X7PstjpN81xHoniaaJIwSI1jniic7M9EXfnPqT6Vyn7V/ivUPCGuJY+J9Lt9Y8JXsz2siOMTRDIbeW5yPnBGRxXyX+yl8d9Y+CMPj/AOGMWhpqum3LxmYxuYWivLbda/eIkwkjRoX3DIAbnkY+x/2hNQuvEnhP4a/tJeHHhuYVhittQtp4xc2Ply4DNJGcKzAkrnngCvP4u1rORtlMuR6n/9Xjv+EXk0S2tNRCLbmSeSNZrtxLcvdZJazvpWLNvB5iuAe3fNZVpo0mq3AiSN5rvVpvIjSaZgbiaL5vs1yQQFlwCYZu5GDmu2tPD8Wo3VmLaH+1rS6t5EtGkl2w6tZ23E1m+4fLqFs3CZ+8Acc10droenwQ2rBHljnRzBPcsLZ7yFOduX6Xdv1jJAye1fCqn2R9cpHSeCdItNThs51Rr+DXjJCiPJ9nN4bbrbyls/Z76LGUcgK6gcZOa2beHRtKF3qOvEwxXI8vz7xj+9C9Ip412tDLGOPMQ4JGcc1naHrGlalrBvfDWnSX3nwqmpzSBks9RT7scojIDx6lEQAzDKkDOcc1ymrXWl/22JfHU7a0kjiKaKWZNiLGAR5z9DgYGcZxx1rnmmtxHszajon/AAi7eJo7mC40u7Qwfa7nLu2zgQ3kJyJc5xHcBQcYU5C8/OvgfxI/w58Y6/efDjSyVsow0h1OQynTI5PnleyiBUSQhsOVQg9s4AA6nxhYLrn/ABXPhme21fQ7dB9pOnozHTgo2qJrTq9uMfM6ZK5JIGRXimm3OqSX91JLcGCGxdZlkUieawh/iuOD89m38QGSB1xisn3JsnuQeIbC913xDea/r00Or6rdSfabp4IY4Unjb5hd2ZGcuB1iOTkGtXRNKuNbSWwh8u6s74rIkEBMUd7bIeZYcn9xeIx5XOWzzkAYhudJC6pJoqslxOB9s8mykBjIPIudMkPDEjkxdc55rqfCFhFqO/VdPszLHflt1vbnal8Yus1kxx5N8n8cbfePTpT5UNUIGbY6Hqd1HaM/l3sl0+21dm8uO9CjJV24a2u4xja2Tv5znFdtpXh83UF4kjiax1Q+RLdTny4/PyB9nvrZVBVj2uUIxxkd6tWXhyE24NzcR6kt1GqIHbyheMnSMg4+z36Y4L/eOeK9e8HpZQvHrM0huraD91JqE6ZMQPym21S3ALdD/rBkYwaqCHyHl9toV74evnt2f+yJ44jazS3X+kJHggRwaiqYFxbNwIrhRlcjPemwaW+lzzR2VrPF/ZkwM9vHNvu9KlAyZoJQf9Ks3zkJljjHTFeleKW8N+Hp4rDxDMdOW3kdrNA/2m6ijlBbYEA/0rT3H3QdrISo9x5f4o1e6tbdb7TrAeHI0mUw3Nw53QLggfZMDKoevltvx611ezbCSR7l4fhtdItlOr3tpbWesgs5YCXTNQUD591ofmtpwoJLKQxx3zivMLn4pm78UXU3hnRhqNmtq1s8t8MjfGcJAFKl50A+aMuC4IA3gcV4z4fuL3Wbq4sfCcU2uX85maWe4OId4Q5kGcKu1eSTjgVj2cPiWbX1udG1h5tfgIjQ2TZt45oeZYBM3ySTlM4VM8d6qFNrcz5dD6Y1H4IaJc+ILDVfE+njR7TVreOVbS0IhUmX5UMuwbiVbO4AgEdh1rN0nwXoXh2/kt9SskuGsw0c0SKUCgEpLgqd3BwRkng/jXpl18b9G8bWGmW/jCxGl+I4F2pcKSLO9h6OscrDCSA5zG+DnOM028029i1i6uru3klmvFeOWFchpJraLdcIpI4NzbYljJHJXAzW6RlGMupyXibQ9YWRNRurmF5DcJp+oTFQWhvNvmWVwADwkq4jJ9ad4d8Mao0tkmn3otr+6JNpyVa2vVPMDHONsoBwT610s9pbW0E0GoBbjyLeOHUTG+4XWkTHFndocctaucOe2O1X10+GIahp+tBhdJDHHNLEcb4sgx3sZ9EGAxHStoHSot7CPpLXGnommMgSffdWcLtktGVYXlm7DA+XGQMAk9q5y20S6fTmtIo1uEtraORSSSZ9KlP7uRR/z0tzw3f2rs7SzvjemZBHBAJIpZiwwsGojLRTEZ+SG6Dcnk54rVka4hkjutKijtbmKWV7ZJCFNvM5/f2cqnGEZPmHofWlNdRODOBGn+X9psdRvft8VnAi3UsWV+2ae5DLL7vFjae+BWXq+kXSahd29rdeXeI8H2u5ibEpQn/QtRhBz88YxG47gnIreTxX8NNKaLU7nV4rS0gnbyEKlvLnP+tsXHfzPmKZwMV5Nrvx/wBJ07W7G38CaVE5szNNpt5fMIxNb3BPnWkwfadqEkpt3Hj7tY3b0RCPoPVNAinhl1e/aKyli2W2qRbtqC4AGy8hC9N3GcA1xfi/VvCfhGRbjxprMNrqmmzRmVEX7SJNy4W5jCgExzrtSdBxuwwxXz/DpPxZ+IVwtz4as7y6sPmSNgzRRm3PRGmuBGXC9mCfSuq0D4HW2hwwWfxA8UxafJcbhH5Y8y8WIsWaMXMvUdBxHxisoYOpUfuo6adVQ1ZxHhzxHD4I8Z6j46uZ7u/ufEDvPbR3srW09ndkDzZbmKMeXM/BVTgDbjjJJOLf6r8TmutY8TaNHFomh+JXVdW+zw+VbRMzAJesmcsSSDIMcntXseufFv4I/DBp9JsdPttQvYxxd30qzyMw5LADc5OePuivlH4sftU3/jjS5PCen2ttbW8wDFS32eJjnKEruLOO+0gV9LguDcTWXuwuZ4jOKK0bPTD8PfiLDrLz67s1S6JVTqNxe3cc10UBjFwqwShYz5YKx/xovKlSxzpP8PtRgtESz8M2NzBJIqHF5eiPYg3IFQsyqgLbio4L5YgnBrhvhN4Q0Xxr4m1/T/FF5qV1HZ+DLfXokjvfKE168yxyMpIICqrYwMkAD1r6g1X9nnwhD8edP+Ful6xrdjoksULlEvCG3Pb+YTnb3IryMflM8O7TVjGhiqdV+6ebQ/CfVhp0kbaZaL5gJUC/u1Mcr8GdWILedtygkzuCMVBANY138IfEel20d7bIts1urNGIrqSTEi/6mRVkjdA9vk+SdvyFiVAPNffEX7DHwshtpIv+Ej8RAucgm/BK/TMdZv8Aww94UiGyw+IPiSBCRlTcI+QOwyvFeWtDfmR8P/8ACtPEUumw7BPphRAI44rnP7g/fiLNEDtkbLyYOXYksTWWvwv8dz6m1zpU98kvlzieQ3qhnFwoilKkoCrvEfLVlIKJkJtJJP1t41/Y9PhjRZ9WtPip4jmzIqKjNEQFc4xk46V5jqXwc0bRtSsdJ174w6jZTX0cxgSZrcGSWJo1VAd+N2GJweT1A4q3UZvRoTqfAjymLwn8QHgNnqF5qNnaIyTNF5sEpBRRFEqkImI4olWNFBwqliPmJasvU9C8Z2moxR6ddXMzlElWeTyiFmQjy12MGTy4+qLjGQC2SK+iNc+CPinRJjY2XxN1Qy+XNcLG9pHM5SOdITna/K/NkEVBf/Cv4u6Pp2r6vH46fUF0o3YjjfScFvs6Myhj5nGSOT2qJVNCKlOUfiR4PFpXj7S7ae90G4ktIo4kgtjhG2RQEva7iQdzRyM8zseXfBYkcVZg0j4j3SDS55VuNNlgt4vKkhifNtbxFLaNywwdhZ5HOMs5BGK+mfDv7PHxt8TeDdA8Sj4j2Vp/bFva3f2Z9Pcqr3Mau0f3xnAYqOma57x14W+N/wAHrPRBD4k0PWv7V1X+z2nNlKyQllJ+dVcnI6Y9cc1xtNsmMk3Y4LWPiv43tPh7B8DkzcpdQS241O9td84fbhVgWNwECH7jsSVPPOMVwsGsfGjQ7K38b6zIk+s6dZG01iN9PiVX0uOYSI7ybm82Xzf3kjABimR6Y+lLXwh8b4JTcvrfh1zKjPubTbriNZVjbAJyud3rWwuhfFe9vp2W70C7dX1NPKktbry5HsokWRADwQ4fBBOPfmqUZHY+WK1PmWbVvjPelpotRaO7mEjmWGzVlMsp3SuCGAIYYEZ4wo5yea7PwZ4n+LGsaHP47ZbO50YSyWE17bRuk1lPBH5UXkRFyJCo+YNnHmc4x8tc38M7n4k+LtTT9my1ubPS9N1NpJU1lA/nLZFizW0OXH7yMgqoJ+6a+6PEeh6V4J8Jad4Q8LwLZaTp+uWNnHBjIMax/OT0+ZurHvW8IWVzllVseGXngz4OR6Fpdh4hTVrZdJhkgW71aAztsL4cybBtJkPzNxgntWJdfAb9njxXcyL4Y/s27nReDLLJB8/U4D7QT3r6p+OXiLVbD4ufB7w3bajHaWHiW/1FLy2lTeLuOC28xABggYbnk14n+1PNplhL4X8L6R4d08jxLcyeZckrHNEFYZWJVC7j+IxXFi4S3OrD5g1oeF6r+w54FvtNt57HzdOkjdZEmimE23aSwUI2eCTzyS3Vietefz/sV+NLFli8MeMJYbeMlxG7SIS56vnPDds9hwMDivtu4+EfhKX4vWHw5086tpjz6K2pG/tb5UiiEUgiIETqSRz1/Ss3XtKl8IN4r0jwn8RLnV9f8K2sN3PZ6hCJcLcDdEGKlcArzmuK8up6VHNYSly9T4kn+Ef7UXheKS30bVv7Ss4AojjklikBEedoVSvABJPXk9c1xtz4h/aQ8PWTW3iDw9BeW8EeJCMbigx5jZH3jJ8ocHLMFAzjIP2T4W+MHxXv7KG+s9K0XxS5DeYbKYRFXRclTuJwcetb+lfFnUdatbeXXvhdqVu0vmMyQmObaFON5A55I+U45GDmsPrLR70MBzrm5T8+h8Z7uy/0bxP4UuImGOjsDM7nlmwflZhjJ7LhVAxzePxu8BtC7tZ3dhNC4kkAbOChEYkRSMZQN5UI7bnlOWAr7YufHn7PviHXRa+JZ4tGuWz5lvqEAWWPjqcZ49KsXfwd+BnxBtpF0S70u8DfLEIp4opJOBkhm9ug6g896641W1seTio4eLtPQ+d9C8afDu9Z7/TtbECw7I2Vkby1WBAIWCH7yxfdVRgTSje/YDpX1nQtZhkurHUbXYsapDC85DkMM4L44fHzTvnplRXV6t+xJ4Lvz5aPPZySjcJLWRJljC42gbRj5Wyw/D0ryjxD+xJpvhO1ubu38aPp9rK26GG5g3TTMxyUiRHLEsfat4y0InldNrm6GrrqeIdMs4NcZBqJvblIbJVIMl3PcqY22RDCgzR4XnCwxLk/MxNa2g+Fr/xnYw22rG2j0rSzMJ8M0iz3WSZ3jfgyQphUDY/eECKNURWJ8D0fQPib4cgvLCQXcrymSNpJmBeOEnBEJyDF5gULMMbivAK5r0Sw+LXxK0t47V7K2uoHAjhRYjbLbFBjMQywyg4jHRcsTuPNWnc8GtTSbUDW1Xwhr0OsW9jcWU9tDBk2qLII3LSAlcudyqzqmGJyttGSyguamvbDWLKC10vR5GXT0hiMKwbVBgkJS2kWNwSjSfNDbqxJVd91IC2KypPjZ4hR4LO80iG6RXLTK8xZPJXnDk4JXd89xjl0XaMUyb4oaLqV2J9R0y7EjozyeUUHmS3Jy7sQSBKQqqG+7DbHYodmJG0Wcrpz7C20XimOKW6Ewl2EKiQgkbf9UhJY9Pl2RKRliGlb7wrkpjq1pc3BlnaPaTJLM6/aFi+x8yYGRvS28zP/AE2mZVGNtd3f+OfBeqxLDbyXVjIpKyHZsdfMHEjKucvLgpbAf6tFBbrWZZS6Ney/aNG1WFEijRfmkBih+zK0oLZG547QAz3BAw84QDoao6aMJWuznLW8u9PmE80LWdzp8kryQMRJGL63j85GfH3k0yEtNMwYeZcuB/CBV23uri3tkukX7ertCkVvPjzWebEkUZJH3nkIkmPcEg8cVsxeHLq7nS20tHSKBYAIbrImMN0TPbWs0n3TLfOGvbsY+WDYDya57WtNvNQH265SZ1QSSefEjKwWRirTAAH57lzsgHZGBqZG72Hwx/aFhtrq6ju5L2WcOrr/AMfMDTBp5MptI/tG7WOMDqttC2MA10s/mXyzapaodSW+Dwq8eIJLoSTeXJJ8oGGvpl+Un7kCEDAIrlLLR7/T7mM3UX2Zma5e4bqIlgjEMqxH0t0YWdvj708jEVu3N+9vPJfXyS29yhkwLZT5UG3EMpiA+8tsoW1i9Zd7D0oTOVQe5fEFurrHI2ILNm8ySAbJJJMeXMwI+6IlYxQgfxsHycVGsVjMZdUFvFl5JSsaQqZEkEYjljiYDOI0YWcfP+sZ3OTgjUtXt7HT2t7nFn5riU+YP9UIkZt2f4hDGWkfp+92DrUsF1cWE1peaXst57RpjEXX/VFYuHx0Jtoi9xL6zSIODWjVhLU5+XS7byyLbT0t7lZHgzENkZuNw+0yqB/CkjeRGB/dYknjH0vovgzw7ovgO3PiC0XU9VtRc2mj2gbyJZZphunkFwS3lxR5EckpBCojEDJFeReFLxptQtL66he4mtWghtLGNCxJCb4o5ewbazSTOcKHbrkU3xL4j1LxBd30jTQvLdOLZ7hWZbKPTLZi1zb28hwBbwkB9QuDhZDiOPJNCWgHzY2jHfKdee2/0baJf9FLxXUkyecTHsKbUaLLfMCQFOcFhizb2ukXNnHdaLo7GMlQz2V0bUqH+6CpyTnptYkegAr3m3FnOY/s0gOlRmSOEXf7qW6eX99JLKrqPKEiAM+f9VagKfmOK4zV7CwDSKkEInuThBbjy5AJud5XnEsuc2y9kwTVQJkjlrLV/wCw76K807UtV0bUbdgIpZQkzouw7VLjDgLuI2klPar+lePfEVt4ruPFdjrNpc6xe2rWUs13CrMLaQY2Rk7tgHOAvTJrUtZGeWwS0vmluWQeZuCyeeAWO5C2AUB3jcSMpC78DANay0y3kvIp761tbmJkZgBD5atCcuk27naDErStkZVSndsC2QQ6vqPxHbwneeCdIsNLtNB1SZZ5zaTYkkkByX3OWDFwTuVlZT/dr0y18X64kGs6fZeHbjwVoniO+iudRv8ARp2/tKKOCMRrFYkMCikBsn5sbjjHGPO7vSvCGpxhX0i4sYojkmOUdwWDAEA4CAux7KPU1fks4NISVF12+09LWASIZA0iwhY1nwcDhhE6lxng/L96kmB1vw88a+BrDxxfLqsb6No+kTo/h661d5tQewiVQHiS3XjfK4Mkj7tzE/MTXuVp8dvhfNb6xfWSW+y4d47y7NmkTTTS8Itpblc5baSzu+Bhc56V8oweKdTsrp7tJLbUTvVRNJblSycqzBTzhW+VjzhuK6O81AX9vJPdaJazxQFY3EcqrLHK5ON4YKQGH3cexNY1Kd9UB+hvg3wnrHxI0u31DxLqzQ6SWMwV5VnuJFkI+VcFY0UYA+WMH06Zr6M8OfD/AMN+DY2TQ9O+zyStumkLl5ZD23SNlvwzj2r8P5pZNAkij0+bVtAcfdKzlgxJAAYdcZOV4HFdV4e+MHxL0qX7Unju8lMSlhFKplMijn5fnBz7VdOKW5ySvex+sfxt8G3GveGV1rQ7dH1bSCzxwsu8XFs6lbi0YDb8ksZOR6/WvgGXVNKsrn7Ch2w28aPpdxMd+7TrhGhRGxgFoyDZ3AxkDy5R059d+DXiv4/fGW6trg6tHBoNhdwNdycLK4ikWQxAq7EbgMEkYxkdsVhfHT4XjwR4sN5Gkf8AYWt3Tf2fNKRHb2F9IHM0E3ZYbpflJyAGCt2NdsV1Kjp1Od8LW9mcR29sTbtasbcSMWuJobZg89qSpBW4gA8yAnG4Ajmu6GpqIYVs3W8uZZ47tXUlLcteRsIpjGcr5F2AYrlOkcu18CvIfDtvPPC0yJLDd7ts+1yZ18jkTogBYXFt95hj95EWx0rtpNcbRoni1nTVF/PdXEMVlGQo+2XMW6SFTztsNQixPHL92CRH3ng07GqZsXl1pv2G5gtFltraWHbvjkMM6QrlfLkPB8+F8pC+MlMk5FfGt98O9V0Brp7LUFMUZaddx+0M8rtuZmZic7flT/aY8YCkV6t4h1a5urxrW+DXdyh3SyRyBIridhhDzyxVRtj/ALy5foawrzUonna3Ty4o2UszRKW2qqbDIF6gIxMcQ6vK+7oKRozxK8/ti1ZbbUocyRBhIIZZIlQN8j/OGbKruCggfMScD5abanT47m1udUKzooHmTLCk6hk6ktIgbavpyPevQXuLd0v9Me2Nm6W75lc7/IZEKBFP8QtVJAb+O5IwO1TWVhGsqxW9k7WSpFaG3OJPnUDyLV8BSHYYMxxxk0GfMjk7e88PwXX2rS7+W2aWKXyz50qqFuF8t8Md+HcfJvKEhTt4HFdTF4r8U2t9If7blaZ55JooUSKaVZXg+zxv5pKsfJiysQJKpkkDPNO02y0/UZBPNbGGzz5j3ESjzpY1mw4hXBBa5m+SEf3QWPApLr4f2SWct1DI0FxZxDz3YAjMB/f4bI6ZCrjO98gdM07MOZHT3Pxb1i2tRod7ZWV9Zu0cV1DbrLAXsEO57TzJGYDziP3r8kgkAiuih+KXh69s4tT8R6fNbv5c881zbukipJdJsupY+4ZLci1hXbkYLjrXh+qaZeSS2VjZwXCvPshnigAaKG7lP7qJmc8kr8z5wFGSTWFHcalqcLm502K5DkTxxrlSB5hhVmxgZbBaPAyygkClKHYmx9n2HxH8ASaN9vXyomu5FKkAIsMwjCQBdy/NHa220DpuYseDXU2up+HbmP8AtK0s0uA0K4iiYYlVW2WsOznm5nzI5xwqjPrXwTO1jMFkhglXEYcRSYliRQxQRxodnGVK5BIyMZrcsp4bFxcaXqzaXfjYwkKSR+Uy7gflG/BVTxzx2p8paR9j+LJY2+w6AJTqD3jyx3AI3C6CXG24LHrtvtQIhj9IoCTxiubmttPiuTps+tnUZEgmcuiY82FWP224HpJPLvjT0UDivCrTxP4vikSbT7nY9vHBFBK7rN5iRRPGpAUh12ebJIuVzvbceRXUaZ411TRNUQz6fDPmaIgxZD+VbgCOIiQIFQOC5OfmJ7Vk6bM3Tdz1q78PWNpaXdzclrdCsnnGMA7EixcX+zjqV8uzj7ZLdRxXmet+GZrbULmeeL7Rd3Ej/aFVQ22cTRSXWwnu0vk2y9tkTDvXbWfxWtLG1EWqeHZZvKZQrrPEyMsOJsS8/L5szGRuv3R1qv8AD7xxoHjL7RczldJk024ga3gkuUea6jjDlG45LTXczy46kJ+NYOm7hytGvoHhux13XtI8IWyi5vtXmFg8m3aI0H724lXHsu0E9ia/TiHT7G002HT9PXEFpGI0TAG2NAAu3GOgA475+tfLP7PvgW0sfFGqeJCjrPpiizhhn/5ZtIN8jbsdTzkgVz/xt/aUsdDgu/CXw+uI5p4llS51QviK2yMbYx/FJ2ByAMZNbQVtyXIl+Pnx/j8P29x8OPAeoRJrtsVOoXeTtsEPRVcc+cRwMdOcmvziuvEl14g1+XTvCbzzeeGe5umbNzcyohbcZHz8wxkDgnGBzyOR0OyvdcvpIoxKtjOfNnups+ZP5hP76cn5gCw2hiuS2OAOT7nZ+GNJ0bTJPDsOnzJb3aFcoNtzLcoDMAhOCtxGE8yPs6AgZJqmQYlgNJ8MaPamyZGme1XzrkRmSExXRPMisSfsk7/K8eC8EgDlumPVfD7WhjuLt7aKCGEJBPHezecodQP9GmO0+ZD0MNyMnoD0rzYxPBKdasVMk0cRvFe2QzR3UQXZNcQRAZkhcnbfQAbo3/eDhTXQeDp9MbTd9vEwsrNTJcxRq1y1hFKeFYBSbixbPysmSmeelIDsrSK0OtXd9NPc6bbGSMTXMwDPbzKoaK3vlQHcuSPIvY/mC4WTK5U/TvhX49HSmks/ilbPbLZMsL38YaWW2LKCguY4yfMjYHK3EfynIDKDzXhel2VlDqGmS2jO0IgMlqY5EuA9iRiZov4b+xxnzIlP2iLn5Dtrynx74wh8NJpL6GssV8/mPpEVpILiSGHOCI2YBbrSpMEtGcTwnO5QFzQK5+teg61p+q6TDLpNxHNaTYYSocLIpHBjPO4H3x9K+PP2nPHCWHiDTPDfgeOzg8Ywmf7TqcYSO4sLOaJkkzLtJBkUkk9R2wcZ8G+Dvi7xV8M/AWpeK7m6OseIPFlwX07T0RlsLVmIPnQRsdyRA8LnhsjBxzXiXjPV4XW4tVuv7W1PUrozajcR7jLPK4x5IdsDykPL4yOOcAYoNoRZX1LU4dfv4/BvgiAJbNI5jV8o13N0e5nYklARzGnRcY7mvbNBOn+HrZn0WdYvs0Kw3Ut2paSCQAhorqNcb7WTtLGPkPNeb+GdEg0G+uU1Oxd9dlzPdqvzv5bjrEFz5tv7rgqc5FbdzPaXF3Z38N29hfWKubO5JD3CwkfMrxqG+3Wf99E/eJ120GyR0fxC8O2vjLwhf2FqZLTV/DTQ30Cbi09qShRbZp0/4+bSYbfJulwyFQJF65teMdbtvGP7OcvixCktzM6fbXgUMJLlW2MLiJvl8zjidMFu4rq9FsbyKxtrzTrN7Kb5J7OKyZbmNlGBLJpkhwJrd+slk+JQeVxXzl4rlXRI9Z8H2sYl8L+MLgXFmbMmJYLsNu8so4EkLqQVaKRAQQeaC4o9sv7m50f4JeHLPRLRjrWv29voljCZFLNcXjgrI5CqkgjH8bbZIyeGK8Vu/B3W9M/4W34J+HPhe1il8N+DnvLN9Wid/tF5fxRHzSRJtZWJyrgmUNjcGA4rwSTxDq/izxLpWmaNO9rZ6Bpn2b7WqGUQzOm2eZo14eVF+RMFWyQQCQAfqT4XeBk8G+JPAs0MUlmJby6to7aVlkeFFtBsVnwu6R8bpWxnkinGaRFWGmhf+LPijRfB9t4cj1ZWkkuLq4S3jQ5j82RjjnGePbFexeM7i0ttEezvGYf2fpttkjr++uEAAJzyNgH518wftN2ratbeAtTLCF7bxQlu8arkHe5yO2MV9NfEqIXUvjeJyCLCHTxGg/hWWfqT7E8VhWd3dGNJSUtTzK40mS40PV9OvY/Ku21u2tgzcmSGINOv5765fwz4FntfjRF8Z9PAjS30vUNMMfB824bhSAQeFDEn8K7a9vW1DWvC1rAxuUuNblMzjt9lthDg+vK1s/CrVG1OHWop7by5fCmuXCHPzBo58Ddjjg9K5KWNq0p3getUpRkk2fmf9mPwM/a58baHfP5On+JbbUtP3kBhOms2n2i3OD8oC3KgbtuR0z3r6q/ZN8X6TqfhHWfgf8Q54Us4IoLm3jfJiAlGWhVd3VXXhVx75rzX/goh8NtSvrnwR8WdKIVrlJvD05QbcTqWurF254PDoDnngV4L8NGfW/GfgXxXYafcSfbr+KW6BgkdYpVUJKgdMg7WBBzX0+aTVbBxqrfqeRGym0f/1i9ttVvLD7PHYy6VYkM93L4gcwStcRn5J1iQBhdxEhTIAok5bC9+W1Wa4128nvYvtfjLUowjyyzDyrKMkhRIVQCKQ+rMwY46VL4h1ywtkN8k0mu3DXssUl7fyn7PBdKfkRlb5sOCxBLYyOlWrO+v9eeKPXrx7aC02+ZDb/6PHYz5HlSzRxhfMiY/xNwPWviXNLc+sNbQba31G6Fx4h1G8vprO3aWOCwVXSOH7sipIzBFVcEOqIzhec11ca2GorFo82l2MGjMplFrp2x2uoQAVlt7mVQZJU7xlVPbPFZdnYWun6ebBFa3NsxudSgiH76wkZif7QtAP9bA45lC5HJo0e9sp7aext1S4SWQz+XHLhGG47buxbs2PmKDuSK4692tAOutz9i1Ky8VeBbyHTNflAt7W/YNb2GomM8Wl5nK21yQdqqw2ScbieK4bUfBWma22o654MtpfDGr6Yzz6po86E6lo1z/AMtLizgUDz7CcY+0R4+UfMpwa7S10NtXu7iK41CK+j1MCAXlwwW01EY5tr1D8sUw6LIcHpiuz8J+D7S6luLu8uLg3GiqsVrqmSdS03Zw0N05/wBdbjPytjlTgk4rl53sB8ipDY4FrHo3nvARcy6TassscTj5mv8AR5TtLgD5jDjcGyuO9exeFbOy8SNLLZf6Xc6/HI9vLCBDoniNowMKsiDNjq8eNoDYy3X3q+PLP4eQ38i6bdJe3hkzPbWjAWu//n4tpgP3LnuF71xNx4hmnjurQXltZ2d2qi5tLXMRluEBEcrKpCGRl++wGXwCa6I6otM9QnvfCOk6k0+q3dxq1y4+y3ELoJbuZIsh7PVEQBTcRHG24iKtzVPTvFcJmk1GLUp/DXyNChYi41Se36mCWVv3cif3Q6hhx83FeN3ynU7h0Z00awmV3ecykSNsIJCYwxxnPHvVbw+ulLdG9igjnmtDjzb4ljEx4jkeIHHlv03tkKTkiumlTuUlfY9JbW5RbH/hGbBbOwvm8v8AtTVZA0gbqBHJIPlCkfdVZMHGAetYlxo2n3Cy6u13c+IZndUSS8uHt7eW8TrDJFMPOY4z5ZcKjgHgcU9Uu724ngvQmoXF/EkM9tdvuhdmw32diMLETjdbzKADt296u2thBAky6hei5dsWyz3XzG42f8uV8oI2yxdEc/eAyK60S0yn/Ydhq9rDZTQNq2n3dwIzbtus4S7cNarHEV8i5zzCX3KxweldZZaRYXM8LTSNf215i1tXnQWkk9wnymyuEB/0bUosAxScrLtGDzitnwt4fhv4Z9Se6eEMrW7R3P7lblNpC295/dG7Hk3GPl45xXVad4bF/cST30u28ggS0caioy6KNy2mpDoy7TmC7XbgFecigh6Fuz8KaClpe6zrqLeaffL9iuZdQjMUTSgbfs2s2gUm1uR0W7T5cYYiu+0nTW0m3k0W/lvZbKxSFpbiUi41TSNoJsppRGB9rtYieLiIgiL5GXvUekWSW+oXJTc2pW0SwXLuomvIbdh/qrlDxeWoH3Xxu28Z4rE1/wAd+EPhxpnk+I7+Kwn0seZZ2ltNukhjQku1lOMkxMfvQNkZ45HFMuFOUtkdleRaXHa6dqME9rpzXTvNpodlNtFfMpN7YeYCVe1uEBeHbj5iQRmvO9W+Ivw48MRWOn6bq0d5qDs502NnaQPnJm06fC+YiPztLJjpXxFf+Jbr45fECHQvDUcfh2y1BYlv7xWYafO0TF/tIgb5IZQF5RCATX1jYfs7/CnwjFFdaz4ra9nnKthpVDTNnBISIhunT5q6MPSlUfJFXY69KdNXmrI4TUvjvPeW/wBk8P6ENPgZFhtjqQaOR7KckzWE8So0kjwMMwyBRgcbKkg+Fvxn+K6y3zJf6nFeBYmF5ImmQNDGfkkEamScyqvDOFTf6LXoN/8AHr9nf4TCez8FadYSS8mVvKLTNMu7BEceCCM8ksc182eNP20vHnil5YPDcMdpEpzG8inzjnrsgTbj6EGvoKPC2NqNc0Gl5nkV83pQV73PqWz/AGYPC+nTxy/EHxbAk6qHkhs4ilztThS8spmn+UcAgKe+e1YOvfF39mn4O6+mn+Hc6nrAEiGRQb66diSTmRtxyT2Mi47qOg+QvDvwv/aY+OFyt5b2+qGylYb5b5/sdqV74TC54PQDPvX174A/4J1+FrEJrPxN8Ts1kcO9raAWttGMZHmSuzFvcggmvosNwpRo+9iJc3kjwa3EU5O1NWPBfFv7aPinxHu0bwp4Xl051wot7mV1uZT3P2a2Vj+GRVLQfgR+1t8bLhrm50xvC/hm6UNKbpjp0L5/jCqXuW6cglM/Q1963nxe/Y+/Zrh/srwotld6najG3TYhc3DP0bdcfM2SRzljXyd8Rf8AgpX4nPnw+AfDFto6N8y3mpu13PknA8tflVR7YNfQYXLny3w1JJd2YVMZOe7PZfAP/BOT4a6Jaf8ACQfFzxbcazHENhW1EOj2iDriSWTfO644zv5PXHQfLX7Vs37ONjqWi+EfgkbRrTS4Zmnk0pBcAzbiuJLmRWYnuSMivPbHwl+07+1fePqM0eo+JreSQBpLl2g01FyBuRHwnHT5Rnjrmve/hD+xlp2k/FtvAnxZ1P8AtXT7IRyvY2gMEMkjYbDtuZmUYxgHBrejmlHA1HWxFX3l0RlSwVSu9jk/hR4Q0jxRqutnWSIW0j4b2t5bSW8vlXUdxDeIQRKhK4kUfvE53AAcYyf0F1pkm/a60UxDdJJb27FiAN3+iucjrXn/AMLvD2jaR8NPinYafbQ2sCRXdrGiRL8kCIirGp6hRgHGeuT3r0fWIlH7XHhl7QEZtYFPH3QLN8fnX5RxDmaxVWU49WfTYKlKkuU+4boQxxL5pwzHGPfrWd5QRd7kbSpYFWDbivVR0yen1riPi541k8EeFJNa07TJNc1PcI7axRtn2iRyBtY4OFAyT9K+Qfhh8W/jpL4w1DTfiL4fhsNAudy2l5Mv+quR/qFAyQVVjjkd818TVxCU7HpU4ykfU3xdlhg8FzM0yRMJImKygb8A8cHjP16V+c158PPhf4r1XxD4k8R2E2oPeuzTyalP5iNAVDSGJYRGIym3aCOufwP1t8RvB/jbxZ4U1bTr3WEa9eNJpEVP3cjKcsoXPAHbFfLGuWemXfwz0/w5qE8ehadPbzWl3eSuIzChmSVxt4ZiVTaMHv8AhXZCLaue5gJunqez6N4dHhrw7DonhDQtSewSK8UGWRJ5kX7QsoC+aCxVVUDOed3bHOp4iu5YvCepzpoWtO+oW95dNIllajyfOjYbWPG4DPJGDjtXt/hzUvCyWdmXu7c2ctkZocsAwifBRmJPBcAce1Yvj3VdKh+H/iOS0mRjHps0qxiQbTuXAUHPvXPUuty8bVUuhwvwv8O/2l4P8GDWPkb+zLWDy7OSWVlKxKPOZpGUxkheicZOMkZz5/4413wJpmveEtM+JFpNBo0sLardS2cbFPP3lIDKu9iCwAJbPJ7V9A+B9LS+8NeFkuL37J9k0e1VVVhhi0eWyc9uce9eS/E3w34cXXtQ0iOY7rG0skAHzl0ILA56YHpWcG7nkTWjsdr/AMJN+zZqWlXU1p4stllSFt0rbwIkZg4BRhzgjJxn6V4roV5FqtlqviTTkvdWe2u9TurJ7LTW2S2l+EjSU79uWZ0GU7A5ya+XPiR8QJvgv4s8La9pWgweKY5b2YPZyRhS5WImPBwRlWweQa9cuP8AgpzbadosV3q3wyvbeZI5PLMV35cOYkD/AHPLIHJA6YHWvrMFw5jK0PaU6ba+R85VzqMJ8kmZnwG8IWfi/wAV3GhapBdad4jtHFxZ6hFF5MsE8eciMg4HTDjvX1ncXmveK/Cst34g0l9H1az1pUkt9/mgy245lV9qZjdfm3bcj0PWvnH9km+l8U/GrV9duEKW14YryGFjuMRvIhNIu7Azy2OnavrPUrKxhvp4bj5o59flABP3cQKpA+u6vDzCnKkuVrU9rD1VUV0RfGFJLv47/BW1h+1pi61p828Ya2TbacfaXOSm4fdIxk8V85/tZwvP4k+GyINMa5inZwLmUi6y0gUm2UenUuc/Sv0RlRGSKZgPMIxn/dOSfx6fSviv9pHS/C7aJ4Z8Q3WlxvqtreJBbXUq7pIRJIoPlnjA56V41Ks57m8Fbc9nijuIv2qGnkFm4tvCQaWZWDXu5rrATAAxFxzxXjPiu+87xb8emGpxSXsFrpkb2tvBuvoE8rCl34Dq4+ZRxtXgmvqOH4e+GD8SpPivbqya5caaujyOGxG1mJfOwR/ezxmvnb4zeCtQ8F+C/i949v8AVbe7g8UJBLbwvEE+zKv7to3lByysx3DpjpW8qVrXLwVP/aYRfU+ZvhnF5/gPOk3ek3K3SS2sc1vA0Ecs/PyTrywmBIBbOD04ryGz8G/F3QfiXpcWg+MBdeIlkRb60bzFtYI0APku7FlCkHaEC5xzurofhL4h07w94Fh0zW7uzMl0+0T2lwojbzWTYJFx/Bzkjk8CvsP4hXOiLcPrWgiKXTRFezXsgYM01zCIo7GMY6mTkKMZCrk9a8mvDV2P0+WZPDNQcT5J8H+B/DnxAuPEGreLNGVtVTUr6zk/eyl0MYX93DNGVG3dkruj4Bxz1r1nUv2QvgzrGirqd/d6zpF1FaRygi/S4ETeWAX8hl6t06g15r4Y8OXer6Pr9n4a1u70+5k1jUGlvbECN3kkALpgk/KrZU+teKeE/B3xZ+H3xVsX0u5PiePT57Rru1W5Mjy21yX3h4yTgoFLNxx1xzU4epPoeHVy+Feq6k3axrfCTwZZW58SrZ6nqgu9J1BLO2uPt0kUqREqcMvzJn5t3C1D8X9H+NngPwrrnxlsvic2qT2k1tZrbOB5kaSyqoVuCWUbucAZr1H4Z6QbXTfiBdMBJt8V3jQSONomht2iRSoP3lypAI44xXkn7RPjfV9S+C1/oE9paWy3d7ZyI9vH5MmFlRtrf3ulfScLSjWx0aVRXVzuz3DcmBbhukeHWn7V3xM0u5k/tK9g1WJwrPiIEJnII+YFsE9PmwOwFdrpH7UsNw32vxF4as5No+7EJBKWY4yp+YA49u9fPPhz4exa7Y3Wp3t0U8tZZJY1Qj5UVnABzzyMCvfv2KPhb4a+JHxgvPD/AI60/wDtDTptKmmiikJwZBjaRgjpjrX9eZ14dZXh8u+tOn0P5ko8QYh4h049zr9P+MXw2vEa71/SdRsLZpCyRkPcKM4z8rRqqg+ua6uHx/8As9awqmLWPs0bnaIpYV2sx6BthDDAB78V9f65+wz8FNZZJLcajozKMbLC7YKuPVW3AivJ9a/4J0eHbp3bw342voFAJC3kCynI9SpSvw/EYDKaj92Vn6P/ACPvaGPxnKjyceHfhrqflx6VrdrmQfwSMrk+oZW3D8QT71Wu/hFoF1BJG127IixYkgljdv3TbkXYUG5Mk5XIzn5ia57xP/wT2+MVgJLjwhqdnquxsqQ5tpmA6/KXJFcbZfsyftK+FzJc6louoFEBObWXzycfQ5FedPhbBz+CsdCzbER+OJ28/wAMo4kmuL3Vrqa2lYECeE4dWI835o5FZTJ9xm5PlBUGAMnCsdC8aW16Lqw1GJDBICkkVzKqls7Q5hYEZRPljG7CYB5xXm/iC7+NvglpIDp+o20EWFVbuF2xuHryOtZsP7RnxD0hLOHVY7aUwsM+bDtDEf3uK5qPANWq70JpjfEUV8aPoS0f4v6dcRXVkc2cKKIm+SdY/IO2D92cM628TOyrnLzlZScgLUf/AAkesW8cT3+gra29tGsiIn7hV8o7YTtkX5jDHlhz88pLnBOB57on7WiC4gt9c8MW8ptm/wBZA5j2lvukAc5RsHIPPtXVT/G7wn4hjt9YvfD2qx2k2HEyqXhbd0bcUPBPXNPGcB4+hHmlC6+X+ZtQz6hV0ibml/FTRtRuF83w3eyTRKF8sNBOgJbdCD86Zi3gTSnuVCnivTPDS3Xim2t/+EV0+W3tbu/miu9Q1RNsKIv72O2so4y8t/czSZuLiOFQgdUjeRAuT5nqPgsfFvw68nwi0m5+36gyo01xZtHbrC5xMglIAPrkVn3nhD9pbwxJi2S6eOK2itd9qQhEMb7xbxlSGjgHR449okHD5r5CpCUHaZ68cOp6xPqzT9ES207U9JtJ1NjHcvDcIZz5l1O53O+rTQjMlwTny9OtG8tB8srVxeteF78XX2XUC2naff3FuIoxEjXV1c2q74RLbhhGzxD5obKI/ZrZf3t27EBa8em+KHxu0dw+o6Hb2r/dg8ixMUVvDj/VQBMiIerIA7fxMax5Pi/fXAg/4SvQkjUM8LHzGhjkUHeI5yMFbVj/AKyFNpuDgyMawVSPc2WCktz1lLKS4hjuVMDrLbEotySdPWCBwZpmdkBl0yF+Zbp/n1C5CpCvljnmb6DTNQmk1eBmudPsXM3A+zzySyLuO/KjEsw+ZyMiCMhPvCoD8X/AHiS4l2yS2Fvczqzy3EQaWVo4gIS2F8seWf3dtCEEduo3bS3NbMWqeFtQuI49O16xmjt8rBDJIBCxB3FpN2CVB5bn963PQ4qoTRy1KE77HH3OnTXFs0mpxRTm6iDT2quEAS6UPFbHGNiyoim4YcQWUbEjdKM7VjBaqJdQunW8k1LY/m3KlI5mYCZd6fwRPsN1MoPywpAvU8a15pP229ZlvI9SSfzPNknZEWdpAtxMkuOiMgMt3ggeWscHArbmtZ7q0azt7pvLmLCRpU8xpdzeexl6cyfJPccALiKHjFXKaM/Yy7HGPD9uud9kYr9UfZbxSL5VrNK/zYdmYkQnb5szEHZBGRzuqtMJLiOKW2YynyzMZXU4uY3dbsSTKOn2h0e/lGMiNbaLI38dtbeH7i8tofDunXD3EHzRNbYIctckFYWOQCJ2UNLgfLCpU8HNbOl6JcuC7yQ3LwKJSZF2/aLqRt8aspyNk8y+ey/wwQRr93mkncXsZdjhrXRJLe/jTZJLOk0QFvJIUBndd9usgGVGyL9/dZHEr7T0FaGtWVrqGqyiRl1GJFVS7oubp53BVlx8u24nQjJXMdrExH3si3f6XqsUEFtpxjmNxK0KsfmlnikfzPmb/npctmV2H3Ygin1p8mg3tjdO7Kt80zER448zzf3UnlAn5Qw/0aE/wxCRugNFw9jLsZWmeHp7OO7udNviTLtIknkGyHCb0kwwfaWjaW6ZWUhIjAnJbdWhpHwsuPHltewWsU5v44isMVxEixmWdd0Mc5CEKoXDOVUFOnvT9QurwadPqGoj7TE1wEUIDi7WZ8xukfcXE4CKB/y7QL/DzW1aeIJ9M8MPoP8AastvLMzxanfRMDLL55LXSW55xNcMSqnJ2LQ2Dw9lrucF4K+Jd54E8Q3etfDC6W3trBYk+yvCkcDsQI54LiPKEqrrJtZZCGBViikAH6Wu/wBr/Q/FPhjVfCPxj8BG70y5jCSnRpRcq0Z43eTOqMGTqCm4ggc818qeJdAtvEuvC9tLZNKingWVbNIgYLOFA0cWzAG55flVf4pHLMOBXOXGhXtsZ47a4mF8jtAJYZUcvJCheYKSPkWIDDsDtB+XrXVSmjFUj3Kz+Inw3GlGGz1fUb2W22rp2of2f5GoyNGcxR3BAx58R4hk+5jcrjaxI63Sr86ve2t/JqOm6jfTRz2lx9mCCzjt4ZFluVhDHzV0i2kO6dmzJd3BEcaxxbt3y/G+pRSosk5dWRCscyvb3DmThQ0hLAAnoNuSPaoUNzCINduNPUWyiEJcWY+XMRLICVOWAKkg4+Yg9adSa6FciWp9D+JNMPnz2mm6R5chmkAtrpfMuw9yN8cc/PlpcTqDJIVJW2hCx9a55vC+o6dGbq/vkaUqs0k9vBlgADEk0AYhflY/Z7NQSZHZ5MYSvOfD/inVNK1NYNL8QXcbI0oSO9G7P2hg8zHfy+5gN/TPTpXQ3XxA8bMLqCWe21GcyFnuIcCWIkBPOjjJKq8cW5ISOI8kgZrOMrk3NrUfCWq29zFcMtvZy2XmqT/rLSCSwG4h2LDfBp6/M7dJbrGPSoYLK2id7e2kmsZGQLIk7/6Ube5+YCQ4x9sus7pDgGMMAelWF8exxaZ52raXLbXP7mN4pIzNaIsUii3tyBjMMC/6RMvWaQbiR0rqbXxH4bv7S4tfDeuxyC6eVpXnZftTCT/WTsWAJubk9B/AMADit+VmNzC0aeOC3lnuJNsZJ2XDLmJpoz5clxbqTwltH+5t8E5YllIJwJLu0kgd1i3TojZjiY/ubV7c5cyH+KKzBIJx+8uOOOCekl8L6veSLM8flw2gErfKHt4/s/yxrtU/MluCPLX+OY+vFb8nhK8FpJcJE8DRxRQGN/mSJbT5mikHG9bckSS/3piV65qgPH10VJbe9020t5UjuN2UYbJ5onGfIZmfAu7lseY/SOHPFcVq0dvc51cySzRyiSRpreMgtFcHyPPiVcjzpmX7NpsfBjiDTHJbA9S16wkXTpZSHkM26HfK+2ec3HD2zkYO+4HyyP8AwRk1yFrY3dyqSaconMkjlLi3TbkMAk11Epycji0swOFCl1FFzQoy6Rd3ccM7QpPBFuDS7tyRXMR8uRwuAVtLRNkEK5PmTByRkGrOraHFKlpZS2bXNz5iQRRCVjPJdOGazsBlfkaQhp7iYgiKIcgjFdVpelXELLdSEPLHKAq2+DBELYkEkco1ta5IHA8yYsc8Yp15JJPcTQaRHcz3N5HLbQxuMSyR3gKsgyOJ7zBDP1jhBHQ5plxWpxr+DtEntLu9gmu0uI9io9ufn1CQnyvNj3k4juLgPHAAMmKPzDx1zp/D2rWQGh2V9H5kkkYYxPJiSIAI5EoyCpcMqHHz46AV3MttbWzRWKb7qG1I8iSBSFe42+RLdRsDwoytrajkYDMM811XhTwvqvjbxPBo1pBDa20e1rl4jgwwqAJmQZ4SAfKg/vAkHmo5kNvqS+C/g9Z6b4ctvHnxPvpXiutT8q3s9IQAvBb5ElzO3lmR448FXUcNt6jrXoFr8M/gLrN1Jq8Ef9lCC1n1CPUopvtFpdTjIt3imba0E2GJ8hgcKQoJPNdbr3xg1nwR4t8N6joOgw6loeqCTR9LS5bylEcHyyiFmBUzSKMgH75yOtfPfxW+KmjjxXrV1ouhSaL4VvjF5NntWF7m5ixvaaLGE5GACOAMispM5ZTPTNa+L9ha/DKw8HeBZLnTvD0Uf+nXt4jNe3UrvhkUM247sgHHJ7DtXzRLpWq/EK7s4BK1nodnJPKLBE86SaG1I8z7NgotxcRcvJb7kdVyTu+7Vzwpp3iHxndLr+tp9gtZMw29up2QRN1xGScKzLnEnrwOa93EHm6HDpOmi4SO3YS20lsnlTR3FrlzPEFHy30QH7zvPGeeeaRJx9npVroVvHqFpeQafYIq7bjDTpam4yEedlIMmnXQwoyN0UvBIC81oZoGzZXNhcTzrOtpcwNIWMTYMkaLMV6NxLZzEkBh5RPzAjNHiWW2uvt8txFZJcCWWfKebax/aMeYyxd7O4JAdOfKkJOa0NMs2bXY7VrWO0srONY0t7phJBDFKGb7JKygb7KYndFNn905HPFAEdnpt3rElsEjubq/lka7thbSixudRay3K9zo82WSLWLdWP2uxkz567sYBAPZ6Asc7w6rol1jUdQLSWFzYN9itr+QnDrbCQj7FqIwfPspSEYg7TyBVzTtOjt0vtJ1mD7at7eQAwXDCMXE8fKRyP1tdRhwBDdKQtyioCCeawfiF4sg0bU7qw0oQ6tqt6FjmhvItsUrDqdXtuiXEQHyXKldxA60CuR+MNcg8MDytOsrfUdT1W53DRIjJY6bdTop33M8DETaHqceCzTxt5EwXcGIYiuV8N/D27EMfxL+Jty+uaprkhEIjXyrjWJgdqjaR+4sYuEeVFR7sjLYQsT3HgX4faL4f0yfx78Spp76DUWCR295ulvNceIjZHJuy5s4ThYwfvKOuODg+M/HWsSeIE1C4kRvE14hDRp80elxE7VgjCkAMyYXjG0ZFBpGBneNfEF5YjUp3uY5PEcsbR3EturotmmMGGAB3AbHy5wABwMCvOtA8Pf2RcQatcme51fW1NzYf2YGllitUH7+WwhCkTyxjLXNuxDBMld54ra0vSLn7VJqlxCfs00gU+a4U/aAekwI/dtn7jnIJxV26vbiSeRY4JJ3lljcwo32Z7m4t2BE9nIMG01KE4JUHE4AAHNB0JaFnTUt75ba3tMS2eqFp9PfTZDbCd0OJJdKunLeRdrgmexlPYhTk4qxZ/ZWdL9WsZy920SyMWtdO1K7UfJFdSn95ourk/cmAEMhyCjCsS3umdb7UL2JL/RdYlBkeRDb2eoTx9PtsWP9D1FDjMoxv4PNehi4uF1GyjtxLdmKAJfSS26y6hb2z9YtRtNoGp2XYTLiReoYVSQvaI7n7S13p9/iI2bQmE6nbaxbSxxRMASBrVpb+XNb3CcmDVrL9xIAS/TB8f8Ai1q9pdHQdB8QWc7eOFuYbm0TUB5t1DbbMtJHqsAFvqVkRkKXVJ+7Enrp3HjW48CeFbSeOG6eTzZbbS4IrkzPjIQSabetueS0Xo9hPvwMAEZNcpqekajb/DG+8Ruw8vVNQEz+TGYo7uWQAloEcsLeMd1jABxUpp7FQknsfSXww+H+h6PoNlr1vKtlpFujardXEzbVaaXDTX8m/kBRmKKL0IYENjFUXviDW/jD8J/ilqjvp3h671K503Q9IKEb7U2hJv5xkHzJSB1X5QQMnqfQ/Afg64+MltomgtE8XgrQYLY3kn/QSuo0XbE3TMKnqOcnnNP/AGs7m40j4kfAWXR4gHt9ZvMpGML9nSFdyccYVRgVzxjK7HJnNfGbRp9e8VeBNCMu9n8bpvwud20SPnqPTFd/46u7u0t/jhrllC2pTxCyaKGMnJFqVYx5wdrMVOOD1zXZ+KbGytvHekarPApFrqlteRuSFHmTAxAj0O568s8A+PLb4ieMfih4K0uwjW00qxmhuLsY/wBJ1NXl3np/yyI2g5PIpvQi2p2dn4a1nwxpsvjjU7eLTodQktp9P053LzWU90S07SNtAJbd93Ax61ZlEPhbVLq98qQQzXPlakLZRMzQ3C/JLsU5xGwO4+9dT4k1EeIfDMkrrutdL0+C4O8bmaQhSScYOc5JrP8AD+squpw6vBudNRswiOxzvl4KkZ5wBnivKrystDrpyezOF+M3w/1H4t/AjXvB0NgbXVtRML6a00ixOZrRlkgnJOGiOedvzfICc/Ngc9+zr+zf47+A+m22mf8ACbxeIrfUVN1cWX2cRGK7l+aWSGUzs7ruOBiMZAz3r6Hvb+8CyTFPtspEjJDKBtkcD5PmPIGQMexxXwN4t8J2n9ratrvxb1m5g8d2Wb5p7ecxPaQP/q0tlBKhV5XGD0q44io6fITUoxWvU//Xyo4rbWrcyQ29tq8t/bb5o41KWusWUZO25t1P3bqEHDJ97OeCOal8OxpZQTaq09vdCaMQWd9KS0V1AxwdMv8AA+Un7qyMAVNVtP063j0qGzsIEv7i6xqUthHJtjuli4W/0ifG2Gdf+WkSkbiSDivQNM1LQdXu0uNNmgmjvlEM11cwf6HeMeDbahAxYW85+6s3rzmvha8G9EfVrUitNNimtbARXs+kQ6bIYLfUmQz3fh2eRiDY6moH7/TZT8qy5KgYJIrtNA8FW+jm7g1Dw4qC0zPNp8cioIGJJF9pNyXwYmHzGBsDnjIApfD0baazQW73EFvZgwFn+bVdGgclfst5G2RqWlSfwlidg2kcjFeFfEaZdV1PS/Deg37XcOnb4P7KtLmSezN0zZQRTqqkRumCQ/MedqnAFckaUnuM+iJ/iJ4E0xpdP0XTofFF5eQhLiOKHyrXUOuPtUZO6GaE8iWMYPGeBmvFdd+IU0nm/wBta3IxZDBDpuknzHEHTyru5UBJFBPHLN7V5b4gm8VbJdDv7ObR7xGaOe1tbYQeZcCMMLc7pVlmPljcJDIFYcZ4xUnhnTreHz4obW20+F4VlN4F/eRxTIoSbPQQM5McuF3Rt82/njb6uCMq9gaYLbsiaNZnKxqsTGVjn7oA+bk8ZZVGeM1Q0u6hu5W0TRtNZZ7lZBuuSiXjy2w/eRW6v8kU6qwYLIw3j7hODW1aaTbWt9eQ+WbCVl+zMl07iR3HH2O6Z2k+/wBYZckEFea6SxjN/aJo8GmtqBvysQt5wFmvpLYE+Qz5Plala4/dMf8AWIcAnpQoWK5Wed2Vrb3ywXcs0s62kZnNwAZCkAYL9o2sc/IcpcQcMAQ2OmfQPDenxaXd3UjRrY/Z+dwjN2IYZOvmxqGNxp8vRnB3wk524WtHw7oHmzx3ljdyaidaMt7Dc20ZzdSRYSSRVI+S+iB2zW5/1yjI7GvR/BWieHpLj7NpUzTeUzT20WnowljUcSy2W8AyxZJNxYsMkbsAivQpNNWNqMktGcQLVNPllsp7IacLRUjcyt58FnHOwSGK6kUjz9NnPFrdxnfAdu8LyK6e60F7OC7tHtPs9xbFYbiO7AmuID/DBqWw4ltyD/o+oJnK/e5rv30uwN7bSaXBHO1rFPPYDTlMn2aGR83E2lK4aO4gbH+k6ZJyg3bFG0Ec5rPjLwZ4V0+O+1PULZ3gTzNMisGViIpM5lsGdy0to7DElhOxMB4UAYoasZSpybsjrdBtplA0+aKSxvtLXfJLdR/b2tYJBgQ3sSgfbdLlJ/4+YstCSMkYzUvjLxP4b+Gv2m58T30cGoRxRbLFnW/kjtpzkJE6KRfadJnaoYrPbr1GFJHzVqXxk8ZaoLDwl4J042UkccrWaacri5tWnBDzW8pcPBDJnbJDKRFkkgHjN3Rv2fbXTrOPxB8YtWhtdOt5ZJIbUkKis6/OUIKEu5zvjgVUOcktyCrnZRy5/FLYyfFnx5+I/wAQNW/4R34N+H206KzCiC/t9011A5/hS8yFa2GeI5V4HGa29J/ZpWS5Pi/43a/DbBZC5tZLnZbIVHzNyCx7sQoAJ4JxzX1R8N/D/ijxTZR6T8HPCa6FoS4CanqEAjhIB5aOAjLeo3ZB710fhj4W6XefFLxFa+NdRl8X6l4cUGGS9QLBDJIiyAxQ7nQbc/KcAg0XOmWOp01aKueN6fa6hr1m+k/Bvwra6VYWNosk+oalZeVboXYqZEVv9ZIyt8oyQTXzF8XvCWh6J8ILzxFpmuvfeKbjVbSO5vYZGj+zS+YN0ccSEbQVHYj6V+x/itLSKfxyJGBaOTTbcDAwm9oxhSeABjjgV+Rvx41Hw7qfwTuJ9N8qOGy8RWkd0RbG33zEljvkAYvhQeQDX0PC1SP1yF3bU8HNsXOvQfItT5O+FnhGP4h/ETQfBtrO+m2GsXWLq5QKbhEP3iHYkA+mSK/WJZ/2Hf2a7M2dwtlq/iK2GZVD/wBr6oJe4YIPLjI9yBX4vwabqQl/4ktpqMNqvzR3CebGEZj8oSVwANw+YYI496+zvBX7HvizxN4Vg1XSvFWmXmpXGXez0ZX1OQc43SsPJSJl7g5Ir+juKMRgqihOVeyS2PzfD5fjG2pI9q8c/wDBSHW9Rmk0b4N+AvIFvHiO81WTe65GCVt4iUHtmT8K+Ndb+JHx2+N2r3Gh3/iLV9b1J2CpoumI/ltk8oyWo2KFHGZGGMc194+Hf2Gfgt4PvLG++MWvXa28m0PDeXoQSysM48i1CHbnuxr7w8EfA74LeGrOxfwXp1tJpsD+ZaPEP3SSAYDJ5eFLejOzP03c5NfnNfijL6Hu0Y8z7npUsirNp1dj8gvDX7BXxotPDreIvEeoaP4At5FPkW2pS+ddSO3I3GMmME+m8kdxWx8HP2c/H3gHxxYeKdd8K2Pj3So/MTUkZftYhRCP3iJlUV/mDIhyWXkZPFeo/txNrFx8W7Pw34lu0vtEsrCKbT0lfnfLncXVXBL5J+ZwRXXfs7+F/wBpzwT46n1/RrKO/wBBGmGOdZdRjvbWVkGbURi3xKrphtxZWbGFXOAB5OZ8Q16tPm5rH1uCwFKEbWP1e0S003TLK2s9Ps1tNOVAscCxqka4PUIuNuTzjHU8818laRo5u/jxrnimS4MyG5jtVVxhgecYA42j6/hXqGhfHjRI9NRvGFk2iz875MNLaq4baymRcshDA5Eqo2eoBrmPC+saXrfjnWLzRJre9sVukczW0qygPg4ztJx9T071+X4vMKtST5nc9LD4NpNxR4J8ObyZPh58UxJCTtnvxz1Kjyx/jWl8VPG1j4C/aZ0rxDqtzBZWKWtsrSSNgIxtnC5x0HUVl/DY3Mfw4+K0ch3TRpeck8ZYqRg/nXk37Zs72nj201YFgi2mnZ3KzRlpIZgN23JOMZxiubmb1CFDmnZn0P4p/aS+HupfEHTbC08U6fPbCZoZ1R2cwo1u7mUhR2cIMg5wTxXBf8L10jxH4Usy2p6ZHdX6aWXR2k2iW7mkiZkOGOUCIw6feNfIv/CcXnh/xNpHiHQdW0y21S1mjuI3Fje7ZbbyWSVHHk7SCSDnJ6CrmsfE/wAQ3+iWGh6t4j0w6dCdMefybe5tp3S2lkkLCQxEgtvwAP7orw8RSvO57scgk7WP1Ts/H3h8afFNqmo2aE2xa5ZnCOAh27ueNrY/Ovzl+IvjH4b+LvHM1u95Y3GkwPIsa+erIsyRvMjPFnlG2bSe2a8mvPFXh+W3tYLvX7J5obRrKUz3t67/ADSFw2WhAPykDkVrjx/YahdW11YJpoTT5JZgsVyqB1W3a3VSXtvvEvnkkYzXbRraJM7aWUyge/wal8NfFPhzRdK8PxR3mv6xY2t/OLfV/wB1btOm7yyR8ojUD5QCSM4xX0RoPwe+Hup+CtFTU/t0qXNuguAt6zow28jIBJAPtX5j2dvpnizXRotzptrFLYafaRyNYPG4kMCbX3zJ5ewBgcgIckqTjpX67fDHTdKtfhr4Rhs1kCx2cQChuQoUZBOTkY710+zUjizCg4bkB+GfgbQNCndX1DyNNgedE+2bS0cClgoZsKAQMDJFfGnwJ1m+n1fxRp/jvUzJdeJGWbSftjnzbVbcZ+yu6hlJKN8pUsDg819Ka/F8U72+1/wtq1nban4O1VFEcMqNtMVydojMiDeMHG7AOPevC/A9hoWmXVr4PvrG6tdYtrBbeOORPuxiQvDM6vjYwh4BJG7HrWapcslY8ibjZq547+1Foltpkvgm7kDQSQ6hcLcyRzI0cXnwERHOchi3QH05xXxd8WtOFtotlotlP5s2LgK0rnaY2QZw2cFuCcY9K/ZrxJ8CvBvxK+FF/wCDVnfT/Ou/t0OrNbo9zHcwgHcULkMuB93PIzXzVqv7Bl3rWitHqPxFjksrNJ5SY9MVZnjVCT85c4bHoODX7bwrxjhsLhnSqvU/L804drVMQqsXpc7/APY30z7N4yt7uJlK3EMSrg/88rdFP4ZHFe66rrZj1fTbTUY2EupeJbwQ7cMGCJGvY14F+xreT3XxO1G0RSIbNCkLFQB5YjwpwD1IGTXeeJLg2Pin4dm5nY/aPGV5CmQUI8140GMZ4yOa/I+IsbCvWlKOx9zl1B04WZ9z3EioI0/uxSYHuO9fDf7UV2lz4M8I+fqKWanUIZiZVYDy0kViSQCOgr7I1fW7GztftdwWR1V0EeMyOz/wqo5P16V8WftcT21n8N9F+03AmeWNvLRgGXJxjIGQK+Ww8Xex6ZyfjD9vWx0LxPc6X4N8M/21oNvKIWu725a0NxIf4rcbSGTjIORnqK5L4rftg+FvjP8AC698BaX4V1Kx1G4MW4SGJrUrGwZ1Mm5WPTgFea+HbW1i1Mm0u9NRgsXm4tZ5IUPlnCnbKjAH2UgEegpZ9PhWF5bpLkysozHLGJBGR1OYJGDD0zgivt6OSxq01rqfN1c7lhq6m1se9eA9S+D/AIk8R6FpOrRW+iGxnjaQ3sD28ACj5sKECPyBjJHrX0H4h0LTr3w/Lp3gzXLW7uk1X+0UWC4i2F4w0cLEbz8rhCFQA4I59a/O/SZbiJiFvFmGflWW5kgMYPBK+cuPovT3r0Pwf4Rj8feNdD8KPqBt73Wbhba3nDq5t2YMFmeSIgMylRhRwAT3641+GOWm2fQYfjhVa8HUWh9EeBJmPh68bwtqljpenvdJPJNqzm3uYnZh9oKyhjE/OSQSMdK7wDTtQ8an4heCJ7dLFbyHRrq4tlOb24t186O5gkB7nMcgPyujcHIq7d/APxd8N/2c/EHhnW20q4vovOlnVY/NQu0p2hWkTLhwuTlVxnvXm3wrHjfWY/AGnXdnBp+kpqb3jaRpFgluhNmijzXkDAsZQCCMAcD14+UWE9lds+sqZxCpUcoPQo+BvGMmpDxhpOqwyyx23iDUY7FggEMFs85nESlRkhSx7d8dAK+fPi1cw+LPh9Lp+mRJc3ltdwSBCSkpjRgSEVsA9K9x8Ga74isvAutPForWenzanqMxvpo5FMUnnMxD4Q9iAMZrW8R+KNCuvAFjpMtm1vdXqwRmQ2524BG59/GAe2ea5stxNbC4tYmktj7LE16FTCcvMtj84NYsfiN4I0y2167s7vTdL1SJprU3cDxpMmCp2yY2EfvMH5v6Z6b4afGDxD8ONfHivwhrFrZ6zZ2ZjXAjuIdsjZZD868ADtk89K/ebRNI0FPgToljqQjutFtNAmZoniV4WFvgLwyknlie2M18zfsWaL8KNdsfGt1ruhaRe21jdujrc2ls8ccchcZy6fKvy9cjpX9J4bxzdbCLC4ynp1P5xxvCblWlUo9z5b8P/wDBRv4wQE/b/DWjeIViXdI8STW7EDr8ysRg/SvaPD3/AAUh8NaxLYDxR8PL2xN7F5inSr5LjjODlJvLOR1wD9K9W8af8MD6prkmhJ4F0/UzCWWSfS9MkVIn5ziaFhznuBt984B8J8R/s/8A7M/jINffAzWtZ07WLSKWXyI5HkESh0URLDcxrJsO4ksrEAgDnJNfO1s/ySu7OHKdlHIM1jFOMW0fSWkftufs4alcINR1fUNAkY7WfU7CSPk/3njDKPrk5r3DQfjd8DfEjqPC/jvSLmeQEBBfi3kk3D0kKY9ffpX5F3P7M9rf+I7qCHx9BbJGUF1b3tu63kZYckBZirgH0P4Cukv/ANiHXdc8LnW/D3jbRNavIbpbb7P9ikgfyvMCLlt7lWyQcsgGO+TiuSphMlavCrZ+ptKGa0/jp/gfsvNZWeuf6NEYNShmCt5mIrtVAHccnn1NcZrXwU+F+vMlvrfg/SrpHOHZrOONmB685GPrivwz8V/s7/tI/DHVNQi0jw/qUEFmiPPd6LftImw4O5mglVsDHIK/hVDw58XP2mvDRs10vXPFUYlyYsx3s5ITqR5yMD+ORXZl2VLmjUoV9PU8zFYupJcsqepieOfh7DqPx68feD7CS10UabeXosLdt0YnaKRdlrE20r5zj7gYgH1rkfF/xQ8a6B4rutMsLp7HTLCRFis8qbaOJBtVZI8EtvIIYDAOevetjw7438Q6x4tvrDx5PCt14s1OwbUby6tyt88kDDGwNjaS3XG0n1r9D/2lf2PPBfgj4C2/xA8M3cviLVdIxLc319seWSxlRlwrKVCLEXBXO7jBJFfquM4qw1ClGjValpuePhcJV9pdKx4j4N+I3xV1jw1per+C/iBfeH9KvJ7VTpzW8MkcLvII5fKHH7vksqsp9zX0rfX/AO09oXgLw7451HUvDXiTSvEMqxxiWG5t9QDMrshkkT93j5DuwO/5fJPwn1y0ttEsvFWtsJtN0PTEmzEoLOscijhMhGOSOQ1fo347s/tn7MHgBlRZEWM3ITJXjyJnXp3wwr+bs8q06teThtdn6HgMRKMdTy7wb4x+N+teGLDXr/4RXVzpOpR+bbNpt/DdSlAcZMcibufxrA1vxZ8PriWS1+JXgLWtBcOM/b9G+0A7TyS0JTHsSD9K+/f2cbYQfAbwGjyZm/sq3cyKSrfvF3YA54/GvWdW1/TPD1hLf67P5FnDG0kk88gEaooyxbIOAB6kZ7V87UoN/Cd0MdOU7JH5Lr4J/Zf8Zh7bRfE1hY3pAkFolybSSMOSxRo5kbBJ+9k5z6dKwtT/AGM9H1SeS88KeJ/txlKTQp5dvdIjKPlJMcq5x7rj2rovHGo/Bz44/tdeFrHQYNP1vSGieS8aOJGWZEhmL78DJwWXk9euc10vx7/Z3+FWizeEB4H0658NT6rqEdtMNOvZbdWhJGQdpIH4V5tWv7N2kz2I3Wk1Y8Kvf2RvjBoiPPo+sQPbbyi29z50ccin946MDklXckOQfnGAcAYrGbwP+1B4XnNvNp0t7tU4ePyZzKH/AHjsw8zcxmlw8g2rkKqjAFfUPxZ+GnxC+BHhSXxR8N/iLq81pFe2tv8A2fqMgniCXDKgw7h2OO/Suv8AE1h+1F4H0258QahD4c8a2lqivkwtZ3mFUYXcgwSo4B4yBmsoZhqUnF7HxYnxD+M3hBpbzxD4Nnia3bZ58sEluWjlwZiZWGzzZAvlAg/u42bGTVS1/aQs7RlXWPCLWt8JJJbhReII5GnAEpj6lSEEdvCP4YRKchm2n7Ui+J/xIGg22peJ/hBfi2nUTS3FjqCzRwx4yXZJFLEKAScE+wrhrT4u/s7+LplufGGk3mlw3CPLHqWqaQJbSWKIMMq3lknJJC8ZPpXdHFt/CiWonib/ABw8Dajqds5uJ9HitgQZ5YlPmvNjzVjxgK0hXZERkJAgzgtivVpfH/w/1GxggbxFZpbXfzOY4yJ0iKFClr8rEyFd1rbIMsWaWbGcA0/iP8Of2b/EXgeTXfhVJpGq6wpQW8VkkrN93ktbQ7GD427RIABzn0r5t8L6p4/+Em+7j8BTpaXE2Jb5onF75OOvnwBnhCE5CwKhI4L85r06VNtXCNOL2PqzVNMu9RYtfXA0aCOFrhyIPLuYpjAkQMMTnbZQ2sJ+zwyT7WyXdYpGb5eAmmn07SrS2ezttH0mwUOIrtPLC2/T5jIROqN3ZlM83RFXOK8ts/2mfDE8NjpF9pDQXcU7yholEMFm4ztuoLVyVM7KDuubmSV1Jwqk8109t40+G/iOUf8ACPanI9y4862N3IiPM7fekimnYpGQfvXMx3r/AAJWNSLWrOSrRlfY09X1O5aW7sILyey2kCS5jtDJdxTyofs58hct9qlU+XY2QBaBS0smDkjkLi3jtrWO1W2RHiUjyELGBY4CpktHuQGDW8Tnfe3IP7+bEKE847G/0dI0Ot6feW89r9ml8uS2ldYo1kIW4FvICZI42P8Arrp91zdE7IFVWrmYdK1K68+3ukKTXJigy0WVE0C7oS0QYRkogLQ2xKx2wy87NIQKum2clWk0V7S61C4v55NUVmkZ086SbDXweYbY/wByNyLO65W2TGIl3O/QVppBLG1xqMlrHBGqvGjxf6oJGpjN3FEGG63tlZobcdbi6kDD5UIrNtoLW4tjbwX8a6fL5oUW/wDqrgbT9o2z7txjI/4+Lhu3yJ1roIIkSznvLyVgxaB7fyiI5WmijYW8giIVY5I0yLOHbttkLXDksBnR6GDi2jmNUsr+e9ni1FNxidonjeJZGWSMAtC0yEOVjX5riRAArkICTTdV8LaSUmFpo4sp5WiGLW7cxuZUIiQo6ZVn5kOZPljUs+0YzHqCeRdJPp1y0M9vGBbJAWMUVuT0iHJkj3n92D81w5MjcAVBHZyv5mj+S32aaOX5Dcbc4w9yk0hwAcYe6kzxHiBc7sVvSg3qjnmmlqSRabrdsEgt9bkthJKkkf2yB2jaWXcsCrt3/NKqMw8wL8g3NheasxnXrZTZaroekayHRpY3gaOS4Ik/1cmYXBz/AHXIAFdrYGdbaZ7ySS9CEgLvaGSdpyjBJWB/dzzheXz/AKNagqSC2Ku6h4Y07VZJZRDFPcXB+03EsqmJXwMJIkWN0cCjAhgBJfGcDNdVjjUtTjYPF9ro0bwWz6jorRmNgq3fnKu0+fEVFyIklKSHcBuA3KCcmu4tviB42is/7PsdQ0y8toxIBDfs1rc3AiO8LKz4Us8rebMVLGRgAcDpzmpeAbePSkt9KhlTUUHl20DTgCHGXnL7gVRYI2aadsEcbcg8Dj49N1bX76Ow0u7MdzdKltZrLaiOUtN5bRgvG6Nv8pWmdcqFjIJ+Y7ayZ0pN7HR+KfG2t6t4euNbstGS3T5LaK8hY3EUdvKwWeVTkLJJJkq0i5KKSAK9Z8N+NPh9Ha2v27VLPS9QuVABO6CODyhsMlshX5orcEw2qj/WzF5OgBrxvXtCt7S6uL3wJ4Zl1CLRSEF+08MUdwgXMxFu6AK45YKrZ2gtmsuTT7C2kN/plhBb/axiJW2SM7x52yTTTA7Oh2hBkAg99xzmyz6GmutFZZLLSrCC1k8xYpY7e7WSBREN6WhkXIWCFWEk8mcPKzDJ5xnO5jBvLNpPJVZJGvAc3CR3H7syQqQM3N0R5Nqo+4mW4FfOMWkxSzLNY2ESwzukZitJZLOP7PD9yKO1jXfNGTlgzDD9yTXSRN4ksrjNvquqQSMTIsMwS8eOXkeYU+QxuEO2JjzEOVBzU8xoj0jUH1nTLGFEsU0+ciRlMLl47cQRASlVK7Wg0xX2RHOJbotjOM19CfCvwBd2unW/hHQY57XW9fijm1S8lKkabp2BttVfPzS45c4OWJ5r5r8EeMjo17eSa7PZXcywW/2aecPbafBHaklY2DAgiDc0nkruaWZmlIJIUfVXhTVtQ8aaV/wjPw4QXEF8PMnunIiuL5ZOcyAtvgtmB4jALleu0kgJnNXq391Gt8db3R/HPgyH4LeELOK4ELJb2l1bRiaf7XANypp7bkCyDhpbgssce4jJYEV8Q6J4Asp/7Ql8Um51PXLZnme2ld7kyNbBFugxOx2ntxtaSLYoeB/NRmAYj9efAPwv0nwJbTz3Ev2nxBeKi3F1jYyoo4htsAeVCowNq53clsk5rwj9ob4MXFxLdfFrwbYyzajGkcusWVmTDLfratuiu7ZgPlu7cE4b/loo8tsrxRymS2PlyO5h02ytYbjTbU2U743by0URYZWPgH90xAMcg+4eGrtbC81UWshttPd5BEY2feYZFuR8okXJ2rqMYbIU/JPHxuyK8nm1DW9ZEF5pUwn07VN8lveW1v5ZkVRmZDbMAu7g+da7gWwXQnFei+HpLm006azvIwb+3tEL2t1K1xAlnK2YJjIo/f6a5x5cw/eWko2ucZpFHC3+gFdZt08pklcySRyW8IkmgdVHmyQ22G861mGPtVptLREh1HBNbmkBrQySzW9vaWaRM+wsL5be3IIlMIT5r7SpD/rogBPauScBVyPXbzSv7ZlntL3KyPsldLiXym83AAMlwgDW9zkfu7lDslXCsDXinjXxQ+j3N14c8JXQg8SzTwgSrEqNp92o3Ce7VAfKuPLBCSxAxXCnEi5PIBkeN/GuraH4hh8Pabp8F/4gvLSGFop5TNZw2soLW0d5Kg23kAA36feQMZYThJffU+FfhDw/Pf6l4g8XTz6/qVjHsNvdNi91BkIwbt8AtboeFO1s4GTXbeAfh9oXw8i0vWPFttJqviO9lmvNL0hsnz5JnUNdzpjEUBc7kt1wocjauDx6Z8WdU8K/D/TL7UJvL1X4k63AYJpodkUtrbvyUCpvC4HRevegqMDxPx38R7yXUv7Z1xre+8RqUgttOtJEddPMiFVBKE8qvKoqkA4ZyCAK8v0TwzDYvdXGogX97fTiW6llZol3MMCNZMEbd20CVSULYXd1NVPCHhJYvCo8S6VpVomnrdrBc6hFgXX2l1KraSAqWjSQsPLnPWQhD1yNK91W9tYLNJA/kQQylm8nfEsaNicraYDG0UkJd2hIkt8mZQw5AdkIKxta5JHeJ5wEM9xYj7I1xesbeAxP8ps9YjwPL/6ZXY+UNtO6ude3ga3ZNUjf7NHLFHcLf3PlFJycW1vrEqKTaXStj7DqkeYH+VZM81pxNJf/AGa0uZBDcQwF02H+0JYdOlGC8fGNT0gg/NEQ0kS89VrSHh+8l/syTSzJFqVrZFLeLTVS9uk0eQ4mfTy5KaxpTqT5tjMvnQ5by8EcNIU7WsV7UX8LX11qE9z9tsMRajNfWX2ljEeEi13SYAWlQKB5OqWgZX4LYwa2tVWz0fT7PUyJpCGWSxeDUw98iYyw0DVtqwzAL1027G8jpzWZoMkekw2WqWN/BYiBGfSLqxvWgsZEz+9j03U5CZLN05Mmk3YKq2Qh9OaRLr4k6zNcWiQ/2UZd3k/ZHso9QlVsyXeo2oZo1kgJDLNbKpc8A4ziK0+VXZxxouWxq+BfDF/8RvEEXiHxHAdPS+KSmCCM21t5ROY7kWshb7JqN0uVlET8DL/xLjuv2kfFeiroei/BSwtCt9cXsU921ttVbCIHYLdSDneccr0wetd14u8Z+G/2ffBBujH9s167leawhu2Ej3Ez8m6mOWGWIwvPBxgYXB/P/U7XW7jxLciXUH1DU31WKS8uckS+bIRIw5x0zjI6+leZh8dz1WlserTw1lbqfvv4b0Oy8MaDYaDpUQs4re2jjURgAY2jJI7txXyn+0Xpza78XfhBokMrQQJa+I70unzGOSK3Qgc9gTivYfGX7Qvwe+Hl9baN408TW2n6kbZHaBg7MowOTtUgc9ATmvlPW/jH4C+MX7SngS0+HWrpqUWi+H9elugqsqq08caKDuGMttJ57V6PNq0XLL63J7Rxdu51f7TfiPW7HwJ4d1vw7KlsmtLDbSvNgTp5illniUcb0cA8kD0NdL8AvhG3wv8ACOhteu17qvima4e+mYje3mxGVSx772JkPfc+OnNfEnxq8U6L4k+NAstKeW80rwzDDbfNMZ4ftKN+8ESn5MDkcEe1fpB8UdYuhe2kWmMYIfCrW09w8GPnMflgx4zxhOCCemK4sRWstDginzWMvwNdSf8ACNJpFwounspLuzupn/5auHcYIHZRgL9KzdI0PU9Ng07T5J/Pt9OcmIxqN27J2gk44AJrs7XS/sfiDVEtIx9n1Vk1JEjOU3TD5sE46nk/Wt9LZXDGaAxeR1ZeefftgDrXBUd9Tspq7K9hvv5xEYGEcLQor7twCl8EnJ7BeeeK/Db4la3rPiX4n+MtZvftF05upvKYykxrEsrCLacjCleq4Iz3r9MPiJ8ZPiz4T+IHiDw/4a8HQr4b0exW5W+vcJHKr5VpFlXc/JO1Rs6jt1r85td0GWykktvEzwHVrjT7d4obSSW88zzPnA3KgAbnBB/OujDq7Cre9z//0Ltrp4ubLUo9N09oAk6zalosWDLppUZXVdIbvEc7nijyTmt210/RbS/j8YazqMInuYTGlxGP+Jdr8YHMU8A+ZJhjhm6GvLrf4g6jp+i6e+hwi0WItPaXOoHbdabI42vb2bxbnu4h0CMuOB61xY1e/upbiS6uPs89yju00wBu5OOZBaDKW2e7Hkjoua+LufVwPYvGvxBjvdMttO0y1uNPeBiFfdv1SS3K/Nbb1/5dSTjJ4AAry6Bta0Yiz0aX+wRcxKpjwGhjjY7ypZf45C2N/TAqfT7S/jhVIIGjuDELkwkP9quLMoA93bowZboo2RiQ8dBGSM1r2FhdDyptMe2KatEFj85ma11ONcKE3txDeEDHlnHsMYFZlMk8UXkPjO5aa8gm0vxHotorTJLLvc2kLZS4VukghY8lSTscjsa53QNOuxdR7HFreq0/lxzc2sdzN88lhP2EF4G3xk/Llga9HGkm3huNUGnzjT/DzxPMlzE51/w6soZTN5fW5sG5EibSSGOFI5Gb5V9pOpwJfWEN3Za/bbbTZIP7H1m3B/49o7pyBBeodrWolKEOfK5woJKQo6GJdWFxeXNvHHp0lxbmMWx+1sFbP8VhclsfvY8/uJDxjbitXQtAt7ya7trizudUtLwJZtA0gikuniyfLJbHl6pbcFGPMi/dyM1Jpy3l1fLLcLHeNesIRc3rOiXwXA+wX0QG6C8U8LMQoPGDXY6nrOk6BDLeeKri3hgkYOYb5WgnuWt/u6bfsCPsl8md1recLIowzGsGzpUHNWiVtBtLqO/lEM8us22oRttnQ+TLezQkbZoyf9Tq0OCHVsNIOgrS8Ra3a6GZrnUbx76S5eO4Z7Nfs73c0fImgPW3vIVH7wNjeAfWvCbr4xeKPEN1c+GvhtpD317eIBIjQ+SbgFjsku0jIeC8jOCLiNlV1BJbkZ0dB/Z78Y+Lxc6/8bvFKWulswe5iScxwysgwZJ5MDLbcj92JHI79a0hPsb0MA07yM3xR8b9X8YahfaN4HjcQOYvP+xBkSSQkkXsAXmG73YEpHBGQetW9K+EF7eWr+NPH86aLFM7SXKK6JK8n94vnahcZLBeSete0+E9G0zXCfCf7NPhS31Ka0by49Snia2sV248xg8oWQtkrjLZIJIOMg/S/hD9kXRfEdzbat8dtbm8TX2RMmmxMIdPgcYOMKAZf0Bzzk1o6je50V8XCmrLc+dvhpFd3unHw78AvCK6pLI2JtUlXZaW+WBJZ2Chz+OSenNfbHgD9krStO1lPHHxR1JvF+unadkwzaQEDGIo2zwPevpPR9J0Twvoy6boljDp1lbDENvbIIlBxxlF9fU1qRajcNHKsqbB8pXPoRU87PBr5lUqe6tjVgtEs4gkEaJCnRAMAD2A4GK+MfDpB+N/xGYggSNGBx/dt4wf1r67W/kdTGe4wOo618aaLFJH8YvH0m0bnLlPmPOIYvXPf3quYypJq51HjVwrfEiWR9oh1HS8k9MBkJz7Yr5W8AadoHifQNNk1XRiyR6tHNMl6gRDsR8TbXAGO2TX1N8To1itviJIAGWa709sHgNgDr+R9K8h0KaKbwzoep6XHHqcfmRxNaWm2UhlR8+a7sI1H+/ge9TTrSpy5oPU7cDCTWx8AaZ8NviJ8Qb7X9d1XRv7MsLadil3et5Nu0azh4zHC2N22P5OK+yvAvh2w+EPwUtrXwZ4wtZbF5HmmS3kS3nmmlbLEPkHA7L1qr4q1s6hZy6PLq9o05R2Om2X+l3Q24yrTg+QG+YfKWLH04NeR6LpTwahaWFyLPS5kHzTeV9qvHZf43unARSf9hRXpYnOsRU92cjsnQjF3Z6Dc6obS2iuYtILrdybXubqVUXcy5BcyYLA+1bvwPuNVsPi5p9lo+s33l3iGWaC3LRaQWYbiogbBZhn754PWuJmtX1W9ttKt4JNau2uQxCobuQIOmHf5gSfTpX0n8K/hL8UbXxrbeMvE8Fv4btbc7hZFxLdSKR94hSwBOeR2PWuTDVXzX3HVnSUdD86P2iTN4g/aB8eXmptKZ1u5LOPBGIoYFCoig/dHHJFfSPwP+Ftn4l8L/DD4t/CYaho2oz6r/ZfiWOxnZbZraHzElklj4JfhWVhnBatT9ov9mjw7eeO9e8fRfEez8IjWpRcXVnqcHnSHzANzRJGS559BxXs/wADtJ8U/Dv4d2vw4+EFnL4ksnmuJxrl/E1tZyST/MPKROSo6c9wc4ORX01fMYeyUTy5yS2M/V/2TLi01bWPFnhTxveaVrd3evNJI7M9jNExwouYSQGYKAGYdWya+MpvHHj7wj8Q9cXwxYQ2l7o92kN1qmmSqNMuXd9kaTxk4AJILc1+nLfBvxV45tmT4w+LHmifLnTtP/0a0ILbirY+ZsHg8+/SqGofDL4IeFby/IgtYba4tPKFqgAKdjIp53M3c4ZgelfKVakWzsweN5Nz5m+C+palqXwh+Ks+utCbyCCVbl4MiNpyisxVT0BOSvbGMVzP7XtleHx94emCKUnh08n5uSBBMo4HPWrf7OcMmpeBviH4Z8OPDBp95cJFPe3TO8drZRwNzIGAkMjEBQuGyei5zj0n4l/DrUvjV4j0jxPLLZwaXp6JDbwztdwyzQRbzHM4jUFSxc4UgEADIFXDYmpV99yR873PhjUDBp9xc3UcTS6c6RR/xBSSM/XJryjxv4VLacIoYsvDb2yM7S534f5uPb+tfS3jb9mq+KxXAi026QMqJtvtQVo4wSeC698849K4y8/ZddpQwXTk6cG41Aj8SY8flWEqCbue9h8+5UuboeEXmgGfUtb8uzhIjuIRyw7AZxW9aeDpduoT2+nnCXcRIRuNrnaevBHOa+k9O/ZUmnsll83SlkdR5hSe/BZh6nyjmtq0/Zf1547m1g1GGxjkTHmwXl2jZHIPzxAYyAMULDo6XxJA+ZNL0N/+EufwxoGnzXF5qq3EiIvyEEPhCVA4Uhjknpx61+tfgLwrqnhrwP4d0XUFT7daWaRyDjg7QCuRwcV8U6J+zT468N66uuaF4zlsr+G2MAuVuN0zK5DMm6WJgOQDnAPHXrXYx+Ffj3ooNva+Prq68z7xkvbcAfQyQnH4VtGNtDwsxzP23U+y0s7pnt4JIG8tCqfIwHDnkZ7ex7V+c5+IXj/WfiVYePH8Jvqk73uqacsCodrxWspSKSbjJSJAME8HtXYXnhz9paeRlsPiPLaTFXKmTULMxqdv8R+z4A9DkY9axdS8FfE/VNH+H2m6d4zig1Pw69wniDVINWVxMtyS/klELKHJGe2Rz0p20PBlN3Pqz4ex3N54dOu3nltfajcySyJFkxxbV28AdBgmu01EXosr+GRWw1pd5IPAAhYk4/pXxpDoHxk0rSn0rR/GF4LQyM0EUI0xdyE9d7F2bHXnFGqaR8co9CvbqbxhqR8i1u2lRzpoUxmJsgkAHB77Tn09a56k7mkddzmv2G5bpfiH4gUxHZghXPOcp29OK9I+I1lPHr/wojS3Et1/wl13MiFgCwW6Q5/IVwf7ItprdhLb+I9Ds/ttt4iWea7dpogdOQEpG8o3fLvxlVxn2r0vxji11mx0q30KHV4/DM/26yvVmdWSeT5pJWZ8AFiOASFPrXHXVjtpxPZvG2vS6ZNc3OgKupavKOZx88duP7iKP4vpXxr8TPAmvfE6DTLPxXc3GqwacD5VvOpTBPqw7V9B3PxNsbp1fxB4MMTSE7jErRrnP3sqcFh9a3LDxR8G7nf5t3cWE69Q7lwv4uAP1rKlNcxvydT4Xuv2V2+zvPA99bXF0oXybS7R4kUcgbXPTPGBXmGsfAXx9pr/AGm5hkLxjarSwNhVHTLJwT6mv1CtbPwP4kvkXw74mt3kIBAnBjznp8wwM/jW23g7xPEzrZeXfKO1lcR5I9w5Q/rXuUs0cNmedXyuFV3kfjPceCvG+mSlkRL05+ZRMP0RzmvY/wBnTUfh94X+L1p4m+LN8PD0Ohlbq0SVD5Us+0pguAVAUYP1461+jV34c1OSQx6t4YeZl433Np9oAx/tKJBj3BryXXvh38N9X1E/2p4SsJJOjGNpYHXt8sYkCg/RffrzXS83lJWuckcopxdzoPih8bPg34n8N6RZ6R4ss76DWLopNJBMJWPlbd25VyQoOck8V1nwnXRNc1p9U8NSx3mk6NbNHbzWuJFkkcYYhl4yv9a+XdP+DfhjRPGMuseB/Dd/A1lBLbNdXEcRh3Xi7WeMlAT5aY/H1rvLL4aeL1ltU0TXT4etdDsYrODybiVZbkq7sZHjiUoCQwzle34DzakVPc9OMGlZHt/x1uF0z4QasyRpFC6xo4RQq5d/QfxEgk1zvxrg0Dw58CdOv9ZiggSCXSRJJIECCNpY95JHtnivmz406f8AtD+H/CNw+reK49b8LS3cEXlzxwtI8kmRECWEcijdjJK456+lr41+KvjpP8KbLw94/wBD0s6OL3SopdRhd47eEGWMRpcqd4kRjhWKE4BOB3rllQitjsp1au19Cf49ftJ3OpeG7nwp8F7W3TRXRtKbUZwY0lmnfd9ltFO3eSgJcrkDIzX57yv4h0Pw/fy6S182hls3jwTi3tvtLyPsjkkBxI452oMnk5r22w1XRL7xvJa2mgyaXAW1DTdP0LRnbUrbVZnOy9l0yW4WL7DtCDzJ25Cj92vQVD4q8K+Mbh7rR/HHhN7exhgRNHtdPaaLTdJkBKboxHDKly5VQZLiZg7NyBxXK6ae562DxMabi2jxHw3e/EZYre7gfUQlyf3IfDKyjsVbHA9q73XPHfjGYJa6+n9om3kRYsQS28yNg/KJFGNuM5H+Fex6P5djBaaYtvqDNaxLseV7O/AkA+ZwitHKueBgjOO3NWr3V9FtbaCe/uVjMM4kka5t7m25AZeEEcmevZq8jGYqqpcqV0fqmWZzhXFJ2PKYvHHhTVlmGv8Aha1aYFREYyBKSnXDnnJNdfo/irwpYSw6lpt1faFKnIZGl8tTlTsk42sc5wegOKpazd+E721sopo4pLZp2kVlni+6xyTsfa/4YzXE3XhvwxJa3MWia4ihr0SIpd4htxnGwBt3PA4A79MmuCPtJO9j1cRUy+otbfgfQd/8ffGmk+HNU1jQ/Hy6rLfQkFLiEyxbEBVgJAeq+g719S+BfixqA0rw3rXizw1qUEEFiirPHE0qTeYuN6oqkgHOea+C/h78KNc8aLP4f8D6bcapM1zKi3U8bfYrPfGwcSzFVQdc7Rliflxmv148EW954U8L6R4buD/aV9p9tHbzvH+7Qugwduc/KOwIFfSYHGV1GzukfmHE1HBwklTSPkr4ga58NPFngHxvDrVgkWoXbmTTZ7mx8id5FQ7fLZkBVg2MdOa9r+DK2/j/APZ3m8EX6R3zfZZNNuIp3Dt5bJuj3rycncAR6Cvfrq0gvrWOK/hS4SQkiK7jjdSRzgbk/KvJtETTvAPxnudOthFY2njKH7RAiLtie6t+SRnlcg4A4zjpivZpYyq42bufATowb0R+U9xouneHrXV/BUUltbxWckmnrbqPLbOSWw54wMCv0p+J/wBj0X9mbRipCJpuhyNFu4yy2bD+Z6184/Hn4c/Dzw18XvFWt/EQHStI8Q6QZ9FuEyV/tUFfMUqm5gTncCQAcYB5r3n4u3YH7JFnrdwZS9v4XnlxJHuLN9i4BABGS3br61ilJvUcUke7fA2ykg+CvgBmyB/YliT7FouK5z9oj4bP8WPhtqPhI6s+iQoEmkmTJ84RfP5bqOWBAxgV5W37TfgH4O/Cb4c6DrEF/rviCbRbASaVpaIZoY0iAMsxkKrHg8AMQW7A15/4+/bE+C3ibwtaW2oza14Vu5b+Bs6lp0wVoySrgyQI0QG3n5zXoUsBUavFNnBSzONOte9jw34P+Cfg7pfifSvH/h+6k0JtAvruW5t5CUuNm4RhCcDMO7dgfhX1R+0Jd2b618MILacSC51iMxMD/rEyPmX1Br5t8Fap8PbS61PwxaeL9F8XaRc3M9uXhuYxdQQXUY3RsWwpw3zRbSQrZyR1rs9V8J/E3WdZ8EDTtMi8RaJ4M1AXCT2paWVbIkEuSMg7F/hXJ9BXh5xkFfl5nF/cfRSzuE0nzpn0T+1TayXPw1a1jG43GracF56lZVzXU/HS4kg+F2vzRTGIpEicAjkgVzHx61TTb34eaBcafMt/DdazZC1/gaT95k4V9rHbyG44IwcGtH9pG8Wy+Duv6hM+I1Me7AJ64HTv/k9K+K9lVhKzi/uOjD4mMlucTqmv+IfCngPwzfX92v8Awjv9nu11KGzNGzQMFXywSz7yeAAas/DiA+Iv2XYNNltSNQ0+0uEkS7h2TwXEDM65SUAqMYK56g5q14LtLK28R+ENR1NDd2/iDQljskmTfFFdQIrqV3gorMAedp/Cu58Qwf2DrHjXMrLBr2k/2oBkkCeGHyZV+nyqcD1r6HAptq5x4irrZH4ueLPil40+D2uWuh+GZYPs1zB9oeVVCNNKzEEnb3wAOa7Hw/8Atfi1WIanC1rPcoBM0gaRFI6nCA4Le1eF/F7TE1TxzpMHnbitrbBADgN5ssjNgHnA6Vxd14B1bxL8SIfAHhmAz6hqtylvZplU8xm2/wAbEBefXAr+vuFvDnL6+WxxWJdtD87zLP8AEUMQ6dNn3fa/FT4D/Eqe6h8WaPYrdToqTOuzzFGRhckbyCQDWZqnwR+EettIvhPxDJYu7YkSR18iU9QER8Y9MdK+YPiP+yF+0J4Hn+36v4Kur6xLJILywSO9Vk2gkubR3ddvH3lHf0OPJNKTxFp9tezeYbOe3wRG05hlUg/wrIcZ9iK8XM/DvAV7rDV4v5o6KPGeKj8SPtDUv2b/AIqeH2bUPCmo/wBoK7CRcvscbBuVgC204YLt7A8isafUPjh4ZupZtW0y5EJR1cODIk0TsrGB3jyAGwxdurA4r540j42fEnQ5Wk07Vrqezbaux5yvPUlm27SOOmzB654Gfb/Dn7XHiXS1hj8T6Ut3A/zB1AYt6gBBGc9edpr4fGeGeKpa0HzLy1PocJxTTqL96rHR6Z8SY7jUng1TQ8iaaJ5J4YiwjVOQgjUHEKdREOWbGa7C08e+CNat7Sxl1I2MnkuEt7sGIFjOuVkkcDHmAbp3J5QeWvWuc0744/A3xpPLN4p06GK7mICKVUuhPfzCFKn04rs9R0H4K+OrOOPT9Tl0yVmVPIluCqIOw/fI8bBuuQ2M4PtXyuK4Yx1Fv2tN/cz2qOMw9X4ZpC3UkLyXl5pt6kzSzu4MW0TEyABXRV5WR1z5K/8ALNBz1rCtdR1S0mhLwRpaTyxxsLhf9HMUL5If/p3jJ8yU/wDLaXYozjFJJ+zd4hijM3w48UWYkUsBDsKuT1ZFMUjja3q20joOK4i78NfH7wy0xe3GoSR4Z7dJYZcmM7kUQyMGWIdVwCPMwzdMV46m4aG9XL+dXTPe72+gkhSBGecRFrZoZBieaa4cSzJIf+eszYeZjwkI2tiungS9sLX+2768jultXE/msOJZSM+e2eiJ92BOpAGK+So/iJf6E3m+MNLm0+YKUlW9JhRo2fOxJD837zO+5cAlyNiHYSa6KP4x+BfE97EqXs8I8lZRHdSKYoivH2kpb+Z505/5YQJlUG3POa29tdaHB/Z84dD3C91n7dZOL1kl+25sJIQdufNbzV09m6eY7fvLxumz5Gwa6KOwax00TaNKl1rviGOQwT43GwsH/wCP7VHUchpZP3FuOCygBMivOfDNpZ3959mtLQzpHbu98LiYW1jpdrM2GTULpubWW5f5r3G6d0/dQxk17tceGpovthkacS3csZkl8r+z5L28WPEKeQ3MGIubG0Y4tLTEs4Etc8pmU7xPJ5LaOG0TRLKzWa1RhbMkpJeaRuTCWHGD/rLiToqAqcZrClnWbWrc3SJe+b+5U3EZWK4Yt52ZB2WQ7Z5B/BbRKD94Gu21tNM0eG20KOW1mmuo3neW4nCWy2gzuldsh105W+8MebcyYRflasBNOTS5bT+0YTE8omUR3siuqSTRi4eO4ZSRypWa+dMhIjDbLyWFQtRwjfcwL+ew+zyWNrbR3M1wnzXDgxyxwgKyKrAZTcrebt/hRkB6isWws9UvNLuF0y4migtmTZBKGkiKsSQ0pb5sHaW9lwTxiugfSbqa4lnu55biR3cTSy7IzNKD5rrIAflwGElx/CmYoBgqyjp5tNSPR7zSsylNQEUlx8yxXBjkI2253YRZLsruPGI7dCTtByRjPNCNVS2i1e6t4Jbc+VMI0G1lJUMojhkxjI+bpkjJ6VoPqV7YXEurxX1zoV0pJcwq9vJk8/vJuE+gz0xXpslnpV4+4Sm9hVkmRyyILmeZMl13YAhIVmUclbVd7fKwY46RWslptjnnvXvVXZakJIGhkGRuUZ/fzk7sNwqFelK5LoI6nwz+0j8bvDtrDJp3iKDW7MKUSK+Us+AcHHOWIPcV7l4e/bZ1oh9O8ceDZd6sn72xc5Y+qxYLDGevTFfKt74ZM8/kwtb3dw0RQXBEccjsgG5Y9hUKgz8uFzyM/MSBkWXh7VLgagY72W4x5aKHnjdMYyB5q/vNvfjjBBJwaPaGdShZXPcviN8QfhVc3ep+JfBd5NFHdoBqvh543iZ2x/x92Um0LFdxDBB/iAI71Z8L67Y6hPY2R1qC/dUa80LVrLl7uLyx5xjh5IYY23tm2GfO9VxXz6sWspstJtKk1F2mQRJGFWV5eihYj5oc54G5kGf4u1dYnw91e71Cz0bxV4Wn8PMt5PcKtiyS6nPPabcZggd5MMSVfULSQxxY2yIQww0c6R1Xj/4k6pp81rofgzy7jV5lMRkjPmQW0E33o4z0lgbHyR5LxkYxxX0h+zf+zgfD1vH4m8ZQPFcK/n28MxDvJg7/ADLhmyWVSMRq33Qa0/g98IfB/wANNJuPid8Rryys5jvntozOtzbacshzt85jied/4mxycYrwr4xftK+Lvig0ngv4aG603Q55Fge42smoagzA5EH3QqAdcjpyeKDaFI6347fHrT/DnjzUb34ewLqOu/2dHaf2iAJIbQIzGVFVepzt+bpjOK+VtN8O67f36eIvESh7+/Usolbc1yzcnCsdzL3z+dbOl+BrrQ4pggjOp5M4kmObaHyRtKyMitvMZYGYR7tm4FgiZYbcU0UWqzReIHaW7leJI767nt4Gt2IBCMybo7VGP+pnU+U4IG7JNBvY6vwZfXOk6Te6az6e2pbZJrx5V3Wc0MqmNYb4D/WWrA7UmX/UvgkjFc54m0ZtMtI2061u0kie1Z0eULf2t0Qdgd/umaNDjzT8l1EVUEmnalBexyTWU5urLUIJhbpM6RQ5uHHFq8bbY4L6ZTlYZSLe+j+4wZhXT2ekX1/4dyqXGrWUm6C2tLWHyr+ySMZltLcXWBKoYb5NKuSsigE2sjjbTLTsc/4btrtrcQLst51uRcRR2qGEJcE/NNYO2Ps0/JL2zY38gCrVq87adIYbZrlbu7aSKCKQWp+2qPmudNmbAsNRTq9s+DLyVB3Co726vdG8M/aNYul1HSrqZYlvxbveHevSOTDo2Vxg2lyUu4z/AKt3YAHk/HPi9dS06+0PR777XLPBEL++RkupBZNgBZVIEepQ5ZUhmUJewylY+SRmouzuKyZQ1vUY9b17U/Dml/Z7+wlm2anMIGS31W4AzsmtCMwalEeJnIy2C3Q19JeGbLT/AIa+Em13Wpw4hRC+fvKkfMdsgb/lmn681H8G/BOk+ErKfxP4iuPItrWAt/pjpciCNBgtJKB+8nboxPPRcnHP52/tN/tBw/FvxBc+EfBV6U8PWIJDRIqSzuCQBsVlf6nbjFcjoSrydti1XjRXMy/4n8Zal8TI9T+Id45nh1HWrbTbSAnckEMZLb1B+6CVII4rqfEmsNBqOvXljGtrcaY/nSOBnEiqoBPr+Fdd4q+BsHwr/Zo+HWqXurzxa1r2rWExsJURQBMshkVAuZG2BhkkcZrzXxnFJG/j17XLsJSjY52k7eGPRfxxXJPL/ZPQ+kyKMa1aMpKyueS+L/FuoeKdRudQvpTJcXTi6luJju8xyMsWJ+7GCflH0r1n9jm3ubv40+Ip7XzWMHhHVxbyH5W3ECNXb3JBxnua+cA8d0XsLWWWSJAHupBsWP5eAN5ONgx07nkZFfpf+xZ8EJ2um/aD8avNpXhrS7VrDT7Zw4l1LB8x7iZcZKmQgKpA4XNPDuWrkfqnH+Kw+Gy6FCKV32PINR8N3Xhy8uNF1G3bT59L08Xz28w2z+UIztnk9S56+9fqTpNi8ej3NtqsZMviJTPczOpyPNiATIPsFr55+Jnwr8cfGXxRY+PidP063uYZbCZZdyTx2bncshCZL4GAEbp3FfVtrqF7qc7vdq5hQBUAUDhQACfQnGaxqJNan4DTvzSbMnRNJ1gx6bJrVxC39nwrCqoeSoULzz7V19vF5l1EGcrCzjzI1+6UB6moQkPOLZgfUkf0rTsbYSB9r7AVYPx1GOP1rnmuiOmlOz1Pj/xjoB1n4j6nrHi6Nrj7RJPppAlIgS3t9ksMDJ0yfMLj1zjtWbbaFD4j8GeINXmt0luLe4FvDBsWN3e0+RVQDnBAzuHBFed/tFeM/EOmfGPxnpmhadLdaXokGmS3jxsUmgmnRv8ASrQjI8xVUrKGBBXbjvXjPx28X+JvhR8LtA+JGjTnTdd8ZgR2G8B5Io9qtJL5e5owxD4yRnOT6V72U5a69WMF1LxNVRpts//R8vtbLVl1SfUdMUg3d09rDqczERfITlH2sTAzY+XkKe5NekaBp8Vk/wBteOWy1O0Yl7y5ije6s27JcxLgPbP0LqCMda1fD8VxKxs4zFqM+rWygQ8JaeIbaMDD2zdI71B8zJy2c8V2FrdaZBFbX66ikdkuY4dYurdmkspOgs9XiHzCBz8plOFUck18Oz6y5wHiW0vpltrK0tg0kkgvZrCz+e5jcDJvdFuGzvQdZLZT1LcV0Gh6XfX7Szz/AGOFdYZVmdxjTtTZQFBYcmyvcDBPyjdmuuWxtZ7Qw2mnXGmzWLG9u9KjYPfWEW4/8TPQph8txaE8vGhY7Tir8F663P2i1Wxnt9TXdDdkEaNrhzjbNzmxu1+6d5HIJxTsBenttZ0y6sriKfUp59GUiGVoQdc0yMYLLIM7dRs+ehDYUnGawLCOPS5NS069sNKOl+KJ/tV5ZvKx8N6thR+9tZNuNMvFwPlbALDOVIBPR+J/FOkeHtDvJfFc2oadJaKE+xSuI9Z09XHEunzEbLyE/wB0dRkDmvm1tS8XfE1r620wrY6Fe7YzbRxtH/aiKBiW5jk2/ZXwPmxksc4FcteokXTinoY/ijxKmj6tft8LLm/ktzG8OqQ6nEJ5Yk5+Rrph/pLL1Rs5AwM4FJ4b+Ds/jvSpfF3jjxNssxaxxXV286CRotxKJcXX3iwxhUA3DoD1r6I0vwn4Z+EvhSK68Z38cO7BitSha6uSRkJFG43sD90Eqc9q4BPDuqfG281bxB4l0T/hGfCnhCW3f+wrINDNfyTsQjXat02FMkBc/Maxo4lSdmdaqeyV0db4A0jVtSlTw18A/DTapChWO51K7t/s1oH6O5EgJmK4HJZj6AZ53vHv7OosNatbv4ueLLzU4puRa2si20QYAkIpKkFeOmBn17V+kulRWPhzwhbf2RBFY2otkCLAFVGYouEAHJLds8mvlzWTo+teFtR8R67KYIdPuGkT+1f3Rt2i+YLh8HBbHHU5r0HFLVGdCrVqzvE+g/ANnD4O+H9uLiRba3t7YMPMEaEFlOE+RFDHaMkjJrU0N1l0m31K0KXCsiszg7tvHIX0/GvnfwZ8bfC/xBuNP061NzrN1OginSOIxrZyr95ngfDiIgja+MEdOteqTaFHY3Bu9IuJ7C7hfYSiObeQddjJjAB4JINZc13qctejPnfMjzb43/tT2Hwp8VaT4XayV5NSwrXNwcRifBZIDtydzqDtPTOOa+qrJ3uLWC48oxRzpE5B5KPIm5l9RjPeviH4seBfDHjDU9Ss/iJdWsUl3ALtTDGzPEYxsjuBuGVKNggd+g619E/Bjxfrnirw6V8QgR3mms1vJIpwtzsAEcwB/vpg/nWrVtDCWHsexSxDYwT72K+VLWzz8SPFssXMhm2n6MkI/qK+sUkQKs7kBMjJ7AV8heFtRe5+JXjhiCQt6gX3XFvkipZlG5ofGLix8WxBS4lvrJGUHBKi3dyOePzr5v8AhT4lu/G3wr0l51tNckGpvBFC+LHKRxvlW8rlyvq3Br6M+KReaDxYJ04fVFVQeMrFYStkfh3rwzwT8L/h34d8Aad4R8Va9stRcvdpdh1spIBLE/B3nLcnGRWLPYwdZR0OZ+2yeIddTQbGxEWsSvIYrS5CRBwpXDJIMKQcknbufC5xjmvevDn7M/hhlk1j4lak0jzbS1ujCC3AX7oLt8599uK/OvxV4g8fXPiHX/D/AIQtm8QafZXqSnXIYJze28IX55Yo1GVESfKR/F1FfpVo/wAIb3xv4e0h9c8W3V9o9raRPBIsmTcR4yJHIzye2aiTOnNKkHFch1L/ABP+EXw9g/sTwfaHUrxRsEWnx79x6ANL149yaz7WL43fEiSSGFh4K0OYKC8O2S9dTg7fNkww9woA9K9D0y0+F3gO3W30yC3NyqgktHukY49QM1Dea/4q17/kHoLC0HSWTMQZT0wWx/KnCtyHzyjKSPLtf/Zo+Gxs476bVCuv2EhkGoXMnmtISfmWZJN4wcnoR7VseEdR8H/Dy2n0HwGlwUlbzGhkeSa1ic8yG3jkOyNWYlvlz16dq6E+Abe6nW91W/mu3Y5MaECDn++Cfm/A1bm8PwSXZsIWSDyirNgDDAjop9OOlY1MXcpU31MnxBrviXUYnt767ayYoT+6TzcbmPXaE+8PriuLjudC8PSWl7eLPFNcu0UtxKvnSRBR12nCqpxkV6w1jcqCXcCZ1AYEZAAJYfpVC9tLK4tytxBHdtKxMiMMhh0H0xXKsRdmsY2Plv4R+DdG8H6Vqug+JNcMseqavJqMYtokdZEEeIZLlmYZPP3Rxmve4dd0HeN3iSRpW+8WtITyDj+FyAMdBW+ngHRHuIrhIrWCMRKiq0RfIXswDLg1UfwFov2gtLpNqqZ6oTz74B4rdYt2sOxRvbbw7qgUS6/K2MH/AI9owP0epBo3h1JEZPEiKjdmgyePqxrcg8GeEcup01c46YYfrmqH/CDeFI1RjpojfJ4cls/gG4pfXRxjfQvRx+HIhsGuLJ9LfH8qYLrSUn8q21cE46CF8/pmtm28J6AsG/8AsyFvxIP6tVKXwd4cu8q+lrE3Yq7D9QTS+umnsEVbiSJBl9SVVPfyJv8A4mqPlWM0ZaTVrd1/27eYD/0Gn3Hwy8P3XyzQ3Cp223DL/Q/yrJPwi8MmXakl7Ge3+ksRn6baPronhkZ+q6Vp+pWk9k95ZS206GOSF7a4AlVwVKnC5wQcZ7ZryiX4BfCmDRbPwna6RY6Vpen3hu2s7I3UEN5OFCLLdsFLSsB90E4r2OX4WxxXCq95cugDEET7SMA45Kn+VUp/AfhzTYJ7nULrU41EYbzPtO7c2cBV/d9Sf50fX3awlh0QG1jgt3tYrm0HkhY41ht50WIA4AYLG38+awNU09b/AErU7WO5tZZ7iymjjzBc4LSRNt/5Z9Cev5daL3w7pJ0p9Tj1TULCOP5HaS8ULFMR+6Sb5M/M2F/GuW1H4ZajrMMeoQahqNlqNvCrGyF8rK0zSAyQylU5SNfkDJnJbPasJYplewRx/wADtM1/RvAmnfCDSreCwubEmWe4jla88svI37y5UgEOSpEcbH5R2r2y68A2Ol2skMC3JnuiTKRct528/wAQlx3/ALuMDtVfwF8Orn4Z6da6Rpt1NfSz3Uk5unXF1eNKxcm4bptj3YAOPavYkF4IttygJPyhj08z1+lZ1MU5GiPCk8O6jYmVLnUZp4oizhHQy+XjoCCM/pUMvg6XVAzGwtrhZ16OCCy+nTiveHU20k0iWqzTMUXDH5sQjgl/uNu74NOiuLkEn7IieSNuRjBz6Vx+3Z1o+aLr4bWf2dI721uFaLlRakKAw9Mc0+DRX0e2ZrXUNQss8kSMx59eeM19ESWqWp34dWPXBBFNYx3ds6XKxuD/AH1yf0qvrA+U8J03WfGNqqvpOuS3AHRWKhh7YU10kXxO+Imm7jqdhb3kff5fmx7hgc10z+ENCnYzeQ6OxzuiIjA/A80mp+E0NrGLS/d37K6EkfU96uOIfQ5XT1OIuPiloFw2zXPD0ca5yxii8o59cqx/lV20+IPw9vmSKO7uNOjLAFEnfGB/ssgHf1q5J4O1edGhENhcDHG7IkPsT0FcvN4Q1uzdzdeGo2hxgLAyyAn1zWv1uXc6YwOb+Lej3fi7Q9QtvDWppfaXNe6dI1rJGiOyRykyktu+ZQm3pzyab8YLfw38RvB+k+AfFW7w8sNxDcQLbZ/dxQMpDEMGQltvfOPrU0ek6vaa7bz2+j3lyqwyAWrQsiCR2UAl8bcAc4r17UvhxfakqebeW/ntborxzoSEYD7qOOMetZvGO5agfNvgn4WfDLwh4i8M674c8SaoRoMuo3EqtcrLE8t/FIjukZZRFISy8qMHHI6V9A2nhrQr3UrnUtP8Xw3U0jDYLq3V9igYCgqV475zyTXG3XwbvYrGeA2UD7z8xgfDnHp6Vx8nwt1fRLV5tMFzEVx8pzwfxxn8KPrPUdj2WT4d6tc3u21t9H1dHySQyq/12ndWLqfw8hjgMWoeDdpjzl4Io5AfoYyD+leTQTeNtDKXZ1SONkbCxzKVy3oSGyPxrprT4ifFa2VJLe2+0KMg+RccZ9fmGP1reDjLVi/eX91mHqHwq+GWpPFNrFldWsynKCXzAQR0GyVWGPx4rltR/Zg+Hfim4uG0+WDzWXdG32aCZo3HPIUI3bqGH9K9g0/45eILRAvifR7h3UkEzWgmUDvmRSf5VpWfxa+HWpG5efSYYpGwGaPfbv154IrRQgTOrXSvzHzxYfs9+KfCWF8H+OdT8PqkryPBY313b28jvwHaNpJUDc9lx+ldasP7TXh9lg0rxzPqca44uIrS+BA7EyojfrmvYotR+EmpTB7LVL3TZZCcrDIsy5PXIwf6V0cNh4bNn9nsPGFoVHP+kxmNz7Mc1XOcEq9V6y1PFYPib+0poBge9s9IvQoJcTaZJAzDr/rLe4Kj6lcDuCOK8s8R/tEa9rF/oXifxTomn+G7Tw5q0Aiu47iSb7YGPlyLEhUEqhBBAJ9RxX2jqOhXN1o9yLaex12zNvIJoLSQmaZCh3Rx8/fYZC+5r8t2+Efjj4a6fNd/EvwvcQ6P/ZRlt5Li9iltrAy3Q3M4fb5c2xgoU/MTnANb4eq0VCTa1R9J/tr658OPit4K0vT9D1eHUNe8PPFqoihfcI7VyDIrkcZbPAzkdxXDftZfG280X4bfD/wT4VsDc6hqGnRrPJc27m08ieAKscOdollJ/u7sY5rlPgz8JNP+L41XRHuYNC0o2OPNRwbxBvBQKx4ZZSPm3YwOlfVnjTw34X+KujfDzwndX8Okf8IFPBPJeTxAbDa2wiBy2EVS/wA3zNhu1e1QtJpsidkj8s7LQfEHhK0k0iV77TNTl3SX8IeKRRMx67ZVJKgfdG7jsOmKccXxCgh+zaF4ignEuQ0F/ZkJOD2JQHn3Ir3X46fDTxP4Q+JeuWNtezeJ1uRDqLX0cZJSGYZ2sBwoXtgnNeMweINUh1GJbkFYY5QsBKEGQEYyueuMc19Zl2JhB2Z8Jm1CfM3E4O48P+J7eSC9fwtp95EB++NvOi/Mf4gpCHjsDzir03jrxF4YOn2/hrTb7QAjDdLZzT22Mfxl4iVfPU9Qa9RkutKNjK0WGDuQXTLAnJ9PWudWKZY2iinVbcnO59zMPYKQPyr6R1aNSNpnhxr1oG/onxt+K/xD0fTvAd74jj1Ox0PUv7QhMsKG5ilhffCrznYwiZjmTdjI4r6F8cfGf9pD4sfCm80u68CW15YeIpXQajpnnJAGtm2s0YbeWDFSBwB+FfM0s/k2kYtWiiEgKMYkWJpCrZPnnP3cfpX6r/sq3d4n7Ofg8XCTQL5l6widMYVrmUggN/Ac5X1GK/P89w2Gi20j63JsXUm9Twyy/aL8KR+HvAHhnxLpmr+Htb8LXFmUe7tSkErAiJkEgBADAk5OK+tPj5dw6b4MuvFludqWlneWzuSNphu4SNxPoHwB654roNV8LeHfGsJstYsre784SRoJYlLRyOpVHBA5w2CMdK5bS9E/4Wt+ztqXhfVPnvvs13YTITytxYMyhWz0JKo4/wBk+1fJqEb+6fV81tWfhX45j1K18UeG9aNnJNHDo1pdoVjdzJEN4dztBxtbg5wa5z4a+NtW8KfE+z+J8VrHqcuiSNqEVtPIFEjDBQDB3AgEY7+1fod+z/4Ps9D+J/hj7bc/2nZ+NPDM2qNBex7/ALGJZPngUdkVido+te1ePv2cfhB4p+GOlJqOjRWN9Lqc6w6hpym3uAFSR0DblI2HZ82a/oXhjxXhSwX1CtH3bWPkMyySdWrzx6jvht+3v8IvFVnaWXiNr3wPfCPLyySST2czOTkCVVLDbjpgdea94EP7OvxYuG/ts+GfE7lQwkk+zvJzxyXAYH3r8M9Y+H/hbVNC8NaT4D8YJrN4Y7u5u4NRhay+yyiYp5SzNhZWfyyAB0x71ZutO8Y6XLe3cnhC5htp1KRf2cTMI2xwS0RJxnnpXNH+zMQ70qzg/U7ocP49QtGldd7H7Y6t+xX+zB4jt5Db+CLe38wYeaxkdMKQeVCNtr5v8Z/8E0/g/rFpB/wh3iPU9EubXcESYxXKDOSAythtvuGz+dfky/xJ+Lvh1TDY+KdU0shkjCmW4jKtgkcv8te2/Dn9tr9oXwHPb27a0uuQnd8mqRbxNjqqSI+c9ecHFfQYXKsXZPDYjmXqeZicPKirVaVin8ef2Y/iR8EILSw1W5tNR029d2imQtg+WN2WRlOPzr5s1Gz1/QLGW6XzYw8bCKSF2jLM+I2VRkgj5gOQPUc19bftH/tVa1+0HoHhqSXw++iz6RNN5rQzrPaTb12nB+VuOvSvnX4vau1tHJowjVY/7PhlDA7QryOjA57ZIH+ea/Tsuy9VcuqPFxXMkz5GpjaixUFTelz7/n+A9rb6vGNFv7/QJY7eXcE3SYmRlALEEE5GexAp3hx/i5b3Lafb+I7F/IgkdRrce1Z4UbbtRiAdwOcZ6+9fX+s/s4eJbe3fWvht44aB54BcLHfRm5t381d5DSKRxnuCa+WPFng/4m38uqeGPEl1a6Hr+g2a3NmIyHiv1B81drEnGW4IzX8YZ9+7xM4La7/M/dcmm5RSkXf7e8dyQLceOfhxdyafKWEt1Znzo5FT72EkDhFIz0APpXnWs+FPhN8TdCmn8BfD+61DWNxEM+n2/wBgltp1+7K90PlcA4yqjNbX7NH7RfxV8R/F+38AePLtrvTdb8+2eKWIoLaZULIFQnqwUgj05rgfAcPiGG7guNO8TXHh3RdQ1N106bd/ozy+ZhvlGCRnqK4YVb7Hfj4um0n1NPTtG/ax8HwadPHoxntNMWe7jtnmWSRHk4lmaMjbLcSdFmbe8fVcGty1/aKu9KlgsfFWgPprBWiuIXjl8i3idt3krFJ82xW+ebBMt2+RK4Xivo7xJ4v+OPwvguJ/GENh4x0ezvEsIbiHMd0Lia3+0BWQFjtx7Vjp8R/gp440exbx6reHp9ShF0o1a0byZ0c4Ey3KLgoT0IoczzVOnvI5i2+Ivww1e3jks72J9VW5F5512iSzrcAYW5eIBRNdKOLW3/1ERw7crWimj6Ld2kQimheaJFbKSm7SONJizB5D805SQmVjjNzdbUP7tBUeqfsj/DrxbZS654P1cRNsYwzabKlwgY9JNvyuMd+M15DrHwM+MXhWVJvB2tx63Z2jq0Yg/dT7o49iP5chAzGBlFyRvJZua5/rPKzSNKM9j1uXwNLNIEkjFpHAzJFE8hlwEbfiR1+/GhbzLqRv9ZcMUyQnFL/hHLxLW8juFN5C8gWd7h9jSo67pNzAgJ5yLh2H+qt1IGNxrxz/AIW98UPA5GleLvDssENuI41hMbxbokJ2W4kk+9ECTLKRkvIx6AV1Ft8YfCviaxt7bWJJrBYyROkgIW4Bff5ZYDGLmRUjkIz5durA8tV/WlJE/UGtSKVJLm/WwijlazkQqHaNllaOZyzbsD90jBIzJyDHbeXDwZCtaV5BLZKbcXKyT3DOs8xXDSuR+8dUHMbP3/urhRyK7fw1HpeqWkus/wBuh769kmZ0AGBE5V9pj+8WbKzygf8ATGEfMrCuWufBWo77SO1l33EZzKzMDIJA5A5HDMTwAPvNntWyaexl7HUoxW1lFBbXa3Mkzb5YokkwPLkGQwyOOMFc9QAzccV3OngWbSo8UZBwiZVV5ADM5C8bRuGc99q88g4WieDdd1FrfUZoECxSTMY922Mw+WxVznoZypwf7iM54bNWrbT9RvdStbJzJCssjAAIWea2j3OZSo5AbeJznGC0SfeBFJmVZdD1X4eWFvaRN43nYRXNkJkt5ZCCgGMNMM5OEz8p/v4xXqWvX/wy8G+AV1j4kWq3Ova3ChsbIArqENqgxaxRSIfMhIVt8rr8xZyR0r528SfE+18Nz2fhjRtI/tE2oR7uGVtscW3/AFVrg43AtiSQj0ri9QjudZD+NfH+tM02Xea7C7wI3YAJb9kIf5I8nleRWsdjiVLUxNUsvFHie887XtQS+0+JwwjuZcW1kqcrlgQJnG7DO2Gzjce1biW0lgbpLKfy4ZEVjd3CbbljkbUhz80Nu/Tzlzg+241Z0zSp57uGbU5fIsInMWnWBj3O7AbnS4GRunwd2zgspJHIrOdrm/1hbnSp441svMnW2QG5nhSLiXyEBzNbnJ86DHmxcsBjmmb7aHSanp8M1klxou+3l010uJbaWTybhJm5WXzMkJeDnZOAYrlPkfrxB4c0i71GeC8lMbtIJIoHhgDeYWyZI/s8hAx1Mlk5ABy8Z6CqkFtPPf2V79qFrBY28l1JHcq1xt0+4wAHeLIu9LkbGyWLMlk2POAGa6PRdNjZLq1VAkcG2ae1u7pN9tG/+raSaHcNveG9QGNxhW5zQFzPt9DvLee0tUtDNbrBLaMqg3JNqWPmWqeYQ1/YZyTZSFLm1OWgdgorvYo/KRLZpRPaTxBLR41/tAzW8Rzt/ebDfRQnG3cVu7bHDNtFYVrqrahBd6vcq0uktcfZlu53W1gluVCpElzICRZ3vObe7GbeUFQ+GbFS+LdUPhaVPDxsLjxF4kv4/wDR9HiK2t4ZQN3m3K5/0WWNQX+1Jut5VUnvimlciTGeNvEVp4Psrfxst6r39wjWbC3VL2TVI2BHkuH+S+j9YrgCdP4X3AV5B4RsNcs9Rm8Ya34YdtCilZ4NP03P2TR9QDbhPNG4ykhic4iYyGI5JYEgDqdL8IeJvFOv2qeGU/t/xfNC0N5fWygadYt/ehjb5GuI/wCO6DBDyVUkgH6i8N6Knwg+BGv+G7WZfEOqah513qd0wZdv2uHyxsDjJOMspPO0Fj0onG2gjw7w38R/AXxT+J2m+AxNLpvgm3czSoGEpv8AUk5EMpj3AKp+YA9f4ua+8YPDPgyxun1DS/Dmm2t3Bufz4LK3SVmXnG4of5V+anwS0LVb3QPh/wCG9Ato4Q2sXz3V7Kqwq4hJfBbG93wMbgMGv1FT/WXCEcskhA9dwwMfWudc0U3A3w0YuaU1ofg74g+I/i749/HnRdf8UqIbP7eDZWQZjDaWsLcIij5d/dzjlvmB7VFrjXV5H8TLu2kIivLwNEobar5YAhy2BxWl4Z8JeJvBfi3wxPrWmTaY0tzdBHu4mhDMDuIBcDPBo0vQdT1uPxbpNzAWN3qMKxQvlC6u45XPUfSsvaSfxH2uMxNLDqLpncfsw/s03/xd8WxDVrc2vhHSnD6mWwFuZIfmjjQ5wUz19a/Va8tLfxhqMFhGWsPC+gxCG1tkOwTMuAGwPpk1fOjaL8PfDdj8NPCOy2keLdcypgFeMsSw/hXpmrZuJdNjisobWKWONRGXVgTuUYLYHc9azqSsfK5rnFXGSTm9jXt9ItZZCzS4aI4Jz8rEdxWtbQQsSE2nB6hqw7KYzAWt4iw44Uqc/nWtBFNbEpGNynodpP61xTkcSkrWOmS1i2g+1SRJbpCxH3i6g/7pqlDJcONqrnFW4xdiCUBAGGDg8E4qCJHzX4x8NxD4wa/deWJV1qCOCWLAJcSxNGGx6KV69s18Tf8ABRd9H0D4OfC/S4YUuLmKZ1ik6mNYY4kkH0JFfaXx71j4VeG/E3hfxF8RNRuNP1S7kP2LyBKY3SBwZzMYlbaqBgSzYUDvXyx/wUGg8Pa18NPh9qMU0N1YPezLb3MDpLE8LpGcq6EqRjBJz1NfU8J41QxEec8/MqjdPlR//9La0HT7GaytrST7Bq2m63KHtBHmDTdYlHzGaykwPsOqL950YAM2QFr020Oo3Etx4k+3yWs1kvkS6lPaF7hYun2bXrPnzrc4wZ0AGOc1l6TodxBv1BjYzprFyyeay7dE15WO5n8vOLO/Dc7gQdxPFN8R+K9J8JwWd34svLm0uYDtgkID65YO3AgnwP8ATbZ+h3KRjFfB152R9QaN5a32yz0Xy2smQnUbPT1n2yQ7Rze+FtSP7ph/HJYyMxIJGM15rf8AxfstNub9vBIh1zUJwEvrg2x/sXViw6XtpIMxXiNwTBgMckda4PVG8Z/EqK50qGwt7TSZpBP/AGJZA/ZDNE2Ptzvn/R3IHzRRkE88gHFe4aZ4V8OfDGwXxT8RL6OOYj91Gi7ZXDciO2gUk4PdiCxPJJrx8Vmsl7tM6KFGUjkPBHwW8V/EPVYtR+I97dSJbqZoo50eSSCI/eWGRuLeIDhQ3zDBPcV7XpmuWOki58LfAfQV8T6xaI8lzq7k/wBk2jRjOPMAPnTAKRhiOe2KitfD/wASPjR4fuJ/EMc3gD4ZWUTXE0EIYXmowxfO6OxwwBC9h3r1H9m3x58P/FvgXxtovw80pNO0vQLUsrpEY/M8+KYrkkAsQoBJJJB61OGozn71Q0nWjT0W5wf7N2lW3xC0k/FP4hQnxB4luml8mS5YPBBGjkKAi8DBHBU47da5+6vL5PF3xb0uK2NzaPeafJJcM6xQQsjytgxn5mDDPQnGPevQP2OLEWXwe05WJLTRTPg9RulY4r5j8UvGv7Vmp2F1eunn3DulsHISYopwSo4LKT8pPAya7GltE6cNFTkuY+mdR+L413wtpFjpMTasr2cGLy7zBZW7bQN0MAH70rt4LHA/Gvnjxb4zvrzxGts11c+KPEtsD5UR8oGBAMl3j4hiVf7zHcBzVr4c+A/iJ8WNNjS5nfQoLSxjM9kw/wBKlznZG8vAVZAOQBk8V9J+DvgP4JvfAl14F1bSYrLUXDC/S2kIdHPKuZOpGMZoTqdGfXYX6rhWm0fANlq+seIfH+mz3WovqGri7ij8/TLiWGxtdvzN512gE1zIBldijywGOTwK/XPxhY6xqelw2/hzWJdHuVfe80cIlWTKDAcs3GexX8ea/KzS/A+s6N8S4/D2hW813Omu3EeyFCFWFETa4PTZxyfXFfrU6MJQZhhxHHtGfvFVAJ/Cqpzalrucuf1ac5KVPY+LvjnYeN/CHge31y0tJfEb3V9Cur2qy7r26hiy0YEzfcgjcK5CD5sbT1Nej/AGW98Y694s1nX/AA8vhnVpFsWiMVw7AwiLCJHjKpGOoQ/MDw3Wtn46aj4l0fRNJGjeG7jxbDM8xlt7d9jw4RiHJwcgEZxW34Q8TWHhTSb/AMWeMEGh211FZiBZCHmdhH0RBySCB0HUV6Nz5Gql0PWodf8AEejs8V8q6iCDsYhYpyB2GzIf6HrXzZ8M9eg8Q/ETx9qlpD9nmkuXVo3BEjGJrdM4PTBB+ppdT+JHxl+Lk95ofw2tF8LaPMhAv5jvvZl6MwzhYc9jgkVQ+H37LegeDdG1O2g1LUdW1XWHL3V8Lp4lX5vMdA6nJQMATuJJ7EVlUkcliX4/eNbfw9LrNtdkrFe6vOglU7cBNMlD7W5+Yc/Q1h/CjwboL/2V4S8W3Ms88UIviZnkuneIocYeQds9Bn6Vv/tD/D3XtY8DaN4T8C3EWs6rperLPIl2AUFrcK0c/wAwwJGVSTzknpXoHw6+Emm6DqN/r+pysjXJRYrEMTaR7FAJUHkZ9OlcspipHdeF08J+B5NUsvDJm1ebXLmW7WCP96sRZdvlb1U7E7jea3BpfiO9HkXF1FpOm7QBa26q5RVX5UUj5VA9FBxWw62IGy1SOGNevlgL+vWr00DvGBb5zjOcVDlcczKs9E0vTJ1vobcG62gCZ2Ekn/j3I/KpJ7qPdJ9p+dCeh5OffHf1PrVuyieNSbo7mPT6U6SOzjV5ZF3AkcVliCOYqRlmHlBcAVauYFZxhB5rAcjrirJh2P5sHINU7iS6kmEeza+Pve1cNQcSBlHmvCwLSMO4/rVQW7E7NijHpWjBa3O9RM29sVOIYwx3Dac1kyyBLZWUZ/hprwMT8vSraJt3YNSDngitoCMtbZy270pZLcvyV5HrWttKqdo61AzuBgipkNFaGJwhDdBU0JRT8y81JGrlTVOVWB61BZf4MgIHFSyGJACy81nRkD7z0FkeUAN69fagd9RkoheR1duo/Gqd9BDJBF9oQOqE/Ie/p+XWrRffmRQMrVe8eeZFUKPTPpSZfMctf6TYXULxyxIW2/PFxtc9nYeq9RWrp8nl3sJaNVmDSSM6gEjJH9QCPYVmG28p5CXLc8n2rcjsmEqNAdxK8n2xUBzFj7OsboIwqqCSQpyjE/3s8g/Sp5og8apxwdxqQ2kWWZWOM01reM7sMc5xQNFGUsE4UGufuLmdAQsWc9a6Z7dz/BketVnib1/DFZs6EcwLszNiWJuPrV47FX5UIB9qu3EO1QVIz9KhDvtAYA1zuZuQqw2gbcU8hWmVSO1SsiuV5pWgX7Rw1HOBTZ4I3IZwOemetPF7bRjchCn+8WHH4USRHB2sOp61TNs5f5lD579KANaPUBdx7HvSyhuse0Af1qeS4EWFiEbe7nLGsNrJCy74wD6jpV5raQbA8asp6HFAEnnAygvHyeARwM+3rXCeLfjL8KfAV4NP8Y+J7PT7zG77O482dAf4jGpJAPQFhg9u9dbIswjZvISRQcJklexyfwr5S/an+E/g/wAWaQuseKJrbw49nYsYtWKAeXMxyqyHq+7bgLXTSoOR1YanGpNRk7I+mPC/ivwr498Op4g8MzWerWNy7IGa1VSGXHPO3HX0ou/Bfh9CJp9HT5v4oyqY/wC+Sf1r8+/2B9Wa21fWfDVzr0ExuN7Raft2O7REBZ4MnlHXOcd8V+k0kmpvITL8qpjhuWHtXZ7Lk0NcTRjTnywd0cY/gPQ75Wiiea1Vh03gr+Q5rlbv4SWiRSww3Ec6ydVk6HHrjmvZWkkkj+XDH0AxUTzhEIeElh6VlOryuxyVJHzDqHwivZXKSaRayrnhoJZFY/8AfPQ1nyfDG8s13yS6hpgXoIJXI/8AHlzX1MbzBG+KSJcff9Peqkd432n/AEBrq5nz0zhR+OKn25xTkfMNp4W1e2uEMOuO43DEd1jLc/dzkEZrwr466ar+N/CVj4m0G3uJbm6huby9c+ZcLaWrKfLeNyU8tiM4ZTkZ61+kupXf2XSLzUtUskme1hklMT4ZnVFLFQxHBOMZr8odb/aY8E+NtWi1TxFdx6PfXF1fWpVbZWjFqqGNHZjyCTx1rqws3KVkOENT6QsfBHw3udV1rX7LwZZWkGrRDZMlnBd7towWjXMRAA5AReteZnxR8NbPwrrvhDxP4pgbU5bl9tw2mXMEJFhCqRyBIAWCS4P3MgsCAc17l+z/AKz4N+LXgVPEHheBrR9EmNkZVfcJDGTlyrdNwWqU3g5n0fV59StFvLrQ4Y2R48JvWKaYy5IH93rXrU8V7OVjnxELMxvCVl4b/aBuINa8caX9kgGhWtsLlLxUjuZU4Zoba3maeMAgkl1yDxgVh/FD4SJ4N8CanfaL4mm1FrVYoba21CS3vrdGmcLHgXMMNxgDHCyZx3PWus+G/gO21LwS0Ph/TrcWWkXE0SSNkSuC28qGyMjLGuE+LnhbxHb6HbaTa3V4lrdzG6lt0zLHst+QvzbsDdWFfNGpe4c0cPF7ks/7K+sz2IOteFYba9Qri40q4kjjmGP9aYpyyRluuze23OMnGa8q1z9ljxjHkWUVysWCQZliu+nQEwMdtfTHgnxz4+s9OsG0hbW6E0EZmXaYpFbaNw3KQDg5HSvT9P8AivrioDr2kPKit1kVblB9MKpA/GtKGfVL7kzy+n9qJ+fngf4Xr4d1+Bvi14ZPijw/ZnLWFrP5BmlVi6falvGRmjU8hE49e9fef/DTnwsZUi1q4vfDKwhYl+1WEsVrGFAUIkijyiqgYG0kY75rrl8f+Ddbdo5rO3MrY+TcYB26rKrg1Sn8FfDvWoTFHbJBJLnKpGV3Z9WgZR+JFXVx/tXeRVLDRpr3UdT4Q8efDrxAY77w94w0y/lY741W4jy5HYKWznNcD4m8beLfgPrnjzVo/DV1rXh7ULW31rTmh/49EvHfyLmGWQ4WNmJRhjLMCcDg1w1/+yr4A1+5F4DDDcBj822Od8DoOQrj/vqvDfjP8Brr4aeENR1/TdavIdMt2gnubSKa52XCrPHwY/MZF6c/KcADsKy549DXluenaW9pH8cfB1y+mpby3Pgma7lw+77O00nmiJeFJVQ2ASK7H4lTvdfAfw1c24E3nXcrHAzx5U3PHzDkdvevlvwvoXxc1r4o+F/DNn4pfTbzV/Dpmhvr6KO8WHTpcK1skeE6E5BJJr6K+IfhXWdK+EPh/wCDHg1m13U/DxbzbmJltw5lEmSqjKhsScDmk/I3oVFGauflV4S0jWB4JivI9UfbDDeTm1KGWzMn2uTACOmG+Ug/fHWtcwXWi6gzvoNvMVRZDLp00lpIwIzxHuki491r225+H/xB8AeG4/DtrEWit7eSEw6va7Wx5rNu86MhepOOOmKzLcapFdtP4m8MiK3ntwPPtCtxExAwTtGWH415uKxFZXcfwP3vhfOMEqKhU1Z5fD4osSBJqc1y1vdI0i2+t2KXVu2zjCTW3OeccxAYzk5xWLd/Dfwx4w0+G60XSWtJUDSR3GgTJcwxMepe3ZgcdiAARnpzXtds3gXVFsY11S3sjawyw5ki8lwWIO3a2OTiua134cxRxWN3bPmFEl2NCTGzbgTklDjbWuV8VY3DzTjNxaO3N8py/GJuysfM+qfC7W9Nt5b+LUbGRdoENuEuDeMc/NJJHCMQBRkkuQMevSvW/iJ+yF+0Zo2i33iHUPCv/CVWmr6fbMkujTC7ZHk27S1uwW4Hynlo1YZ68Zr2jw54C0/UPDIW3sXk1G5hwscfzPJtcH3JHr7V+0EFu9vYafaPEA9vbW8fBwY8RKNvHHXiv1vAeJ2YOhKnJ3TR/PfFPDmDo17Uo6nhulfDTxhpeg6bdeEvFc9vI9pDDNZ3S7lVljGQR1AGOa8N+KSfE/w5dah4+8SeGLLU7KO0jtGktptpklLbY5JFzkIpOSBjIr7chkFn500wAWFd7ZJAwOetflX8Z/ix4l8b+LpR4j1S5tfDk1x9l0yxsF4abIXzfL5LP6FgfbFfnuNm6knOpu9TDL5yjZIy/h7q+jaN8YPDXxD1TU47uS61O6t7/UrpdkWIrOQg7slEjibCI5bAXhjmvIvh744Ol6Z4UlEc4TSdVmgLOyeX/pMpZJlVuqYb73Q+terjwzD4R0a5tPErX1zpVhp1yLbS5cFtRvJ1JUeWoJeOPO7cRjtmvEfhTcIt34Q1LxZAt9p2o6mi2xdM26RqqKuxRyCrA1xYZaHvY+TcNWfpR8X4m074f+K7u7Uzmz8SecpHOfI0vAIPTrgfWvJ/hxF8WdZ8Y+EPhzDeaNqWgjRdKu5rW9gS4jh0R7VW+ymDr9oLMG3ncSCDv5r2f4/XK2fwS8b/AGYiSb7TfuGP/PSKzVOPft9a4S28ZXvw38UeJvGthocF9faP4F0aeB2yI5cRxqFbB4OSRgYOAK6kz5uNPmdj3fXf2WPgtqmo3C+FLbUvCmscFn0O4lSLPbesm6ED1G0V5bF8NP2kvCNneS6Lqem+K7CCeRI7HVAq3PkoxC4uMugO0cqHXHYAcVzPgr9q+BPHk2t/Ebwn/ZMthZi3N3aTytEN+H2fZWBBbPG4HOKwPjZrvhQ/DHUNM+EHiFpLbxl4jhj165nuibqySd2eVY42IKIORxwAOuKUqPOd2GhUhKzOhufipcaRLFpPxV8PX3hoXIMcbMiX2mTEYB2MVb8g+QK5qX4PfBX4ltFLoV1pxmu5SqLp05sp8jrmF2YSY9AK5z9n9fBuh/G4eAPBPie61jQNPtpEW3llL2rXDeXkpn5WyOnXiq3xQ0jwneftB6hoF34Iub6W5ay0/wCz6eTbK9vcMC12xjA2PExODwCBzXl1ocp6tavyo4vxL+x3438J3KyeCPEG0+b5oEq+SyNGW2ndEWhLR72KF1Ygk55zjyO6tf2lvBLyRPpcuoaO+6RfsSx3kUe4YJBj8x1KgbQdoCgDHzZr7L0n4TfEm08e+LvCHws8dzbfDD2yRwXuJhteMOIZCSOSDlTnO0iuW8MfFT4ry2VwdX8EPqFnptw9pcXdhuAUxHD4UZJwc9Kxp4xxZmsTFo8T8A/Gf4g+MHudOtPCt3qcOmsI7mJYZI3b7Q22KMqvLL8n3BjckaxrtBkNek2Wr+LPHbx6NEuoaGL4C7vxKYkurxFZjHCZMfIsc26S5cgb52J+7tFepJ8S/AHjjw6uneDokuvEdlPud7+3Ma6YCcfaJmAUuY8ExxZyz47Cs6T4V+IvA3hi68eeH/D9/eWZmeaaT7W02p3cDqvnXN3GRidJSzGWDAwoXbgrk+vGrzK5w1opts8+nitPCjNYW4Gs+I0OXC7VtiSOI/Of5GkxyFB3HGAMmqWk373lhZaok++Z/tPkS21q0gBRf3witZQd8a9LixkUy4CyqcLwy5ttJ0m3jPhqKKLTrzEsMODNaOjA5BLfNNCTkMmRJEeQ2BWXfBDZXUsDtHqUlun2lZbksJfJcGLzZkwXkiBBtdRHzqP3Mm4V0xehyXK62Qn0/wAq+KXKy20crQpv1JUhVyyzLGv/AB82eTlHGJrVgeorU0O91Kzke81WZLgrtvEujLiO4t42VBNJcQks3lEhVvI/ng+5cqUzW6ttd+Yt9aRBZBPBK4hZbOdrtlObtGX5be9K8SKB5VwM8ZrfsHtobmd9N8ppjeLIlpBGLOO6uxjdcWynIsdQVSd8fMdyu4FTu4oiW48yZ1CfUJJ2iaynEkksLrZPZ3F6MRzyPGHSwu7hchL1FfTtSHEixtgFYLHU9HuRNaPLZtpc32eGeCOCwexkk+9G0RZvsUr5+eIsbCbOYyhasCUfZ4YZNMc3NhNcyxxz2yCMWsbsWu4khk3DyiMm80ufdGx+aDyzXjs+tXeueL10nwjrTaZomm6MbT+0Yg0kWwyuRbWSud0kLZ4jkZ/J+6DgCrprUiCvKx9CDxvrGgaDc+EPCyWja8tzctq91dotvp+kWjqUE0+0SLG7cMbM7kmUkxnLKKr/AAq+EHiL4j3T2PhrULr+wsFdS8U3IU3N9FIwb7FaAPJ9ntgQMWiMUT70jMcKPGv2fvg9rmufC34geLfF0d1ZeGbLTr5Et5HaOSe5s43CsGyCojUkE46MQOK/U3RbgnwLpGheBfL0nT7eyhiuLuLaohYQqwjiXGGckgMe3NYyqWbOnEUVFaHc+FvA3hP4beGx4a8F2f8AZ0LRsWQqfOdlXmR3clm6e49AtfFvxjm8SzfDLVIdMt0M127RtKZBFmSOzWRIwx43MjNsHOT0FfcccLQeFoB9oM5S1cStNzISV+ZgRX57/GvxNd33wi134b+F8NcW0UN1fSzIxeKBIosCJxgCQD5t2eOlYOtc46TPIfB2q6h4e+GHg3xrZXRjtH166mESDY3k+WVJeZiUUOwKq2AGPSv0I8G/EHT/AIgWqalpLGAzA77K4Iju4/LGTvU4Yx88uBivz+8OXHxI8SfBvQtK1W7uLfwvZ+UEiEaRm6QHckaTKN05LDpjj7x6V7TpXiOP4c+PdU+I/jeVY1TwrINsXymNFmj8uwiUZy7Hqcbtw9KpSud8FdXK/wC2vrNlp158MhqmookcuqX2553UYj8tBuKLg7c9+lfKOmJrnhvxPJ4e1E3M+qNZaVqCo8BZ/KmIxHH5gVXC/Qqv8JNfWXwr8L3PjK/vv2qPjjaL/azLIug6ZcrutbG3I/dKkbdCqksT3JduuKx/iD4J+K/j/wCKOgazJpkbaRe6fDuupyIhCY5nkLS4KkNIpBVAAFBAxUVROd9D6SS0vF8QXUqalHeQ3JlTa2IGjU8mINFuMkYbrkBi/wAx4NdTpvhqKFMvf3DueC7sGOfRj3Pqe9dNBa2NsrXFsYfsb8xoqgbVHUD0B7U2BbAytIG2Ejk54+mK4Kkjk5LMpwaSts+xXM2f4Wb9c1rLpihsspf/AIHinooUgW4yD2PWtaOKUnd1BrBo2gQQWETjCQEf8DrShtHinHlEpJGjMqZ3Bj2H/wBapI0Y8KnNT3M32LTpribcoiDOdrFGIUZ4IPas5Oxm43Z4HqHx08NXfxgl+C19bW09rNC9ot8zRzJPfFVleweEggxsm1mOR3BrlviB8J/CGk+B49I8NfD2PX7I3z3D6RbiJkjeY4eS3guGEKLkcgNxj6V5f4f8D+Gtf+IviH4z3kMMmqzavZtd20AKC209IwIpgOcymTO+QdVABr7elvIyUVShSVclQSU3e2Dzjp9RQqzTTjuEqKtqf//TXxN8UJrqG5sfAlrBcWNzJ5dzqIVpNH1Ug4F1Y2YyyXQPUIOpyTWv4D+DHirxdrsOqawLq5uN2BPfSLLexxd1Zn4iH+78+PTqPY7Tw18OPg/p7eI/iLqtwb+4QBUmCJfXBA+VEVMIkfoqbEA45qHwk3i/47Xd1pDL/wAIP4KDqJltZGfUdRBOPLPA+90OB3r8nq+1raw2PsfdRka/4v8ACfgu9tPhd8GtEPizxhNIT5Fp81lbZbDS3MuPmCn736sDkUv7NHhG88a/HHxpq/xc8rXr/wANCKGFd3m20Mm7JMPJUBD8o5PTrXbfs0fDzw54B8WfEDR9DgdUS4gjXzG3yNbh93lMT3V85/Kus/ZWtYV+I3xJvbaxhVX1CUeZ/EdrkZrXC4FJ3e5tVxdoWPtTUlWSwu7WaDzVktZESEvGFfKnK7T7Yr5l+CkGiW/wY8Y6lpVulq9xFf7okiWERrFE4xheG5z83+FfTl0TBYajNFB9rZYS/l/3sKfl/HP6V85/C6G6T9nHxIs1v9mkGn6kqx+gaBnA/AsR+FepJWR5SZzH7MNtFa/DLTUj4xaRsD6B+a8LvdH0e6+JvxF8WWzW0+p6dPb2waVMyQJJM+90fthRyO/HpXuf7OUyv4EghP347O1U/XANeJxxyzeMvizb7YWtjc2ZlDn95991Xavf7xye3FcNTc7aEtT6e0+907R00XVtIkt2XUrGNrlY2JknCxoFkCAHBA79/wAKnsdPvvFWoz+LdLvI7G1u4vIjjLtHO0qsAC+VwQemKyfh+PDljaab4d1jSbaPXLi1gdFnHzyQ+WFBV8HkY6Y4zW7qEtx8LdYikQfaNGvw+xdx3xT7Sx2tnoVBHI71qj0pVNDo9K0+31qynt7I21rq1ofKklgVVnjkR13Bioyyt1PPp+Hi+n/tGeCDfa1N4tgn0K00q7ezfUpVJ02WSI7flmHEeOc54rxzxp+0Vp/ifxlcR/B6C/1O6TTRDdvbPHbQQzxsSz3tw2QFRAy4XLksAO9fEuhaJ4k+J3iHw5F8SdQji0C7Ym2S3svOsoCZD5arAvAM43HzHJY4ySM1vTdtTlnPQ/RXXP2h7PWL4ab8FVi8STzMAup7mWwiJ+U4Yc3DYOAsf8RGeM0zwX8Hri/1W31r4k3tx4h1OKFBHESxw4ZuI4E+SEYbqfmxweteteCPhhY+E9Nje2t00LS1QxzXk3F48X/PKJRuESt1+XkjjBziuoj1OLS4n0zwNozRo2HefcfPdu5lduEXb3JLf7A6ia1fU4WzoV0230q2CXvk6ZGo4srbBlZf9tuq57muTPiS78UzvpOiQfYtIj+R2H7tJG6YL8Bienykj1Patiw0SxmJvNZT+0rheWiyUtlXvjJ3SN/tMMV1dpDax42QiGHsidBXJKpccTLtPC1rDKl+lx9rfbtLEYCntsH8OO/rXTR6fA0QUnnvSbrSP5q1LdLWVA8X400yiCLTrBF+YDb3rz74k/GHwF8IdC/4SHxlqTWNkH8uPI3tK3ZVWvS7pllh8mJflH3q/LH9qfx/4S1L4prpMnhpvE0/hlzBJNeSNBZW7H5nit4Y+GbJG+U/MPu1fLc0pQjKSufoF8J/jD8NvjNZ3WpeBtXivBb4326ApcRE9d0brkD3Fd7NEiymP0P6V8n/ALJHxAtfF2k6vaTaRZWGoW8iyMtlCkUf2U4Th/vkr3MnXqK+wGXsI2cf3mOWP+971FSNjOrTip6EUCJgfNip2SLPPLVYtun+rqZkQ87MGudxuZmcFjBy3Smy/ZzVwrziRaOB0TNZuAGW5swRhST7Ux5I9w2gge9X3j3fNsxVZiFPzR5FaclkBE0g3A4zVW4nQ8FSPpVw+Qw+7tNV5AornkNFRGIXgNg1Azx5PBz71tQuuzbUTwqxyags50pOWyhAHvSMkjMMsp+pxWtMoVsbM1W2DcCExQBCkTj+5+D7qn2HHNWNvSkZMqRQBgzWysSOmTWxBbxxMuZccDj1qFbcsemea0niCyIPJxx1oAmzB2FBMH9zmnKOPu0Z/wBms2a3K25NjcVmOQdzeldB5K7SayXhwjMK529BQOfeZQ+GXintskUlVpk1sXUMrc5qMxrAoL965XLU70CAqhPSkbd5y/MBx3pCITglWx2pNtqZgpVuBS5hjJE3BhnOeePaoXkI8t+zHbTsxszIq8Oe9S3VqBDEoGNp3flRzASpI0VwLYsnC5IbrzXkfxx+N2i/CNNLsbo+Zc3nzzkA7beEEAyMy8L6DPU10vjnXrrQfC+qeJNOhtbq+sokFrb3j7Le4llcJtmb+4MZHbJ5r4Pl8H+K/HfxWPxE8R6W/heVX3Xul3NzcTC9WMH51G0xBV/5ZqnBHXmuijG7A++/AvjXwh8SfDUXiHwdqi6hbSFRL6wyqwLLJH1UnAOPTnvX56/8FGvGuoya94O+HNtdD7HFayandwhtqyySNttwV9QVfH1qlY6zqnhD4gXHxJ8A24udUmkNq0byPHBd2pbY0dxFIqx+cAx2E54Br5Q+KnijWPiV458R+NNTt4tUnnvY445U+eYQ2/yC3LLmMCPB+6PlHUjivsslyv2lrivZnXfsoi+X9o34dxCcrcPLchww+ZIxA52g+mcflX7kzqSfMEu9X7fSvxm/ZA/4QnSPjVaeKPGt7a2ksUMkWnGYsVGoTAxqkLgncwViCTxz0zX7Q3TgAR7GVlYgq+N0Z2jj5f7xyfwrTiHC+z0RLnqV4uDtqVzHAj3FzIkMEYLSPIQqqi8sSW4wBnPpUCAA7TnHtWfruh6D4l0a60TxLa/b9Lul23EEp/dvGOTu9QMZI74xXxtWprYqNm9Twq6/ap+BieIY/Ddv4mhupmnWESxwyyWm4kAL9oA8vOeme/vX0PGuWF7p3Ecq5DJ9xsjgivyU8c/DbSPEFw3ws8O2t9aaTe6pPd2Utria2uhIPLM8sx4j8pCVVPSv0G/Z+sde0b4dQeDvFeopdap4c/0V2wUkaIEiHeW4k4xhh1pRjoehjcthTip9z1PWojq3hzVNJdvLnvbWeFGyBtaSNlByeOCc1+APxG/ZW+P1rc6dpA8BapPMjSLLcWsBljlkaXduZ4yQAVIySBgc1+/N2lzBKJAehzjoKhkuLveIjPJGH+chG4P1G2rp4yVGXMjgcr7Hzp+yT8Idb+A/wsTR9XiDavqU4vb5P4YgAxVPqM/NXNfEn4s/DnwZ4svbd9Wkg1i31KNdR0tzIYptJmg82cmFfmUf7dfWeMnP2iSIHvn1q5FYaSLkarbWVl57IkMlz9lX7Xti+585pLFOrPnfUwxB598FLjwjqvgOyu/BerQanpxe4MbW77kQFzwwPzA/73zV8zfED4neOrfxPr+kXPhvVIJdJkQ2U1pZG4tJbcnMjsdvOV5I65r7bgtNJ0oPLpljb2LXs2+4Nmkdu08h/jmZPvNVuU3QdvJvZAcnI9KzqK8jmPEPg1qtr450i+ex8L3dnpulz/ZLW71C0ewuLlW5bEeP4Oma7d/Bmk4ItJJbZDnaZGLAj6da7ZZNZPE10ZF7ZqYG6A+Wtab5QPJb74f+cvMkNyp7lcH8qwm8CyaZi5tpbmzL/wAVr5gQ494yf/HgK9vXzC/78qD7rmk825gm3w8j2GK2hiLAeIumvaenlw6kZbhvufaYo3+nPyP/AOPZrjdQuPGt3rNtp2qpDdJqUUlhJH5k8ZInBO4Qv50TD5OpxnoBxz9dR3Ju1BuLUTqO5VT/ADrJ1rw14e1mAJeaf5TDJ3W7mCRFOBuVk5/CtqeMSeoHz54mv7Lw141soI9AM174atbW2TUbcjzVtpIxI0XkMgONzZ7deldFL4s8AyXapd26adLMBJtuPOsJXOAS3mDMfcdWX8e3ean8NYtS1L+0o7tluWRI2kuRufKAKAzHrwB1rmr74c69BN5MtrbalDHzlZPKJz/OuhV4vUObl1NSzl0LW4QsUj+QQQWkWPUIQB/eeNm/Dd+HeuYufg/4U1edrqytbK5mbvYTfY5j/wBswQPwIP0rkr7wVJpt+ZbJRpFxKeGClcf9tR/Wlnh+IURURalb6jFECSlyiSjj0fGcnp2q1Viyo4pp3RynjD9mXwtqm+S7VrOMcuurWiyrnt+/i2MPqC306V86eI/2b/F2glbnwdPeXEO4LFFpV2mopz/F9lujFJ5eODtJ7YBzmvsjTvif410iKGcWjJC4KspeRgpHZUkDptPXr2+tbsfxL8N68VXXNDtmcHeT9nMM+R/02iYYHPXaeccVoqcHqehSzyvT0T0PjD4c/EzxV8Fb5ptc8PWGrPFmPzLoSaTebyeUjFxGYlwOTtfnGBnOK+tdD/ar+HGqOr+MbW/8Iv8Afc3Vuz23PcXEYKsPT3r0qyufC+s2GyPVZ4Bkbbe8lj1KD6eXMN/0xjHfiuH1/wCBvhLWpLm40XT9PtNVu0KC50q4bTblT/eaBQyOTyBkd8/TspVVBWiedjcQ60uaZ22reKbDxno0o+HptfFUV/GUlex1GON4oSOdwchgSOBx1r4A8WfDbxr4U8eTz+FtLu9X1GKxe9I+zx3jaEEUrbIiJnzXmfczuvzKorttb/Y81GxvhqVlM0uobQZJb+3ETFs5Gy4snjfr1Zu9c1ZeCv2rPh1ean4g8LazqDtelBc280kXiK2n8v5Y1UThLqIYOPkkJHYZrX2kZE0avKj3L9nbwfotx8Gl+NHiZH1nW9U0W5nNzMdwtUiEivbRBshMbck4B7V8FfBllOnfC0XFiBBEJ7rY/wDGpmYh6920v9pPxP8AC34U3Xw38XeB4BDHpt/DDc6fcS2k0Mlyr/O9vdgADcckJIx9FJ4rwXwN4m0XT3+FNrA0hgtUg0h55IthNxKQ20fN8y/N1yPpXRSjGxE6vMfcP7R18tt8DvFogXMtw2uyr/vx+XXiXiLx5ocPijXNJ0u7Gt3fiLQ9Aht9Jt5VVJCkEbttupP3DnKbdqNXrv7T9x9h/Z88XT9SV11een/HwvWvBrfwP4V13xneeFvGXgqSe1/sXSoba50eFbXyBNBF5RW2k3QZb+J1rmaKoV+V6ntHgTxz4F8YeFJP+F4eEB4O1my3TyqzbJfJTjzmjb5+nZc59a+OfirdeB/FHjSXWPA15aW9hdWUOJZnFus84UBt1ux3Dcj5PJr6Rt/hhJocUukeB/Eun6vZaexjudN1oPb/AL8odsaLdeZbl+Rja4yfSs3wJ8Fvh54W+26r8btKk0zUdTEkEcUkDQ2ECzM8hZbhBJFJKx6uZFCnhe1aQqWPVeKpyR4B8PPs/g3xN4LudN1G33xajFdXEVlayBIbaQhI1EhAEgKgfN2r720Rop/24dcuLYXDtJosbRoW3IQUPJH9309814Z44+EXgW7t7jxv4N8R3oS2R7d4tRAmsisZO2Jb6Rt+xemB5vNcJ+zhrfxVX4lyS2GuOrLp9yRp12ZpSbeHDOhYx73iYDKBeemK4sZQ50efVmuh95/Cm3WP45/Ga5CsouNV0w4IwQVs4wRj14rzL4K/EeTTvB/iW00yIMYdb1H7Xdz747a1BlbGZMYkkK4YRLzggnHWuA0Hx/4m0TUfHvi7xPEdFg8U3sV9CLC4Wa5mtIo/JOxiF+yiUrtZiDLnKqF5c+Q3c198SBb6R4igPh7w/Zp/oPhyzG2CRT82Z3jIeaViSxhLAtncHJNebDA2fMKj7zsdn4b8T6FZa3Ppvw7VLrSYjJPJqd1EZDcTsxLzcDdN5WSGk+ZIRtHA3Mfq7wH8eZ7K6bRPHsKWSyHbFqDKPJCOoSEzImUWKQj5biNnhfpuyCB8naXq8Wl29oIYzaPbjzVmW5e3CQx5jDJdqokiEZyPPCFozmK5SSM7j1nh+G5sNMeTULcImju6QtJutoYRcHcWYR74tPacHIeESadcHBZIycD1I0tAxDsrHv8A8TvgXp+paTLrfgKwWS3dvMfRYZBCrSdWuLCY/wCqlx0KAof4gQSK+S9Gg0dLqG2gWO7USvbWrCBbWf7TIPnsZ1lJigv8Lu+xzf6LfgbrdlkVlXq7H4x+MPD2vWFr8MfKl05rhLa5g1APFp15O/KRQRxFityDjElsfKbGWAGRX1L8XPggnjiGTxn4FgsrTxkbZIdQtrvE+nayhAL2eoRD5ZGRw3luAGRvmDKQrLSlynBGtY+SIJItWtbYWFibqOcPCI7aEvK5tzhkWGbbJKYTkyWUii6t85iZ0xk1W/0SztZ76cRT26wsXuZZJZrSaOEHfvkjVZJGh6bSi3tqTu2vECw5v+3bSwvbrRPFmn30GsW6eTPFdIbu/HkkFLeUvg6hAhz5FxvF7DxiRkBJyNG0fxB8RNZi8/SG13V5pg9v4fupjPZRiMbI7rWp9qi6MZOYd6mSMYWRm4q1X6nQnfUqH/irLyCTVbe9TR9dmBsdHVSmp+I1AUxSzmIYWBGGY9QjVZJkG0gnzCPov4O/B6PTfjBOnxHsLYzWPh+C9h0lNqW2ntJMwKyAHDsAMlueTgkkZr6d+DPwYsPhrbz+I9fvX8Q+MdQTF5qVy5KBTjdFaqQNsCYUL1+gGK5A30Evx/8AF9tAW3x+DrMOe+POcitqU7wZEjxy11W88T/s2fFNrSSa10U3XiZllRfNmvAsmz92ox5US5285JHTgmvpvQLW3svh41tp0Qt4ChxD/Eh+TLAds18p/DK4+z/sQ+MJMtzF4iHP+1cKP619Z6S/keAWtOflgduP+A1xM1pHomo/L4Nlb5lYWLcoMsPk6gV+avxM1j4gap4b8a+G/CUcVp4eNndz6hdfZmgEdultF5kct9P8pbaCQkQJzxkda/R+9jWfwnJCFZy9iFw5wDlehPp+dfnj8Tb/AFDxT4P8VaXqCT2/h62uJLO1WJcQ6hq08apG903AjtbdiBEcfM/zdquELnU4XNv4Qabez/Drwl4r8RN9l03StEgXT7UybYLW0RSWvJDjH2iQ53Dqo+XvXOeBvCd9+0v8UIvGuqqdP8D+GBsg3jy0vmfOJWHG5iD8uenXris7SPC3xE8cnw78D11Wz1nw9p8cM9/d28Bs7mNAuViuTwZoFP3GQZc4Mtdh438J+PNav/8AhXDQ6n4M+HWl/KZNDuomvr+ZOQ0jJ/q0OOExWyhYUo2PpzV7RfiBqq2SrHaeFtDm8oIowk5g/wCWY/2Y+snv8vZq67UNMn1VSl584LhlPpXnPwll8fReDrbTfFVsZJ4WWOwnlfZdXNnEP3TXEX8F1/z1/v16z/aFyMZj2YUfLXn4ieiRjMhi8OMI5IpZt0TsDs+lasWgaa6/6PESw7+lOgupCpLQt8oz+ZFaNtcww3jxQTFXZeR3BPWuVrqZMqW+jKH2mTBHatCKERAIDux3rC8V6/f+E/C15r2naXca/e2+SlpZqFnuD/zz+b5Qo7v1r4t0X42ftDw+LdF1nXrO21XTNXu/Kn8P6dZEy2MJ4Eq3BOZGi/5anoMEdMV0UI8x0UWfey5DYqhr+n3uq6NfWWnOIbq4t5oY3kGY0aRCoZ17gZ59K3DCJ5lni5SRQQyLtGPXPPWo/tdq5uLS0uY2u1idlXzFZlfBGdud36VNWnzaESp63Pzb8B61rHhjUPDOg6Tp1zfau15e6Pd3coD6fNZo24PO3V1Ds+wj2HavtTwp4HTw3aQW1xqMt4RI8il1dUQPztQSc7QenavD/AN9Y2Wp6N4ZGlar52jRLEb1oXFluu5pHKlmA+bI5x2Ir6rvNXs7cBriNVYhiMcqwBxnFcMocrA//9T6Y+AXwv0698IS/FnxJO+v+J9UtLy6inu3MsNvI2cpCGJGQTgyY/GvEP2T9J8eJ8SrWLxJcK+k6elzI4Vw2ZJWAXkHtX1b8IUa2+CGk/bE2SxaTMwYHcFLBeeenXvXnvwcuPBXhPwxP4g1m/t9PSOKVpJdojkJRslY1X5nz7c18XSfJFo+ydBp6nWfCEoPH3xEAmlaK3vBG7j+Blbp9MfMfrVj9k6Oxn8ZeO5I7r7SLq4mYyg5wqzuDjHUEivn3wUfiz8YfEXi6w+GMR8L+DPEGoO13qzlkvZ4z8rR7+kKtjOEzKVIJ2qdx7LwV4ng+EfiJfA9tGPAN5aFraG51e1l8vVYfMJMnnjdHsLElNoeQjlmzWctjDEbH6UX0EsUF5EEHkyW8mD2XjGPyr5a+GMluP2c/G8NplRDBrikYIIIhb1r0DTviR4ojto5p9Lg8SWbgh7vSbhXIUDn92xy2O/A9MV4z8O/GHhmX4P/ABQtl1Y+cbnxKBBdr5UsakMFQD7uBggD+lZvY5oF39nld/gC1wOTb2zH9K+OfGN0YfiT48nL+U7SqsLFuHmW5lZItvfeFPPbFfaP7M80V38KdF1GWRWlmsLMyBNoUEccFeuepr4W8dpa6f8AH6bWrry0+x6lN5hKNO7xTztGESBRt5LA+a3CY/2jWTodTaD1Poj4jfH7wTo+h+Db/UF/s/xHaRiUaecvJNGYVBgTAODKcbCOmDivIxc/Gz9onU7eyvYpfC/h2BN32KKb96IyeVmuCQehJK7q4L4Q/B/V/E8kN9cafeeMPGmi6osshuHEelQW1v8Adg89P9axV8qq8DkHtX6dnTfDuhtFqfiCfhcGLSbdFijicjG6QAgeo3Mcc+uBXLOVlY6Oax5Z4H+Cvh3SPC8mg+DdPiWe5g8gXjri2TzI9sjIv3ZG5I3cnk812Gl2nwz+DnhzT/DelW9vfXdrGbdZivmbZU54Tk5yTgAV0ial4k8WMLGxnj0PTbchFG1lBiPJKcBmb0yFX2PBHQWHhDRNKm8zSLaG4uADvvJ286Zi33sZyEyR0FRGrZEPU5/TNM17xhFFqfim48iFCf3T4EjIeB8o4Vfbr613trp1jboIrKIQW2OVHVj705o84WQ5KdCvan2s1tDP5bXGyT12ZH51hKrqIkMcUQwiYX9aj4xjccVevBbMPMMu+QfxAYFYkd1ulIMhrJ6gTmLLDBJrprEFY8VhpKCcbv0rorWaNUzREBrMQ/TP+e9fiD8d/DMvif4u+PdE0yUQmXXZ5DetIf3C4AkjVM/eJ71+2lxcpv4BP0r8l/FuiXFh+0P8RdK1MylLm+l1BFYKQY7lFZeN3T0ruwkrSAy/hFofx68Fa6mm/DDzdQd7RZILq9jVLS/tYHzJCSwwJVPTPJAzX6E/DXxj8R3hbRfjDHbWur3UNtLD5TqY1LAF0d143A5HJrzv9ni9sdT8Aaj4esJvKv8AQ737TGFO52Dpgcj3OKveGPAes6p4gVdbtpX0ZJmvZRNIVhm+Y+WAQctjjg9KrHSvID7DjlPmPjp271aGWXPrWVaBkARwAcfw/d/D2rWXpisobCkQOg5zVdiV4FWm71WfGaskgyT1qvJ1qzx2qJwM1M9hFdVBHNV5xhcry3arZGOlROM9OCvPTNYSjdWGimh4+bhqfnHSrMNu8iySSDyYwNxaQqMD8On41wfiH4k/DDwsqL4k8T6dZsXA2/a1aUnB42Rlj+ntUwoFnYMzY5poOWrw/wAU/tHfD7R40l0vTNY1zeMRJZWTgTHHaaXy06c+vp3rrvhz8VNA+JlvO2i2V3ZNZqDLHdRJlGJA2eZG7jcM9DWNWlZ3A9HwDT1RehpCQDz2oDpkVgOxYSKPcOlSzpwDmqqSJ5mM1cl8vbmg05epWophK7Sc8Ac15H8RfiL4o8CQaVJZeGE8QjVL+10+FYbwWsxe6OEO2RdvA5NRYzlU1PX+nNea6r8U/BOk6za+F9Y1+wtdUuQwS2nlRZZPomePxrK8QfEvxFpAayu/BVymoG2llt7W2vbS4mlSHaAygSKSp5+b71fl9q/7PHirV59Y8R/ETRLq98VazO17GHX/AEfyt24xpLGciQDOA3PpWv1fqevl9CNSLkz9bJooIZJJhsk6zKDwrbAxjGR1yMc14R8BfF+t+OfhpJ4i8QWos7mLUbqPyVO4bUkIwT6jpTNK+Mfw50X4YCXVLDXtB0zSLPBbUbC58yOKJB/y1dGJ2Zxuya0vgzF4ZTwO83hC4kvbPU5Gvd2xo8mc7y4VgOWzk8CuCvT5b3G4xTsj1xblJIt6LtBGcelVhOCc094gkQ27hkDIbr+NUQj59K828zI1EmQHpUs06kZxmqcAx1q+8alRkgVvSfcCrDZRahbzWV0gktbj5ZUIzla1NJ0nw/4fgkj0iyW2jTk5+bLHjknPFMhURkMh6elc94w8beH/AAJpDavr1xgSMIo7dF3yTyHooXvya7sOrSuB8J/E3xHpN58U7q01OEC28P2d9e2tk6kLNeQ79hIA+Zfmz+HFfn/DFfNo0WvSzyrZXFr9sMko2iSaR5POUjqNuVAB5r9Hvi7ofxIv/Dup/F620+G0MkyI8MiK8xsow2zAIJ3MZPm9AK8s8OfsyeKLr4dapp17p0OuazrayXC6lPKIrWyaXayRR7DulCAnJIPPXpX2eTZ3Ch7pnPQ+L/hfoZ8VXVrZyWt1rlpp175h8olDEGG4OiDBk2YyQAeOe1fpp8F/jfpOi6qPh1PqjeIdPiBYXMbO7adJIdphkJySDnK5PykEd64v4RfBXV/gr4h0iTUU87U9ZjAs1upAYIdQQhfldMDYyElQVyMcd69Q+HNh4k134q+I9M1rSdH0BVnMt5Jbxosl7KjAKpIGXXlmy3cDpXnZrmLrSbQp7n1nDNGWjjRg8OMbyfmGOn515/491Xbo39gi/Nte6rPHbKQdr7ZHHmup7AJkE9hXpl3pMMSPLZxK9wmAiudgZscBsZGPfPFeJaV8INd8RePbzxh8QdReWMOgsLCB1VYdqkOhPQRv0b+/0Oa8GjTfMCPnrw34V1pPh5FY3MrLrGn3OrRjkNJJFcy+dazgd12RkBhwema9B+G3xAk1LxPpt7evJbreoljqlsSPPhu4vkjLL97y5CBg4wM18r/tQavq/wAQ/j7p/hv4ZXk/h600C2h0qO7sw0EcwVt5wqY8yG3AbAHC9sc103wG+DGoeM9S13xz4cvpbfUIiYrG9kkZ2nWImNvMdj1Yglc5xmvajQptc0tx3P0vvvs8nmAHOzaQaxcb5g56CrGl6PqUejWdnrFxvvreCJJXDBt7ock5HXirRtSnOOK8LGJc2gEU8fmRrjmiCMxipBIA2wjpVwRhua5ogC2vmAce9OFoysM1LHMIzg1N54kYYreBjVK5jkRjtNV/PuEbGK0/LfcTUQjJJzVmJRiMzsdy8VYEe3kitGJGxhRUbxuCMigmQ+2d1/0UqAknJY+1TTTObWVhGLqQ5EJjI3lABwD2BPUmsvULJr20ks1nMJmjdcxjLpx98H1FfCnxJ8bfGT4MaTqnheO7W7tdVhn/ALM1JAZZYoQoMghZstIxwd24ZT+GtaKvKxLko6s8w+KXxb/ax1LxjqFxosa+G9O8PTsgghljc3Cr8wDEZByuM198fCH4ja/45+G+n634p0mbSdTeJPNjkXhyRnzUOPuv2r8kZNT1jw20kUXiK9i0S6urXUX3xJLJMWhBbEkhLhcnDISM1+rv7PXxAuPib4IZJVigvdHZIpVh2iOWEqTDIqj7pKjDKBgEcZr3IYPmhc9HFZxh50lCMde56NqOuaZZWkY1aW3it5SdzXLqi4GMAFv1+tcyl18OPF8slpo81nd3MHLC2nV2UdM4U1z/AMcvhroXjvwJqOja/p/9o7YpGtxGCJopAv8ArEKfM2M8pzu49K/KXw/4Fuf2e/jp4ZGieLLHUJ9SljP2OK+S1naPeuY5o3+QMP7jAHPSsMBlk6zduhpgoYf2LnWnr0R+ut78Mk1GIJYXhVFO5kc8KvryfXFcFqnw58VWy+ebFbwrkHbjOOxr6NmmsiZLJvL+0x7DImz5/nG7DduMgdeevas26vL0RtHDHsHTK8VeKpyovlZ56lTlflZ8Y6hYSaaoN9Fcae4bgPGxX8wO3Wtqxm1pYwbPWRKOoCkEjHbaetfXiamJbCK2uoEmC/fVlDhvqDXL3/gb4feIZh9o0sWly/Ikt90TD3AXGa5liTJLueGRfF3xb4fjzJbPcxIOVQ7Wx67e/wBK6rSPjh4R1qQW3iGBI5JSFAKmJgTxkkAcVoat8G7cxhtF8WvC0bkot7FHOvsrsuGC/U15zq3w58XzAtDZ2OuSxdW0udRIF7t5M23JH91Tk9ua3p1eYrkikXvjIfC2v/DPxTGL51s57Wazg8y3+0SPcXIKRbOC6qGIww6da+UNA+EGjQ/FDwN4BFg97pWh6dDNcS6bvV3uYo1Uu7D5wdwx1r6P8N6dNL48jtvFcZhSOwMMiXlvLaBitzEo2SEBC5QnlSx+vSvMJJfiBpOvtq3hjxAuq2xeaNYr7ZM8UYkYlBLF+/2+gJxXbCJiafxk0bVvHnw1vfhv4S0c6beSx3i41N/LdRf3G7DpMQSVrzqP4z6t4E8fHUvjh4OvPDNr9h0u2SaAecjSWAeMSkxg4jaNgdtezRfH9YhFaeP9Ce90uSPcfMii1OPJOd42nz0OecESV6hpN38M/G1k8Wg6wII5sM1vKy6xaAngb4pR5y8dAdm3oMVqB5Vpvi/4VfFHSb238Kavp+qyXOuWt0UDCJ5YlI+ZonwQR9K2Lqw1/wALhoNPuphZX+oziWAg3ELrJGQAY5MqQOvAxmqOv/sffDTxlp8upRaAF1A9NQ8N3O3y9vQ+RMRJkdeD16V8+TaP+0b4D16bwD4E8VQ+MLWzO5dL1hSuoLFtwoj8/a7PjGRGxwehNDBM9R8GeHNOOjS+INemkvRFpl1GktyBHEkEcnB8o4WLP3RgA8VmeC/FVj8LPjfNqvjqdLjT28KC6sbmKAiaaKSTy1ttijLsrthSQSd3pXNeC/iVpGu2Mfg/4ueDtZuvFei70GnSRC08P2Kk74zcycncGJL+fuDNnAAxWnfabqep6nd6/ryzav4nv4vsW+P5CEwHjs4YUYIqFAGWLjzQN6HIxVmbkQ6v4sbxv4kvPFWp2i6fbz5e30dVAQW8TeWZLibHy3akHcM5hPy/KSaxrttBvvtCN5qIJDFCojKSLJ1LZAyXBOTEOg+ZRzUMX+m61PDcMzqPJuY5XuA8c+SVt3M0mFjnfJWK5IMdx/qLlfNXdU2oeMrLw5p8dxewrZzGV7S1idfKeXyhl7SeNt5SUdDCdsqdYHK7RWDN41LHSWVvb6TosWra9cR2n2BGuppxIAlzH90SJITgORgb8/NjZJycHgtV1UeITp1tGZrfSdRLpZ6dbK0d1rMpI8wrCuGt7VePNhcKm8N5Y5qW80zxP8T9X0zTl0iW91KYo9j4bSRZlsy6jNzq03yBT5ZUhNqmRNguRv4f9BPgz8CbDwEz+Jtfmj17xhfEedqBRfKtwgCCO3yPlVVXb8uB/CAoARTmsS5czPB/hV8ANZ8PeN9B8QeO2VG8qaS30iNB5FkVB2SfL8in6c881942jWlttZx/r2f5hzgnGM+nevP/ABH+6+IukW6uSstnceZz8rdeo713XVAg6ccduOlYzxF9A9meK/H/AOFvh/4i+EBprLHYaxezLDFfbQxi7sT/AHgQBx9K1vhf8OPC/wAMNAi8PaMgkulRTcXvWW4YcEs3J2jsM8V1Pi8yiDTVGWH2tO+OzVtEMgL7NpPGc5OM1zOZrBal+MoWKqxIGOCPevlHU22fHf4jsowR4PsOn/XQ19UWj75djnBPNfIXiSfyvi/8T5DIIz/wienKGZtuMuO45rqw9ToKpued+CGVf2DNfZ+F+z67n/wOFfXkT2o8GyhSMm0H86+LNF1C0sv2DfElsZ4m8uPWmO18ttGoAkYx0xX2DMpm8Fwz2qAwz2iOpHG4ZXjIo6joR0O7153HgKZl+f8A0VeB1xt5r8ofjn8a/wCxbLUPhP4Ku45ry+vrm91a6A3PDZpLhLRQwyHlbHTkLmv03+ImqTad8LdVkgtf3qWjbYzIVLMBwikZOT0BFfir8RovD7/FzxDP4XsJZLYqmo6jPHPHcLDqdxZyNNAAdpIRgC2MlTz1rrwsL3R12srnpf7PX7Rt/wDDnWNUh8RJ9rtfE8Bma9TJlt59p8uFeMnJABFcbb+ONZuL3V9Q1eW60+VWL3cK3bKbpPmcZiDcbe/FeBXer6Z4EsNOuNU0t7uC9TECb1UpK+AZW69Mkj+ddxfSW9zLcaNojQyXN3aC2RIiryG6uJYkTkjLFgSDn5QCfmr0pYaUY+8cLldn63/sp6xr+v8AwJ8Oal4nlkvL2Jnge5kB8zZFIvlj1+XvX0G1vuclju9K8A+B/hb4hfDTS77wZ4ms5pIblmvLf7K/n21mzwgSQrNIRI3zgFyV+/04r6E0/T7xADe5Udc9ePrXztaXvHVT2Fllks/KSUCKOc+SC3ALSdKvPHL5rtKoWYsdx9+9eI/G/wAS+LtI1DSNH8OaXaaxDG8N5OJ70wTRpG2EaJB98k5yD1r3a3v7bWNLtdUtCZIrmFJUYgbmyMnOOMnvisU7bls8W/aH8V+KPAnwL8YeMvC8h/tXTrGZrd1GTGcYLgeqgnFfij4X+K/xo1vUdJj8J+INQkSwjXUW1O2O2eCFmAlefHzPEz7iV547V/QF4m0az17w/daRqCPdadqFu9vcxBQSscowzYPXGeK/Cqx8K+J/2af2srL4MeEb+x8TDV1i0oCdmhH2XUfnVZjHt8ueAYcMWywOO9fb8NYjCRozVSOtjhxMrysfp/oPxl1zxV+zhrnxH06+ivdZ06ea2aeBPKiIjlCl1XAwwBzjGeTXiX7Pen2I+LGl+ItP1VoXltpLi/hlyY5p5wRFuZuA7MSce1WtW0DTPhw1zoNlrjX8KazBda1ZW6EW5luY/kVYmxkyAKeeeMhSDmvpDwjptpd6jaxyaXBpYvrqO6aGIeXKttCSUaQLj5yeASAwAPAFfM41J1JOGwrNMzLL4iatper2ujeOfC974dXUtVisbaURG4guXh83EzlAfK35wC2AcV7NeBFdba7g3FFAOTyp9OOOldvdJc21y87oGaX77LyGKsxH1xuwPSuF1/XdM8NWlxr3iWeDT9PtuZbi5cJEg+hyWY/3VGa8Z7lRjJux/9X2TwF8QrTwF8Kofhv4Ljv/AIi+KII7+Ge3idY0tXEhCwz3D9BGOAmSTjmp/gl8OPDnjy/0vxR8Rr1IdcmtCltpO5Yn27vm2I/bjkxhSa39B8T6P4duPEjfDZ7a3tvEs/2karcwMjoSnzCGDYXmfJOWGATyCa+SLvXfDkSFNB1G61rUY5JPKnWGRJxN2WAEhgT/AHTgV8I5n6JTwdWppY/YTSxbaXZx2OkodOt4d2yFV2hSDg8DHPqepzknOa8n8b+BYvF3jbRxr4jfwyLKVJkztW4nMn+pcDkAryfXNfOv7LHjz4h+JfGuoaN4r8QrqNhFoktxFZuPMntZlljRfOuB8pkKknYM7d2Ccg19yXyNDIzXISO1t2LSyTHyxGygDJc/KOB681DZ5+Jp8j5GeDxfszfCbSb83fgaTVPCVy8m6CXSr9wR/sxwSloxHkdAoyc18sfEO38T/s73utaEPFVp46tfGd79outMuRHFeW0Mg2XMjyKHjiEoGHOwEnlea9t8cftESa54ik+HXwBt21vxHJlZL9EJgtgQeIcrlmB5LgbV7mofDX7OXhu7j0/UfFN7P4g8Z3GoWup3UitvVvsysfJmcnHlFyQxICnHAOM1Ml1OSS1K/wCzJqVpq3h3xAqSS+GJopkt10cr5cWlwQqpjWCKbc1w7rh/Mb7278K8Ta8vorPxbeXF9ca9cSajbW0ivDHDezzvqZMaXBQBYoEVgXcZO3oQM19mXg0TwTrFx4hjtodT8YaqPKZ4V3xKDwkcS9HKgBcgcY61d8OeA4H1F/FHjC2glupHDmyjKFBIc/NMy8M49OQueuenPWxytYmCuzM8A6dc+EPBNn4R8IaWNLgTzJrlzM0qie5O+b9/wxUMcKFPKgCu/wDDfhzw5pxbUdRl+3Xa8qzJ5aKc5+SM9D/tH5veuokuY4riUrbi3hGBsUfKdox9OBWNJ/Zd27yXGQOgxXkVK99TpsdTFqC3cnnorImMbt2cj0ptzMjA7mPHvVTTUtUg2W6ny6llRSG3KRURldXJkXLWaFEVQM5OPzrWSRGle1AGUGaxbSOMrHx0NagCx3ckxUkkAcdT6frWsHrYcSldy7hsGMKcGsu0T/SGDDjtUGvazoOhWiXWoSyeZeTbIYVGZJJD0jX3PauZ8LfFn4d+JLyTTre4Fne24UtDcOqTKGYruaIndjPXjgc11SoXVxSPTAqAA45qUTsvARfzNTFrfd+6mWZOzL3ozH6j8qyStoQ2QlyTnZzX5o/tkfB/Vrrx/p/xOsfGkfg7+1bO3055ZJJohNeKcDe8ZCBNnHIAr9NfM9qyNf8ADuheKtNk0jxHp8GpWUoAaKdBIvByMZ6HPcc10Yd2dxI+PP2RfAtx8LtZ8ReH9Wu9S1691QRTJfS2Ag08LGoLLFcqzM4J5HOD1xX1/pUL2N/c2vlf6CwF1aZ527+Zo846BjwK3LC3h021t7OxQQwWqCOJF+6iAYwB9KsI3mkBxnZnHtnrV1/fdwZNCJI8CQ5YcH61piRsVS5JLHqaUnjJJqqa6CLRyTnNQOjYZx8oUZZjjAH415p8W9Z1HSPAGrvo17LZatcqLfTzBF50zXLfMgVB/wCPHoBycYr8utI8UfFXXoLqL4t61e28wZtjSzulu0sfDwRvACjkcsOeQOlaxjcR+pGsfFf4Y+HGddX8SWMBQ4YfaVlkB9PKjyR+deVa5+1H4FslH/CNabeeIGznco+yxH6yS5H4Yr89bC08HaJO94JLjXLzcCI7OB2mlUgHO6UAHIIYYySD6g1uX10rBRpXhSSBpRtWS+vlyZDyuYQflHUZOOfl7UnDWwWPpO9/a58QLeSoulaVp2zlIpppbqUqe/7kBcj3FeY+JvjL8W9fkhnsdU1H7FM8hWC0t001WB28LO+4kDH8XTPHU15lBf8Aiuxvy8y2NlcKjj9xa/ecDOwHBzgAlgMkL8wBANSak1zdS2A1R7q6tZyf3rPvi8xwGCbEOBhQWUjiRMkHcpWhwsaQgRQR614jaa68SyR7/MIB1PXLvUJVPoIYmCfkK7XTdGh0iGR7K+nl8hcmHRtNhsmkPXa0sgLEcfxEgnHGcVZ8M6Po2lWc2bAW8iESbVQyExN0cPglo27SDp0IFd7pN7ZmaZoxMst0UiRNoI3MwAU5IzIRnCnAdclTuABRfKeSS6NqXiLUYJpNJMG0ExyaldTXchUgkhIEZIzIvdCMYJK8gV3vw+fxL8MNUOo+H7yCWO+G99GsoPsumsByzKD85lIHzO2XH0zXRzXtlEzmCTdbZbZKwP8Ao4jbEiuMbyoOMPjdGeHUA5qayuVt4vIZch3aTqAZBj5QH5CH0lB8tuhPNcdYfkj7A8KeL9H8YaV9tsXdbhAPOgcgSwMf4XVeCB/C/AYdO9dATIjlZDwO9fFuh3l/ouux3lg8sd42YpMKUVZsbvLkXqW2/wDLPBLdY9wr6R0L4kaNrtgi3rpplzv2SLK21C69QjvgAnurYYdCM8VxTot6m3sZRSkz0228mQ5LYNWmAAwDmsffbw4njHEuPlOcj3GeCPpV6OUMe4x2rnWhU1zDiCQdwyK+Wv2itd8NWGp+FZNbvFsNN8PXaauW+d5TcRpiPZEpw23rtA219UXDN9mlkjIRlRipboCBwT7V+GXxO1/xF4z+Id+3im/F9e6XDKzTwy7bC5ilmEQ8s/diiVAyknkt0qkz0snypV6j59kfo38SNA8N/HPwtpnxf8BPLcS/ZHSK+sZWt7qJVYMrRlyFUIylZscFeOlfK+m/FLxdpFrfWPjfXNJ1a7juPtKa9De/u2yceUbZPkWRenA5Jr6O/Zi1QXn7MGpaDbrsufDKX+huNrRIwDMTICwH3kbKnvXgA+DGmyaF4bsdNt7SGzmnuInDRHcz7cozZHIU4OTXe52VjxcU5UqzhTPsy+stXuPhNLa60kstx4oaJXt5Hy0NrOYxsdjwCyfMwHGciuf+C3iLV9Q8J6Zp5sWRYnuoJJf4GtrWZoonA6BmVQTXD/Grx2PD02neGvEWupaC08Ow3LRRqyiW+BjRWD4AKDYxXnPtXsXwIv8ARNS+HVnLoEzTWEDXEe9wQzFm53A8g7skj1rikry1PVpUJRpKcup36xNM5ZFIQ8jPpU5t0j+8Oa6dhE3KgADGPyrPu445IT5aN56/dXPEhHJ57YHOaJ0VLY59igI4QM7Bn8qUwW8owwA98muN8O/EzwN4j1W60bw7rdhqmo2T+XNbxXCN5Z7gkkBm+h4PFd2s7KXItnIDEYBDYIAOOM1zPDMVzI1GW00PT7vUnjku0jiLrDE7eZIUz8i+hJI59K8W8DwXfxU1o+NfGWgXGiW+nMYbW0vOSHXnzoweh6DI5r38XkZTY9myxggksp4I/Ckvri2niHlq7EdCqNj+VdCi7WAzNQGn3Wn3VtPAJ7eZfLkVx+6ZO+R03EnrivAPB3w68HfAqXxF4wi8Qao2g3Km7ltLmSOVbR1z89u+C+WDYC9CBXvb3lpHsSQbWQFeTjg9eKz57XQ9Sia1vYFuoH4eJxvVgPUVl7OQM4Hw1qln8boYdasi8fhazbzYX2KJpZhwH3YDo+D1FT6+/hZfi7ofheS2Zru6s5bxpiSXWFXjRV3f3c849a9N02LTdOQWulQLY2+ABFGoRPyFT3GkaNLqUeuvaRtqMMH2ZJyP3iwlgxQH03AGripIDQvrsWUqTWnzu2VI/ugcD8xWD4q106R4R1fW1EvmWdrJKBDw4IUkn6Dq3+zmlNwn2iVi4VSQzE+g7V5b8d9V8YzeB7/wx8M/C11rOseI7Sa1iuUdUtbXzUKmSWRyAuFJx6nA71UE+bUDwDwpH4MlN78RopwPDM+mTxWupxQCe3tljUrOY8gtGzuxDFMbj1zXsP7LEmmw/BDw7No6YgmknlE0fPmjzW2tjqBjrnkV6B8Hvh5o3w0+E/hb4eTWiLa6TZxx3MUoEqvJKd1yWHIO9zxXA/AbwN4m8A6J4i0/WLNtOtrrWbqXT7MsClvaSOxTy8HgMCDiu6oko6Erc+iJ7tJc7gTjpmoYl8znsajjglYSOORxikkOwAKfmHavIq7lBJFGhyEYj1wKnCWRY7JWGPUU2IM/MqjP+9VwPJvYCMAVkBl7VUMQPM/CiJPnDdParsaqd3m5FLFbxl+W4NawMqo5ZcHk8UxXUuTmrT28YJw3FZLqyuQpqzA3LcjnmnyYJrJs5HDHceK092aAFA5BHUZx+PWsDX9D8Ia5Zpb+LrC3vrS2JuQt0qmOIxKR5ilgdjqCTuGD8tdAM183ftT6nqWm/CDW4tJumtrjU/s1gpU4IFw7BiD/ALqkH2rpw0rTRFSN0flv4p1u08Q6lq1q4uUSG+lSORELwTrGxEU4Y8AlMD6V93fsNa9cy6p4m0zUdQSW5e1inhRmXzAlpuXHHOD5gyDX5xXMACzwm8PlQXAhjZSfL2IuBn3GK/Sr9hr4T2s3h2T4wS3rfbbprqyjhXhHiiZQSfqcflX2MrciZ89BPndjQ+PP7TPxE+BviDVdLvPA15rOkXcCvpOs20jNGmoSK/yyIA2QgPC9CfpX4x694xvNU1TUvC97FJcSXCtdaj9pg8m8ku5fmMp3KHLpn5WJ47V/ThPaWOo2ksN/ZJdwRbpDGwVxuUZJAbPJ9q/Fj/goVpGhw/Fzw5B4UtI7fxFqNhu1FoVCOxbaI1kA6ED2r7Lw/r061ZwcTizxWSd9T6e/4J9fFj4lfEn4c6voHxA8+9h8JzxWtneXAy8qSKxMbueXZAo5JOPxr7/kceXgHivzn/4Js3Wtr8JPFunanHmHT/EBRZv+ejtETJz32lQK/QmSY/dFfEcbqMcW1E9jK/4SJoooZX2vjBrk/HbapbaWq6AxhuJDsEinaRkjJz9M8c1ukuQSp5Qbvy55rlrjxtoECyJqGrW1uLaQkyOQ4jcKWYMOw2g/05r42nP3keifnv48+M/xFsX1LTG0lH+zI0UweR4FSXOWLRE5IOOHHA9s16H+zjrni3x94iGra3LBZQ6f5TeVFP5jBgfk3IeOSOcZz3r5E+I/i/S/E9/q/iTTdPv9dur6/dLdI2JWOCM7XXC5YrnBJK8cCqukeO4vBHiGwk0DU5vD8zkSRiZ/JDhf9Z5hbK+WucBs5z0WvsMNRUo6IzlM/WL4v/FLTfCmnHdPbPHLGdrTHKgv90BcfKMj27Gvm3wl4m8N/E7xJLp/hqGJbcoredYwrDEgHWVYgMHJ6kcnrXzX8S/H3i3VNOabXvB11d6ff2lvIk8JXeED4EoiYgASMcABicdQM1i+BfFniLwD4lvPEcdnG93blLOCytHGy2RQCocrxJnqV61rPDNEqZ+kXib4Q31zbxwW2qQXstsFzbOQsisv8If74z35rwvxB4HjkvyNS0z+w7pk81p4yVO6XqVkXEmPxr5/8SfHPx3P4juGhvBfWO1bmRrd9pCA5wX9cc8kV9/+B7pdf8NL4k8XKqv5SMFvMKI7dI8ruzjG48nr6VxcmpfOeL6BrHxI02R2g1FdYS3G5Gu/mmCr/wBNY8OuO24ketV774xeP/HllPp2kadC1vC0lvPqN5F5n2J8YZLCSPy3eXHMjPnYPmQ+uN4q1KXxhqN5P4A+1WOjTqwdIIzHLcyR8sIFfazKoGWjIBYZ2g1Laa5bahaW2neG5YoHKrtiWUCNlYeXDtfAAMjL+5mbq4MEm04rWKIm9DJ0+20zRJH8MxwvLCXElvNNIWuDcMNjJLO/MlyFAKll8q4QjADg1zfiDSpLC6u4gsNlaxxF8TiVoWiUgt5yD5xal/vsh82zkIkUbCa9AvbNtY8Nm8cI00WwX9u6lJYzHw6OODEN2T/egbII2EMfJte8ds96+h6HdRT6tp0nmXF3dyCOK3tpI9oE8kg8syoCDgMRcp8q5fgaIyNHW/F+mW802j69o0upa9l5bfThJGk0E11GN6X7r+7wqgEzFTa3cOJSsdwCzYvw1+H/AIj8ceKpLjw5Pb3OqDy473xHcbmtNNVcD7PZeaAkrIPuTSAyY44AFX/hv8KdQ8RxJeXkk+l+FpES2n1S4Rvt2qFTkQW8TfvTGc7Y4hkogAbB+WvuC28A2GmaDbQtZJpmiWMkJttGt3+cEHiW5dcbmbqRk46dqyq1EthpNnqfw5+G/hn4V6G+laPZqbm4ybm+cAy3jE5Lv7E9umeeck136SAwmQAB3bkgYJwMD9K0SIlh8uQhmTgHsRjIx9AcfhVFgnkJs67jXFKTe52RWh5brkTN8R7CZRuMVhMQPqwGa9AsImNss0p+d+ce1cVqhK/EO1buLCQfgZBXfQZfYOw4rnluUcZ42X9xpx6H7Wn/AKCavWjSM8iLhmI+UMeM7h098VH40QeXpoPObkf+gmp9L+aV27jJH13CuSo9TSB8X/tWfF7xH8KPit8Jrez18aHoGoahM+qhlXbJbxsoZJGIJ284Hoa4XU/2jfgnefFb4h6lF4rs3sL/AESytoHRHy7R7WKq2BnFc3+3vd+Erf4u/CKbx+6nw9CJprxZFZ1aNZoGYFVBJ3Yxivn268Yfs23XjPxPeWvgqwGnXGn2a2gNxEix8AZUM45ODXq4de6etKlD2ak9zvJ/jf8ADHVP2VNa8CQ+KoLeS/GqRXCtG/ngXN6HVYVOVOUOS2MgA45rpPib+0BrOofFj4ZfDD4KeJV1fw7DHbW99a2uP9KaMsWV5GUkbkj+Y5HJrw68+JX7Or/BiTQrLwBawa47T+VdG4gLri/wuPn7R4/AVynjL4vfDrw7+0ZonjnwD4aisNF0AKHtLV4186VvNBkyCezqT7Ct6ztodGBw8aidkfs5qMOqanLFe3rbrq3BMUKEiK2APyouMB2X++Rmvzj/AOCgHhXwroXgfwVomiafb6LJq+vS3l81sghkm3WzLM5kQDlh6n5jXq9n+2nFqmsw27+Db2yS4ChZFljfLOR84AP3R1r2r4+DwZ4im0P4eaz4Vl8bahqrrdW9vChdLGBQA17PPwsaKT9zOWxgA1OCzKnRqKUo3ODEU+W8T8T/AIMweHdP+Jlz4B8YW41fTdYW8sLVL+TcLV7dhJbSRbc+W3ybcjGc4NfqJ4a8BWVp8Q/Dt2llayTPpUEeILdGkEv2iMuGkxnJVTnmus+Enw++GPhn40azpc/w6uNKvb1Ga11O5s/OtbxV4klimJZY3ck8HGccV0Np8Uo9D+NFj8PbHwJqkE1rI6ySW9ruV4dwVLyNifngVm/e45Ar2M94jhiLKnGx5dLDtO4ftsX/AMQfD/g7RdN+GXiC48P317qSxTJYyCG5mt5BjzPNB3KIRw53YI617x8A/EHiPxP4KiXxS0k8+nbbX7WWJ+2eUAPPGSfvdSe9fPvxI8fPF8b7uyhsE1lF0ua1srGdl2yzW7brlFJzskKtgZ9OK7/4W/EbXLWyg0/Q/C99JpMGQITAYmsd5yEct98AdxXzDqcx29Ds/FejXmofEfQ7zU7KFRcaj9jjGQ7T2sNvLchWZgSoaQdB0rq/DeuaH8Ofhvptt4zuItNTR1FrKNzOquFBEaN1IHQHuAK7C90rStXuLTVr4E3OnTfabbIIKSbCm4Y77WI/Gvmb9oPxh4Qlmn+G2oTeTqGsiznnMyGOCCP5l3rORsLsAMqDkDrXHVnZFU6fNJJnpo/aB+F9tDcag9zJaLAVyJ4m2Stn5VV8MMMegOAK+VvBPhrWYviT4p+KurWtyt9rt5JqN2mpJCLO1W2QR2Di4BzsjVQx2nJ4Bry/xlokOlSabZXU8r6MZBHGtu6XFvcAghViKMzSS5wfLAyK+itF8FfEvxbqnh+x8c6RPF4Rt9KkWWwDlXaW3XMP2xuBuk4xFkkDG7uKnB42pF2toehicvo04qV9T5+8M+K/EniLXNc0vQdKt7G4j1Wzu77Xbtmul1H7QCDNCkhYKv8Azz7hcV9hfCSHxHpfjnxHp1/eh4T5q28vlANKI8N5rN1JOcc+leceF9F1fT9Wu9J1bw3c6ZcmaN0t5IlZPKRNyfvEymEz0zX0P4C0uT+09U8Qazdw7rEFT5Xyqsbj52cHoQOT+FenUqJxuzw56y904P8AaF+PWs/Bnwrps3hvSI9e17WLjyNPsZGJWVEDPPIVX5hsA69OfrXNeHPCWufEpLDxr8cIUnvwqyWulIw+x2xYbsMg4d+erAnpzXyv+0H4r1Pxl4j0z4paKZm06wmu9J0eAj/j4ili8ua5Tj5QMncT2r6W0Lxfqeq2P9jeCbuPWL6xCW9xq8ny6faMij5Iw3+scDqR7V4zxbb5YnvYfDKyl1P/1s0+K7bWoU8XDUIdM0xXZW1K+Q7rgBiALW3jG+4ZTwDtSNevSvK/FcdxpU2taZp9w8Mer7ma6IzfsWGPLlmiXCRtngR4bt616X4U8J33iewfWvFMDXLR3kkKyTIoijgg+6saABYY8DouB2HFaOpw3/jLWNS07wVYxT6fdGKH+0WRnijZeP3Sk/vJF5wec1+eJn7XHFRpRudv+zd4l8M/CHxPrsXi+9QHT7RrWys4EH2uSR1jY29tEuGJlYby7/Lz83c16x4ng+K37RlyG1A/8Il4Dt5WbyAH2qQxDeY8ZXz5Rg5UYhXoWJFXPh9+zn4N8D2tv4n8XTHU9TmIRgV3aheP95QxBL7T/wA8hhQOWzX0tdWtvZ20GseMolgiRQtno1udsWwAEGcLwxxz0xzwKTmlrc+Jx9XnqORwPw48D+HfBtheJ8NYI9D0z5F1DX7ptsk4XtGU2iXBJAUbYlPZmznpIdV+0Jd6T4CtTaQIxjvL25yZZs4Ba4bAk+bHyICDjrgECtzTv7b8ZXkc+oAWeh2+4QKFCmTIwRGBgoB0z1rvdKsbTT4F06ytY0toCQgXhGz1b0JPQmuepjL+6jlOC8OaZp/h6RnBVrl1wXeLadvdUUYVV/2VAGck5OSdOPUpzcSeUIimNoHljAHsCOPwrpmaaW4MbIhwMDndgenOaiWzdwy7UyT6CvIq9TRLQy7e6n2u07pt6YbvUX2q1mbykljXd2ABrTaExDyzEkg7g8Yqv9gtSRIIlUj0rhlIZLHa3Vsm+CYBakSa4CjzXU5oN1KE8raoQZySOwotklvYo2hRZI2zhxxnHr7VvRTsWkbun7JlAyqgHrXK/ELxxpvgbT476VozARKZpZpDEqIFJ3ZwfukDAHLdBya1rzULDw5oE+p6piO2iR3klQ79m0cKFGCSew7nivJPFDeEvjx4TuZ/A95Df3tmksNlvlaEJqdt5bESxgqxeNipxnGeoNd1Cm7kTlZHyB8ff2pvCXiDRLK/s9lzDply0U1ijmC+W/Uf6LfW0uFEltkjPTJBBGcivEfgj4F0DWPi5Bb+OL+Q65rNzFLb6sybZYLli3mRzkYSVLhVkjQr8qleeTXqvjv9mS+8F6V4j8Ranrlq9gxiFtHfIsyvblFMqrzuR1k3bG/PNeF6Df2mj6/feKNf+1Qs+jX2m6Zp8p2C2eSVrZri5wA0IgaVZ8jafm3A4FfRYeg5e6cnOft7/bPhzSIjZztBp0MStIvmTIhZIRiUpvILIgGWcE469K3LebRryKC9srtJ7Z03KVO/zR2ZWBwR24r8JvEXiHUNWNrYfENG1DVfCKWGkWVmzlrae1sYZrWd0n5JjuxiZ3Bw5yor7S/Y/wDid4q17WH+HOr6tpepaJpNkw0oW2Ip5mSZCz4B3BEUsCO+KrE5fGmrsLn6BYj7UZPqtWEt2xhhjFRSRMOgFeKqnkFxnPqtOU4/iWohuBAIFNmubXT1W4v5YUibG7e21VyOPm7Z75reLQ7l9HRWy4eRMfw4PP4VxfjH4g6Z4E09W1NXutRmb/RbCIA3V0R1VF7Ko5dz8qLySelebeO/jXZ+H5JtP0OVIpZ2KJKEMtxL6LbWy/Mx/wBtsivNPCHwg8a/FTW18R/FVZdF0hmP/EtaUyXl6nADXMy4McZGMwqFTuQTknaNO+qBMxFtfHv7RfiFrXStUfTvDdvIV1LUrXayIp5+w2LEYcH7k1woDNggMEwo6X4x/A7QvBenJ4k8J6fMvhaCLytZ0u0jMkoQdNQtEOcXMXB44YZDA5r7T0fSNL0LT4NM0e3jtLW2ULHFEAqKq8DAHt371dmQPiZlLAZzyeh9fUe1dKSSGfi89/PpGsW+mzyW97Dcg3enzQyiG1vbQg4liIyyqeRMoAa2kwTmNtoLdVSeSIPOrM6rCfIO9nPzNGdm4eYgzvXISdcSx7SStfTPxr+C8Xgq5n1/R9Jk1Lwbfs1zfR2Q3X2i3DEk39grbsBuk0artZQcg5OfmYXD6bY2dzo9zb3ui3WPs2owHZb3kKMWCg5+R1YktFwYzymAcUKIcx3kVtNYXrCUIBJGLqNWYrCyDMZcy/fQZbCThS9u5xKHjYioI7P+zrdLKWJGiV/s5QREOxVlkFs8SYMc+SpxGQGJFzbMoLxHmvEvxL8KaDN5niDV4fNeMzKYpFW4UEY3RSrkCcdBJj94pKSK2QRwOr/tDeEW09rTwLo914kuF27XgiaO1mTA2xyKFI2ZLZjJzFJ80ZXpXHWqWZ6NHDykrpH09pTvpomglHm2UUjGK4MkcMsBlPMJlIIVgchmK+VKPvbHJrQ1SA3Mha3ijtBbpIsqiJ50KxgOFNupRnhCqXktwfNix5kEjD5T8hNr/wC1H40uEOgaJH4YjblbuYB7ox44WZ25lIHG9huYfeJrqPDH7KXxg+Jjx6vrPiu/m0i8IH7kmCNnhz5bZZmz5bFtnHy5OMdCk76jUEnaTPbL/wCJvw/8ITTatrWow2e6GKedJpxdu0bq3lOJ4FP2iJuVgu40V1yIrlA3J89vf2lvhDbz2lpol9dX9vcqQbW2tUjuLVn4aKNSxAmwTgH9xJ93aMghngz9knwiuszWlxbi9ESzGWS6le5Vnf72Y3JTJK5Jx1r6Ds/gH4O8G6Vez2iRiC1tJ2CQfuFyo+XIjK5ANY1Jx2Z6eFoU+ZHyrrfxw8da5Cv/AAifg82lnbK8a3WshYRNHHkKRFM2XgORvgZWEZy0MgIUV5RZ3XxW+LeqweFpfGMeqX+uySQPptrBI8cpg+cRzyyhYz5IX9058yVQNu7Br6O+Cnw/8Q6z4D8M63cW1tD/AGha+Y85A+0SBmV8mX/WZ3c/eriP2YNFjf8Aagm+2Ok0kPibxFJwdwJRQgIznpmsHsexndKnSoKUUfcX7O3gD4mfDfw9daJ4+1mbVwXiNpHcyi4NrHwCqkjcB9Scdq+lEOxxngZ9PX6VPqT24lijRVBY5PH905H05qF5AhDpw3X8a8+tG+qPjY1+fY5nxtF4i1bw1eaZ4TuYNP1K9TyYrm5RjHGTw7AeuDwDXzP4H/Y88M+HvHaeJvE17Hq+j2NhFZW9kYwi3cyksZbqJso5BOV6gnkjOK+uRNKP4zgkkjPHPtS+fICBhcqoUNgbgF6c9fxp0onTTrVIJqEmr+ZDqmm2dz4d1bS9KiXzZbf5lAwJJFUYY+p+UV8ySTRW3hvQ1/sQ6VLKMKdVuobdftLgB0Yq74PoCR9K+oIJLu3YNAsakE8hvXvXgcf7Lvwq06fUxewSalo2tSGeTTdQke8tork8mdDMzOCewDYGOBW8V3M3e9+p8ufH34feP/G0/j7xj4etjcWejWthp6QzR/PKmnMLidrXduG2VX2qVHJzivpf9nvT73wr8PLnSfEUb2dzNfXFxGZFA86Of/SIzwABsDbWwOor2/TtH0vQ9GtdD0KJ0tLCNIoIssxSKMYVctnIA4Gc8Cnzw27Ok/kPKEVlIl+XarHPGePxxz9Kh3vsdbx7nBU+wseoROiFJN+QDlen4Vk+KH1DVNDaw8OhDqMqyRncxGYGA89VIIxIUwAx4GeOagn1PwtpZL6rrFpYR4LFZZo1Kj6Dnj0rwTx5+0x4N8F6bcy+AtnjnWEWXZFZHaEJUhVlbDEgsgOFwcA5NbxhLexzOaZ8kfFT4deE/hzOtk9hp8WualNu07RLa7MGpx2zthWkMIVCcfMXI3t1JJyT5YPiRqmh+fpGkpremmGQggaxMybhhSR5jAnkEY/CsCeTVPGniu78V+LLxrqbWZGuZ74lgU7eYqk/KoYeXAg4wMgc06TSryK5Nlp8s0h1GaRBFOytB5/l9Szj7scSiedv7xC5GSDvGA+c6rQvjX4mtpjFqPirXo0lYgIJ96kYHdyTxz0Ndof2nfG9hc22j+HvFerzhQf3lxaxyRJzjaxCk/nXho8OX7CG6ZZRbqI5RF5EXmSrgR24ChPle+fMwUDKRjPSqz6MbG9Ml+LO4kc7JC1qpj+TmV12FchBkL/eatPZCufUcH7UHxP04iS98Q2F2zdEvNPMZbHXDIo/Gu20D9rXxdKWmvLrw8jLjCssqH8MsBz718e6b4U1CScyQ6bbgqFeSNla2WPBZ5VkYNkmGDEj4Iw21eM4rnL+2ni1DZeW7W7PsZYhPL8u8kqhG7PzRASNnlc44NV7FBKVkfpRpH7UXifULgm50XSr+ELw9veoh6+mTXXP+0rEEIuvCc248DyLnfyf91Gr8wtE/sxJLi61Ca5sx5LGKODEwXDBTNJ5gJCjduxkHCnrWkuqSmzuFvFvAiuFaVU2hczFMRkAb28pTJx3IFV7FdjneKSP0vT9ovwFZS282teHNVt3PzEoqSqD9Mq36Vp/8NM/BvVS631zfwFiQq3Fk8gAHOPvEdvWvzb0+C8hiQy+IpLCZN/mR3UU4VFVtrYkEhGFPy57txUd7FqVncr5GvWs7JKUybuSHY6xszo4cnB28t6DHShYZPoNYlPY/TC3+O/wRKILrxd9nLHgTWUyAY5A4BGPSt2L4r/CG+fzYfGtiw6guHT88qB+or8qpNH+JOoll8i1uQTmENcRMxCeqtgkuDux2x71aj8EePryNpbbw+t0QBgRQISCWw/IP8I6HHNN0elinVsfrxp/xI+G0/7uHxXp04k9LiNcn/gTf1rqF8QeDLhVSPWLBd3Ck3UJyT0wPMzX4kXng3x1ZOftnhGd5ACB5kTIMqMsSUYYx0NU5ZdU0y3A1nQ5bGQfLsYTTD0YsoYkbTxxgetZvCQe6KVZH7q2Y0u4k8qKeKcj/nmVb/0FmNaOxFJxFM3+7E39QK/BDTNZtbGWS4aGWKVSoBbzrcDPdvQe9eoaT4jv5ZdRk05tSvRpdoZvKsrmSYSSngRs3JQg84/u8+9cdTA66DdZH64SeINDW9l0uC7hnvkJ/wBGinWWcKO7qvTNbNrD5wWYLs3ANtPUZ5xX59fAPTr2z+I/hzUNDtJBfalZTHVEmjKyWkEMgRfNkPBZzyCMZHav0fS0DHO/nt7++al0VHoYSqXKjxRgZZqy5hCpJBya3LiwkPQ8VmGCAMVbqDXJURFyhEUB61oRkZ+XpTDBbDkCrESISAOlZAmXFUYz3r5H/a68U6To/gO30mKQ3fiee6t7jR9NSCSUXc0cnluJmQYSECXLHIPHGOp+tnKhT7VmyNa4kM5H7xdhDDcNvfAPTPfHXjPQVrRkovU3ij8l/iZ8A9Y+FemW+u601trml61fQW8cluTZGyu7kEBfKlLebD1AcndkEV+nnwf+HsPwo+GWleBortbmS38yaUqNu17jDsvU8c8HJzXL+LPhJ4G+J2s6PJ44uZ77TNCZLi200yMto11GcrPIFI3sBwA+QB2r12S40+OUeSFDYCkLwNqjCgY4wB0r3FjVKHK2cjwqU72LCLDbtJcSOscSozyAjGVVS7EenCn0r+fDxx4uj8V+Ptf+J2o30U93rQnlja4dQsZQlYYshi4IUDAXGe+TX7lfE3xdrHhLwxLPofh298TXN4HhS2sgpJLrtO8MCNuCRyK+HL39nO/m8ZaD4nPwm0abTdQuI7u+aNzDc2jLjPmRowjcDn5dmM819HwzxHHAuem55WY5ZKtqfR37J3gKP4dfs9+FdBmcy6hfJPqd6zoY3M924YFgcHhRgcdK9zdm3lRzisrxn440jwPo02ta1MlrpgZUVgnyxKqYAOPujAPbHHvXjPhH49eC/GOu2eiaXei5uL7zDCU+5Jsx3x79a+azetLF1XVOvDUnTgonuN3DNc2s0VqxEroQBz8xx93jnnpXwr8SPhH4uv7m78SxS3Gk2jOj3Vtbr810iEAMHkVgjIcEEEdOe9fUuu/F/wAJ+FillqV5HZXy7j+9bG8/3FIwAfTvXyz8cvj3Br+m23h+xvLvQ7gz+Xdkk7prdl3KYWGCobG1sHkE5rzMLhJKa5kdR8jQXLX/AIivIPCcd7Lq0c08FvaWlxtikEv+sLyYYzeY2N+GAB4GBWl4fudX8T6gfBNk1p4QhsLKd5bJ9NguYbO8tfmFy27cHd3KjG8HHPJxVHStY1+08L6R4etpGtrHVpxat5KpDPcFXfewMYDxoQASQQcjrVjVLDSfDHiW9s7i7a7g18wQi/YrHKY4CB85A2hY3dd6tncnJ+YZr7bDSUehzVpK5434h8O3GlLZp4RluoRqcc8tmIdQuPNtI432PObOUuDHM5LOCDgcqQcGu/8AAXg/Q9EW0sdU1m71DYq273tjuhhdwATFsJWTOT8rkknuTXpemaba3WryaaL6JvEthG+/UbDmS2gk3RyxGQECSLOAsZyrDJx3rz7R73WdVbybr/S7mynmtJ1sxtLiFiofevG7GBtxxWtV8yIPqvwx8PPgHpcU3jHxSLgaRpHzPZWDSSrPcoPvSRl2aTI4w5aP/ZrtpxqXxGDa3rUJ0eWJI2j08XX2qzMLf8e85dNitBMvEgUZik+9XzX4J+HnizRNW/t2/neG2vjMv9nhvKFwVf8AcwxhMJ5si87CMHp1r6E0vz7uxtvLvgkPlt9lSFN6xJj55UBy2zf8l3bsT/fG0mvNdFhcydWkvYFvFuUeSOOURXB1FljYznAS1vJkGYXbj7JqafIrbVkOCa5m8uY4LYagI109bSa4gzc2gVnZUDXZnto2QS3SjAv9OTZ9sQC8tH8zOdjWPFln4WtJLrXoXsXstymAsbqTypBhIEDZN5pk7HDo2WjJyrDbXl0VlqvinWNP0u5sf7R1S4aM2WhSb7hYY4z+6a7kYnzlhP8AqPMO+KPEe/aNtJKzJdQlvtc1rxOkd1c3E1jo9zLvSWCcz32qJGPKVYplALkYMa3xRQ6ARyGR1Jr3X4efAKSCG1u/iHpkllaMZJNK8J2shWWTP/La6dmxGM5LOW6EgBQQK9e+Gvw4t/Cuo3N++3XvFu3/AEvVn+a207B/1cKHKu6HjjsMDA4r2Ow8PTQWMkty0d5e3bAy3Fzy8hZiM7+GXjoFIArnq10lYujHndmU/hZpMl3canrevyW8d3pd59i0+3tV221haiCP9zAvAGcnc2AxyR0wB3njAq+kyRLbLFGjKoC8Dg9gKzvAtpa2GhXcUEYYHUblnYd2VVGeea0vFVzK1j9nxzJLHt/E1wRbudigkeivCmFjP3QAAPQY6VCY441UfwKSf0rR4ONw5HU1j6jKsUc++TyY9gIc4CqRnJJPAGBzn8Ku5qkeb6nKH+I0SL/Dp5P4mQV6NGoEoUdMf1NeDeHfE+meLvipqC6HN9stdNsFjacDEcjF1J2fSvf/ACZY5WaQew+lZzJZxPjR1VtKU/xXP8lNZGp+JNK8G6JfeJ9fuorLTrEF555jtRIwfqMknhQDyxAzzWj46C7tI9ftXH/fJr5y/bCkSz/Z48QM6hl+0WfUZHzToDkHrXmYidtS1Cyvc/LX9pf4ga1+0b44tdd1Kzl0bQdIJg02Fni3pbj78zyKMmaX5TsGVUDGc5r5+TwToMgbdaT3MaL5auJVDMvuCNv44zXrC2UUFuZzfhIpjkoQCqgM3QdOO34+tY2s6jcRIlnbhDEBkSbcbq6KWMPOx2dSjDkSODT4e6CqR4sJo4EbIzMjEFjjgY71Fb+BbT+3I59YW4XT42AKoV3OoX5UyoBIJADEnIXJrXuLq8Q75Nke0ZXBO7OOP1rat727kGJZWZA43DqcFTkD6n8+ldDxV3qZ4LiGrBbHQWL3kmr2U1oiiNJLc5Kj93+8UIkJxkr2Ocn1Nfu7qtxqK3gt2UfKcEbVwUXYVBGMEA8jPQ8jmvyF/Z0+Gmp/EzxdBPcW7DQ9OdZL25yditGQyW8ZzyznAYjlQTjFfrpd3cN1M2o3D7QwxgdguMn8hmvCxuJbloz1sPXnUXNPqbOlsyWrWqk+W/LJn5eParyWNn9sGo+Qhu0RoknKgyxxt95Ub7yA+ikCqen3EE0YFuPlH8XrWtuiA4PTrWVCu7nUj58+PHgjTZ9Nhm8PW8OmeKL25M6agFEMyfZlPmSB2JUmTIU8c7s9QDVP9mrSvHGnaxq+p+Lp76VL6MRI1wzbDFBhEdEztG/GeAK9I+Lljpk3gz+2L6O0lk0iUSQHUJGS2QMnlbpWDBipJzjPNWfg7pHijTdJl1Pxl4nTxDe3scMiSQRLDbRRlRhIgnykD1717KqXWhFSVj3SBEYozKd+MgbVHI6g8cFa+d/i3beHPFd9oWl6pop8QWlhqZd5C220t3KtH+9CtvJGCSNu0sfpUvxfv/F1y2n6Ho109rYX0MpllQfvS6jgg/eX8D9a+U4vA3i+y1Sw03wz4ou/DXhmfF1q97Cv2i/vb8YDxNJJlo4uMBV4H1pxsy6KcpaE+lWPwg8K/EnTPiNd+Gn8CXtrqb2OkxRyrdDUIpiVeaa2YFoS3VCu1l7mvta/8drptlcm8HmwxRXLNc2ytK0QgAAJiB8wsw9GweteGeJovCniTxPpmnyeHILp0SK6a8djHOoTqfOTawOeWJzmuiliOgI93plw8979uS7mmYbYVVmw0UYHG0jtjHtXTFG2ITasyS4sNS+J99anT7zxH4ZstMt4porqRY1ivzMg2/6M5d/lPLFsda43V5fiEtsfhZr/ANkTxF4kumM97pwbyf7LjA/fShxlHcbgVHGehr2T4w/EK3+G/wAOtV8d3Sl2tUzBANx8ySV1RV2qcsFzwK+X/wBm/wAceIvEXhHxJ8RviqxGrNcSxgSRLAyWKIGiRUUDA3MQO5PU1yYiraLLwOD5mYnxvSw0r+wPCGi2nkPo+lX128bfKot1KQDkdHfIPHYjPWt/XPi14Z+Geg2/hrR7a11HxBdwq0Oi/JbIpZRiW5k+5Eo6/d3PXlnjMXtxqWj6h4iLpPrujam93cElvL3zwgqF6DyVRFHY9SM15X+1H4V0zRvEejeOruxje11ONYBDegtLLHaKqrKHGCocHp3rz6cPf5j06r5In//X7OX/AJI/rv8A13m/ma9K/Zy/48vh9/18t/WvNZf+SP67/wBd5v5mvSv2cv8Ajy+H3/Xy39a/PHuz9azP+GfT1h/yXSy/7eP/AEQtY3j/AP5GO1/66Rf+gCtmw/5LpZf9vH/ohaxvH/8AyMdr/wBdIv8A0AVx19j5Ke7PV4P+PWD6n+laln/x5L9DWXB/x6wfU/0rUs/+PJfoa8+nuJHO2v8Ax+SVrWv+sH1rJtf+PySta1/1g+tRW6miK1798UR9aL374oj61wSAll/49j/utSaD/wAekn+4f6Usv/Hsf91qTQf+PST/AHD/AErqoGsdjh/id/yIMv8A2FtN/wDSqKvkr9mj/krWqf8AY5a7/wCiYq+tfid/yIMv/YW03/0qir5K/Zo/5K1qn/Y5a7/6Jir18PujCpsemftIf8i5q/8A2CJf/RjV8H/HT/krfxr/AOwTd/8Apotq+8P2kP8AkXNX/wCwRL/6Mavg/wCOn/JW/jX/ANgm7/8ATRbV9HhviRyR3M+4/wCPMf8AYF0n/wBCkrb/AGKP+Tp7L/rzuv8A0A1iXH/HmP8AsC6T/wChSVt/sUf8nT2X/Xndf+gGtM62KR+539/8KoS1f/v/AIVQlr5V7ICk3Rq8h+M//JOPEH+9b/8AoYr15ujV5D8Z/wDknHiD/et//QxWi6AfL/gz/k7HSP8AsGR/+gV+k0P/AB93P+7/AOyivzZ8Gf8AJ2Okf9gyP/0Cv0mh/wCPu5/3f/ZRXoUNimS2v3fwNXJP+PSX6VTtfu/gauSf8ekv0rRgzjtZ/wCPNf8AdNfiRoX/ACbJrv8A2NU39a/bfWf+PNf901+JGhf8mya7/wBjVN/WrWxmz4N8RffsvrJ/6Ea/QX9nH/kQl/3T/wChrX59eIvv2X1k/wDQjX6C/s4/8iEv+6f/AENa8fFH2WXfCfoX4Q/4/rn/AHT/AOgmvZvhX/yTPwx/1zb/ANGvXjPhD/j+uf8AdP8A6Ca9m+Ff/JM/DH/XNv8A0a9b0vhPAx/xnkfg3/Waj/vP/J6Xxb/yLus/9elxSeDf9ZqP+8/8npfFv/Iu6z/16XFcVb4j0sFsjy34Gf8AJG/h/wD9go/+gLXy9+yj/wAnOTf9h7xN/wChJX1D8DP+SN/D/wD7BR/9AWvl79lH/k5yb/sPeJv/AEJKOh63Ef8AusT9XL7/AI/o/q1Tn7oqC+/4/o/q1Tn7orklsfFYTYTtSdm+lL2pOzfSikeizMh6/jWxe/8ALP8A65CseHr+NbF7/wAs/wDrkK2juC3R04/h/wBz+lfMHxa/1Mn/AFzX+VfT4/h/3P6V8wfFr/Uyf9c1/lWsDjofHI/Kr4uf8hyX8ah/Zm/5HqL/AK4X3/ot6m+Ln/Icl/Gof2Zv+R6i/wCuF9/6Leu3obI1LP8A49ovrpX8jWvrX/IPH/XDXP8A0YlZFn/x7RfXSv5GtfWv+QeP+uGuf+jErNDR1UX/ACPv/cwad/6Za86vP+PCy/687X/0pWvRYv8Akff+5g07/wBMtedXn/HhZf8AXna/+lK1sjRHf3v/ACDdX/66a/8A+jbavMte/wCSiXX/AGEr7/0Ba9Nvf+Qbq/8A101//wBG21eZa9/yUS6/7CV9/wCgLVhV2Kurf8i74q/3f/ab12eq/wDIG8K/9c5v/QmrjNW/5F3xV/u/+03rs9V/5A3hX/rnN/6E1DPGqbnW/wDMqv8A9g5f/Tg1eQ/Eb/kJ+Jf+v3Xv/SNK9e/5lV/+wcv/AKcGryH4jf8AIT8S/wDX7r3/AKRpXRDYqjuZfiv/AJH+X/rvf/8Aou3r6O8Df8f0f/XZv6184+K/+R/l/wCu9/8A+i7evo7wN/x/R/8AXZv60ludVQ9quP8AkLTfS7/ka4Gx/wCSgS/9e97/ADrvrj/kLTfS7/ka4Gx/5KBL/wBe97/OspbiRh+Mfvax/wBeX+FTfsR9db/7CZ/9ITUPjH72sf8AXl/hU37EfXW/+wmf/SE1L2Ej7g+B/wB/VP8ArlH/AFr6Et+i189/A/7+qf8AXKP+tfQlv0WuGuEd2W3+4a5SX/Xv9a6t/uGuUl/17/WvLnuMRulTQ9qhbpU0PasikTzdG+lc5fdfwro5ujfSucvuv4UjpiZf/Lo3+9/QVasei/Sqv/Lo3+9/QVasei/SuimVU2Oui+/D/wBtP61i6f8A60/V62ovvw/9tP61i6f/AK0/V6upuh9D5u/al/5I54p/69x/I1+Zv7H3/I8+H/8Arlc/+hpX6ZftS/8AJHPFP/XuP5GvzN/Y+/5Hnw//ANcrn/0NK9Wj0OGfxI679obrL/1/ivOPih/yGNG/69v/AGk1ej/tDdZf+v8AFecfFD/kMaN/17f+0mrpjuTPdl/wz/yM2if7zf1rlviF/wAk/P01r/0WldT4Z/5GbRP95v61y3xC/wCSfn6a1/6LSvVhucNX4jb8H/8AHs3/AGDrX/2eu3+D/wDx5T/9hW7/APRhriPB/wDx7N/2DrX/ANnrt/g//wAeU/8A2Fbv/wBGGtilsfW/jn/kT/Dn/Yf0r/0pFO+Hf/H9p/8A2HvFP8xTfHP/ACJ/hz/sP6V/6UinfDv/AI/tP/7D3in+YrMJbHkvxR/5Kt8NP+uE3/s1ek/s0f8AJVvFH/YOvf515t8Uf+SrfDT/AK4Tf+zV6T+zR/yVbxR/2Dr3+dcjMUfW3w0/5FGx/wCvi4/9Crv9e/4+oP8AeirgPhp/yKNj/wBfFx/6FXf69/x9Qf70VeVifiOqgO8I/wDIIv8A/r/uv5LT/Ev+rtP+u0X86Z4R/wCQRf8A/X/dfyWn+Jf9Xaf9dov51nA6z1L+N/qf515T8Zf+SY+JP+vMf+htXq38b/U/zryn4y/8kx8Sf9eY/wDQ2rQs+cf2Zv8AkJ3X/YOH/oa19xXP3h9a+Hf2Zv8AkJ3X/YOH/oa19xXP3h9aiezJZ5f48/1mjf8AX0P/AEE184/tqf8AJuuv/wDXzZ/+lCV9HePP9Zo3/X0P/QTXzj+2p/ybrr//AF82f/pQleNjdjWOzPxsvP8Ajzb/AHT/AOhtWlrH/HlY/wC6Kzbz/jzb/dP/AKG1aWsf8eVj/uisqWx8nj/iOC1n/j8t/wAf5V0+l/8AH0n/AF0T+VcxrP8Ax+W/4/yrp9L/AOPpP+uifyrpW4qeyP1E/Yq/5IUv/YZmr6bP/HpP9W/ka+ZP2Kv+SFL/ANhmavps/wDHpP8AVv5GvGxXxH1+H/ho6fQ/+PVfxrQ/if6Gs/Q/+PVfxrQ/if6Gpo7nQjwn9rL/AJIJ4s+sX/oZrpv2bP8AkhPhj/r1t/8A0Fa5n9rL/kgniz6xf+hmum/Zs/5IT4Y/69bf/wBBWvep/CY1tz0Hxp/yMGkf9vNcO/8Ax5Xf/X7N/Su48af8jBpH/bzXDv8A8eV3/wBfs39KuG50YLdnnzf8jhL/ANgxv5iu21z/AJFe7/3l/wDRoriW/wCRwl/7BjfzFdtrn/Ir3f8AvL/6NFdkDfEHJ/tef8klt/8ArtD/AOhrXi3hr/kQtd/6623/AKOir2n9rz/kktv/ANdof/Q1rxbw1/yIWu/9dbb/ANHRV5ONPVywz/iv10X/ALAOt/8ApXb1zn7dP/Hh4I/69H/9BSuj+K/XRf8AsA63/wCldvXOft0/8eHgj/r0f/0FKUNkGN6n/9k=";var jh=new Map;function kc(i){let t=jh.get(i);if(!t){let e=document.createElement("canvas");e.width=160,e.height=224;let n=e.getContext("2d");n.fillStyle="#ddc491",n.fillRect(0,0,e.width,e.height),n.strokeStyle="#885a41",n.lineWidth=4,n.strokeRect(7,6,146,212),n.fillStyle="#3b3428",n.font='122px "Kaiti SC","STKaiti","KaiTi","Songti SC",serif',n.textBaseline="middle",n.textAlign="center",n.fillText(i,80,117,136);let s=new es(e);s.colorSpace=Te,t=new ze({map:s,side:cn}),jh.set(i,t)}return new me(new Pn(.58,.81),t)}var Qh=new Map;function eu(i){let t=Qh.get(i);if(!t){let o=function(l,h,u,d,p,_){let g=l+Math.sin(d)*u,m=h-Math.cos(d)*u;if(n.beginPath(),n.moveTo(l,h),n.quadraticCurveTo(l+Math.sin(d-.18)*u*.6,h-Math.cos(d-.18)*u*.6,g,m),n.strokeStyle=_<2?"#5a513f":"#574935",n.lineWidth=p,n.lineCap="round",n.stroke(),_===0){for(let f=0;f<48;f++){let b=r()*Math.PI*2,E=Math.sqrt(r()),y=g+Math.cos(b)*E*27,w=m+Math.sin(b)*E*15;n.fillStyle=a[Math.floor(r()*4)],n.beginPath(),n.ellipse(y,w,1.8+r()*3.1,1+r()*1.7,-.54,0,Math.PI*2),n.fill()}return}o(g,m,u*(.65+.15*r()),d-.37-r()*.3,p*.63,_-1),o(g,m,u*(.65+.17*r()),d+.34+r()*.43,p*.67,_-1),_<3&&r()>.45&&o(g,m,u*.65,d+(r()-.5)*.4,p*.53,_-1)},e=document.createElement("canvas");e.width=576,e.height=640;let n=e.getContext("2d"),s=2001+i*4717,r=()=>(s=Math.imul(1664525,s)+1013904223>>>0,s/4294967296),a=[["#394d42","#5b6851","#798263","#89906e"],["#344a4b","#4a6160","#697973","#929785"],["#514c42","#6c6857","#928b6e","#a09b79"]][i%3];for(let l=0;l<5;l++)o(281+l*1.4,625,135+18*r(),(l-2)*.25,9+7*r(),5);let c=new es(e);c.colorSpace=Te,t=new ze({map:c,side:Oe,alphaTest:.38}),Qh.set(i,t)}return new me(new Pn(1,1),t)}var tu=[[215,107,304,108,215,160,304,158],[320,104,392,115,320,148,392,159],[494,134,552,144,494,172,553,185],[662,178,701,189,662,207,701,219]],Bc;function nu(i,t,e){if(!Bc){let a=new Ws().load(Jh);a.colorSpace=Te,a.anisotropy=4,Bc=new ze({map:a,color:15787731})}let n=new Pn(t,e),s=n.getAttribute("uv"),r=tu[i%tu.length];for(let a=0;a<4;a++)s.setXY(a,r[a*2]/912,1-r[a*2+1]/257);return new me(n,Bc)}function iu(i){let t=Zh(),e=t.getLength(),n=68,s=new ye,r=new ye,a=new R,o=new R,c=new mi;function l(y,w){let A=new Ns(y,c,w);return A.frustumCulled=!1,A.instanceMatrix.setUsage(dc),i.add(A),A}let h=(y,w,A)=>new ks(y,w,A,8),u=l(h(.18,.29,.77),n),d=l(new Hs(.145,8,6),n),p=l(h(.11,.166,.11),n),_=l(h(.075,.07,.46).translate(0,-.23,0),n*2),g=l(h(.092,.073,.41).translate(0,-.205,0),n*2),m=["#43526b","#8a5842","#636d57","#aa8257","#7c7165","#864835"],f=l(new pi(1,12).rotateX(-Math.PI/2),n);f.material=new ze({color:7629138,transparent:!0,opacity:.24,depthWrite:!1});let b=Array.from({length:n},(y,w)=>(w+.24*Math.sin(w*13.5))/n);for(let y=0;y<n;y++){let w=new Pt(m[y%m.length]);u.setColorAt(y,w),d.setColorAt(y,new Pt("#ba9476")),p.setColorAt(y,new Pt("#494237"));for(let A=0;A<2;A++)_.setColorAt(y*2+A,new Pt("#524a40")),g.setColorAt(y*2+A,w)}let E=(y,w,A,I,L,S=0)=>{r.position.set(A,I,L),r.rotation.set(S,0,0),r.updateMatrix(),y.setMatrixAt(w,r.matrix.premultiply(s.matrix))};return y=>{for(let w=0;w<n;w++){let A=w%2===0?1:-1,I=A===1?1.08:.96,L=nn.euclideanModulo(b[w]+A*y*I/e,1);t.getPointAt(L,a),t.getTangentAt(L,o);let S=Math.atan2(o.x,o.z)+(A<0?Math.PI:0);s.position.set(a.x+Math.cos(S)*.43,a.y,a.z-Math.sin(S)*.43),s.rotation.set(0,S,0),s.updateMatrix();let M=y*I*(6.3+w%4*.17)+w*1.37,P=Math.sin(M),N=.026*(1-Math.cos(2*M));E(u,w,0,.82+N,0),E(d,w,0,1.35+N,.02),E(p,w,0,1.49+N,.012);for(let z=0;z<2;z++){let G=2*z-1;E(_,w*2+z,G*.115,.458,0,G*P*.54),E(g,w*2+z,G*.185,1.12+N,0,-G*P*.41)}r.rotation.set(0,0,0),r.position.copy(s.position),r.position.x+=.16,r.position.y+=.019,r.scale.set(.39,1,.24),r.updateMatrix(),f.setMatrixAt(w,r.matrix),r.scale.set(1,1,1)}for(let w of[u,d,p,_,g,f])w.instanceMatrix.needsUpdate=!0}}var rr="#544939",Ke="#8d6246",e_="#eadbb6",jn="#a33f2c",zc=7239;function Jt(){return zc=Math.imul(1664525,zc)+1013904223>>>0,zc/4294967296}var ar=i=>i[Math.floor(Jt()*i.length)],da=[],Gc=[],fa=[],Wc=[],ms=[],ps=[0,0,0],wi=0;function gs(i){let t=Math.cos(wi),e=Math.sin(wi);return[ps[0]+i[0]*t-i[2]*e,ps[1]+i[1],ps[2]+i[0]*e+i[2]*t]}function Qn(i,t,e){let n=ps,s=wi;ps=gs(i),wi+=t,e(),ps=n,wi=s}function ti(i,t,e,n,s=1){let r=new Pt(n).multiplyScalar(s);for(let a of[i,t,e])da.push(...gs(a)),Gc.push(r.r,r.g,r.b)}function ie(i,t,e,n,s,r=1){ti(i,t,e,s,r),ti(i,e,n,s,r)}function Ut(i,t,e=rr){fa.push(...gs(i),...gs(t));let n=new Pt(e);Wc.push(n.r,n.g,n.b,n.r,n.g,n.b)}function bt(i,t,e,n,s,r,a){let o=i-n/2,c=i+n/2,l=e-r/2,h=e+r/2,u=t+s;ie([o,t,l],[c,t,l],[c,u,l],[o,u,l],a,.92),ie([o,t,h],[c,t,h],[c,u,h],[o,u,h],a,1),ie([o,t,l],[o,t,h],[o,u,h],[o,u,l],a,.8),ie([c,t,l],[c,t,h],[c,u,h],[c,u,l],a,.88),ie([o,u,l],[c,u,l],[c,u,h],[o,u,h],a,1.06)}function Kt(i,t,e,n,s,r,a,o=7){for(let c=0;c<o;c++){let l=c*2*Math.PI/o,h=(c+1)*2*Math.PI/o,u=(d,p,_)=>[i+d*Math.cos(_),t+p,e+d*Math.sin(_)];ie(u(n,0,l),u(n,0,h),u(s,r,h),u(s,r,l),a,.91+.12*Math.cos(l)),ti([i,t+r,e],u(s,r,l),u(s,r,h),a)}}function vn(i,t,e){Qn([i,t,e],Jt()*6,()=>{let n=ar(["#394865","#746349","#a55038","#636c57","#87745f","#b29168"]);bt(-.13,0,0,.16,.39,.19,rr),bt(.13,0,.03,.16,.39,.19,rr),Kt(0,.28,0,.32,.19,.92,n),Kt(0,1.21,0,.14,.15,.25,"#b38b67"),Kt(0,1.44,0,.19,.09,.09,rr),Kt(0,1.5,0,.065,.035,.08,"#824832"),Kt(0,.75,0,.255,.248,.045,"#594c3f");for(let s of[-1,1])Kt(s*.17,.84,.045,.085,.095,.28,n),Kt(s*.22,.76,.095,.062,.069,.11,"#b29470"),bt(s*.13,.02,.066,.17,.095,.28,"#46443a");Ut([0,1.42,-.14],[.04,1.06,-.21],"#39332b"),Ut([-.2,1.08,0],[-.34,.77,.12]),Ut([.19,1.1,0],[.31,.85,.18])})}function ru(i,t,e,n,s){let r=i/2,a=t/2;for(let o of[-1,1]){let c=(l,h)=>[l*(r-a*.42*(1-h)),e+n*(1-h)**1.65+.38*Math.abs(l)**7*h**2,o*a*h];for(let l=0;l<12;l++)for(let h=0;h<5;h++){let u=l/6-1,d=h/5;ie(c(u,d),c(u+1/6,d),c(u+1/6,d+.2),c(u,d+.2),s,.91+d*.11+Jt()*.055)}for(let l=0;l<=Math.ceil(i/.26);l++){let h=l/Math.ceil(i/.26)*2-1;for(let u=0;u<5;u++)Ut(c(h,u/5),c(h,(u+1)/5),"#726d5c")}for(let l=1;l<9;l++)for(let h=0;h<14;h++){let u=h/7-1;(h+l)%4&&Ut(c(u,l/9),c(u+1/7,l/9),"#817969")}for(let l of[-1,1])for(let h=0;h<5;h++){let u=c(l,h/5),d=c(l,(h+1)/5);ti([l*r,e+.16,0],u,d,s,.84),Ut(u,d,"#514a3e")}for(let l=0;l<12;l++)Ut(c(l/6-1,1),c((l+1)/6-1,1))}bt(0,e+n,0,i-t*.4,.13,.19,"#685e4b")}function Vc(i,t,e,n,s,r=!1){Qn([i,1,t],s,()=>{let a=r?3.65:2.55+Jt()*.6,o=r?"#60786a":ar(["#898678","#7e7e72","#9a907c","#9b927b"]);bt(0,0,0,e+.5,.24,n+.4,"#b5a58a"),bt(0,.24,0,e,a,n,e_);for(let c of[-1,1]){let l=c*(n/2+.025);for(let h=0;h<=4;h++){let u=(h/4-.5)*e;if(bt(u,.24,l,.13,a,.14,r?jn:Ke),h===4)continue;if(h===2){bt(u+e/8,.24,l,e*.18,a-.48,.13,"#705443"),bt(u+e/8,.24,l+c*.075,.05,a-.48,.05,"#3e4035");continue}let d=u+e/8,p=e*.155;bt(d,.83,l,p,1.42,.11,"#756655");for(let _=-1;_<=1;_++)bt(d+_*p/3.4,.85,l+c*.075,.042,1.37,.045,"#c2ac85");bt(d,1.52,l+c*.072,p,.06,.06,"#c6af86")}if(bt(0,a-.19,l,e,.18,.14,jn),!r&&Math.abs(t-Xt(i,Math.sign(t)))<14){let h=l+c*.78,u=e*.65,d=Math.round(Math.abs(i))%4,p=nu(d,e*.38,a*.64);p.position.fromArray(gs([-e*.16,.39+a*.32,l+c*.21])),p.rotation.y=-wi+(c<0?Math.PI:0),ms.push(p);for(let g of[-e*.47,e*.47])bt(g,.22,h,.105,a-.1,.105,"#714b35");bt(0,a+.02,l+c*.44,e+.22,.12,1.12,"#766751"),bt(0,a-.48,h,u,.51,.09,"#2f4779"),bt(0,a-.372,h+c*.054,u*.78,.255,.014,"#e7dec2");for(let g of[-u*.41,u*.41])Ut([g,a+.01,h],[g,a-.18,h],"#4f4230");bt(-e*.28,.23,h,e*.31,.71,.59,"#8e5640");let _=["#6a8282","#b28460","#a84535","#65704c"];if(d%2)for(let g=0;g<4;g++)bt(-e*.29,.94+g*.075,h,e*(.22-g*.013),.072,.48,_[g%4]);else for(let g=0;g<6;g++){let m=-e*.39+g%3*.4,f=h+Math.floor(g/3)*.23-.16;Kt(m,.94,f,.09,.15,.16,"#a88160",10),Kt(m,1.1,f,.15,.075,.12,"#af906a",10)}for(let g=0;g<4;g++)Kt(e*(.25+g*.045),.23,h,.13,.16,.38+g%2*.13,"#986d4c");for(let g of[-e*.38,e*.38])Ut([g,a,l+c*.4],[g,a-.35,l+c*.4]),Kt(g,a-.7,l+c*.4,.14,.18,.34,"#e1b46e",10),Kt(g,a-.73,l+c*.4,.12,.13,.055,"#866144");if(Math.floor(Math.abs(i))%3!==0){let g=e*.405;bt(g,a-.01,h+c*.18,.09,.09,.61,Ke);for(let f of[-.17,.17])Ut([g+f,a,h+c*.39],[g+f,a-.31,h+c*.39]);let m=kc(Math.round(Math.abs(i))%2?"\u8336":"\u5E03");m.position.fromArray(gs([g,a-.72,h+c*.39])),m.rotation.y=-wi+(c<0?Math.PI:0),ms.push(m)}}}ru(e+1.25,n+1,a+.23,r?2.3:1.65,o)})}function Hc(i,t,e){let n=Math.floor(Jt()*6),s=Jt()*2;for(let r=0;r<3;r++){let a=eu(n);a.scale.set(e*4.75,e*6,1),a.position.set(i,1+e*2.91,t),a.rotation.y=s+r*Math.PI/3,ms.push(a)}}function n_(i,t){let e=Xt(i,t)+t*4;Qn([i,1.02,e],t===1?Math.PI:0,()=>{let n=2.8+Jt()*2;for(let r of[-n/2,n/2])bt(r,0,-.9,.09,2.65,.09,Ke),bt(r,0,1,.09,2.15,.09,Ke);let s=ar(["#aa7956","#c8ae79","#61797b","#bd9c71"]);for(let r=0;r<10;r++){let a=(r/10-.5)*n,o=a+n/10;ie([a,2.64,-1],[o,2.64,-1],[o,2.12,1.18],[a,2.12,1.18],s,.93+Jt()*.08),ie([a,2.12,1.18],[o,2.12,1.18],[o,1.95,1.18],[a,1.95,1.18],s)}bt(0,.66,.32,n*.91,.17,.78,Ke);for(let r of[-1,1])bt(r*n*.37,0,.32,.12,.68,.16,Ke);for(let r=0;r<6;r++){let a=(r/6-.42)*n;Kt(a,.83,.32,.17,.21,.14,ar(["#996c45","#af7742","#878460"]),10)}vn(-.3,0,-.41)})}function ou(i,t){for(let n of[i-1.7,i+1.7])bt(n,1,t,.08,2.4,.08,Ke);let e=n=>3.39-.18*Math.sin(Math.PI*n);for(let n=0;n<12;n++)Ut([i-1.7+n*3.4/12,e(n/12),t],[i-1.7+(n+1)*3.4/12,e((n+1)/12),t]);for(let n=0;n<3;n++){let s=i-1.35+n*.94,r=e((n+.55)/3.6);for(let a=0;a<6;a++){let o=(c,l)=>[s+c*.118,r-l*(.93+.05*Math.sin(c)),t+.05*Math.sin(c*1.9)+l*.12];ie(o(a,0),o(a+1,0),o(a+1,1),o(a,1),["#758b94","#cbb998","#a57962"][n],1+.04*Math.cos(a))}}}function i_(i,t){let e=Xt(i,t);for(let n=0;n<5;n++)bt(i,0,e-t*(n*.42),4.2,1.01-n*.18,.46,"#b6a486");for(let n=0;n<5;n++){let s=i+3.1+Jt()*2,r=e+t*(3.55+Jt()*.5);Kt(s,1,r,.34,.39,.49,"#ad885b",10),Kt(s,1.22,r,.37,.38,.045,"#705d44",10)}}function or(i,t,e,n,s){Qn([i,.04,t],n,()=>{let r=e*(s==="pontoon"?.145:.124),a=c=>r*(.1+.9*(1-Math.abs(c)**2.7));for(let c=0;c<12;c++){let l=c/6-1,h=(c+1)/6-1,u=(d,p,_)=>[d*e/2,.08+_*(.5+e*.025+.65*Math.abs(d)**4),p*a(d)*(.62+.38*_)];for(let d of[-1,1]){ie(u(l,d,0),u(h,d,0),u(h,d,1),u(l,d,1),Ke,d===1?1:.82),Ut(u(l,d,1),u(h,d,1));for(let p of[.23,.47,.72])Ut(u(l,d,p),u(h,d,p),"#68503f");s==="sail"&&c>1&&c<10&&ie(u(l,d,.56),u(h,d,.56),u(h,d,.9),u(l,d,.9),"#6f4b3b")}ie(u(l,-1,.87),u(h,-1,.87),u(h,1,.87),u(l,1,.87),"#c69e69"),Ut(u(l,-1,.89),u(l,1,.89),"#9e805b")}let o=.56+e*.022;if(s!=="pontoon"){if(s==="sail"){let c=e*.8;bt(0,o,0,.14,c,.14,Ke);let l=(h,u)=>[-e*.25+h*e*(.49-.19*u)+u*e*.09,o+1.45+u*(c-1.85)+h*.55,(.48-h)*e*.18+.66*Math.sin(h*Math.PI)+.23*Math.sin(u*Math.PI)];for(let h=0;h<8;h++)for(let u=0;u<8;u++){let d=u/8,p=h/8;ie(l(d,p),l(d+.125,p),l(d+.125,p+.125),l(d,p+.125),h%2?"#c6a474":"#d1b382"),Ut(l(d,p),l(d+.125,p),"#806c50")}Ut([0,c+o,0],[e*.48,o+.55,0]),Ut([0,c+o,0],[-e*.46,o+.4,0]),ti([0,c+o,0],[0,c+o-.62,0],[1.65,c+o-.17,.15],jn),bt(-e*.27,o,0,e*.21,1.32,r*1.16,"#a86245"),Qn([-e*.27,0,0],0,()=>ru(e*.23,r*1.48,o+1.32,.66,"#7c7667"));for(let h=0;h<4;h++)bt(e*(.16+h*.052),o,-r*.74,.065,1.95,.065,Ke),ti([e*(.16+h*.052),o+1.95,-r*.74],[e*(.16+h*.052)+.49,o+1.75,-r*.74],[e*(.16+h*.052),o+1.36,-r*.74],jn)}if(s==="canopy")for(let c=0;c<10;c++){let l=(h,u)=>[u*e*.24,o+Math.sin(h*Math.PI/10)*r*.94,Math.cos(h*Math.PI/10)*r*.94];ie(l(c,-1),l(c,1),l(c+1,1),l(c+1,-1),"#ba9b6f",.88+.15*Math.sin(c*.31)),Ut(l(c,-1),l(c+1,-1))}if(s==="canopy")for(let c=-3;c<=3;c++)for(let l=0;l<12;l++){let h=u=>[c*.076*e,o+Math.sin(u*Math.PI/12)*r*.96,Math.cos(u*Math.PI/12)*r*.96];Ut(h(l),h(l+1),"#725e40")}for(let c of[-.34,.32])vn(c*e,o,.1);Ut([e*.32,o+1,.15],[e*.45,.04,r+1.5],Ke)}})}function s_(i,t){Qn([i,0,t],0,()=>{let s=(a,o,c)=>{let l=1.77*(.09+.91*(1-Math.abs(a)**2.65)),h=.99+.72*Math.abs(a)**3+1.28*Math.max(0,-a)**5;return[a*14.1*.5,c*h+.035,o*l*(.68+.32*c)]};for(let a=0;a<32;a++){let o=a/16-1,c=(a+1)/16-1;for(let l of[-1,1]){for(let[h,u,d]of[[0,.27,"#d7c9ab"],[.27,.36,"#975140"],[.36,.55,"#b99571"],[.55,.84,"#413c36"],[.84,.91,"#ebe0c2"],[.91,1,"#9e392f"]])ie(s(o,l,h),s(c,l,h),s(c,l,u),s(o,l,u),o<-.82&&h<.36?"#b64532":d),Ut(s(o,l,u),s(c,l,u),"#715b46");a%4===0&&Ut(s(o,l,.1),s(o,l,.54),"#866e55"),a%4===0&&a>4&&a<27&&(ie(s(o,l,.585),s(c,l,.585),s(c,l,.8),s(o,l,.8),"#e8debd"),ie(s(o+.013,l,.62),s(c-.013,l,.62),s(c-.013,l,.758),s(o+.013,l,.758),"#5b493b"))}ie(s(o,-1,.91),s(c,-1,.91),s(c,1,.91),s(o,1,.91),"#b39467"),Ut(s(o,-1,.917),s(o,1,.917),"#8f7954")}for(let a of[-1,1])for(let[o,c]of[[1,"#f3e4c5"],[.52,"#342e2a"]]){let l=u=>{let d=u*Math.PI/10,p=s(-.762+.042*o*Math.cos(d),a,.71+.09*o*Math.sin(d));return p[2]+=a*(.02+(1-o)*.02),p},h=s(-.762,a,.71);h[2]+=a*(.022+(1-o)*.02);for(let u=0;u<20;u++)ti(h,l(u),l(u+1),c)}bt(1.8,1.02,0,4.1,1.16,2.04,"#c2ad80");for(let a of[-1,1])for(let o=0;o<4;o++){let c=.12+o*.94;bt(c,1.23,a*1.04,.72,.72,.06,"#765a42");for(let l=0;l<4;l++)bt(c-.32+.2*l,1.22,a*1.085,.043,.74,.04,"#d1b17e")}let r=(a,o)=>[a,2.17+.53*Math.sin(o*Math.PI/14),1.29*Math.cos(o*Math.PI/14)];for(let a=0;a<14;a++){ie(r(-.43,a),r(4.06,a),r(4.06,a+1),r(-.43,a+1),"#bb9a67",.92+.16*Math.sin(a*.22)),Ut(r(-.43,a),r(4.06,a),"#9f8157");for(let o=0;o<9;o++)Ut(r(-.41+o*.55,a),r(-.41+o*.55,a+1),"#796644")}for(let[a,o]of[[-2.35,10.8],[3.7,8.9]]){Kt(a,1.05,0,.122,.059,o,"#8c6c43",10);for(let c of[-1,1])Ut([a,o+.76,0],[a-1.6,1.13,c*1.38],"#71614a");bt(a,o*.44,0,4.4,.12,.15,"#92744f");for(let c=0;c<3;c++)bt(a,o*.44+.12+c*.08,0,4.24-c*.2,.085,.22,"#c8b185");for(let c=-1.6;c<=1.61;c+=.8)Ut([a+c,o*.44+.06,.13],[a+c,o*.44+.36,.13],"#82694d");ti([a,o+1.05,0],[a,o+.64,0],[a+.94,o+.79,.12],jn)}for(let a of[-4.4,4.8]){let o=Xt(i+a,1)-t;Kt(a+.7,1,o+.2,.115,.1,.58,"#715a41");for(let c=0;c<10;c++){let l=h=>[a+.7*h/10,1.14+.34*h/10-.26*Math.sin(h*Math.PI/10),1.09+(o-.89)*h/10];Ut(l(c),l(c+1),"#70583c")}}vn(-4.7,1.14,.29),vn(.25,1.03,-1.26);for(let a=0;a<6;a++)Kt(-2.9+a%3*.47,1.07,Math.floor(a/3)*.49+.1,.2,.24,.41,"#aa865a",10)})}function r_(i){let t=sr(i,-1),e=sr(i,1),n=(t+e)/2,s=e-t;for(let r=-3;r<=3;r++)or(i,n+r*s/8,6.5,0,"pontoon");Qn([i,.9,n],0,()=>{bt(0,0,0,2.8,.29,s,Ke);for(let r=0;r<=62;r++){let a=(r/62-.5)*s;Ut([-1.4,.3,a],[1.4,.3,a],"#755c45")}for(let r of[-1,1]){bt(r*1.38,1.12,0,.09,.12,s,jn);for(let a=0;a<=16;a++)bt(r*1.38,.29,(a/16-.5)*s,.12,.93,.12,jn)}for(let r of[-1,1]){let a=r*s/2;ie([-1.4,.29,a],[1.4,.29,a],[1.4,.105,a+r*.72],[-1.4,.105,a+r*.72],Ke)}})}var Xc=new mi({vertexColors:!0,side:Oe,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});Xc.onBeforeCompile=i=>{i.vertexShader=`varying vec3 paintPosition;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
paintPosition=position;`),i.fragmentShader=`varying vec3 paintPosition;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec3 p=paintPosition;
 float paper=sin(p.x*2.9+p.z*.93)*sin(p.z*3.1+p.y*5.)*.013
           +sin(p.x*17.7+p.y*3.1+p.z*6.2)*.01;
 diffuseColor.rgb*=1.+paper;`)};var o_=new fi({vertexColors:!0});function su(i,t){let e=new De;return e.setAttribute("position",new le(i,3)),e.setAttribute("color",new le(t,3)),e}function Nn(i,t=!1,e=!1){for(let n of ms)i.add(n);if(ms.length=0,da.length){let n=su(da,Gc);n.computeVertexNormals();let s=new me(n,Xc);s.castShadow=t,s.receiveShadow=e,i.add(s)}fa.length&&i.add(new ts(su(fa,Wc),o_)),da.length=Gc.length=fa.length=Wc.length=0}function au(i){for(let o=-421;o<421;o+=2){let c=[0,.06,.17,.82,.94,1],l=["#dfcba2","#d6c49f","#d9c9a8","#d7c6a2","#dfcba3"],h=(u,d)=>nn.lerp(Xt(u,-1),Xt(u,1),d);for(let u=0;u<l.length;u++){let d=c[u],p=c[u+1];ie([o,0,h(o,d)],[o+2,0,h(o+2,d)],[o+2,0,h(o+2,p)],[o,0,h(o,p)],l[u])}for(let u of[-1,1]){let d=Xt(o,u),p=Xt(o+2,u);ie([o,-.1,d],[o+2,-.1,p],[o+2,1,p],[o,1,d],"#ac9576",.95+Jt()*.12),ie([o,1,d],[o+2,1,p],[o+2,1,u*430],[o,1,u*430],"#dbccaa"),ie([o,1.004,d+u*.4],[o+2,1.004,p+u*.4],[o+2,1.004,p+u*3],[o,1.004,d+u*3],"#d4c4a5"),Ut([o,1,d],[o+2,1,p],"#8b7a60");for(let _=0;_<3;_++)Ut([o+_*.55,.15,d],[o+_*.55,.86,d],"#9d876a")}}for(let o=0;o<3900;o++){let c=Jt()*284-142,l=Ti(c)+(Jt()-.5)*29,h=.4+Jt()**3*4,u=ar(["#c1ad88","#d3c39e","#bca782","#e1d3ac"]),d=Jt()*.12+.035;for(let p=0;p<6;p++)Ut([c+p*h/6,.015,l+d*Math.sin(p*.81)],[c+(p+1)*h/6,.015,l+d*Math.sin((p+1)*.81)],u)}Nn(i,!1,!0);for(let o of[-1,1]){for(let c=-134;c<136;){let l=4.7+Jt()*3.4,h=3.5+Jt()*1.8;o===-1&&Math.abs(c+39)<10||Vc(c,Xt(c,o)+o*(6+h/2),l,h,(Jt()-.5)*.14),Jt()<.62&&Hc(c+l*.5,Xt(c,o)+o*(5.3+Jt()*2),1+Jt()*.48),Nn(i,!0),c+=l+.9+Jt()*1.4}for(let c=-138;c<139;c+=9.6)Vc(c,Xt(c,o)+o*(19+Jt()*3),6+Jt()*2.7,4.7,Jt()*.3-.15),Hc(c+3,Xt(c,o)+o*(26+Jt()*9),1.45+Jt()*.8),Nn(i,!0)}for(let o of[-1,1])for(let c=-160;c<160;c+=7.5+Jt()*4)Hc(c,Xt(c,o)+o*(34+Jt()*9),1.3+Jt()*1.15),Math.abs(c)%35<11&&Nn(i,!0);for(let o of[-1,1])for(let c of[-105,-78,-58,-27,-10,9,29,54,68,81,101,124])(o===1||c%3!==0)&&n_(c+o*2,o);for(let o of[-91,-62,-20,18,51,87])i_(o,o>0?-1:1);for(let o of[-1,1])for(let c of[-129,-107,-99,-90,-68,-33,14,45,62,99]){let l=Xt(c,o)+o*4.85;vn(c,1,l),vn(c+1.35,1,l+o*.44),Math.round(c)%2&&Qn([c,1,l],0,()=>{bt(0,1.13,-.04,1.88,.045,.045,"#a38052");for(let h of[-1,1]){Ut([h*.87,1.13,-.04],[h*.87,.57,.08]),Kt(h*.87,.2,.08,.205,.3,.38,"#ae8c5b",12);for(let u=0;u<4;u++)Kt(h*.87,.23+.085*u,.08,.23+u*.019,.23+u*.019,.017,"#876c49",12)}})}Vc(-39,Xt(-39,-1)-8,12,6,0,!0);for(let o of[-46,-32]){let c=Xt(o,-1)-3;bt(o,1,c,.21,8,.21,jn),ie([o,8.6,c],[o+2.3,8.1,c],[o+2.1,7.2,c],[o,7.7,c],"#c88348")}for(let o of[-124,-103,-85,-74,-42,-16,27,57,91])for(let c of[-1,1])ou(o,Xt(o,c)+c*13.7);for(let o of ir)r_(o);for(let o of[-129,129])or(o,Xt(o,1)-2,7,0,"canopy");s_(-104.7,Xt(-104.7,1)-2.48);for(let o of[-66,-56,-21,53,67,106]){let c=o<0?1:-1;or(o,Xt(o,c)-c*2.2,7.9,.06,"canopy"),bt(o,.8,Xt(o,c)-c*.95,6,.24,2.1,"#997858");for(let l of[-1,1]){let h=o+l*2.25;Kt(h,1.04,Xt(o,c)-c*.45,.105,.09,.42,"#6c5843"),Ut([o+l*2.8,.91,Xt(o,c)-c*1.66],[h,1.35,Xt(o,c)-c*.45],"#665538")}}Nn(i,!0);let t=$h(),e=t.getLength(),n=new R,s=new R,r=Array.from({length:12},(o,c)=>{let l=new Qe,h=new Qe,u=c===0?17:c===4?13:c===8?10:7+c%3*.8;or(0,0,u,0,c%4===0?"sail":c%2===0?"canopy":"skiff"),Nn(h),l.add(h),i.add(l);let d=new me(new pi(1,32).rotateX(-Math.PI/2),new ze({color:6708806,transparent:!0,opacity:.25,depthWrite:!1}));d.position.set(.12,.024,.19),d.scale.set(u*.51,1,u*.129),l.add(d);let p=new Qe;for(let m of[-1,1])for(let f=0;f<3;f++){let b=-u*.43-f*.9;for(let E=0;E<8;E++){let y=w=>[b-w*.58,.04,m*(u*.083+f*.17+.18*w+.09*Math.sin(w*.65))];E!==5&&Ut(y(E),y(E+1),f===0?"#e6dcbb":"#d2c8a9")}}Nn(p),l.add(p);let _=null;if(c%4===0){let m=new De;m.setAttribute("position",new Ie(new Float32Array(12),3)),m.setIndex([0,1,2,0,2,3]),_=new me(m,new ze({color:7761493,transparent:!0,opacity:.19,depthWrite:!1,side:Oe})),_.frustumCulled=!1,i.add(_)}let g=[[-.25,.17],[.24,.17],[.14,.8],[-.16,.8]].map(([m,f])=>new R(m*u,f*u,0));return{hull:l,body:h,wake:p,sailShade:_,sailPoints:g}}),a=iu(i);return o=>(r.forEach(({hull:c,body:l,wake:h,sailShade:u,sailPoints:d},p)=>{let _=(.235+p/r.length+o*1.18/e)%1;if(t.getPointAt(_,n),t.getTangentAt(_,s),c.position.copy(n),c.rotation.y=-Math.atan2(s.z,s.x),l.position.y=-.115+.032*Math.sin(o*1.7+p),l.rotation.x=.013*Math.sin(o*.95+p),l.rotation.z=.006*Math.sin(o*1.23+p),u){l.updateWorldMatrix(!0,!1);let g=u.geometry.getAttribute("position");d.forEach((m,f)=>{n.copy(m).applyMatrix4(l.matrixWorld),g.setXYZ(f,n.x+n.y*36/71,.026,n.z-n.y*46/71)}),g.needsUpdate=!0}h.scale.z=1+.065*Math.sin(o*2.2+p)}),a(o),r[0].hull.position)}function cu(i){let t=new di,e=1750,n=640,s=16,r=.5,a=new Dn(-e/(2*s),e/(2*s),n/(2*s),-n/(2*s),.1,450);a.position.set(0,110,110*Math.sqrt(3)),a.lookAt(0,0,0),t.add(new qs(16774366,2.4));let o=new _i(16773073,.78);o.position.set(-30,60,40),t.add(o);let c=(g,m,f,b,E)=>{let y=new Qe;E(),Nn(y);for(let w of[...y.children])if(w instanceof me&&w.material===Xc){let A=new zs(w.geometry,32);y.add(new ts(A,new fi({color:6705466,opacity:.5,transparent:!0})))}y.scale.setScalar(b),y.rotation.y=f,y.position.set((g-e/2)/s,0,(m-n/2)/(s*r)),t.add(y)},l=(g,m,f,b,E)=>{Kt(g,m,f,.17*b,.255*b,.22*b,E,14),Kt(g,m+.22*b,f,.255*b,.12*b,.18*b,E,14),Kt(g,m+.4*b,f,.12*b,.15*b,.05*b,E,14),Kt(g,m+.444*b,f,.105*b,.105*b,.012*b,"#63563f",12)},h=(g,m,f,b)=>{Kt(g,m,f,.25*b,.34*b,.45*b,"#b39767",16);for(let E=0;E<8;E++)Kt(g,m+E*.058*b,f,(.25+.011*E)*b,(.25+.011*E)*b,.015*b,"#8d7854",16);for(let E=0;E<18;E++){let y=E*Math.PI/9;Ut([g+.25*b*Math.cos(y),m,f+.25*b*Math.sin(y)],[g+.34*b*Math.cos(y),m+.45*b,f+.34*b*Math.sin(y)],"#806c4d")}},u=(g,m,f,b)=>{c(g,m,b,1.04,()=>{bt(0,2.14,-.18,.07,.075,.5,"#735638");for(let y of[-.17,.17])Ut([y,2.18,0],[y,1.91,0],"#5f5039");let E=kc(f);E.position.set(0,1.51,.012),ms.push(E),bt(0,1.1,-.037,.61,.82,.072,"#866848")})};u(1095,425,"\u8336",-.13),u(1417,464,"\u5E03",-.12);let d=g=>{bt(0,.78,0,g,.105,.78,"#ac8059");for(let m of[-1,1])for(let f of[-1,1])bt(m*(g/2-.12),0,f*.26,.09,.79,.08,"#886348");Ut([-g/2,.89,.39],[g/2,.89,.39],rr)};c(1111,460,-.17,1,()=>{d(2.45),l(-.75,.88,-.1,.92,"#805641"),l(-.23,.88,0,.7,"#b18d65");for(let g=0;g<4;g++){let m=.23+g%2*.32,f=g<2?.11:-.19;Kt(m,.88,f,.06,.112,.115,"#d2c6a9",12),Kt(m,.995,f,.082,.082,.009,"#8b744e",12)}h(1.48,0,-.08,1.06),vn(-.39,0,-.7)}),c(1471,490,-.22,.97,()=>{d(2.55);for(let m=0;m<5;m++){let f=["#667f83","#b57857","#887267","#597783","#bda67d"][m];bt(-.51,.887+m*.075,0,1.09-m*.04,.072,.54,f),Ut([-1+.02*m,.939+m*.075,.27],[-.01-.015*m,.939+m*.075,.27],"#c1b298")}for(let m=0;m<4;m++)bt(.49,.89+m*.073,-.08,.71,.07,.49,m%2?"#988561":"#798477");let g=(m,f)=>[.11+m*.123,f?.41+.025*Math.sin(m):.92,.36+(f?.037*Math.sin(m*2):0)];for(let m=0;m<6;m++)ie(g(m,!1),g(m+1,!1),g(m+1,!0),g(m,!0),"#537783",1+.055*Math.sin(m));vn(.51,0,-.78),l(-1.53,0,-.2,1.25,"#a8825e")}),c(658,421,-.38,1,()=>{Kt(0,0,0,.125,.11,.66,"#7e6545",10);for(let g=0;g<3;g++)Kt(0,.46+g*.05,0,.15,.15,.036,"#aa9567",12);for(let g=0;g<60;g++){let m=f=>[.45+(.09+.004*f)*Math.cos(f*.49),.035,(.09+.004*f)*Math.sin(f*.49)];Ut(m(g),m(g+1),"#9b8256")}h(.9,0,-.25,.95),h(1.48,0,-.22,.8)});let p=(g,m,f)=>[(g-e/2)/s,f,((m-n/2)/s+Math.sqrt(.75)*f)/r];for(let g=0;g<24;g++){let m=f=>{let b=f/24;return p(680-22*b,343+70*b+9*Math.sin(Math.PI*b),1.8*(1-b)+.56*b)};Ut(m(g),m(g+1),"#8d7452")}Nn(t),c(738,401,.1,.93,()=>{for(let g=0;g<3;g++)bt(g*.15,0,0,.135,.07,1.46,"#b19165");for(let g=0;g<4;g++)bt(.15,.07,-.61+g*.38,.46,.045,.045,"#896c49")});for(let[g,m]of[[721,371],[773,382]])c(g,m,-.2,.82,()=>{for(let f=0;f<8;f++)Kt(0,f*.045,0,.098+.025*Math.sin(f*.45),.1+.025*Math.sin(f*.45),.043,"#a58f67",10);Ut([0,.36,0],[.01,.87,-.08],"#786547")});c(646,442,-.18,.83,()=>{for(let g=0;g<3;g++){let m=g*.48;bt(m,0,0,.45,.33,.66,"#beab82");for(let f of[-.14,.14])bt(m+f,.336,0,.025,.012,.69,"#7d714d"),bt(m+f,0,.333,.025,.335,.02,"#7d714d")}l(-.42,0,0,.9,"#976f50")}),c(1009,474,-.32,.85,()=>{bt(0,.34,0,.77,.06,.62,"#9c7952");for(let g of[-.29,.29])bt(g,0,0,.065,.34,.44,"#896a48");h(0,.4,0,.9)}),c(576,341,.14,.87,()=>or(0,0,6.7,0,"canopy")),c(1092,484,.85,.97,()=>vn(0,0,0)),c(932,526,-.55,1,()=>{vn(0,0,0),bt(0,1.19,0,2.02,.052,.055,"#967b51");for(let g of[-.96,.96]){for(let m of[-.14,.14])Ut([g,1.21,0],[g,.56,m],"#82694a");h(g,.16,0,.91)}}),c(577,494,-.67,.76,()=>{ou(0,0)});let _=i.domElement.parentElement;_.style.backgroundImage='url("assets/scroll.jpg")',_.style.backgroundSize=6107/1750*100+"% 100%",_.style.backgroundPosition="0.1148% 0",i.setClearColor(0,0),i.render(t,a)}var se=i=>document.querySelector(i),He=se("canvas"),On=se("#panel"),pa=new URLSearchParams(location.search).has("capture");pa&&document.documentElement.classList.add("capture");var lu=[{x:-114,name:"\u897F\u5CB8\u6D6E\u6865",desc:"\u6728\u677F\u8FDE\u821F\uFF0C\u884C\u4EBA\u8FC7\u6E21\u3002"},{x:-39,name:"\u4E34\u6C34\u5B98\u7F72",desc:"\u65D7\u4E0B\u91CD\u6A90\uFF0C\u5EAD\u524D\u821F\u696B\u3002"},{x:3,name:"\u6F5E\u6CB3\u884C\u821F",desc:"\u5927\u5E06\u6A2A\u6C5F\uFF0C\u6731\u65D7\u6620\u6C34\u3002"},{x:70,name:"\u6CBF\u6CB3\u5E02\u8086",desc:"\u7070\u74E6\u8FDE\u6A90\uFF0C\u5546\u65C5\u4E34\u6CB3\u3002"},{x:115,name:"\u4E1C\u6D25\u821F\u6E21",desc:"\u821F\u6865\u4E24\u63A5\uFF0C\u6CB3\u8857\u76F8\u671B\u3002"}],qc=2,hu=(i,t)=>{se("#panel h2").textContent=i,se("#content").innerHTML=t,On.showModal()};se("#help").onclick=()=>hu("\u6F2B\u6E38\u6307\u5357","<p><b>\u73AF\u987E</b>\u3000\u62D6\u52A8\u753B\u9762\u73AF\u770B\uFF0C\u6EDA\u8F6E\u62C9\u8FD1\u6216\u62C9\u8FDC\u3002\u53F3\u952E\u62D6\u52A8\u53EF\u5E73\u79FB\uFF0C\u89E6\u5C4F\u4F7F\u7528\u53CC\u6307\u7F29\u653E\u3001\u5E73\u79FB\u3002</p><p><b>\u968F\u821F</b>\u3000\u8DDF\u968F\u4E3B\u5E06\u8239\u884C\u8FDB\uFF0C\u53EF\u62D6\u52A8\u73AF\u987E\u4E24\u5CB8\uFF0C\u6EDA\u8F6E\u8C03\u8282\u89C2\u5BDF\u8DDD\u79BB\u3002</p><p><b>\u81EA\u7531\u98DE\u884C</b>\u3000\u62D6\u52A8\u6539\u53D8\u671D\u5411\uFF0CW / S \u5411\u524D\u540E\u98DE\u884C\uFF0CA / D \u6A2A\u79FB\uFF0CQ / E \u4E0B\u964D\u4E0E\u4E0A\u5347\u3002\u89E6\u5C4F\u53EF\u6309\u4F4F\u65B9\u5411\u952E\u79FB\u52A8\u3002</p><p><b>\u5FAA\u5377\u5BFB\u666F</b>\u3000\u70B9\u51FB\u4E0B\u65B9\u5730\u540D\u5230\u8FBE\u5BF9\u5E94\u53D6\u666F\u70B9\u3002\u300C\u5F52\u4F4D\u300D\u6062\u590D\u5F53\u524D\u53D6\u666F\u70B9\u7684\u521D\u59CB\u673A\u4F4D\u3002</p>");se("#compare").onclick=()=>{hu("\u539F\u753B\u5BF9\u7167",'<div class="scrollView"><img src="assets/scroll.jpg" alt="\u6A2A\u5411\u5C55\u5F00\u7684\u6F5E\u6CB3\u7763\u8FD0\u56FE\u5C40\u90E8"></div><p>\u6A2A\u5411\u6EDA\u52A8\u53EF\u89C2\u8D4F\u5168\u5377\u3002\u4E09\u7EF4\u573A\u666F\u636E\u753B\u610F\u91CD\u6784\u3002</p>');let i=se(".scrollView img"),t=()=>{let e=se(".scrollView");e&&(e.scrollLeft=i.width*[.08,.35,.55,.77,.96][qc]-e.clientWidth/2)};i.onload=t,t()};se("#close").onclick=()=>On.close();On.onclick=i=>{if(i.target===On){let t=On.getBoundingClientRect();(i.clientX<t.left||i.clientX>t.right||i.clientY<t.top||i.clientY>t.bottom)&&On.close()}};function a_(){let i=pa&&new URLSearchParams(location.search).has("folio"),t=new aa({canvas:He,alpha:i,antialias:!0,powerPreference:"high-performance"});if(t.setPixelRatio(pa?1:Math.min(devicePixelRatio,1.55)),i){t.setSize(He.clientWidth,He.clientHeight,!1),cu(t),se("#status").hidden=!0;return}let e=new di;e.background=new Pt("#e9dec3"),e.fog=new ji("#e7dcbf",.009),t.shadowMap.enabled=!0,t.shadowMap.type=Ks,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0,e.add(new Xs(16774367,13220246,1.87));let n=new _i(16771014,1.15);n.position.set(-36,71,46),n.castShadow=!0,Object.assign(n.shadow.camera,{left:-159,right:159,top:125,bottom:-125,near:.5,far:370}),n.position.multiplyScalar(2.1),n.shadow.camera.updateProjectionMatrix(),n.shadow.mapSize.set(2048,2048),n.shadow.bias=-35e-5,n.shadow.normalBias=.045,e.add(n,n.target);let s=new Re(46,1,.14,380),r=new ua(s,He);r.minDistance=3,r.maxDistance=95,r.maxPolarAngle=Math.PI*.482,r.enableDamping=!1;let a=new Set,o=new R,c=new R,l=new R,h=!1,u=!1,d=0,p=0,_=null,g=0,m=0,f=!0,b=new R,E=new R,y=null,w=(k,B,j)=>{let it=k.clone().add(B);if(j){y=null,r.target.copy(k),s.position.copy(it),r.update();return}y={from:r.target.clone(),to:k,eye:s.position.clone(),end:it,elapsed:0}},A=()=>{f=!0};r.addEventListener("change",A);let I=()=>{r.enabled=!u,r.enablePan=!h,se("#follow").setAttribute("aria-pressed",String(h)),se("#orbit").setAttribute("aria-pressed",String(!u&&!h)),se("#fly").setAttribute("aria-pressed",String(u)),se("#hint").textContent=u?"\u62D6\u52A8\u8F6C\u5411\u3000\xB7\u3000WASD \u79FB\u52A8\u3000\xB7\u3000Q / E \u5347\u964D":h?"\u968F\u821F\u89C2\u5CB8\u3000\xB7\u3000\u62D6\u52A8\u73AF\u987E\u3000\xB7\u3000\u6EDA\u8F6E\u7F29\u653E":"\u62D6\u52A8\u73AF\u987E\u3000\xB7\u3000\u6EDA\u8F6E\u7F29\u653E\u3000\xB7\u3000WASD \u5E73\u79FB",se(".touch").hidden=!(u&&matchMedia("(pointer:coarse)").matches),f=!0},L=(k,B=!1)=>{qc=k;let j=lu[k],it=Ti(j.x),ht=k===1?it-18:k===3?it-12:it,Ft=[[19,15,26],[12,11,30],[23,15,29],[-23,10,23],[-17,15,-27]];h=!1,u=!1,I(),w(new R(j.x,3.1,ht),new R(...Ft[k]),B),se("h1").textContent=j.name,se("#desc").textContent=j.desc,document.querySelectorAll(".stops button").forEach((qt,jt)=>qt.setAttribute("aria-current",String(jt===k)))};lu.forEach((k,B)=>{let j=document.createElement("button");j.textContent=k.name,j.onclick=()=>L(B),se(".stops").append(j)}),se("#reset").onclick=()=>L(qc),se("#follow").onclick=()=>{h||(h=!0,u=!1,I(),w(b.clone().add(new R(0,4.7,0)),new R(-16,8,16),!1))},r.addEventListener("start",()=>y=null),se("#fly").onclick=()=>{u||(h=!1,y=null,s.getWorldDirection(o),d=Math.atan2(-o.x,-o.z),p=Math.asin(o.y),u=!0,I(),He.focus())},se("#orbit").onclick=()=>{if(h){h=!1,y=null,I();return}u&&(s.getWorldDirection(o),r.target.copy(s.position).addScaledVector(o,12),u=!1,I(),r.update())},He.addEventListener("pointerdown",k=>{He.focus(),u&&_===null&&(_=k.pointerId,g=k.clientX,m=k.clientY,He.setPointerCapture(_))}),He.addEventListener("pointermove",k=>{!u||_!==k.pointerId||(d-=(k.clientX-g)*.004,p=nn.clamp(p-(k.clientY-m)*.004,-1.4,1.4),g=k.clientX,m=k.clientY,s.rotation.set(p,d,0,"YXZ"),f=!0)}),He.addEventListener("lostpointercapture",()=>_=null);let S=["w","s","a","d","q","e"];window.addEventListener("keydown",k=>{let B=k.key.toLowerCase();!k.metaKey&&!k.ctrlKey&&!k.altKey&&!On.open&&S.includes(B)&&(k.preventDefault(),a.add(B))}),window.addEventListener("keyup",k=>a.delete(k.key.toLowerCase())),window.addEventListener("blur",()=>a.clear()),On.addEventListener("close",()=>a.clear()),document.querySelectorAll("[data-key]").forEach(k=>{k.onpointerdown=B=>{k.setPointerCapture(B.pointerId),a.add(k.dataset.key)},k.onlostpointercapture=()=>a.delete(k.dataset.key)});let M=()=>{let k=He.clientWidth,B=He.clientHeight;!k||!B||(t.setSize(k,B,!1),s.aspect=k/B,s.updateProjectionMatrix(),f=!0)};new ResizeObserver(M).observe(He),M(),L(2,!0);let P=au(e);b.copy(P(0));let N=(k,B)=>{k.x=nn.clamp(k.x,-140,140),k.z=nn.clamp(k.z,-65,65),k.y=nn.clamp(k.y,B,82)};if(pa){let k=new R,B=new R,j=new R;window.captureFrame=it=>{let ht=it-30;if(k.copy(P(ht)),B.copy(P(ht+.03)),j.subVectors(B,k).normalize(),s.position.copy(k).addScaledVector(j,-11).add(new R(0,8,4)),r.target.copy(k).addScaledVector(j,11).add(new R(0,4,0)),new URLSearchParams(location.search).has("market")){let qt=new Dn(-17.8*s.aspect,17.8*s.aspect,17.8,-17.8,.1,360),jt=new R(-102,1.1,4.4);qt.position.copy(jt).add(new R(18,60,86)),qt.lookAt(jt),e.fog=new ji("#eee4c9",.002),t.render(e,qt);return}s.lookAt(r.target),t.render(e,s)},window.captureFrame(0),se("#status").hidden=!0;return}let z=performance.now(),G=0,Y=0,W=0;document.addEventListener("visibilitychange",()=>{z=performance.now(),a.clear()}),t.setAnimationLoop(k=>{let B=Math.max(0,(k-z)/1e3),j=Math.min(B,.25);if(z=k,!(document.hidden||On.open)){if(W+=Math.min(B,.3),Y++,Y>=24&&W>1.6){let it=t.getPixelRatio();W/Y>.044&&it>.76&&(t.setPixelRatio(Math.max(.75,it-.2)),M()),Y=0,W=0}if(G+=j,E.copy(b),b.copy(P(G)),h&&(l.subVectors(b,E),y?(y.to.add(l),y.end.add(l)):(r.target.add(l),s.position.add(l),r.update())),y){y.elapsed+=j;let it=Math.min(1,y.elapsed/1.25),ht=it*it*(3-2*it);r.target.lerpVectors(y.from,y.to,ht),s.position.lerpVectors(y.eye,y.end,ht),r.update(),it===1&&(y=null)}if(a.size&&!h){y=null,s.getWorldDirection(o),c.crossVectors(o,s.up).normalize(),u||(o.y=0,o.normalize());let it=(ht,Ft)=>Number(a.has(ht))-Number(a.has(Ft));if(l.copy(o).multiplyScalar(it("w","s")).addScaledVector(c,it("d","a")),u&&(l.y+=it("e","q")),l.normalize().multiplyScalar(j*15),!u){let ht=r.target.clone();r.target.add(l),N(r.target,.1),l.subVectors(r.target,ht)}s.position.add(l),u?N(s.position,1.65):r.update(),f=!0}!u&&f&&(l.copy(r.target),N(r.target,.1),l.subVectors(r.target,l),s.position.add(l),r.update()),t.render(e,s),f=!1}}),He.addEventListener("webglcontextlost",k=>{k.preventDefault(),se("#status").hidden=!1,se("#status").textContent="\u753B\u9762\u5DF2\u6682\u505C\u3002\u8BF7\u5237\u65B0\u9875\u9762\u91CD\u65B0\u8F7D\u5165\u3002"}),se("#status").hidden=!0}requestAnimationFrame(()=>setTimeout(()=>{try{a_()}catch(i){console.error(i),se("#status").textContent="\u4E09\u7EF4\u753B\u9762\u52A0\u8F7D\u5931\u8D25\u3002\u8BF7\u5728\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u4E2D\u5F00\u542F\u56FE\u5F62\u52A0\u901F\u5E76\u5237\u65B0\u3002\u4ECD\u53EF\u67E5\u770B\u539F\u753B\u5BF9\u7167\u3002"}},30));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
