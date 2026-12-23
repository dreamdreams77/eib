(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,M=33777,N=33778,P=33779,F=35840,te=35841,ne=35842,re=35843,ie=36196,ae=37492,oe=37496,se=37488,ce=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,et=36495,tt=36283,nt=36284,rt=36285,it=36286,at=2300,ot=2301,I=2302,st=2303,ct=2400,lt=2401,L=2402,ut=3200,R=3201,dt=`srgb`,ft=`srgb-linear`,pt=`linear`,mt=`srgb`,ht=7680,gt=35044,_t=2e3;function vt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function yt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function bt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function xt(){let e=bt(`canvas`);return e.style.display=`block`,e}var St={};function Ct(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Tt(...e){let t=e.join(` `);t in St||(St[t]=!0,z(...e))}function Et(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var en={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rn=1234567,an=Math.PI/180,on=180/Math.PI;function sn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nn[e&255]+nn[e>>8&255]+nn[e>>16&255]+nn[e>>24&255]+`-`+nn[t&255]+nn[t>>8&255]+`-`+nn[t>>16&15|64]+nn[t>>24&255]+`-`+nn[n&63|128]+nn[n>>8&255]+`-`+nn[n>>16&255]+nn[n>>24&255]+nn[r&255]+nn[r>>8&255]+nn[r>>16&255]+nn[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function cn(e,t){return(e%t+t)%t}function ln(e,t,n){return(1-n)*e+n*t}function un(e){return 2**Math.floor(Math.log2(e))}function dn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function fn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var mn={DEG2RAD:an,RAD2DEG:on,generateUUID:sn,clamp:V,euclideanModulo:cn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ln,damp:function(e,t,n,r){return ln(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(cn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(rn=e);let t=rn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*an},radToDeg:function(e){return e*on},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:un,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:pn,denormalize:fn},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_n.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_n.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gn.copy(this).projectOnVector(e),this.sub(gn)}reflect(e){return this.sub(gn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gn=new U,_n=new hn,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Tt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vn.makeScale(e,t)),this}rotate(e){return Tt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vn.makeRotation(-e)),this}translate(e,t){return Tt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vn=new W,yn=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bn=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),xn=function(){let e={enabled:!0,workingColorSpace:ft,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Cn(e.r),e.g=Cn(e.g),e.b=Cn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?pt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ft]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:yn,fromXYZ:bn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:yn,fromXYZ:bn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}}),e}();function Sn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Cn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wn,Tn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wn===void 0&&(wn=bt(`canvas`)),wn.width=e.width,wn.height=e.height;let t=wn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=bt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Sn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Sn(t[e]/255)*255):t[e]=Sn(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},En=0,er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(tr(r[t].image)):e.push(tr(r[t]))}else e=tr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function tr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Tn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var nr=0,rr=new U,ir=class r extends tn{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nr++}),this.uuid=sn(),this.name=``,this.source=new er(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rr).x}get height(){return this.source.getSize(rr).y}get depth(){return this.source.getSize(rr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ir.DEFAULT_IMAGE=null,ir.DEFAULT_MAPPING=300,ir.DEFAULT_ANISOTROPY=1;var ar=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=V(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},or=class extends tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ar(0,0,e,t),this.scissorTest=!1,this.viewport=new ar(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ir({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new er(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},sr=class extends or{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cr=class extends ir{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},lr=class extends ir{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},G=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ur.setFromMatrixColumn(e,0).length(),i=1/ur.setFromMatrixColumn(e,1).length(),a=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fr,e,pr)}lookAt(e,t,n){let r=this.elements;return gr.subVectors(e,t),gr.lengthSq()===0&&(gr.z=1),gr.normalize(),mr.crossVectors(n,gr),mr.lengthSq()===0&&(Math.abs(n.z)===1?gr.x+=1e-4:gr.z+=1e-4,gr.normalize(),mr.crossVectors(n,gr)),mr.normalize(),hr.crossVectors(gr,mr),r[0]=mr.x,r[4]=hr.x,r[8]=gr.x,r[1]=mr.y,r[5]=hr.y,r[9]=gr.y,r[2]=mr.z,r[6]=hr.z,r[10]=gr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],M=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*ee+c*P,i[12]=a*w+o*O+s*j+c*F,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*ee+f*P,i[13]=l*w+u*O+d*j+f*F,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*ee+g*P,i[14]=p*w+m*O+h*j+g*F,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*ee+b*P,i[15]=_*w+v*O+y*j+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ur.set(r[0],r[1],r[2]).length(),o=ur.set(r[4],r[5],r[6]).length(),s=ur.set(r[8],r[9],r[10]).length();i<0&&(a=-a),dr.copy(this);let c=1/a,l=1/o,u=1/s;return dr.elements[0]*=c,dr.elements[1]*=c,dr.elements[2]*=c,dr.elements[4]*=l,dr.elements[5]*=l,dr.elements[6]*=l,dr.elements[8]*=u,dr.elements[9]*=u,dr.elements[10]*=u,t.setFromRotationMatrix(dr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ur=new U,dr=new G,fr=new U(0,0,0),pr=new U(1,1,1),mr=new U,hr=new U,gr=new U,_r=new G,vr=new hn,yr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _r.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_r,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vr.setFromEuler(this),this.setFromQuaternion(vr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yr.DEFAULT_ORDER=`XYZ`;var br=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xr=0,Sr=new U,Cr=new hn,wr=new G,Tr=new U,Er=new U,ei=new U,ti=new hn,ni=new U(1,0,0),ri=new U(0,1,0),ii=new U(0,0,1),ai={type:`added`},oi={type:`removed`},si={type:`childadded`,child:null},ci={type:`childremoved`,child:null},li=!0,ui=!0,di=class e extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=sn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new yr,r=new hn,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new G},normalMatrix:{value:new W}}),this.matrix=new G,this.matrixWorld=new G,this.matrixAutoUpdate=li,this.matrixWorldAutoUpdate=ui,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(ni,e)}rotateY(e){return this.rotateOnAxis(ri,e)}rotateZ(e){return this.rotateOnAxis(ii,e)}translateOnAxis(e,t){return Sr.copy(e).applyQuaternion(this.quaternion),this.position.add(Sr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ni,e)}translateY(e){return this.translateOnAxis(ri,e)}translateZ(e){return this.translateOnAxis(ii,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wr.lookAt(Er,Tr,this.up):wr.lookAt(Tr,Er,this.up),this.quaternion.setFromRotationMatrix(wr),r&&(wr.extractRotation(r.matrixWorld),Cr.setFromRotationMatrix(wr),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wr.multiply(e.parent.matrixWorld)),e.applyMatrix4(wr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,ei),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,ti,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui=e}};di.DEFAULT_UP=new U(0,1,0);var K=class extends di{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fi={type:`move`},pi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new K,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new K,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new K,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new K;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},hi={h:0,s:0,l:0},gi={h:0,s:0,l:0};function _i(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xn.workingColorSpace){return this.r=e,this.g=t,this.b=n,xn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xn.workingColorSpace){if(e=cn(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_i(i,r,e+1/3),this.g=_i(i,r,e),this.b=_i(i,r,e-1/3)}return xn.colorSpaceToWorking(this,r),this}setStyle(e,t=dt){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=mi[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}copyLinearToSRGB(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return xn.workingToColorSpace(vi.copy(this),e),Math.round(V(vi.r*255,0,255))*65536+Math.round(V(vi.g*255,0,255))*256+Math.round(V(vi.b*255,0,255))}getHexString(e=dt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xn.workingColorSpace){xn.workingToColorSpace(vi.copy(this),t);let n=vi.r,r=vi.g,i=vi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xn.workingColorSpace){return xn.workingToColorSpace(vi.copy(this),t),e.r=vi.r,e.g=vi.g,e.b=vi.b,e}getStyle(e=dt){xn.workingToColorSpace(vi.copy(this),e);let t=vi.r,n=vi.g,r=vi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(gi),hi.s===0&&(hi.h=gi.h),gi.s===0&&(gi.h=hi.h);let n=ln(hi.h,gi.h,t),r=ln(hi.s,gi.s,t),i=ln(hi.l,gi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vi=new q;q.NAMES=mi;var yi=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new q(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},bi=class extends di{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yr,this.environmentIntensity=1,this.environmentRotation=new yr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new U,Si=new U,Ci=new U,wi=new U,Ti=new U,Ei=new U,ea=new U,ta=new U,na=new U,ra=new U,ia=new ar,aa=new ar,oa=new ar,sa=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),xi.subVectors(e,t),r.cross(xi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){xi.subVectors(r,t),Si.subVectors(n,t),Ci.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(Si),s=xi.dot(Ci),c=Si.dot(Si),l=Si.dot(Ci),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wi)!==null&&wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,wi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,wi.x),s.addScaledVector(a,wi.y),s.addScaledVector(o,wi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ia.setScalar(0),aa.setScalar(0),oa.setScalar(0),ia.fromBufferAttribute(e,t),aa.fromBufferAttribute(e,n),oa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ia,i.x),a.addScaledVector(aa,i.y),a.addScaledVector(oa,i.z),a}static isFrontFacing(e,t,n,r){return xi.subVectors(n,t),Si.subVectors(e,t),xi.cross(Si).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),xi.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ti.subVectors(r,n),Ei.subVectors(i,n),ta.subVectors(e,n);let s=Ti.dot(ta),c=Ei.dot(ta);if(s<=0&&c<=0)return t.copy(n);na.subVectors(e,r);let l=Ti.dot(na),u=Ei.dot(na);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ti,a);ra.subVectors(e,i);let f=Ti.dot(ra),p=Ei.dot(ra);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ei,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ea.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ea,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ti,a).addScaledVector(Ei,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ca=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ua.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ua.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ua.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ua):ua.fromBufferAttribute(r,t),ua.applyMatrix4(e.matrixWorld),this.expandByPoint(ua);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ua),ua.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(va),ya.subVectors(this.max,va),fa.subVectors(e.a,va),pa.subVectors(e.b,va),ma.subVectors(e.c,va),!Ca(Sa,fa,pa,ma,ya)))return!1;ha.subVectors(pa,fa),ga.subVectors(ma,pa),_a.subVectors(fa,ma);let t=[0,-ha.z,ha.y,0,-ga.z,ga.y,0,-_a.z,_a.y,ha.z,0,-ha.x,ga.z,0,-ga.x,_a.z,0,-_a.x,-ha.y,ha.x,0,-ga.y,ga.x,0,-_a.y,_a.x,0];return Ca(t,fa,pa,ma,ya)?(ba.crossVectors(ha,ga),t=[ba.x,ba.y,ba.z],Ca(t,fa,pa,ma,ya)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ua).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ua).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(la[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),la[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),la[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),la[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),la[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),la[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),la[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),la[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(la)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},la=[new U,new U,new U,new U,new U,new U,new U,new U],ua=new U,da=new ca,fa=new U,pa=new U,ma=new U,ha=new U,ga=new U,_a=new U,va=new U,ya=new U,ba=new U,xa=new U,Sa=[1,0,0,0,1,0,0,0,1];function Ca(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){xa.fromArray(e,a);let o=i.x*Math.abs(xa.x)+i.y*Math.abs(xa.y)+i.z*Math.abs(xa.z),s=t.dot(xa),c=n.dot(xa),l=r.dot(xa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wa=new U,Ta=new H,Ea=0,eo=class extends tn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ea++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:dn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix4(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyNormalMatrix(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.transformDirection(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.array):Math.round(e*t)}},to=class extends eo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},no=class extends eo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},J=class extends eo{constructor(e,t,n){super(new Float32Array(e),t,n)}},ro=new ca,io=new U,ao=new U,oo=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ro.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);let t=io.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(io,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(ao)),this.expandByPoint(io.copy(e.center).sub(ao))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},so=0,co=new G,lo=new di,uo=new U,fo=new ca,po=new ca,mo=new U,ho=new U,go=new U,_o=class e extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:so++}),this.uuid=sn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(vt(e)?no:to)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return co.makeRotationFromQuaternion(e),this.applyMatrix4(co),this}rotateX(e){return co.makeRotationX(e),this.applyMatrix4(co),this}rotateY(e){return co.makeRotationY(e),this.applyMatrix4(co),this}rotateZ(e){return co.makeRotationZ(e),this.applyMatrix4(co),this}translate(e,t,n){return co.makeTranslation(e,t,n),this.applyMatrix4(co),this}scale(e,t,n){return co.makeScale(e,t,n),this.applyMatrix4(co),this}lookAt(e){return lo.lookAt(e),lo.updateMatrix(),this.applyMatrix4(lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new J(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ca);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fo.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,fo.min),go.addVectors(this.boundingBox.max,fo.max),this.boundingBox.expandByPoint(ho),this.boundingBox.expandByPoint(go)):(this.boundingBox.expandByPoint(fo.min),this.boundingBox.expandByPoint(fo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(fo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(fo.min,po.min),go.addVectors(fo.max,po.max),fo.expandByPoint(ho),fo.expandByPoint(go)):(fo.expandByPoint(po.min),fo.expandByPoint(po.max))}fo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)mo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(mo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)mo.fromBufferAttribute(a,t),o&&(uo.fromBufferAttribute(e,t),mo.add(uo)),r=Math.max(r,n.distanceToSquared(mo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new eo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new eo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mo.fromBufferAttribute(e,t),mo.normalize(),e.setXYZ(t,mo.x,mo.y,mo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new eo(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},vo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=gt,this.updateRanges=[],this.version=0,this.uuid=sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=sn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var bo=new U,xo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:dn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix4(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyNormalMatrix(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.transformDirection(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ct(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new eo(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ct(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.data.array):Math.round(e*t)}},So=new U,Co=new U,wo=new W,To=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=So.subVectors(n,t).cross(Co.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(So),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wo.getNormalMatrix(e),r=this.coplanarPoint(So).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Eo=0,es=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eo++}),this.uuid=sn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ht,this.stencilZFail=ht,this.stencilZPass=ht,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new To().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ts=class extends es{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ns,rs=new U,is=new U,as=new U,os=new H,ss=new H,cs=new G,ls=new U,us=new U,ds=new U,fs=new H,ps=new H,ms=new H,hs=class extends di{constructor(e=new ts){if(super(),this.isSprite=!0,this.type=`Sprite`,ns===void 0){ns=new _o;let e=new vo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute(`position`,new xo(e,3,0,!1)),ns.setAttribute(`uv`,new xo(e,2,3,!1))}this.geometry=ns,this.material=e,this.center=new H(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&B(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),is.setFromMatrixScale(this.matrixWorld),cs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),as.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-as.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;gs(ls.set(-.5,-.5,0),as,a,is,r,i),gs(us.set(.5,-.5,0),as,a,is,r,i),gs(ds.set(.5,.5,0),as,a,is,r,i),fs.set(0,0),ps.set(1,0),ms.set(1,1);let o=e.ray.intersectTriangle(ls,us,ds,!1,rs);if(o===null&&(gs(us.set(-.5,.5,0),as,a,is,r,i),ps.set(0,1),(o=e.ray.intersectTriangle(ls,ds,us,!1,rs))===null))return;let s=e.ray.origin.distanceTo(rs);s<e.near||s>e.far||t.push({distance:s,point:rs.clone(),uv:sa.getInterpolation(rs,ls,us,ds,fs,ps,ms,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function gs(e,t,n,r,i,a){os.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ss.copy(os):(ss.x=a*os.x-i*os.y,ss.y=i*os.x+a*os.y),e.copy(t),e.x+=ss.x,e.y+=ss.y,e.applyMatrix4(cs)}var _s=new U,vs=new U,ys=new U,bs=new U,xs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_s)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_s.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_s.copy(this.origin).addScaledVector(this.direction,t),_s.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){vs.copy(e).add(t).multiplyScalar(.5),ys.copy(t).sub(e).normalize(),bs.copy(this.origin).sub(vs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ys),o=bs.dot(this.direction),s=-bs.dot(ys),c=bs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(vs).addScaledVector(ys,d),f}intersectSphere(e,t){if(e.radius<0)return null;_s.subVectors(e.center,this.origin);let n=_s.dot(this.direction),r=_s.dot(_s)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,_s)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let N=S/w,P=C/w,F=1/w,te=T-N*D,ne=E-P*D,re=O-N*A,ie=k-P*A,ae=ee-N*M,oe=j-P*M,se=ae*ie-oe*re,ce=te*oe-ne*ae,le=re*ne-ie*te;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=F*(se*D+ce*A+le*M);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ss=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cs=new G,ws=new xs,Ts=new oo,Es=new U,ec=new U,tc=new U,nc=new U,rc=new U,ic=new U,ac=new U,oc=new H,sc=new H,cc=new H,lc=new ar,uc=new ar,dc=new U,fc=new U,Y=class extends di{constructor(e=new _o,t=new Ss){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){uc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(lc.fromBufferAttribute(a[e],t),o?uc.addScaledVector(lc,r):uc.addScaledVector(lc.sub(n),r))}n.add(uc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ts.copy(n.boundingSphere),Ts.applyMatrix4(i),ws.copy(e.ray).recast(e.near),Ts.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Ts,Es)===null||ws.origin.distanceToSquared(Es)>(e.far-e.near)**2)||(Cs.copy(i).invert(),ws.copy(e.ray).applyMatrix4(Cs),(n.boundingBox===null||ws.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=mc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=mc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=mc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=mc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function pc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;fc.copy(s),fc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(fc);return c<n.near||c>n.far?null:{distance:c,point:fc.clone(),object:e}}function mc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ec),e.getVertexAttribute(`position`,c,tc),e.getVertexAttribute(`position`,l,nc);let u=pc(e,t,n,r,ec,tc,nc,dc);if(u){let t=new U;sa.getBarycoord(dc,ec,tc,nc,t),i&&(e.getVertexAttribute(`uv`,s,oc),e.getVertexAttribute(`uv`,c,sc),e.getVertexAttribute(`uv`,l,cc),u.uv=new H().addScaledVector(oc,t.x).addScaledVector(sc,t.y).addScaledVector(cc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,oc),e.getVertexAttribute(`uv1`,c,sc),e.getVertexAttribute(`uv1`,l,cc),u.uv1=new H().addScaledVector(oc,t.x).addScaledVector(sc,t.y).addScaledVector(cc,t.z)),o&&(e.getVertexAttribute(`normal`,s,rc),e.getVertexAttribute(`normal`,c,ic),e.getVertexAttribute(`normal`,l,ac),u.normal=new U().addScaledVector(rc,t.x).addScaledVector(ic,t.y).addScaledVector(ac,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};sa.getNormal(ec,tc,nc,n.normal),u.face=n,u.barycoord=t}return u}var hc=class extends ir{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gc=class extends eo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_c=new G,vc=new G,yc=[],bc=new ca,xc=new G,Sc=new Y,Cc=new oo,wc=class extends Y{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,xc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ca),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_c),bc.copy(e.boundingBox).applyMatrix4(_c),this.boundingBox.union(bc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_c),Cc.copy(e.boundingSphere).applyMatrix4(_c),this.boundingSphere.union(Cc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Sc.geometry=this.geometry,Sc.material=this.material,Sc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cc.copy(this.boundingSphere),Cc.applyMatrix4(n),e.ray.intersectsSphere(Cc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,_c),vc.multiplyMatrices(n,_c),Sc.matrixWorld=vc,Sc.raycast(e,yc);for(let e=0,n=yc.length;e<n;e++){let n=yc[e];n.instanceId=i,n.object=this,t.push(n)}yc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new hc(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Tc=new oo,Ec=new H(.5,.5),el=new U,tl=class{constructor(e=new To,t=new To,n=new To,r=new To,i=new To,a=new To){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_t,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Tc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tc)}intersectsSprite(e){return Tc.center.set(0,0,0),Tc.radius=.7071067811865476+Ec.distanceTo(e.center),Tc.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(el.x=r.normal.x>0?e.max.x:e.min.x,el.y=r.normal.y>0?e.max.y:e.min.y,el.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(el)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nl=new G,rl=class e{constructor(){this.coordinateSystem=_t,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];nl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new tl),n[e].setFromProjectionMatrix(nl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new tl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},il=class extends es{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},al=new U,ol=new U,sl=new G,cl=new xs,ll=new oo,ul=new U,dl=new U,fl=class extends di{constructor(e=new _o,t=new il){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)al.fromBufferAttribute(t,e-1),ol.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=al.distanceTo(ol);e.setAttribute(`lineDistance`,new J(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(r),ll.radius+=i,e.ray.intersectsSphere(ll)===!1)return;sl.copy(r).invert(),cl.copy(e.ray).applyMatrix4(sl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=pl(this,e,cl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=pl(this,e,cl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=pl(this,e,cl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=pl(this,e,cl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function pl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(al.fromBufferAttribute(s,i),ol.fromBufferAttribute(s,a),n.distanceSqToSegment(al,ol,ul,dl)>r)return;ul.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ul);if(!(c<t.near||c>t.far))return{distance:c,point:dl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ml=new U,hl=new U,gl=class extends fl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ml.fromBufferAttribute(t,e),hl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ml.distanceTo(hl);e.setAttribute(`lineDistance`,new J(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},_l=class extends es{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vl=new G,yl=new xs,bl=new oo,xl=new U,Sl=class extends di{constructor(e=new _o,t=new _l){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(r),bl.radius+=i,e.ray.intersectsSphere(bl)===!1)return;vl.copy(r).invert(),yl.copy(e.ray).applyMatrix4(vl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);xl.fromBufferAttribute(l,n),Cl(xl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)xl.fromBufferAttribute(l,a),Cl(xl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Cl(e,t,n,r,i,a,o){let s=yl.distanceSqToPoint(e);if(s<n){let n=new U;yl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var wl=class extends ir{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tl=class extends ir{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},El=class extends ir{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},eu=class extends El{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tu=class extends ir{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nu=class e extends _o{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ru=class e extends _o{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new J(o,3)),this.setAttribute(`normal`,new J(s,3)),this.setAttribute(`uv`,new J(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},iu=class e extends _o{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new J(a,3)),this.setAttribute(`normal`,new J(o,3)),this.setAttribute(`uv`,new J(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},au=class e extends _o{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ou=class e extends au{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},su=class e extends _o{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new J(i,3)),this.setAttribute(`normal`,new J(i.slice(),3)),this.setAttribute(`uv`,new J(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},cu=new U,lu=new U,uu=new U,du=new sa,fu=class extends _o{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(an*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=du;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),du.getNormal(uu),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=du[c[e]],o=du[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(uu.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:uu.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;cu.fromBufferAttribute(a,t),lu.fromBufferAttribute(a,n),d.push(cu.x,cu.y,cu.z),d.push(lu.x,lu.y,lu.z)}this.setAttribute(`position`,new J(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},pu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new G;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(V(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(V(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},mu=class extends pu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hu=class extends mu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function gu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var _u=new U,vu=new U,yu=new gu,bu=new gu,xu=new gu,Su=class extends pu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(vu.subVectors(r[0],r[1]).add(r[0]),c=vu);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(_u.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=_u),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),yu.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),bu.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),xu.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(yu.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),bu.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),xu.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(yu.calc(s),bu.calc(s),xu.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function wu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function Tu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var Eu=class extends pu{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Tu(e,r.x,i.x,a.x,o.x),Tu(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ed=class extends pu{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Tu(e,r.x,i.x,a.x,o.x),Tu(e,r.y,i.y,a.y,o.y),Tu(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},td=class extends pu{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nd=class extends pu{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rd=class extends pu{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(wu(e,r.x,i.x,a.x),wu(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},id=class extends pu{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(wu(e,r.x,i.x,a.x),wu(e,r.y,i.y,a.y),wu(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ad=class extends pu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Cu(o,s.x,c.x,l.x,u.x),Cu(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},od=Object.freeze({__proto__:null,ArcCurve:hu,CatmullRomCurve3:Su,CubicBezierCurve:Eu,CubicBezierCurve3:ed,EllipseCurve:mu,LineCurve:td,LineCurve3:nd,QuadraticBezierCurve:rd,QuadraticBezierCurve3:id,SplineCurve:ad}),sd=class extends pu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new od[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new od[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},cd=class extends sd{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new td(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new rd(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Eu(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ad([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new mu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ld=class extends cd{constructor(e){super(e),this.uuid=sn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new cd().fromJSON(n))}return this}};function ud(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=dd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=vd(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return pd(a,o,n,s,c,l,0),o}function dd(e,t,n,r,i){let a;if(i===gf(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=pf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=pf(i/r|0,e[i],e[i+1],a);return a&&af(a,a.next)&&(mf(a),a=a.next),a}function fd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(af(n,n.next)||rf(n.prev,n,n.next)===0)){if(mf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function pd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Cd(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?hd(e,r,i,a):md(e))t.push(c.i,e.i,l.i),mf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=gd(fd(e),t),pd(e,t,n,r,i,a,2)):o===2&&_d(e,t,n,r,i,a):pd(fd(e),t,n,r,i,a,1);break}}}function md(e){let t=e.prev,n=e,r=e.next;if(rf(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&tf(i,s,a,c,o,l,m.x,m.y)&&rf(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function hd(e,t,n,r){let i=e.prev,a=e,o=e.next;if(rf(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Td(p,m,t,n,r),v=Td(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&tf(s,u,c,d,l,f,y.x,y.y)&&rf(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&tf(s,u,c,d,l,f,b.x,b.y)&&rf(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&tf(s,u,c,d,l,f,y.x,y.y)&&rf(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&tf(s,u,c,d,l,f,b.x,b.y)&&rf(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function gd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!af(r,i)&&of(r,n,n.next,i)&&uf(r,i)&&uf(i,r)&&(t.push(r.i,n.i,i.i),mf(n),mf(n.next),n=e=i),n=n.next}while(n!==e);return fd(n)}function _d(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&nf(o,e)){let s=ff(o,e);o=fd(o,o.next),s=fd(s,s.next),pd(o,t,n,r,i,a,0),pd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function vd(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=dd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ed(o))}i.sort(yd);for(let e=0;e<i.length;e++)n=bd(i[e],n);return n}function yd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function bd(e,t){let n=xd(e,t);if(!n)return t;let r=ff(n,e);return fd(r,r.next),fd(n,n.next)}function xd(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(af(e,n))return n;do{if(af(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ef(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);uf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Sd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Sd(e,t){return rf(e.prev,e,t.prev)<0&&rf(t.next,e,e.next)<0}function Cd(e,t,n,r){let i=e;do i.z===0&&(i.z=Td(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,wd(i)}function wd(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Td(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Ed(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ef(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function tf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ef(e,t,n,r,i,a,o,s)}function nf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!lf(e,t)&&(uf(e,t)&&uf(t,e)&&df(e,t)&&(rf(e.prev,e,t.prev)||rf(e,t.prev,t))||af(e,t)&&rf(e.prev,e,e.next)>0&&rf(t.prev,t,t.next)>0)}function rf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function af(e,t){return e.x===t.x&&e.y===t.y}function of(e,t,n,r){let i=cf(rf(e,t,n)),a=cf(rf(e,t,r)),o=cf(rf(n,r,e)),s=cf(rf(n,r,t));return!!(i!==a&&o!==s||i===0&&sf(e,n,t)||a===0&&sf(e,r,t)||o===0&&sf(n,e,r)||s===0&&sf(n,t,r))}function sf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function cf(e){return e>0?1:e<0?-1:0}function lf(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&of(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function uf(e,t){return rf(e.prev,e,e.next)<0?rf(e,t,e.next)>=0&&rf(e,e.prev,t)>=0:rf(e,t,e.prev)<0||rf(e,e.next,t)<0}function df(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function ff(e,t){let n=hf(e.i,e.x,e.y),r=hf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function pf(e,t,n,r){let i=hf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function mf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function hf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gf(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var _f=class{static triangulate(e,t,n=2){return ud(e,t,n)}},vf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];yf(e),bf(n,e);let a=e.length;t.forEach(yf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,bf(n,t[e]);let o=_f.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function yf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function bf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var xf=class e extends _o{constructor(e=new ld([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new J(r,3)),this.setAttribute(`uv`,new J(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Sf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new U,b=new U,x=new U}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;vf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];vf.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||B(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new H(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new H(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],M,N=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);j.push(M),N=N.concat(M)}let P;if(p===0)P=vf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=vf.triangulateShape(e,t)}let F=P.length,te=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<F;e++){let n=P[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<F;e++){let n=P[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<F;e++){let t=P[e];ie(t[2],t[1],t[0])}for(let e=0;e<F;e++){let t=P[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ne(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){oe(e),oe(t),oe(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function ae(e,t,i,a){oe(e),oe(t),oe(a),oe(t),oe(i),oe(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function oe(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Cf(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new od[i.type]().fromJSON(i)),new e(r,t.options)}},Sf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new H(a,o),new H(s,c),new H(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new H(o,1-c),new H(l,1-d),new H(f,1-m),new H(h,1-_)]:[new H(s,1-c),new H(u,1-d),new H(p,1-m),new H(g,1-_)]}};function Cf(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var wf=class e extends su{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Tf=class e extends _o{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=V(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new J(a,3)),this.setAttribute(`uv`,new J(o,2)),this.setAttribute(`normal`,new J(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Ef=class e extends _o{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ep=class e extends _o{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new J(s,3)),this.setAttribute(`normal`,new J(c,3)),this.setAttribute(`uv`,new J(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},tp=class e extends _o{constructor(e=new ld([new H(0,.5),new H(-.5,-.5),new H(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new J(r,3)),this.setAttribute(`normal`,new J(i,3)),this.setAttribute(`uv`,new J(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;vf.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];vf.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=vf.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return np(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function np(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var rp=class e extends _o{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ip=class e extends _o{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ap=class e extends _o{constructor(e=new id(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new od[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function op(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(cp(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(cp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function sp(e){let t={};for(let n=0;n<e.length;n++){let r=op(e[n]);for(let e in r)t[e]=r[e]}return t}function cp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function lp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function up(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xn.workingColorSpace}var dp={clone:op,merge:sp},fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mp=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fp,this.fragmentShader=pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=op(e.uniforms),this.uniformsGroups=lp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ar().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new G().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hp=class extends mp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},gp=class extends es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_p=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ut,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vp=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function bp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var xp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Sp=class extends xp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ct,endingEnd:ct}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case lt:i=e,o=2*t-n;break;case L:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case lt:a=e,s=2*n-t;break;case L:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Cp=class extends xp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},wp=class extends xp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Tp=class extends xp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=tm(n,t,g,y,r);i[p]=Ep(x,o,_,b,m)}return i}};function Ep(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function em(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function tm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ep(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=em(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var nm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=yp(t,this.TimeBufferType),this.values=yp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yp(e.times,Array),values:yp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),bp(e.settings)&&(n.settings={inTangents:yp(e.settings.inTangents,Array),outTangents:yp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case at:t=this.InterpolantFactoryMethodDiscrete;break;case ot:t=this.InterpolantFactoryMethodLinear;break;case I:t=this.InterpolantFactoryMethodSmooth;break;case st:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return at;case this.InterpolantFactoryMethodLinear:return ot;case this.InterpolantFactoryMethodSmooth:return I;case this.InterpolantFactoryMethodBezier:return st}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;bp(this.settings)&&(rm(this.settings.inTangents,e),rm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;bp(this.settings)&&(im(this.settings.inTangents,e),im(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&yt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===I,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,bp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function rm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function im(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}nm.prototype.ValueTypeName=``,nm.prototype.TimeBufferType=Float32Array,nm.prototype.ValueBufferType=Float32Array,nm.prototype.DefaultInterpolation=ot;var am=class extends nm{constructor(e,t,n){super(e,t,n)}};am.prototype.ValueTypeName=`bool`,am.prototype.ValueBufferType=Array,am.prototype.DefaultInterpolation=at,am.prototype.InterpolantFactoryMethodLinear=void 0,am.prototype.InterpolantFactoryMethodSmooth=void 0;var om=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}};om.prototype.ValueTypeName=`color`;var sm=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}};sm.prototype.ValueTypeName=`number`;var cm=class extends xp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hn.slerpFlat(i,0,a,c-o,a,c,s);return i}},lm=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cm(this.times,this.values,this.getValueSize(),e)}};lm.prototype.ValueTypeName=`quaternion`,lm.prototype.InterpolantFactoryMethodSmooth=void 0;var um=class extends nm{constructor(e,t,n){super(e,t,n)}};um.prototype.ValueTypeName=`string`,um.prototype.ValueBufferType=Array,um.prototype.DefaultInterpolation=at,um.prototype.InterpolantFactoryMethodLinear=void 0,um.prototype.InterpolantFactoryMethodSmooth=void 0;var dm=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}};dm.prototype.ValueTypeName=`vector`;var fm=class extends di{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pm=class extends fm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mm=new G,hm=new U,gm=new U,_m=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new G,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tl,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new ar(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hm.setFromMatrixPosition(e.matrixWorld),t.position.copy(hm),gm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){mm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(mm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(mm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vm=new U,ym=new hn,bm=new U,xm=class extends di{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new G,this.projectionMatrix=new G,this.projectionMatrixInverse=new G,this.coordinateSystem=_t,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vm,ym,bm),bm.x===1&&bm.y===1&&bm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vm,ym,bm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(vm,ym,bm),bm.x===1&&bm.y===1&&bm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vm,ym,bm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Sm=new U,Cm=new H,wm=new H,Tm=class extends xm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=on*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(an*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return on*2*Math.atan(Math.tan(an*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sm.x,Sm.y).multiplyScalar(-e/Sm.z),Sm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sm.x,Sm.y).multiplyScalar(-e/Sm.z)}getViewSize(e,t){return this.getViewBounds(e,Cm,wm),t.subVectors(wm,Cm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(an*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Em=class extends _m{constructor(){super(new Tm(90,1,.5,500)),this.isPointLightShadow=!0}},eh=class extends fm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Em}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},th=class extends xm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nh=class extends _m{constructor(){super(new th(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rh=class extends fm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.shadow=new nh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ih=-90,ah=1,oh=class extends di{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tm(ih,ah,e,t);r.layers=this.layers,this.add(r);let i=new Tm(ih,ah,e,t);i.layers=this.layers,this.add(i);let a=new Tm(ih,ah,e,t);a.layers=this.layers,this.add(a);let o=new Tm(ih,ah,e,t);o.layers=this.layers,this.add(o);let s=new Tm(ih,ah,e,t);s.layers=this.layers,this.add(s);let c=new Tm(ih,ah,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sh=class extends Tm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ch=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=lh.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function lh(){this._document.hidden===!1&&this.reset()}var uh=RegExp(`[\\[\\]\\.:\\/]`,`g`),dh=`[^\\[\\]\\.:\\/]`,fh=`((?:WC+[\\/:])*)`.replace(`WC`,dh),ph=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,dh),mh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,dh),hh=RegExp(`^`+fh+`([^\\[\\]:\\/]+)?`+ph+mh+`$`),gh=[`material`,`materials`,`bones`,`map`],_h=[`__proto__`,`constructor`,`prototype`],vh=class{constructor(e,t,n){let r=n||yh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(uh,``)}static parseTrackName(e){let t=hh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);gh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(_h.includes(r)||_h.includes(n.objectIndex)||_h.includes(i)||_h.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yh.Composite=vh,yh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yh.prototype.GetterByBindingType=[yh.prototype._getValue_direct,yh.prototype._getValue_array,yh.prototype._getValue_arrayElement,yh.prototype._getValue_toArray],yh.prototype.SetterByBindingTypeAndVersioning=[[yh.prototype._setValue_direct,yh.prototype._setValue_direct_setNeedsUpdate,yh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yh.prototype._setValue_array,yh.prototype._setValue_array_setNeedsUpdate,yh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yh.prototype._setValue_arrayElement,yh.prototype._setValue_arrayElement_setNeedsUpdate,yh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yh.prototype._setValue_fromArray,yh.prototype._setValue_fromArray_setNeedsUpdate,yh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bh=new G,xh=class{constructor(e,t,n=0,r=1/0){this.ray=new xs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return bh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bh),this}intersectObject(e,t=!0,n=[]){return Ch(e,this,n,t),n.sort(Sh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Ch(e[r],this,n,t);return n.sort(Sh),n}};function Sh(e,t){return e.distance-t.distance}function Ch(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Ch(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function wh(e,t,n,r){let i=Th(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case te:case re:return Math.max(e,16)*Math.max(t,8)/4;case F:case ne:return Math.max(e,8)*Math.max(t,8)/2;case ie:case ae:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case le:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Th(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Eh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function eg(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},tg=class extends sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nu(5,5,5),i=new mp({name:`CubemapFromEquirect`,uniforms:op(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Y(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new oh(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ng=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new oh(1,10,null),this._boxMesh=new Y(new nu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=og(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ag(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=og(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ag(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rg(e,t,n){return new tg(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:ft,depthBuffer:n})}function ig(e,t,n){return new mp({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ag(e){return ig(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function og(e){return ig(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sg=256,cg=256,lg=512,ug=class{constructor(e){this._cubeMapGenerator=new ng(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(un(6/i),16),sg),s=Math.min(2*a,cg),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=rg(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dg());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(un(n),cg),lg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function dg(){return ig(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Z={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},fg={basic:{uniforms:sp([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:sp([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:sp([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:sp([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:sp([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new q(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:sp([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:sp([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:sp([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:sp([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:sp([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:sp([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:sp([Z.common,Z.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:sp([Z.lights,Z.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};fg.physical={uniforms:sp([fg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var pg={r:0,b:0,g:0},mg=new G,hg=new W;hg.set(-1,0,0,0,1,0,0,0,1);function gg(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ug(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(pg,up(e)),n.buffers.color.setClear(pg.r,pg.g,pg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Y(new nu(1,1,1),new mp({name:`BackgroundCubeMaterial`,uniforms:op(fg.backgroundCube.uniforms),vertexShader:fg.backgroundCube.vertexShader,fragmentShader:fg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(mg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(hg),l.material.toneMapped=xn.getTransfer(i.colorSpace)!==mt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Y(new Ef(2,2),new mp({name:`BackgroundMaterial`,uniforms:op(fg.background.uniforms),vertexShader:fg.background.vertexShader,fragmentShader:fg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xn.getTransfer(i.colorSpace)!==mt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function _g(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function vg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function yg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function bg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new To,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var xg=256,Sg=3,Cg=20,wg=256,Tg=16,Eg=3,e_=new U,t_=new q,n_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ng(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=e_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(t_));let h=new oh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xg,un(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?xg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rg(e,!1,!1),n=Math.log2(e)-Sg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=r_(),this._integrationMaterial=i_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Tg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Eg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(wg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=a_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function r_(){return ig(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wg}u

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
	`)}function i_(){return ig(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tg}},`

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
	`)}function a_(){return ig(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cg}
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
	`)}function o_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new tg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new n_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new n_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function s_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function c_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?no:to)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function l_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function u_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function d_(e,t,n){let r=new WeakMap,i=new ar;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new cr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new H(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function f_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var p_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function m_(e,t,n,r,i,a){let o=new sr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new _o;u.setAttribute(`position`,new J([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new J([0,2,0,0,2,0],2));let d=new hp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Y(u,d),p=new th(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new sr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new sr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new El(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},xn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=p_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var h_=new ir,g_=new El(1,1),__=new eu(1),v_=new cr,y_=new lr,b_=new wl,x_=[],S_=[],C_=new Float32Array(16),w_=new Float32Array(9),T_=new Float32Array(4);function E_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=x_[i];if(a===void 0&&(a=new Float32Array(i),x_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function e1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function t1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function n1(e,t){let n=S_[t];n===void 0&&(n=new Int32Array(t),S_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function r1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function i1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e1(n,t))return;e.uniform2fv(this.addr,t),t1(n,t)}}function a1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(e1(n,t))return;e.uniform3fv(this.addr,t),t1(n,t)}}function o1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e1(n,t))return;e.uniform4fv(this.addr,t),t1(n,t)}}function s1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),t1(n,t)}else{if(e1(n,r))return;T_.set(r),e.uniformMatrix2fv(this.addr,!1,T_),t1(n,r)}}function c1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),t1(n,t)}else{if(e1(n,r))return;w_.set(r),e.uniformMatrix3fv(this.addr,!1,w_),t1(n,r)}}function l1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),t1(n,t)}else{if(e1(n,r))return;C_.set(r),e.uniformMatrix4fv(this.addr,!1,C_),t1(n,r)}}function u1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function d1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e1(n,t))return;e.uniform2iv(this.addr,t),t1(n,t)}}function f1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(e1(n,t))return;e.uniform3iv(this.addr,t),t1(n,t)}}function p1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e1(n,t))return;e.uniform4iv(this.addr,t),t1(n,t)}}function m1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function h1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e1(n,t))return;e.uniform2uiv(this.addr,t),t1(n,t)}}function g1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(e1(n,t))return;e.uniform3uiv(this.addr,t),t1(n,t)}}function _1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e1(n,t))return;e.uniform4uiv(this.addr,t),t1(n,t)}}function v1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function y1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?v1(g_):h_,n.setTexture2D(t||a,i)}function b1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||y_,i)}function x1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?v1(__):b_,n.setTextureCube(t||a,i)}function S1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||v_,i)}function C1(e){switch(e){case 5126:return r1;case 35664:return i1;case 35665:return a1;case 35666:return o1;case 35674:return s1;case 35675:return c1;case 35676:return l1;case 5124:case 35670:return u1;case 35667:case 35671:return d1;case 35668:case 35672:return f1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return h1;case 36295:return g1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return x1;case 36289:case 36303:case 36311:case 36292:return S1}}function w1(e,t){e.uniform1fv(this.addr,t)}function T1(e,t){let n=E_(t,this.size,2);e.uniform2fv(this.addr,n)}function E1(e,t){let n=E_(t,this.size,3);e.uniform3fv(this.addr,n)}function e0(e,t){let n=E_(t,this.size,4);e.uniform4fv(this.addr,n)}function t0(e,t){let n=E_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function n0(e,t){let n=E_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function r0(e,t){let n=E_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function i0(e,t){e.uniform1iv(this.addr,t)}function a0(e,t){e.uniform2iv(this.addr,t)}function o0(e,t){e.uniform3iv(this.addr,t)}function s0(e,t){e.uniform4iv(this.addr,t)}function c0(e,t){e.uniform1uiv(this.addr,t)}function l0(e,t){e.uniform2uiv(this.addr,t)}function u0(e,t){e.uniform3uiv(this.addr,t)}function d0(e,t){e.uniform4uiv(this.addr,t)}function f0(e,t,n){let r=this.cache,i=t.length,a=n1(n,i),o;e1(r,a)||(e.uniform1iv(this.addr,a),t1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?v1(g_):h_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function p0(e,t,n){let r=this.cache,i=t.length,a=n1(n,i);e1(r,a)||(e.uniform1iv(this.addr,a),t1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||y_,a[e])}function m0(e,t,n){let r=this.cache,i=t.length,a=n1(n,i),o;e1(r,a)||(e.uniform1iv(this.addr,a),t1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?v1(__):b_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function h0(e,t,n){let r=this.cache,i=t.length,a=n1(n,i);e1(r,a)||(e.uniform1iv(this.addr,a),t1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||v_,a[e])}function g0(e){switch(e){case 5126:return w1;case 35664:return T1;case 35665:return E1;case 35666:return e0;case 35674:return t0;case 35675:return n0;case 35676:return r0;case 5124:case 35670:return i0;case 35667:case 35671:return a0;case 35668:case 35672:return o0;case 35669:case 35673:return s0;case 5125:return c0;case 36294:return l0;case 36295:return u0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return h0}}var _0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=C1(t.type)}},v0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g0(t.type)}},y0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},b0=/(\w+)(\])?(\[|\.)?/g;function x0(e,t){e.seq.push(t),e.map[t.id]=t}function S0(e,t,n){let r=e.name,i=r.length;for(b0.lastIndex=0;;){let a=b0.exec(r),o=b0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){x0(n,l===void 0?new _0(s,e,t):new v0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new y0(s),x0(n,e)),n=e}}}var C0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);S0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function w0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var T0=37297,E0=0;function ev(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var tv=new W;function nv(e){xn._getMatrix(tv,xn.workingColorSpace,e);let t=`mat3( ${tv.elements.map(e=>e.toFixed(4))} )`;switch(xn.getTransfer(e)){case pt:return[t,`LinearTransferOETF`];case mt:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function rv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ev(e.getShaderSource(t),r)}return i}var iv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},av=new U;function ov(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function sv(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function cv(e){return e!==``}function lv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function uv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function fv(e){return e.replace(dv,pv)}function pv(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return fv(n)}var mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hv(e){return e.replace(mv,gv)}function gv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _v(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var vv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},yv={302:`ENVMAP_MODE_REFRACTION`},bv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function xv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return vv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:yv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:bv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(cv).join(`
`),p=ov(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cv).join(`
`)).length>0&&(g+=`
`)):(h=[_v(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(cv).join(`
`),g=[_v(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=iv[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=nv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(xn.getLuminanceCoefficients(av),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${av.x.toFixed(4)}, ${av.y.toFixed(4)}, ${av.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(cv).join(`
`)),o=fv(o),o=lv(o,n),o=uv(o,n),s=fv(s),s=lv(s,n),s=uv(s,n),o=hv(o),s=hv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=w0(i,i.VERTEX_SHADER,v),x=w0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=rv(i,b,`vertex`),n=rv(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new C0(i,m),w=sv(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,T0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=E0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Sv=0,Cv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wv(e),t.set(e,n)),n}},wv=class{constructor(e){this.id=Sv++,this.code=e,this.usedTimes=0}};function Tv(e,t,n,r,i,a){let o=new br,s=new Cv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=fg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,te=!!x,ne=te&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,ot=!!i.gradientMap,I=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,lt=!!i.extensions,L=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(L=e.toneMapping);let ut=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,R={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:xn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?ut.length-1:null,envMapSize:ne?ut[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:I,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:I&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||I),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:L,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&xn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&xn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return R.vertexUv1s=c.has(1),R.vertexUv2s=c.has(2),R.vertexUv3s=c.has(3),c.clear(),R},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=fg[t];n=dp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new xv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Ev(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ey(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ty(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ny(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ey),r.length>1&&r.sort(t||ty),i.length>1&&i.sort(t||ty)}}}function ry(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ny,e.set(t,[i])):n>=r.length?(i=new ny,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function iy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new q};break;case`SpotLight`:n={position:new U,direction:new U,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function ay(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var oy=0;function sy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function cy(e){let t=new iy,n=ay(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new G,o=new G;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(sy);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=oy++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function ly(e){let t=new cy(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function uy(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ly(e),t.set(n,[a])):r>=i.length?(a=new ly(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fy=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,py=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],my=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],hy=new G,gy=new U,_y=new U;function vy(e,t,n){let i=new tl,a=new H,s=new H,c=new ar,l=new _p,u=new vp,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new mp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:dy,fragmentShader:fy}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new _o;y.setAttribute(`position`,new eo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Y(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){z(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new sr(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new El(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new tg(a.x),p.map.depthTexture=new eu(a.x,m)):(p.map=new sr(a.x,a.y),p.map.depthTexture=new El(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),gy.setFromMatrixPosition(d.matrixWorld),e.position.copy(gy),_y.copy(e.position),_y.add(py[t]),e.up.copy(my[t]),e.lookAt(_y),e.updateMatrixWorld(),n.makeTranslation(-gy.x,-gy.y,-gy.z),hy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(hy,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new sr(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function yy(e,t){let n=new function(){let t=!1,n=new ar,r=null,i=new ar(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=en[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=ee>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),te=new ar().fromArray(P),ne=new ar().fromArray(F);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function by(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):bt(`canvas`)}function O(e,t,n){let r=1,i=nt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=u.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?pt:xn.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function M(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function N(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function te(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,te),F(e),ae(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,ne),F(e),se(e)}function ae(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&oe(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function oe(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function se(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&re(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let ce=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(e,t){let n=f.get(e);if(e.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function de(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?be(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let fe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},pe={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},me={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function he(e,t){let n=t.magFilter,a=t.minFilter;if(t.type===1015&&t.format!==1026&&t.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((n!==1003||a!==1003&&a!==1004)&&Tt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),n=r,a=a!==1003&&a!==1006&&t.mipmaps.length>0?i:r),l.texParameteri(e,l.TEXTURE_WRAP_S,fe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,fe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,fe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,pe[n]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,pe[a]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,me[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ge(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,te),P(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=le(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&oe(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=_e(r.start,t.width,4),c=_e(n.start,t.width,4);r.start<=o+1&&s===c&&_e(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function ye(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ge(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=xn.getPrimaries(xn.workingColorSpace),n=t.colorSpace===``?null:xn.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let s=O(t.image,!1,p.maxTextureSize);s=tt(t,s);let c=m.convert(t.format,t.colorSpace),u=m.convert(t.type),f=j(t.internalFormat,c,u,t.normalized,t.colorSpace,t.isVideoTexture);he(r,t);let h,g=t.mipmaps,_=t.isVideoTexture!==!0,v=o.__version===void 0||i===!0,y=a.dataReady,x=N(t,s);if(t.isDepthTexture)f=M(t.format===E,t.type),v&&(_?d.texStorage2D(l.TEXTURE_2D,1,f,s.width,s.height):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,null));else if(t.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data);t.generateMipmaps=!1}else _?(v&&d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height),y&&ve(t,s,c,u)):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,s.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){_&&v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,s.depth);for(let e=0,n=g.length;e<n;e++)if(h=g[e],t.format!==1023){if(c!==null){if(_){if(y){if(t.layerUpdates.size>0){let n=wh(h.width,h.height,t.format,t.type);for(let r of t.layerUpdates){let t=h.data.subarray(r*n/h.data.BYTES_PER_ELEMENT,(r+1)*n/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,r,h.width,h.height,1,c,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,h.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,u,h.data):d.texImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,c,u,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,n=g.length;e<n;e++)h=g[e],t.format===1023?_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data):c===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,h.data):d.compressedTexImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(_){if(v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,s.width,s.height,s.depth),y){if(t.layerUpdates.size>0){let e=wh(s.width,s.height,t.format,t.type);for(let n of t.layerUpdates){let t=s.data.subarray(n*e/s.data.BYTES_PER_ELEMENT,(n+1)*e/s.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,n,s.width,s.height,1,c,u,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,f,s.width,s.height,s.depth,0,c,u,s.data)}else if(t.isData3DTexture)_?(v&&d.texStorage3D(l.TEXTURE_3D,x,f,s.width,s.height,s.depth),y&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)):d.texImage3D(l.TEXTURE_3D,0,f,s.width,s.height,s.depth,0,c,u,s.data);else if(t.isFramebufferTexture){if(v){if(_)d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height);else{let e=s.width,t=s.height;for(let n=0;n<x;n++)d.texImage2D(l.TEXTURE_2D,n,f,e,t,0,c,u,null),e>>=1,t>>=1}}}else if(t.isHTMLTexture){if(typeof l.texElementSubImage2D==`function`){let n=l.canvas,r;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),s.hasAttribute(`drawable`)||s.setAttribute(`drawable`,``),s.parentNode!==n){n.appendChild(s),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{r=n.getElementImageDefaultSize(s)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let i=Math.ceil(r.width),a=Math.ceil(r.height);if(i===0||a===0)return;(v||e.__width!==i||e.__height!==a)&&(d.texImage2D(l.TEXTURE_2D,0,l.RGBA8,i,a,0,l.RGBA,l.UNSIGNED_BYTE,null),e.__width=i,e.__height=a),l.texElementSubImage2D(l.TEXTURE_2D,0,0,0,s,{width:i,height:a}),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let e=nt(g[0]);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,c,u,h):d.texImage2D(l.TEXTURE_2D,e,f,c,u,h);t.generateMipmaps=!1}else if(_){if(v){let e=nt(s);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}y&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,c,u,s)}else d.texImage2D(l.TEXTURE_2D,0,f,c,u,s);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function be(e,t,n){if(t.image.length!==6)return;let r=ge(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=xn.getPrimaries(xn.workingColorSpace),o=t.colorSpace===``?null:xn.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=tt(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=N(t,h),C;if(he(l.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(v=M(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=nt(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),et(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Ee(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Se(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=M(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;et(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ee(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ee(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);et(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ee(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ee(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Ce(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?de(t.depthTexture,0):ue(t.depthTexture,0);let o=i.__webglTexture,s=Ee(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)et(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)et(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Ce(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Ce(t.__webglFramebuffer[0],e,0):Ce(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Se(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Se(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Te=[];function Ee(e){return Math.min(p.maxSamples,e.samples)}function et(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function tt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function nt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ce;return e>=p.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ce+=1,e},this.resetTextureUnits=function(){ce=0},this.getTextureUnits=function(){return ce},this.setTextureUnits=function(e){ce=e},this.setTexture2D=ue,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ye(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ye(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=de,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&xe(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&we(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ne),P(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&et(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Ee(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Se(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),he(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)xe(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else xe(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),he(o,r),xe(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),he(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)xe(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else xe(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&we(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(et(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Te.length=0,Te.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Te.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Te))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=et,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}}function xy(e,t){return{convert:function(n,r=``){let i,a=xn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cy=`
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

}`,wy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mp({vertexShader:Sy,fragmentShader:Cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Y(new Ef(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ty=class extends tn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new wy,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new H,k=null,A=null,ee=new Tm;ee.viewport=new ar;let j=new Tm;j.viewport=new ar;let M=[ee,j],N=new sh,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getHandSpace()};function te(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}P=null,F=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new sr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new El(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new sr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=j.near=ee.near=t,N.far=j.far=ee.far=n,(P!==N.near||F!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,F=N.far),N.layers.mask=e.layers.mask|6,ee.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ie(N,i);for(let e=0;e<a.length;e++)ie(a[e],i);N.projectionMatrix.copy(ee.projectionMatrix),N.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,N,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=on*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let oe=null,se=new Eh;se.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new Tm,o.layers.enable(n),o.viewport=new ar,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new tu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},Ey=new G,e2=new W;e2.set(-1,0,0,0,1,0,0,0,1);function t2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ey.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(e2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,up(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function n2(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var r2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),i2=null;function a2(){return i2===null&&(i2=new hc(r2,16,16,k,g),i2.name=`DFG_LUT`,i2.minFilter=o,i2.magFilter=o,i2.wrapS=t,i2.wrapT=t,i2.generateMipmaps=!1,i2.needsUpdate=!0),i2}var o2=class{constructor(e={}){let{canvas:t=xt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,j=null,M=[],N=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,te=!1,ne=null,re=null,ie=null,ae=null;this._outputColorSpace=dt;let oe=0,se=0,ce=null,le=-1,ue=null,de=new ar,fe=new ar,pe=null,me=new q(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new ar(0,0,ge,_e),Se=new ar(0,0,ge,_e),Ce=!1,we=new tl,Te=new rl,Ee=!1,et=!1,tt=new G,nt=new U,rt=new ar,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ot(){return ce===null?ve:1}let I=n;function st(e,n){return t.getContext(e,n)}let ct,lt,L,ut,R,ft,pt,mt,ht,gt,vt,yt,bt,St,wt,Tt,en,tn,nn,rn,an,on,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),I===null){let t=`webgl2`;if((I=st(t,e))===null)throw st(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}V()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),B(`WebGLRenderer: `+e.message),e}function V(){ct=new s_(I),ct.init(),an=new xy(I,ct),lt=new yg(I,ct,e,an),L=new yy(I,ct),lt.reversedDepthBuffer&&h&&L.buffers.depth.setReversed(!0),re=I.createFramebuffer(),ie=I.createFramebuffer(),ae=I.createFramebuffer(),ut=new u_(I),R=new Ev,ft=new by(I,ct,L,R,lt,an,ut),pt=new o_(F),mt=new eg(I),on=new _g(I,mt),ht=new c_(I,mt,ut,on),gt=new f_(I,ht,mt,on,ut),tn=new d_(I,lt,ft),wt=new bg(R),vt=new Tv(F,pt,ct,lt,on,wt),yt=new t2(F,R),bt=new ry,St=new uy(ct),en=new gg(F,pt,L,gt,x,s),Tt=new vy(F,gt,lt),sn=new n2(I,ut,lt,L),nn=new vg(I,ct,ut),rn=new l_(I,ct,ut),ut.programs=vt.programs,F.capabilities=lt,F.extensions=ct,F.properties=R,F.renderLists=bt,F.shadowMap=Tt,F.state=L,F.info=ut}S!==1009&&(P=new m_(S,t.width,t.height,o,r,i));let cn=new Ty(F,I);this.xr=cn,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&e!==ve&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){cn.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.viewport(de.copy(xe).multiplyScalar(ot()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),L.scissor(fe.copy(Se).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){L.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=C.has(t)}if(e){let e=ce.texture.type,t=w.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,I.clearBufferuiv(I.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferiv(I.COLOR,0,E))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ne=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),P!==null&&P.dispose(),en.dispose(),bt.dispose(),St.dispose(),ft.dispose(),R.dispose(),pt.dispose(),gt.dispose(),ht.dispose(),on.dispose(),sn.dispose(),vt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,H),cn.removeEventListener(`sessionend`,hn),gn.stop()};function ln(e){e.preventDefault(),Ct(`WebGLRenderer: Context Lost.`),te=!0}function un(){Ct(`WebGLRenderer: Context Restored.`),te=!1;let e=ut.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;V(),ut.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function dn(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){vt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&vt.releaseShaderCache(e)})(e),R.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=er(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ht.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;on.setup(i,r,s,n,c);let h,g=nn;if(c!==null&&(h=mt.get(c),(g=rn).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*ot()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*ot()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(ct.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?mt.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pn(e,t,n,r){ne!==null&&e.isNodeMaterial&&ne.setObject(r,e),Ee===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ne!==null&&ne.renderStart(e,t,n),j=St.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ne!==null&&ne.updateLights(j.state.lightsArray),et=this.localClippingEnabled,(Ee=wt.init(this.clippingPlanes,et))===!0&&wt.setGlobalState(this.clippingPlanes,t),ne!==null&&Tt.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),j=N.pop(),ne!==null&&ne.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ct.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function H(){gn.stop()}function hn(){gn.start()}let gn=new Eh;gn.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){mn=e,cn.setAnimationLoop(e),e===null?gn.stop():gn.start()},cn.addEventListener(`sessionstart`,H),cn.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;ne!==null&&ne.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=P!==null&&(ce===null||n)&&P.begin(F,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,ce),j=St.get(e,N.length),j.init(t),j.state.textureUnits=ft.getTextureUnits(),N.push(j),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(tt,_t,t.reversedDepth),et=this.localClippingEnabled,Ee=wt.init(this.clippingPlanes,et),k=bt.get(e,M.length),k.init(),M.push(k),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,F.sortObjects)}_n(e,t,0,F.sortObjects),k.finish(),ne!==null&&ne.updateLights(j.state.lightsArray),F.sortObjects===!0&&k.sort(ye,be),(at=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&en.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&wt.beginShadows();let i=j.state.shadowsArray;if(Tt.render(i,e,t),Ee===!0&&wt.endShadows(),(r&&P.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);at&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];W(k,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),at&&en.render(e),W(k,e,t)}ce!==null&&se===0&&(ft.updateMultisampleRenderTarget(ce),ft.updateRenderTargetMipmap(ce)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),on.resetDefaultState(),le=-1,ue=null,N.pop(),N.length>0?(j=N[N.length-1],ft.setTextureUnits(j.state.textureUnits),Ee===!0&&wt.setGlobalState(F.clippingPlanes,j.state.camera)):j=null,M.pop(),k=M.length>0?M[M.length-1]:null,ne!==null&&ne.renderEnd()};function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=gt.update(e),a=e.material;a.visible&&k.push(e,i,a,n,rt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,rt.z,s,t)}}else a.visible&&k.push(e,i,a,n,rt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function W(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Ee===!0&&wt.setGlobalState(F.clippingPlanes,n),r&&L.viewport(de.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=ct.has(`EXT_color_buffer_half_float`)||ct.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new sr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,lt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),u=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(me),(he=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),at&&en.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Ee===!0&&wt.setGlobalState(F.clippingPlanes,r),yn(e,n,r),ft.updateMultisampleRenderTarget(a),ft.updateRenderTargetMipmap(a),ct.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ft.updateMultisampleRenderTarget(a),ft.updateRenderTargetMipmap(a))}F.setRenderTarget(s,u,d),F.setClearColor(me,he),p!==void 0&&(r.viewport=p),F.toneMapping=f}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bn(o,t,n,s,l,c)}}function bn(e,t,n,r,i,a){ne!==null&&i.isNodeMaterial&&ne.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=it);let r=R.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=vt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=vt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=vt.getUniforms(e),ne!==null&&e.isNodeMaterial&&ne.build(e,n,s),e.onBeforeCompile(s,F),d=vt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=C0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e,t,n,r,i){t.isScene!==!0&&(t=it),ft.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ce===null?F.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:xn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=pt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),y=j.state.lights;if(Ee===!0&&(et===!0||e!==ue)){let t=e===ue&&r.id===le;wt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==wt.numPlanes||v.numIntersection!==wt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Sn(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?wn(r,t,i,s,h):Cn(r,t,i),ne&&r.isNodeMaterial&&ne.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(L.useProgram(S.program)&&(T=w=C=!0),r.id!==le&&(le=r.id,w=!0),C||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(I,`projectionMatrix`,e.projectionMatrix),E.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(I,nt.setFromMatrixPosition(e.matrixWorld)),lt.logarithmicDepthBuffer&&E.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(I,`sunShadowMap`,y.state.sunShadowMap,ft),y.state.directionalShadowMap.length>0&&E.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,ft),y.state.spotShadowMap.length>0&&E.setValue(I,`spotShadowMap`,y.state.spotShadowMap,ft),y.state.pointShadowMap.length>0&&E.setValue(I,`pointShadowMap`,y.state.pointShadowMap,ft)),i.isSkinnedMesh){E.setOptional(I,i,`bindMatrix`),E.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(I,`boneTexture`,e.boneTexture,ft))}i.isBatchedMesh&&(E.setOptional(I,i,`batchingTexture`),E.setValue(I,`batchingTexture`,i._matricesTexture,ft),E.setOptional(I,i,`batchingIdTexture`),E.setValue(I,`batchingIdTexture`,i._indirectTexture,ft),E.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(I,`batchingColorTexture`,i._colorsTexture,ft));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&tn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=a2()),w){if(E.setValue(I,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&tr(O,T),a&&r.fog===!0&&yt.refreshFogUniforms(O,a),yt.refreshMaterialUniforms(O,r,ve,_e,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}C0.upload(I,Tn(v),O,ft)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(C0.upload(I,Tn(v),O,ft),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(I,`center`,i.center),E.setValue(I,`modelViewMatrix`,i.modelViewMatrix),E.setValue(I,`normalMatrix`,i.normalMatrix),E.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,S),sn.bind(n,S)}}return S}function tr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,L.viewport(de),L.scissor(fe),L.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)ft.setupRenderTarget(e);else if(o.__hasExternalTextures)ft.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ft.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ft.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).round(),fe.copy(Se).multiplyScalar(ve).round(),pe=Ce;if(n!==0&&(r=re),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(de),L.scissor(fe),L.setScissorTest(pe),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function nr(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=lt.textureFormatReadable(e.format),t.__typeReadable=lt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=nr(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=nr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Et(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ft.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(ft.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ft.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(ft.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,ie),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&ft.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ft.setTextureCube(e,0):e.isData3DTexture?ft.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ft.setTexture2DArray(e,0):ft.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,L.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xn._getDrawingBufferColorSpace(e),t.unpackColorSpace=xn._getUnpackColorSpace()}},s2={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},c2=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},l2=new th(-1,1,1,-1,0,1),u2=new class extends _o{constructor(){super(),this.setAttribute(`position`,new J([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new J([0,2,0,0,2,0],2))}},d2=class{constructor(e){this._mesh=new Y(u2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,l2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},f2=class extends c2{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof mp?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=dp.clone(e.uniforms),this.material=new mp({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new d2(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},p2=class extends c2{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},m2=class extends c2{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},h2=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new H);this._width=n.width,this._height=n.height,t=new sr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new f2(s2),this.copyPass.material.blending=0,this.timer=new ch}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}p2!==void 0&&(r instanceof p2?n=!0:r instanceof m2&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new H);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},g2=class extends c2{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new q}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},_2={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new q(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},v2=class e extends c2{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new H(256,256):new H(e.x,e.y),this.clearColor=new q(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new sr(i,a,{type:g,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new sr(i,a,{type:g,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new sr(i,a,{type:g,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=_2;this.highPassUniforms=dp.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mp({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=dp.clone(s2.uniforms),this.blendMaterial=new mp({uniforms:this.copyUniforms,vertexShader:s2.vertexShader,fragmentShader:s2.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new q,this._oldClearAlpha=1,this._basic=new Ss,this._fsQuad=new d2(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new mp({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new H(.5,.5)},direction:{value:new H(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new mp({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};v2.BlurDirectionX=new H(1,0),v2.BlurDirectionY=new H(0,1);var y2=(e,t=0,n=1)=>e<t?t:e>n?n:e,b2=(e,t,n)=>e+(t-e)*n,x2=(e,t,n)=>{let r=y2((n-e)/(t-e));return r*r*(3-2*r)},Q=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r));function S2(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function C2(e,t,n=0){let r=e*374761393+t*668265263+n*982451653|0;return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296}function w2(e,t,n,r,i){let a=Math.floor(e),o=Math.floor(t),s=e-a,c=t-o,l=s*s*(3-2*s),u=c*c*(3-2*c),d=(a%n+n)%n,f=(o%r+r)%r,p=(d+1)%n,m=(f+1)%r,h=C2(d,f,i),g=C2(p,f,i),_=C2(d,m,i),v=C2(p,m,i);return h+(g-h)*l+(_-h)*u+(h-g-_+v)*l*u}function T2(e,t,n,r,i=4,a=n){let o=0,s=.5,c=0;for(let l=0;l<i;l++)o+=w2(e*n,t*a,n,a,r+l*31)*s,c+=s,n*=2,a*=2,s*=.5;return o/c}var E2={low:{tier:`low`,ratio:1,shadow:1024,msaa:0,leaves:.5,mirror:!1,texture:256,lamps:3,bloom:!0},medium:{tier:`medium`,ratio:1.5,shadow:1536,msaa:4,leaves:.75,mirror:!0,texture:512,lamps:4,bloom:!0},high:{tier:`high`,ratio:2,shadow:2560,msaa:4,leaves:1,mirror:!0,texture:512,lamps:6,bloom:!0}};function e4(e){let t=e.getExtension(`WEBGL_debug_renderer_info`),n=t?String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)):``;if(/swiftshader|llvmpipe|software/i.test(n))return`low`;let r=matchMedia(`(pointer: coarse)`).matches,i=navigator.deviceMemory??8;return r?/Apple/.test(n)||/Adreno \(TM\) [78]|Mali-G7[1-9]|Immortalis/.test(n)&&i>=6?`medium`:`low`:/Intel|UHD|Iris/i.test(n)?`medium`:`high`}var t4={uniforms:{tDiffuse:{value:null},uExp:{value:1},uTime:{value:0},uFade:{value:0},uFadeCol:{value:new q(`#000`)},uVig:{value:.32},uGrain:{value:.022},uPulse:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`varying vec2 vUv; uniform sampler2D tDiffuse; uniform float uExp, uTime, uFade, uVig, uGrain, uPulse; uniform vec3 uFadeCol;
    vec3 aces(vec3 v){ const mat3 A = mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777); const mat3 B = mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); v = A * v; vec3 a = v * (v + .0245786) - .000090537, b = v * (.983729 * v + .432951) + .238081; return clamp(B * (a / b), 0., 1.); }
    void main(){ vec2 d = vUv - .5; float r = dot(d, d); vec3 c = texture2D(tDiffuse, vUv).rgb; if (uPulse > .001) { vec2 o = d * r * .06 * uPulse; c.r = texture2D(tDiffuse, vUv + o).r; c.b = texture2D(tDiffuse, vUv - o).b; }
      c *= uExp * 1.12; float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(c, c * vec3(.86, .95, 1.16), (1. - smoothstep(0., .3, l)) * .5); c *= 1. - uVig * smoothstep(.1, .62, r) * 1.6;
      c = aces(c * 1.35); l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, 1.1); c = mix(c, uFadeCol, uFade); c = mix(c * 12.92, 1.055 * pow(max(c, vec3(.0001)), vec3(1. / 2.4)) - .055, step(.0031308, c));
      c += (fract(sin(dot(gl_FragCoord.xy + uTime * 61., vec2(12.9898, 78.233))) * 43758.5453) - .5) * uGrain; gl_FragColor = vec4(c, 1.); }`},n4=class{renderer;scene=new bi;camera=new Tm(62,1,.08,900);q;composer;bloom;finish;scale=1;slow=0;fast=0;constructor(e,t){this.renderer=new o2({canvas:e,antialias:!1,powerPreference:`high-performance`}),this.q={...E2[t===`auto`?e4(this.renderer.getContext()):t]},this.renderer.toneMapping=0,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.composer=new h2(this.renderer,new sr(4,4,{type:g,samples:this.q.msaa})),this.composer.addPass(new g2(this.scene,this.camera)),this.bloom=new v2(new H(256,256),.42,.75,1),this.composer.addPass(this.bloom),this.finish=new f2(t4),this.composer.addPass(this.finish),addEventListener(`resize`,()=>this.resize()),this.resize()}get u(){return this.finish.uniforms}resize(){let e=innerWidth,t=innerHeight,n=e/t;this.camera.aspect=n,this.camera.fov=n<.8?80:n<1.2?70:62,this.camera.updateProjectionMatrix();let r=Math.min(devicePixelRatio,this.q.ratio)*this.scale;this.renderer.setPixelRatio(r),this.renderer.setSize(e,t),this.composer.setPixelRatio(r),this.composer.setSize(e,t)}adapt(e){e>.2||(e>1/38?(this.slow+=e,this.fast=0):e<1/55&&(this.fast+=e,this.slow=Math.max(0,this.slow-e*2)),this.slow>2&&this.scale>.6?(this.scale=Math.max(.6,this.scale-.12),this.slow=0,this.resize()):this.fast>12&&this.scale<1&&(this.scale=Math.min(1,this.scale+.08),this.fast=0,this.resize()))}fadeTo=0;fadeK=3;fade(e,t=.8,n=`#000`){return this.fadeTo=e,this.fadeK=3/t,this.u.uFadeCol.value.set(n),new Promise(e=>setTimeout(e,t*1e3))}render(e,t){let n=this.u;n.uFade.value=Math.abs(n.uFade.value-this.fadeTo)<.004?this.fadeTo:Q(n.uFade.value,this.fadeTo,this.fadeK,e),n.uTime.value=t%97,n.uExp.value=this.renderer.toneMappingExposure,n.uPulse.value=Q(n.uPulse.value,0,1.4,e),this.composer.render(e)}},r4=class{knob;moveX=0;moveY=0;lookX=0;lookY=0;tap=null;act=!1;enabled=!0;touch=matchMedia(`(pointer: coarse)`).matches;hover=null;dragging=!1;sensitivity=1;invert=!1;keys=new Set;ptr=new Map;stick={x:0,y:0};constructor(e,t){this.knob=t,addEventListener(`keydown`,e=>{e.repeat||e.target?.closest?.(`input,textarea,select`)||(this.keys.add(e.code),this.enabled&&(e.code===`KeyE`||e.code===`Enter`||e.code===`Space`)&&!e.target?.closest?.(`button`)&&(this.act=!0,e.preventDefault()))}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>{this.keys.clear(),this.ptr.clear(),this.stick.x=this.stick.y=0,this.showKnob(null)}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,t=>{e.setPointerCapture(t.pointerId),this.touch=t.pointerType===`touch`,document.body.classList.toggle(`touch`,this.touch);let n=this.touch&&t.clientX<innerWidth*.42&&t.clientY>innerHeight*.4&&![...this.ptr.values()].some(e=>e.stick);this.ptr.set(t.pointerId,{x:t.clientX,y:t.clientY,sx:t.clientX,sy:t.clientY,t:t.timeStamp,stick:n,moved:!1})}),e.addEventListener(`pointermove`,e=>{this.hover={x:e.clientX,y:e.clientY};let t=this.ptr.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,Math.hypot(t.x-t.sx,t.y-t.sy)>9&&(t.moved=!0),this.enabled){if(t.stick){if(t.moved){let e=t.x-t.sx,n=t.y-t.sy,r=Math.hypot(e,n),i=Math.min(1,r/52)/(r||1);this.stick.x=e*i,this.stick.y=-n*i,this.showKnob(t)}}else if(t.moved){this.dragging=!0;let e=(this.touch?.0052:.0036)*this.sensitivity;this.lookX+=n*e,this.lookY+=r*e*(this.invert?-1:1)}}});let n=e=>{let t=this.ptr.get(e.pointerId);t&&(this.ptr.delete(e.pointerId),t.stick&&(this.stick.x=this.stick.y=0,this.showKnob(null)),e.type===`pointerup`&&!t.moved&&e.timeStamp-t.t<450&&(this.tap={x:e.clientX,y:e.clientY}),[...this.ptr.values()].some(e=>!e.stick)||(this.dragging=!1))};e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n)}showKnob(e){this.knob.classList.toggle(`on`,!!e),e&&(this.knob.style.left=e.sx+`px`,this.knob.style.top=e.sy+`px`,this.knob.firstElementChild.style.transform=`translate(${this.stick.x*34}px, ${-this.stick.y*34}px)`)}sample(e){let t=this.keys,n=(...e)=>+!!e.some(e=>t.has(e));this.moveX=n(`KeyD`)-n(`KeyA`)+this.stick.x,this.moveY=n(`KeyW`,`ArrowUp`)-n(`KeyS`,`ArrowDown`)+this.stick.y;let r=Math.hypot(this.moveX,this.moveY);r>1&&(this.moveX/=r,this.moveY/=r),this.enabled&&(this.lookX-=(n(`ArrowLeft`)-n(`ArrowRight`))*e*-2.1*-1),this.enabled||(this.moveX=this.moveY=0)}get running(){return this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`)}clear(){this.lookX=this.lookY=0,this.tap=null,this.act=!1}},i4=class{cam;walk;pos=new U;yaw=0;pitch=0;speed=0;vx=0;vz=0;phase=0;yawV=0;pitchV=0;goal=null;calm=!1;frozen=!1;onStep;eye=1.62;override=null;constructor(e,t){this.cam=e,this.walk=t}place(e,t,n){this.pos.set(e,this.walk.height(e,t)??0,t),this.yaw=n,this.pitch=0,this.vx=this.vz=this.yawV=this.pitchV=0,this.goal=null}get forward(){return new U(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch))}lookToward(e,t,n){let r=e.x-this.pos.x,i=e.y-this.pos.y-this.eye,a=e.z-this.pos.z,o=Math.atan2(-r,-a)-this.yaw;o=Math.atan2(Math.sin(o),Math.cos(o)),this.yaw+=o*(1-Math.exp(-t*n)),this.pitch=Q(this.pitch,Math.atan2(i,Math.hypot(r,a)),t,n)}update(e,t){this.frozen||(this.yawV=Q(this.yawV,0,22,e)-t.lookX*.55,this.pitchV=Q(this.pitchV,0,22,e)-t.lookY*.55,this.yaw+=this.yawV*Math.min(1,e*40),this.pitch=Math.max(-1.35,Math.min(1.4,this.pitch+this.pitchV*Math.min(1,e*40))));let n=this.frozen?0:t.moveX,r=this.frozen?0:t.moveY,i=Math.sin(this.yaw),a=Math.cos(this.yaw),o=n*a-r*i,s=-n*i-r*a;if((n||r||this.frozen)&&(this.goal=null),this.goal){let t=this.goal,n=t.x-this.pos.x,r=t.z-this.pos.z,i=Math.hypot(n,r);if(t.t+=e,i<.35||t.t>14)this.goal=null;else{let e=Math.min(1,i/.9)/i;o=n*e,s=r*e,t.t>.7&&this.speed<.25&&(this.goal=null)}}let c=t.running?6.4:3.9;this.vx=Q(this.vx,o*c,9,e),this.vz=Q(this.vz,s*c,9,e);let l=this.pos.x,u=this.pos.z;if(Math.hypot(this.vx,this.vz)>.02){if(this.override){let t=this.override(l,u,this.vx*e,this.vz*e);this.speed=Math.hypot(this.vx,this.vz),this.pos.set(t.x,t.y,t.z)}else{let t=this.walk.move(l,u,this.vx*e,this.vz*e);this.pos.x=t.x,this.pos.z=t.z,this.speed=Q(this.speed,Math.hypot(t.x-l,t.z-u)/Math.max(e,.001),12,e)}}else this.speed=Q(this.speed,0,12,e);if(!this.override){let t=this.walk.height(this.pos.x,this.pos.z);t!==null&&(this.pos.y=Q(this.pos.y,t,14,e))}let d=Math.floor(this.phase/Math.PI);this.phase+=this.speed*e*2.05,Math.floor(this.phase/Math.PI)!==d&&this.speed>.6&&this.onStep?.();let f=this.calm?0:Math.min(1,this.speed/3.5);this.cam.position.set(this.pos.x+Math.cos(this.phase)*.014*f*a,this.pos.y+this.eye-Math.abs(Math.sin(this.phase))*.032*f,this.pos.z-Math.cos(this.phase)*.014*f*i),this.cam.rotation.set(this.pitch,this.yaw,0,`YXZ`)}},a4=`eib.settings`,o4=()=>({volume:.8,text:1,pace:1,look:1,invert:!1,calm:matchMedia(`(prefers-reduced-motion: reduce)`).matches,tier:`auto`});function s4(){let e=o4();try{let t=JSON.parse(localStorage.getItem(a4)??`{}`);for(let n of Object.keys(e))typeof t[n]==typeof e[n]&&(e[n]=t[n])}catch{}return e}function c4(e){try{localStorage.setItem(a4,JSON.stringify(e))}catch{}}var l4=[`arrival`,`house`,`garden`,`observatory`,`archive`,`unseen`,`elsewhere`],u4={arrival:{name:`The Arrival`,chord:[55,60,64],color:`#ffc27a`},house:{name:`The Curiosity House`,chord:[55,59,64],color:`#ff9a5c`},garden:{name:`The Sound Garden`,chord:[55,59,62],color:`#7fe3d4`},observatory:{name:`The Observatory`,chord:[53,59,62],color:`#8fb8ff`},archive:{name:`The Archive of Little Things`,chord:[53,57,62],color:`#5fd0e6`},unseen:{name:`The Unseen Garden`,chord:[53,57,60],color:`#ff9fd0`},elsewhere:{name:`The Somewhere Else`,chord:[52,57,60],color:`#a6e88a`}},d4=[[0,4,7],[4,7,11],[2,7,11],[2,5,11],[2,5,9],[0,5,9],[0,4,9]];function f4(e){let t=[...new Set(e.map(e=>(e%12+12)%12))].sort((e,t)=>e-t);return t.length===3?d4.findIndex(e=>e.every((e,n)=>e===t[n])):-1}var p4=e=>440*2**((e-69)/12),m4=class{c=null;out;wet;dry;voices=[];air;drops;next=0;beat=0;r=S2(11);ring=0;depth=0;inside=0;place=-1;vol=.8;quiet=1;heard=[];get running(){return!!this.c&&this.c.state===`running`}start(){if(this.c){this.c.resume();return}let e;try{e=new AudioContext({latencyHint:`interactive`})}catch{return}this.c=e;let t=e.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=3;let n=e.createDynamicsCompressor(),r=e.createGain();n.threshold.value=-5,n.knee.value=2,n.ratio.value=20,n.attack.value=.001,n.release.value=.15,r.gain.value=.78,t.connect(n),n.connect(r),r.connect(e.destination),this.out=e.createGain(),this.out.gain.value=0,this.out.gain.linearRampToValueAtTime(this.vol,e.currentTime+3),this.out.connect(t),this.dry=e.createGain(),this.dry.connect(this.out),this.wet=e.createGain(),this.wet.gain.value=.55;let i=e.createConvolver(),a=e.sampleRate*3.4,o=e.createBuffer(2,a,e.sampleRate);for(let e=0;e<2;e++){let t=o.getChannelData(e),n=0;for(let e=0;e<a;e++){let r=e/a;n+=(Math.random()*2-1-n)*(.7-r*.55),t[e]=n*(1-r)**2.6}}i.buffer=o,this.wet.connect(i),i.connect(this.out),u4.arrival.chord.forEach((t,n)=>{let r=e.createGain();r.gain.value=.034;let i=e.createBiquadFilter();i.type=`lowpass`,i.frequency.value=780;let a=[0,1,2].map(r=>{let a=e.createOscillator();return a.type=r===1?`sine`:`triangle`,a.frequency.value=p4(t)*(r===1?.5:1),a.detune.value=[-5,0,6][r]+n,a.connect(i),a.start(),a}),o=e.createOscillator(),s=e.createGain();o.frequency.value=.07+n*.031,s.gain.value=.012,o.connect(s).connect(r.gain),o.start(),i.connect(r),r.connect(this.dry),r.connect(this.wet),this.voices.push({o:a,g:r})});let s=e.createBuffer(1,e.sampleRate*4,e.sampleRate),c=s.getChannelData(0),l=0;for(let e=0;e<c.length;e++)l=l*.985+(Math.random()*2-1)*.12,c[e]=l;for(let e=0;e<4e3;e++)c[e]=c[e]*(e/4e3)+c[c.length-4e3+e]*(1-e/4e3);let u=(t,n,r)=>{let i=e.createBufferSource();i.buffer=s,i.loop=!0;let a=e.createBiquadFilter();a.type=n,a.frequency.value=t,a.Q.value=r;let o=e.createGain();return o.gain.value=0,i.connect(a).connect(o).connect(this.dry),i.start(),{g:o,f:a}};this.air=u(420,`lowpass`,.4),this.drops=u(1500,`bandpass`,.7).g,this.next=e.currentTime+.4}suspend(e){this.c&&(e?this.c.suspend():this.c.resume())}volume(e){if(this.vol=e,!this.c)return;let t=this.out.gain,n=this.c.currentTime,r=t.value;t.cancelScheduledValues(n),t.setValueAtTime(r,n),t.setTargetAtTime(e,n,e?.5:.04)}hush(e){this.quiet=e}where(e,t,n,r,i){this.ring=e,this.inside=t,this.depth=n;let a=this.c;if(!a)return;let o=a.currentTime,s=Math.round(e)%7;s!==this.place&&(this.place=s,u4[l4[s]].chord.forEach((e,t)=>this.voices[t].o.forEach((t,n)=>t.frequency.setTargetAtTime(p4(e)*(n===1?.5:1),o,.55)))),this.voices.forEach(e=>e.g.gain.setTargetAtTime((.03+n*.0022)*this.quiet*(1-t*.35),o,.6)),this.air.g.gain.setTargetAtTime(.14*(1-t*.5),o,.8),this.air.f.frequency.setTargetAtTime(280+220*Math.sin(o*.17)+r*60,o,.7),this.drops.gain.setTargetAtTime(i*.05,o,.8),this.compose(o)}compose(e){for(this.next<e-.5&&(this.next=e+.05);this.next<e+.25;){let e=this.next,t=this.beat++,n=u4[l4[Math.round(this.ring)%7]].chord,r=this.depth,i=this.r,a=this.quiet;if(this.next+=.45454545454545453*(t%2?.94:1.06),a<.05)continue;let o=a*.9;if(this.inside>.6){if(t%2==0){let n=Math.floor(t/2)%7,r=[60,64,67,71,74,77,81][n];this.pluck(r,.1*o,e),n===0&&this.pluck(36,.13*o,e,3)}}else{if(t%16==0&&this.pluck(n[0]-12-(n[0]>54?12:0),.1*o,e,3.2),i()<.16+(t%4==0?.3:0)&&this.pluck(n[i()*3|0]+12,(.045+i()*.03)*o,e),r>=2&&t%2==0&&this.pluck(n[[0,1,2,1][t/2%4]],.035*o,e,1.4),r>=3&&t%8===[3,5,6][Math.floor(t/8)%3]&&this.bell(n[(t>>3)%3]+24,.02*o,e),r>=4&&t%32<14&&[0,3,4,8,11,12].includes(t%16)){let r=[0,2,4,5,7,9,11],a=n.map(e=>e+12)[(Math.floor(t/4)+1)%3]+(t%4==0?0:i()>.5?2:-1);for(;!r.includes((a%12+12)%12);)a++;this.pluck(a,.06*o,e,2.2)}r>=6&&t%32==0&&n.forEach((t,n)=>this.bell(t+12,.014*o,e+n*.11))}}}pluck(e,t=.12,n,r=2){let i=this.c;if(!i)return;let a=n??i.currentTime,o=p4(e),s=i.createGain(),c=i.createBiquadFilter();c.type=`lowpass`,c.frequency.setValueAtTime(Math.min(9e3,o*7),a),c.frequency.exponentialRampToValueAtTime(Math.max(300,o*1.6),a+r*.6),s.gain.setValueAtTime(0,a),s.gain.linearRampToValueAtTime(t,a+.006),s.gain.exponentialRampToValueAtTime(t*.32,a+.28),s.gain.exponentialRampToValueAtTime(1e-4,a+r);for(let[e,t]of[[1,1],[2.003,.36],[3.01,.16],[4.03,.07]]){let n=i.createOscillator(),s=i.createGain();n.frequency.value=o*e,s.gain.value=t,n.connect(s).connect(c),n.start(a),n.stop(a+r+.05)}c.connect(s),s.connect(this.dry),s.connect(this.wet),this.heard.push({t:a,m:e}),this.heard.length>200&&this.heard.shift()}bell(e,t=.06,n,r=3.6){let i=this.c;if(!i)return;let a=n??i.currentTime,o=p4(e),s=i.createGain();s.gain.setValueAtTime(0,a),s.gain.linearRampToValueAtTime(t,a+.004),s.gain.exponentialRampToValueAtTime(1e-4,a+r);let c=i.createOscillator(),l=i.createOscillator(),u=i.createGain();c.frequency.value=o,l.frequency.value=o*3.5,u.gain.setValueAtTime(o*1.4,a),u.gain.exponentialRampToValueAtTime(o*.05,a+.7),l.connect(u).connect(c.frequency),c.connect(s),s.connect(this.dry),s.connect(this.wet),c.start(a),l.start(a),c.stop(a+r),l.stop(a+r)}noise(e,t,n,r,i=`bandpass`,a=1){let o=this.c;if(!o)return;let s=o.currentTime,c=Math.ceil(o.sampleRate*r),l=o.createBuffer(1,c,o.sampleRate),u=l.getChannelData(0);for(let e=0;e<c;e++)u[e]=Math.random()*2-1;let d=o.createBufferSource();d.buffer=l;let f=o.createBiquadFilter();f.type=i,f.Q.value=a,f.frequency.setValueAtTime(e,s),f.frequency.exponentialRampToValueAtTime(t,s+r);let p=o.createGain();p.gain.setValueAtTime(0,s),p.gain.linearRampToValueAtTime(n,s+r*.12),p.gain.exponentialRampToValueAtTime(1e-4,s+r),d.connect(f).connect(p),p.connect(this.dry),p.connect(this.wet),d.start(s)}get now(){return this.c?.currentTime??0}kick(e,t=.4){let n=this.c;if(!n)return;let r=n.createOscillator(),i=n.createGain();r.frequency.setValueAtTime(150,e),r.frequency.exponentialRampToValueAtTime(44,e+.11),i.gain.setValueAtTime(t,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.32),r.connect(i).connect(this.dry),r.start(e),r.stop(e+.34)}hat(e,t=.05,n=!1){let r=this.c;if(!r)return;let i=Math.ceil(r.sampleRate*.2);if(!this.hiss){this.hiss=r.createBuffer(1,i,r.sampleRate);let e=this.hiss.getChannelData(0);for(let t=0;t<i;t++)e[t]=Math.random()*2-1}let a=r.createBufferSource(),o=r.createBiquadFilter(),s=r.createGain();a.buffer=this.hiss,o.type=`highpass`,o.frequency.value=7600,s.gain.setValueAtTime(t,e),s.gain.exponentialRampToValueAtTime(1e-4,e+(n?.17:.045)),a.connect(o).connect(s).connect(this.dry),a.start(e)}hiss=null;bass(e,t,n,r=.15){let i=this.c;if(!i)return;let a=i.createOscillator(),o=i.createBiquadFilter(),s=i.createGain();a.type=`sawtooth`,a.frequency.value=p4(e),o.type=`lowpass`,o.Q.value=5,o.frequency.setValueAtTime(900,t),o.frequency.exponentialRampToValueAtTime(170,t+n),s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(r,t+.01),s.gain.setValueAtTime(r,t+n*.7),s.gain.linearRampToValueAtTime(0,t+n),a.connect(o).connect(s).connect(this.dry),a.start(t),a.stop(t+n+.02)}organ(e,t,n,r=.05){let i=this.c;if(!i)return;let a=i.createGain(),o=i.createBiquadFilter();o.type=`lowpass`,o.frequency.value=2100,a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(r,t+.03),a.gain.setValueAtTime(r,t+n),a.gain.exponentialRampToValueAtTime(1e-4,t+n+.5),o.connect(a),a.connect(this.dry),a.connect(this.wet);for(let r of e)for(let[e,a]of[[1,1],[2,.5],[4,.22]]){let s=i.createOscillator(),c=i.createGain();s.type=e===1?`triangle`:`square`,s.frequency.value=p4(r)*e,s.detune.value=e*3-6,c.gain.value=e===1?a:a*.25,s.connect(c).connect(o),s.start(t),s.stop(t+n+.6)}}tick(){this.noise(3200,1500,.035,.03)}boom(e){this.noise(520,90,.11,.9,`lowpass`,.6),this.bell([72,76,79,84,81][e%5],.035,this.now+.05,3)}cricket(){let e=this.now;for(let t=0;t<6;t++)this.chirrup(4300,e+t*.055,.03,.007)}frog(){let e=this.now;for(let t=0;t<2;t++)this.bass(38+t*2,e+t*.2,.15,.035)}chirrup(e,t,n,r){let i=this.c;if(!i)return;let a=i.createOscillator(),o=i.createGain();a.frequency.value=e,o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(r,t+n*.3),o.gain.linearRampToValueAtTime(0,t+n),a.connect(o),o.connect(this.dry),o.connect(this.wet),a.start(t),a.stop(t+n+.01)}async voice(e,t){let n=this.c,r;if(!n)return null;try{r=await n.decodeAudioData(Uint8Array.from(atob(e),e=>e.charCodeAt(0)).buffer)}catch{return null}let i=n.createBufferSource(),a=n.createAnalyser(),o=n.createGain(),s=n.createGain(),c=new Float32Array(1024);return a.fftSize=1024,i.buffer=r,o.gain.value=.95,s.gain.value=.22,i.connect(o),o.connect(a),o.connect(this.out),o.connect(s).connect(this.wet),i.onended=t,i.start(),{seconds:r.duration,level:()=>{a.getFloatTimeDomainData(c);let e=0;for(let t of c)e+=t*t;return Math.min(1,Math.sqrt(e/c.length)*5)},stop:()=>{o.gain.setTargetAtTime(0,n.currentTime,.15),i.stop(n.currentTime+.6)}}}here(){return u4[l4[Math.round(this.ring)%7]].chord}step(e){let t={stone:[900,260,.05,.08],wood:[420,140,.09,.09],grass:[2600,900,.022,.13],water:[1300,420,.05,.22]}[e];this.noise(t[0]*(.85+Math.random()*.3),t[1],t[2],t[3])}notice(){this.bell(this.here()[2]+12,.022,void 0,2)}turn(){this.noise(700,240,.09,.45,`bandpass`,5)}click(){this.noise(2400,900,.09,.05),this.pluck(this.here()[0]+12,.05,void 0,.6)}no(){let e=this.here();this.pluck(e[1],.05,void 0,.7)}right(){let e=this.here(),t=this.c?.currentTime??0;e.forEach((e,n)=>this.pluck(e+12,.09,t+n*.09))}bubble(){let e=this.here(),t=this.c?.currentTime??0;[0,1,2,0].forEach((n,r)=>this.bell(e[n]+(r===3?24:12),.05,t+r*.13))}bloom(){this.noise(300,3400,.05,3.5,`bandpass`,1.5)}understood(){let e=this.here(),t=this.c?.currentTime??0;this.pluck(e[0]-12,.2,t,4.5),e.forEach((e,n)=>{this.pluck(e,.12,t+.05+n*.05,4),this.bell(e+12,.05,t+.3+n*.22,5)}),this.noise(500,5e3,.035,4)}},h4=(t,n,r=4)=>{let i=new Tl(t);return i.wrapS=i.wrapT=e,i.anisotropy=r,n&&(i.colorSpace=dt),i};function g4(e,t,n,r){let i=e*e,a=new Float32Array(i),o={r:0,g:0,b:0,h:0,k:.8},s=()=>{let t=document.createElement(`canvas`);t.width=t.height=e;let n=t.getContext(`2d`);return{c:t,g:n,d:n.createImageData(e,e)}},c=s(),l=s(),u=s();for(let t=0,n=0;t<e;t++)for(let i=0;i<e;i++,n++){r(i/e,t/e,o),a[n]=o.h;let s=n*4;c.d.data[s]=y2(o.r)*255,c.d.data[s+1]=y2(o.g)*255,c.d.data[s+2]=y2(o.b)*255,c.d.data[s+3]=255,u.d.data[s]=u.d.data[s+1]=u.d.data[s+2]=y2(o.k)*255,u.d.data[s+3]=255}let d=n*e/64;for(let t=0,n=0;t<e;t++)for(let r=0;r<e;r++,n++){let i=a[t*e+(r-1+e)%e],o=a[t*e+(r+1)%e],s=a[(t-1+e)%e*e+r],c=a[(t+1)%e*e+r],u=(i-o)*d,f=(c-s)*d,p=1/Math.hypot(u,f,1),m=n*4;l.d.data[m]=(u*p*.5+.5)*255,l.d.data[m+1]=(f*p*.5+.5)*255,l.d.data[m+2]=(p*.5+.5)*255,l.d.data[m+3]=255}for(let e of[c,l,u])e.g.putImageData(e.d,0,0);return{map:h4(c.c,!0),normalMap:h4(l.c,!1),roughnessMap:h4(u.c,!1),metres:t}}var _4=(e,t,n=1,r=1,i=1)=>{e.r=t*n,e.g=t*r,e.b=t*i};function v4(e,t,n,r){let i=e*n,a=t*n,o=Math.floor(i),s=Math.floor(a),c=9,l=9,u=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let d=((o+t)%n+n)%n,f=((s+e)%n+n)%n,p=o+t+.15+.7*C2(d,f,r),m=s+e+.15+.7*C2(d,f,r+7),h=Math.hypot(p-i,m-a);h<c?(l=c,c=h,u=d*31+f):h<l&&(l=h)}return[c,l,u]}var y4={planks:e=>g4(e,2,1.2,(e,t,n)=>{let r=Math.floor(t*8),i=t*8-r,a=(e+C2(r,3))%1,o=a<.5?0:1,s=C2(r,o,9),c=T2(e,t,3,r*5+o,5,64),l=T2(e,t,8,77,3,128),u=Math.min(x2(0,.045,i),x2(1,.955,i),x2(0,.006,Math.abs(a-o*.5)));_4(n,b2(.2,.52+s*.22+(c-.5)*.3+(l-.5)*.16,u),1,.86,.7),n.h=u*.5+c*.18+l*.06,n.k=.62-u*.18+c*.2}),stone:e=>g4(e,2.4,2.2,(e,t,n)=>{let r=Math.floor(t*5),i=t*5-r,a=(e*3+r%2*.5)%3,o=Math.floor(a),s=a-o,c=(T2(e,t,8,4)-.5)*.06,l=Math.min(x2(.01,.06,i+c),x2(.99,.94,i+c),x2(.005,.035,s+c),x2(.995,.965,s+c)),u=T2(e,t,18,9,4),d=C2(r,o,2),f=T2(e,t,3,12,3);_4(n,b2(.4,.58+d*.14+(u-.5)*.3+(f-.5)*.25,l),1,.97,.91),n.h=l*.6+u*.22,n.k=.92-u*.15}),paving:e=>g4(e,3.2,2,(e,t,n)=>{let r=(T2(e,t,6,3)-.5)*.05,[i,a,o]=v4(e+r,t-r,6,5),s=x2(.02,.1,a-i),c=T2(e,t,20,1,4);_4(n,b2(.36,.55+C2(o,1)*.2+(c-.5)*.3,s),1,.96,.88),n.h=s*.5+c*.16,n.k=b2(.95,.68+c*.2,s)}),rock:e=>g4(e,6,5,(e,t,n)=>{let r=T2(e,t,4,2,6),i=T2(e,t,2,8,4,14),[a,o]=v4(e,t,7,3),s=x2(0,.12,o-a),c=r*.6+i*.5+s*.12;_4(n,.25+c*.45,1,.95,.88),n.h=c,n.k=.95}),ground:e=>g4(e,4,2.6,(e,t,n)=>{let r=T2(e,t,5,21,5),i=T2(e,t,40,5,3);_4(n,.32+r*.3+(i-.5)*.42,.95,1,.72),n.h=i*.7+r*.4,n.k=.97}),bark:e=>g4(e,1.6,4,(e,t,n)=>{let r=x2(.32,.62,T2(e+T2(e,t,4,6,3)*.22,t,14,3,4,3)),i=T2(e,t,30,8,3,12);_4(n,.3+r*.28+(i-.5)*.18,1,.9,.78),n.h=r*.8+i*.2,n.k=.95}),metal:e=>g4(e,1.4,.7,(e,t,n)=>{let r=T2(e,t,5,14,5),i=T2(e,t,3,2,3,90),a=x2(.5,.72,r);_4(n,.84-a*.12+(i-.5)*.1),n.h=i*.2-a*.1,n.k=.28+a*.2+(i-.5)*.14}),plaster:e=>g4(e,2.5,.9,(e,t,n)=>{let r=T2(e,t,6,33,5),i=T2(e,t,50,2,2);_4(n,.74+(r-.5)*.26+(i-.5)*.07),n.h=r*.6+i*.16,n.k=.93}),damask:e=>g4(e,1.1,.5,(e,t,n)=>{let r=(n,r)=>{let i=Math.abs((e-n+1.5)%1-.5),a=(t-r+1.5)%1-.5,o=Math.hypot(i,a*.72),s=Math.atan2(a,i);return Math.max(x2(.03,0,Math.abs(o-.17-.07*Math.cos(s*4)-.035*Math.cos(s*9))),x2(.075,.05,o+.02*Math.cos(s*6)))},i=Math.max(r(.5,.25),r(0,.75)),a=T2(e,t,40,4,2,90);_4(n,.42+i*.26+(a-.5)*.09),n.h=i*.35+a*.1,n.k=.92-i*.42}),marble:e=>g4(e,2,.8,(e,t,n)=>{let r=Math.floor(e*2),i=Math.floor(t*2),a=e*2-r,o=t*2-i,s=Math.min(x2(0,.012,a),x2(1,.988,a),x2(0,.012,o),x2(1,.988,o)),c=T2(e,t,4,6+(r+i)%2*9,5),l=x2(.05,0,Math.abs(c-.5)),u=(r+i)%2;_4(n,b2(.3,(u?.5:.84)-l*(u?-.12:.24)+(c-.5)*.14,s),1,.98,.95),n.h=s*.25,n.k=.46+(1-s)*.3+l*.1}),fabric:e=>g4(e,1.6,.8,(t,n,r)=>{let i=e=>Math.abs(t*e%1-.5)+Math.abs(n*e%1-.5),a=i(4),o=i(8),s=(C2(Math.floor(t*e/2),Math.floor(n*e/2),3)-.5)*.12,c=x2(.02,0,Math.abs(a-.3))+x2(.03,0,Math.abs(o-.18))*.7;_4(r,.38+s+c*.42,1,.82+c*.12,.72),r.h=c*.15+s,r.k=1}),smoothed:e=>g4(Math.min(e,128),2,.3,(e,t,n)=>{let r=T2(e,t,8,3,3);_4(n,.9+(r-.5)*.12),n.h=r*.3,n.k=.6+(r-.5)*.2})},b4=new Map,x4=512,S4=e=>{x4=e};function C4(e){let t=b4.get(e);return t||b4.set(e,t=y4[e](x4)),t}var w4=Object.keys(y4),T4=null;function E4(){if(T4)return T4;let t=new Uint8Array(262144);for(let e=0,n=0;e<256;e++)for(let r=0;r<256;r++,n+=4){let i=r/256,a=e/256;t[n]=T2(i,a,4,1,6)*255,t[n+1]=T2(i,a,8,40,5)*255,t[n+2]=T2(i,a,16,90,4)*255,t[n+3]=T2(i,a,5,140,5)*255}return T4=new hc(t,256,256),T4.wrapS=T4.wrapT=e,T4.magFilter=o,T4.minFilter=c,T4.generateMipmaps=!0,T4.needsUpdate=!0,T4}var e3={uTime:{value:0},uWind:{value:1},uSunDir:{value:new U(0,1,0)},uSunCol:{value:new q(1,1,1)}},t3=class{reach;uR={value:-1};uO={value:new U};uGlow={value:new q(`#ffce8a`)};objects=[];constructor(e,t=30,n=`#ffce8a`){this.reach=t,this.uO.value.copy(e),this.uGlow.value.set(n)}set(e){this.uR.value=e>=1?1e4:e*this.reach;let t=e>.001;for(let e of this.objects)e.visible=t}};function n3(e,t){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,e3);let n=`varying vec3 vW;
`;e.vertexShader=n+`uniform float uTime, uWind;
`+e.vertexShader,t.sway&&(e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      { vec3 ip = vec3(0.);
      #ifdef USE_INSTANCING
        ip = instanceMatrix[3].xyz;
      #endif
      float ph = ip.x * .7 + ip.z * .9 + ip.y * .4; float a = ${t.sway.toFixed(3)} * uWind * uv.y;
      transformed.x += a * (sin(uTime * 1.1 + ph) + .5 * sin(uTime * 2.7 + ph * 2.3)); transformed.z += a * cos(uTime * .9 + ph * 1.3); }`)),e.vertexShader=e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
      { vec4 w4 = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
        w4 = instanceMatrix * w4;
      #endif
      vW = (modelMatrix * w4).xyz; }`);let r=n+`uniform vec3 uSunDir, uSunCol;
`,i=``,a=``;t.layer&&(e.uniforms.uR=t.layer.uR,e.uniforms.uO=t.layer.uO,e.uniforms.uGlow=t.layer.uGlow,r+=`uniform float uR; uniform vec3 uO, uGlow;
        float h3(vec3 q){ return fract(sin(dot(q, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
        float n3(vec3 q){ vec3 i = floor(q), f = fract(q); f = f*f*(3.-2.*f);
          return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
`,i=`float edge = uR - distance(vW, uO) - n3(vW * 3.) * 1.6; if (edge < 0.) discard;
`,a=`totalEmissiveRadiance += uGlow * 3. * (1. - smoothstep(0., .7, edge));
`),t.soft&&(e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,`normal = normalize(vNormal);`),a+=`totalEmissiveRadiance += diffuseColor.rgb * uSunCol * .55 * pow(max(0., dot(normalize(vW - cameraPosition), uSunDir)), 3.);
`),e.fragmentShader=r+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,i+`#include <clipping_planes_fragment>`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+a),t.fresnel&&(e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`diffuseColor.a = mix(diffuseColor.a, .75, pow(1. - abs(dot(normalize(vViewPosition), normal)), 4.));
#include <opaque_fragment>`))},e.customProgramCacheKey=()=>`eib${+!!t.layer}|${t.sway??0}|${+!!t.soft}|${+!!t.fresnel}`,e}var r3=e=>![`iron`,`brass`,`glass`,`glow`,`dark`,`gold`,`crystal`].includes(e),i3=new Map;function a3(e){let t={vertexColors:!0};if(r3(e)){let n=C4(e);return new gp({...t,map:n.map,normalMap:n.normalMap,roughnessMap:n.roughnessMap,roughness:1,metalness:0})}let n=e=>{let n=C4(`metal`);return new gp({...t,map:n.map,normalMap:n.normalMap,roughnessMap:n.roughnessMap,...e})};switch(e){case`iron`:return n({metalness:.75,roughness:1.15});case`brass`:return n({metalness:1,roughness:.75});case`gold`:return n({metalness:1,roughness:.5});case`glass`:return new gp({...t,color:3817284,transparent:!0,opacity:.12,roughness:.14,metalness:.1,depthWrite:!1,side:2,envMapIntensity:1.6});case`crystal`:return new gp({...t,color:6715272,transparent:!0,opacity:.26,roughness:.03,metalness:.2,depthWrite:!1,envMapIntensity:2.2});case`glow`:return new gp({...t,color:0,emissive:0xffffff,roughness:1});default:return new gp({...t,roughness:.9})}}function o3(e,t,n){if(n3(t,{layer:n,fresnel:e===`glass`||e===`crystal`}),e===`glow`){let e=t.onBeforeCompile;t.onBeforeCompile=(n,r)=>{e.call(t,n,r),n.fragmentShader=n.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
 totalEmissiveRadiance *= vColor.rgb;`)};let n=t.customProgramCacheKey();t.customProgramCacheKey=()=>n+`glow`}return t}function s3(e,t){if(!t){let t=i3.get(e);return t||i3.set(e,t=o3(e,a3(e))),t}return o3(e,a3(e),t)}var c3=e=>r3(e)?C4(e).metres:1.4,l3={arrival:{top:`#2f5f9e`,mid:`#e8a06a`,low:`#ffcf8a`,sun:`#ffb469`,power:5.2,dir:[-34,15],amb:`#a9b4d8`,ambP:.75,fog:.0042,stars:.05,cloud:`#ffd9a8`,shade:`#8f6f92`,env:.75,exposure:1},house:{top:`#141b45`,mid:`#5b4384`,low:`#e07a55`,sun:`#ff9468`,power:1.5,dir:[-58,9],amb:`#7d7ab8`,ambP:.55,fog:.005,stars:.4,cloud:`#c98a94`,shade:`#2f2a58`,env:.45,exposure:1.1},garden:{top:`#041022`,mid:`#0d3b4c`,low:`#1d6b6c`,sun:`#9fdcff`,power:1.5,dir:[20,48],amb:`#4f97a8`,ambP:.62,fog:.013,stars:.9,cloud:`#2f7480`,shade:`#0b2432`,env:.5,exposure:1.15},observatory:{top:`#02030f`,mid:`#0c1440`,low:`#27306e`,sun:`#a9c2ff`,power:1.3,dir:[70,55],amb:`#5a68b0`,ambP:.5,fog:.004,stars:1.3,cloud:`#39437e`,shade:`#0a0e2c`,env:.5,exposure:1.15},archive:{top:`#0a1c3a`,mid:`#27577e`,low:`#7fb3bd`,sun:`#c4e6ff`,power:2.2,dir:[28,58],amb:`#6fa2c4`,ambP:.6,fog:.0085,stars:.3,cloud:`#86b2c2`,shade:`#24405e`,env:.6,exposure:1.1},unseen:{top:`#3f7fd0`,mid:`#a9cbea`,low:`#ffe3cf`,sun:`#fff0cf`,power:4.6,dir:[42,40],amb:`#c0cdf0`,ambP:.95,fog:.0042,stars:0,cloud:`#ffffff`,shade:`#a3a9d6`,env:.85,exposure:.92},elsewhere:{top:`#17303c`,mid:`#4d7f74`,low:`#c2d79a`,sun:`#e9ffd0`,power:2.2,dir:[-80,26],amb:`#86b3a4`,ambP:.7,fog:.008,stars:.35,cloud:`#aecbaa`,shade:`#33564f`,env:.65,exposure:1.05},between:{top:`#1a2350`,mid:`#8b82a6`,low:`#f0cda6`,sun:`#ffe0b4`,power:3,dir:[180,24],amb:`#b3b2d4`,ambP:.9,fog:.007,stars:.9,cloud:`#e9cdb8`,shade:`#77709a`,env:.8,exposure:1.02}},u3={top:`#050a26`,mid:`#1c2a63`,low:`#5a5f9e`,sun:`#cddcff`,power:1.7,dir:[6,34],amb:`#7f8cc8`,ambP:.62,fog:.006,stars:1.5,cloud:`#5d6aa8`,shade:`#161c46`,env:.5,exposure:1.18},d3=[`top`,`mid`,`low`,`sun`,`amb`,`cloud`,`shade`],f3=[`power`,`ambP`,`fog`,`stars`,`env`,`exposure`],p3=Object.fromEntries(Object.entries({...l3,night:u3}).map(([e,t],n)=>{let r=(e===`between`||e===`night`?0:n/7*Math.PI*2)+t.dir[0]*Math.PI/180,i=t.dir[1]*Math.PI/180;return[e,{...t,...Object.fromEntries(d3.map(e=>[e,new q(t[e])])),dir:new U(-Math.sin(r)*Math.cos(i),Math.sin(i),-Math.cos(r)*Math.cos(i))}]})),m3=`
  float fb(vec2 p){ return texture2D(uNoise, p).r * .6 + texture2D(uNoise, p * 2.3 + .37).g * .28 + texture2D(uNoise, p * 5.1).b * .12; }`,h3=class{renderer;scene;dome;sea;sun=new rh(0xffffff,3);hemi=new pm(0xffffff,5588019,1);now;fog=new yi(0,.004);mist=null;u;envs=new Map;pm;envScene=new bi;shown=``;constructor(e,t,n){this.renderer=e,this.scene=t;let r=p3.arrival;this.now={...r,dir:r.dir.clone()};for(let e of d3)this.now[e]=r[e].clone();let i=this.u={uTop:{value:this.now.top},uMid:{value:this.now.mid},uLow:{value:this.now.low},uSun:{value:this.now.sun},uDir:{value:this.now.dir},uStars:{value:0},uCloud:{value:this.now.cloud},uShade:{value:this.now.shade},uNoise:{value:E4()},uTime:e3.uTime,uPow:{value:1}};this.dome=new Y(new rp(420,32,24),new mp({uniforms:i,side:1,depthWrite:!1,fog:!1,vertexShader:`varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 vD; uniform vec3 uTop, uMid, uLow, uSun, uDir, uCloud, uShade; uniform float uStars, uTime, uPow; uniform sampler2D uNoise; ${m3}
        float h(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
        float stars(vec3 d, float n, float th){ vec3 p = d * n, i = floor(p), f = fract(p) - .5; float r = h(i); if (r < th) return 0.; vec3 o = (vec3(h(i + 1.), h(i + 2.), h(i + 3.)) - .5) * .5; float tw = .65 + .35 * sin(uTime * (1. + r * 40. - 36.) + r * 400.); return smoothstep(.17, 0., length(f - o)) * tw * (r - th) / (1. - th); }
        void main(){ vec3 d = normalize(vD); float y = d.y;
          vec3 c = mix(uLow, uMid, smoothstep(-.02, .2, y)); c = mix(c, uTop, smoothstep(.1, .62, y));
          float s = max(0., dot(d, uDir)); 
          float band = exp(-pow(dot(d, normalize(vec3(.55, .5, -.62))) * 3.2, 2.)); vec2 mv = d.xz / (1.3 + abs(d.y)); float neb = fb(mv * .9) * band;
          if (uStars > .01) { vec3 st = vec3(stars(d, 95., .955) * 1.6 + stars(d, 190., .93 - neb * .16) * .8); st *= mix(vec3(1.), vec3(.75, .85, 1.3), h(floor(d * 95.) + 9.)); c += (st + vec3(.34, .24, .55) * pow(neb, 2.2) * 1.5) * uStars * smoothstep(-.02, .25, y); }
          c += uSun * (pow(s, 6.) * .16 + pow(s, 48.) * .4 + pow(s, 900.) * 5. * min(1., uPow)) * min(1., uPow * .6);
          if (y > .01) { vec2 p = d.xz / (y + .16) * .055 + uTime * .0006; float k = fb(p), k2 = fb(p + uDir.xz * .012); float a = smoothstep(.5, .72, k) * smoothstep(.01, .18, y) * (1. - smoothstep(.55, 1., y) * .6); vec3 cc = mix(uShade, uCloud, clamp(.55 + (k - k2) * 7. , 0., 1.)); cc += uSun * pow(s, 10.) * .5 * min(1., uPow * .4); c = mix(c, cc, a * .82); }
          gl_FragColor = vec4(c, 1.); }`})),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,this.sea=new Y(new iu(410,48).rotateX(-Math.PI/2),new mp({uniforms:i,transparent:!0,depthWrite:!1,vertexShader:`varying vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec3 vP; uniform vec3 uTop, uMid, uLow, uSun, uDir, uCloud, uShade; uniform float uTime; uniform sampler2D uNoise; ${m3}
        void main(){ vec2 p = vP.xz * .0042 + vec2(uTime * .0009, uTime * .0004); vec2 w = vec2(fb(p * .6), fb(p * .6 + .5)) * .22; float a = fb(p + w), b = fb(p + w + normalize(uDir.xz + .001) * .014);
          float lit = clamp(.5 + (a - b) * 6.5 + (a - .5) * 1.1, 0., 1.); vec3 c = mix(uShade, uCloud, lit); vec3 v = normalize(vP - cameraPosition); float s = max(0., dot(v, normalize(vec3(uDir.x, -.12, uDir.z)))); c += uSun * pow(s, 8.) * .55 * lit;
          float dist = length(vP - cameraPosition); c = mix(c, uLow, smoothstep(60., 330., dist)); float al = mix(smoothstep(.25, .5, a), 1., smoothstep(30., 120., dist));
          gl_FragColor = vec4(c, al * .97); }`})),this.sea.position.y=-15,this.sea.renderOrder=-9,this.pm=new n_(e),this.sun.castShadow=n>0,this.sun.shadow.mapSize.set(n||512,n||512);let a=this.sun.shadow.camera;a.left=a.bottom=-27,a.right=a.top=27,a.near=1,a.far=130,this.sun.shadow.bias=-.0012,this.sun.shadow.normalBias=.11,this.sun.shadow.radius=3,t.add(this.dome,this.sea,this.sun,this.sun.target,this.hemi),t.fog=this.fog}setTo(e,t,n){let r=this.now;for(let i of d3)r[i].lerpColors(e[i],t[i],n);for(let i of f3)r[i]=e[i]+(t[i]-e[i])*n;r.dir.lerpVectors(e.dir,t.dir,n).normalize(),r.dir.y<.1&&(r.dir.y=.1,r.dir.normalize()),this.u.uStars.value=r.stars,this.u.uPow.value=r.power/4}envFor(e){let t=this.envs.get(e);if(t)return t;this.setTo(p3[e],p3[e],0);let n=this.dome.parent;this.envScene.add(this.dome);let r=this.sea.position.y;this.sea.position.y=-40,this.envScene.add(this.sea);let i=this.dome.position.clone();return this.dome.position.set(0,0,0),t=this.pm.fromScene(this.envScene,.02,.5,500).texture,this.dome.position.copy(i),this.sea.position.y=r,n.add(this.dome,this.sea),this.envs.set(e,t),t}prepare(){for(let e of[...l4,`between`])this.envFor(e)}update(e,t,n,r=0){let i=Math.floor(t),a=t-i,o=Math.min(1,Math.max(0,(a-.26)/.48)),s=o*o*(3-2*o),c=l4[(i%7+7)%7],l=l4[((i+1)%7+7)%7];this.setTo(p3[c],p3[l],s);let u=(e,t)=>{if(t<=0)return;let n={...this.now,dir:this.now.dir.clone()};for(let e of d3)n[e]=this.now[e].clone();this.setTo(n,p3[e],t)};u(`between`,n),u(`night`,r);let d=this.now,f=n>.5?`between`:s>.5?l:c;f!==this.shown&&(this.scene.environment=this.envs.get(f)??this.envFor(f),this.shown=f),this.scene.environmentIntensity=d.env,this.sun.color.copy(d.sun),this.sun.intensity=d.power,this.hemi.color.copy(d.amb),this.hemi.groundColor.copy(d.shade).lerp(d.low,.35),this.hemi.intensity=d.ambP,this.fog.color.copy(d.low).lerp(d.mid,.45),this.fog.density=d.fog,this.mist&&(this.fog.color.copy(this.mist.color),this.fog.density=this.mist.density),this.dome.position.copy(e),this.sea.position.x=e.x,this.sea.position.z=e.z;let p=54/this.sun.shadow.mapSize.x;this.sun.target.position.set(Math.round(e.x/p)*p,0,Math.round(e.z/p)*p),this.sun.position.copy(this.sun.target.position).addScaledVector(d.dir,60),e3.uSunDir.value.copy(d.dir),e3.uSunCol.value.copy(d.sun).multiplyScalar(Math.min(1.6,d.power/3)),this.renderer.toneMappingExposure=d.exposure}},g3={house:{id:`house`,name:`A house with one window lit`,from:`arrival`,opens:`arrival.lantern`,line:`It weighs almost nothing. In one window, someone has left a light on.`},tune:{id:`tune`,name:`A tune with a note missing`,from:`house`,opens:`garden.piano`,line:`It plays, stops where a note should be, waits politely, and carries on.`},lights:{id:`lights`,name:`Three lights that hum`,from:`garden`,opens:`observatory.lamp`,line:`They keep the same distance from each other, however you turn them.`},key:{id:`key`,name:`A key drawn in stars`,from:`observatory`,opens:`archive.cabinet`,line:`It is only a key from here. From anywhere else it is seven unrelated stars.`},seed:{id:`seed`,name:`A seed that was kept`,from:`archive`,opens:`unseen.bed`,line:`Folded in paper, folded again. Somebody meant to come back for this.`},picture:{id:`picture`,name:`A picture of someone walking`,from:`unseen`,opens:`elsewhere.frame`,line:`A path, some trees, a small figure seen from behind. You know that coat.`}},_3=[`expected`,`listening`,`onething`,`standing`,`kept`,`away`,`here`,`between`],v3={expected:{id:`expected`,place:`arrival`,title:`You were expected`,lines:[`Nobody leaves one light on by accident.`,`This place didn’t wake up when you arrived. It was already waiting.`]},listening:{id:`listening`,place:`house`,gives:`tune`,title:`The house was listening`,lines:[`You didn’t find the way through. You made two versions of a room agree, and the way was there.`,`That speck of light in the model, keeping pace with you. It has been there since you walked in.`]},onething:{id:`onething`,place:`garden`,gives:`lights`,title:`One thing at a time`,lines:[`Seven chords, and not once did you have to start again.`,`One note moved. The other two held the door.`]},standing:{id:`standing`,place:`observatory`,gives:`key`,title:`Where you were standing`,lines:[`None of these lights are anywhere near each other.`,`They made a picture because of where you stood. Someone else would have seen a mess.`]},kept:{id:`kept`,place:`archive`,gives:`seed`,title:`Kept`,lines:[`Five little things, and the same small leaf scratched into every one.`,`Somebody has been in all these rooms before you. Not to hide things. To check that the lights worked.`]},away:{id:`away`,place:`unseen`,gives:`picture`,title:`What grows when no one is watching`,lines:[`They were never shy. Nobody had looked away for long enough.`,`Some of the best things about a person happen while they think no one has noticed.`]},here:{id:`here`,place:`elsewhere`,title:`There was no elsewhere`,lines:[`Every one of these rooms was the same room.`,`What changed was how closely you were paying attention.`]},between:{id:`between`,place:`between`,title:`The place between everything`,lines:[`Seven notes. You have been walking along them, one at a time, the whole way round.`,`It was never seven places. It was one thing, seen from seven sides.`]}},y3={mirrors:[`m1`,`m2`],room:[`fire`,`clock`,`painting`],chords:[`0`,`1`,`2`,`3`,`4`,`5`,`6`],alignments:[`house`,`willow`,`key`],marks:[`can`,`spool`,`fork`,`cloth`,`tag`],shy:[`0`,`1`,`2`,`3`,`4`],rooms:[`0`,`1`,`2`,`3`],notes:[`0`,`1`,`2`,`3`,`4`,`5`,`6`]},b3=[{when:`expected`,need:`goal:mirrors`,lines:[`There is a coin of sunlight on the floor of the glasshouse, and it looks lost.`,`The brass mirrors still turn. Light goes where it’s sent.`,`Turn the first mirror until its beam meets the second, then turn the second until the light lands on the trunk.`]},{when:`expected`,lines:[`You are holding something with a house in it.`,`By the gate to the right of the glasshouse, a lantern has a house-shaped space where its flame should be.`,`Tap the bubble to hold it, then tap the lantern at the gate.`]},{when:`listening`,lines:[`The model in the glass case is very accurate. The room isn’t.`,`Three things differ: the hearth, the clock, and the picture over the drawers.`,`Tap the hearth, the clock and the picture in the real room until each one matches the model.`]},{when:`onething`,need:`bubble:tune`,lines:[`The piano in the clearing has been waiting for a note.`,`You carried a tune out of the house.`,`Hold the tune, and tap the piano.`]},{when:`onething`,lines:[`Three stones are singing. Seven flowers are listening.`,`Take one note away and put another in its place. When three belong together, a flower opens.`,`Swap one stone at a time, usually for the one beside it. Going round, each chord is a single step from the last.`]},{when:`standing`,need:`bubble:lights`,lines:[`It’s very dark in here for a room about light.`,`The lamp in the middle of the floor is empty. You are carrying three.`,`Hold the three lights, and tap the lamp.`]},{when:`standing`,lines:[`The glass is scattered. Perhaps only from here.`,`The stone floor is worn in three places. Someone stood there a long time.`,`Stand on a worn patch and turn slowly until the glints fall into line.`]},{when:`kept`,need:`bubble:key`,lines:[`The cabinet has seven tiny holes where a keyhole should be.`,`You have seen seven points arranged like that.`,`Hold the key drawn in stars, and tap the cabinet.`]},{when:`kept`,lines:[`They’re ordinary little things. Pick one up.`,`Turn each one all the way round. The mark is never on the side facing you.`,`Drag to turn an object until a small leaf shows, and let it rest there.`]},{when:`away`,need:`bubble:seed`,lines:[`One bed has been dug and left empty.`,`You’ve been carrying what goes there.`,`Hold the seed, and tap the bare bed.`]},{when:`away`,lines:[`The big buds close when you stare.`,`Go close, then look at something else. Keep them at the edge of your eye.`,`Stand near a bud with your back to it for a few moments. You’ll hear it open.`]},{when:`here`,need:`goal:rooms`,lines:[`Every doorway looks the same. So does nearly everything else.`,`Look down. The reflection isn’t quite the same as the room.`,`One lamp in the floor’s reflection is gold. Walk through the doorway above it, four times.`]},{when:`here`,lines:[`There is a frame with nothing in it.`,`You are carrying a picture.`,`Hold the picture, and tap the frame.`]},{when:`between`,lines:[`There is a way into the middle now, from everywhere.`,`Every place has an inner side. A path starts there.`,`Walk to the willow. Touch each of the seven lights in its branches.`]}],x3=[`unseen`,`noticed`,`curious`,`investigated`,`understood`],S3=()=>({v:1,things:{},bubbles:[],spent:[],understood:[],steps:{},told:[],dials:{},at:null,hints:{}}),C3=class{m;held=null;subs=new Set;constructor(e=S3()){this.m=e}on(e){return this.subs.add(e),()=>this.subs.delete(e)}emit(e){for(let t of this.subs)t(e)}stage(e){return this.m.things[e]??`unseen`}advance(e,t){return x3.indexOf(t)<=x3.indexOf(this.stage(e))?!1:(this.m.things[e]=t,this.emit({type:`stage`,id:e,stage:t}),!0)}has(e){return this.m.understood.includes(e)}get depth(){return this.m.understood.length}give(e){return this.m.bubbles.includes(e)||this.m.spent.includes(e)?!1:(this.m.bubbles.push(e),this.emit({type:`bubble`,id:e}),!0)}hold(e){return this.held=e&&this.m.bubbles.includes(e)?e:null,this.held}offer(e){let t=this.held;return t?g3[t].opens===e?(this.m.bubbles=this.m.bubbles.filter(e=>e!==t),this.m.spent.push(t),this.held=null,this.advance(e,`investigated`),this.emit({type:`connect`,bubble:t,thing:e}),`joined`):`no`:`empty`}joined(e){return this.m.spent.includes(e)}step(e,t){let n=this.m.steps[e]??=[];return n.includes(t)||!y3[e].includes(t)?!1:(n.push(t),this.emit({type:`step`,goal:e,step:t,done:this.done(e)}),!0)}unstep(e,t){let n=this.m.steps[e];n&&(this.m.steps[e]=n.filter(e=>e!==t))}stepped(e,t){return this.m.steps[e]?.includes(t)??!1}count(e){return this.m.steps[e]?.length??0}done(e){return this.count(e)===y3[e].length}understand(e){if(this.has(e))return!1;this.m.understood.push(e),this.emit({type:`understood`,id:e});let t=v3[e].gives;return t&&this.give(t),!0}tell(e){return!this.m.told.includes(e)&&(this.m.told.push(e),!0)}settle(){let e=[[this.joined(`house`),`expected`],[this.done(`room`),`listening`],[this.done(`chords`),`onething`],[this.done(`alignments`),`standing`],[this.done(`marks`),`kept`],[this.done(`shy`),`away`],[this.joined(`picture`),`here`],[this.done(`notes`),`between`]];for(let[t,n]of e)t&&this.understand(n)}hint(){let e=_3.find(e=>!this.has(e));if(!e)return`Nothing is asking for you now. Go wherever you like.`;let t=b3.find(t=>t.when===e&&(!t.need||!this.met(t.need)));if(!t)return``;let n=e+(t.need??``),r=this.m.hints[n]??0;return this.m.hints[n]=Math.min(2,r+1),t.lines[r]}met(e){let[t,n]=e.split(`:`);return t===`goal`?this.done(n):this.joined(n)}};function w3(e){if(!e)return null;try{let t=JSON.parse(e);if(t?.v!==1||typeof t.things!=`object`||!Array.isArray(t.bubbles)||!Array.isArray(t.understood))return null;let n={...S3(),...t};return n.bubbles=n.bubbles.filter(e=>e in g3),n.understood=n.understood.filter(e=>e in v3),n.at&&![n.at.x,n.at.z,n.at.yaw].every(Number.isFinite)&&(n.at=null),n}catch{return null}}var T3=class{r;live=[];constructor(e){this.r=e}add(e,t){let n=t.when(this.r);this.live.push({...t,t:+!!n,started:n,near:e}),t.apply(+!!n)}update(e){for(let t of this.live){let n=+!!t.when(this.r);if(t.t===n||!t.near())continue;n&&!t.started&&(t.started=!0,t.onset?.());let r=e/(t.seconds??3);t.t=n?Math.min(1,t.t+r):Math.max(0,t.t-r),!n&&t.t===0&&(t.started=!1),t.apply(t.t*t.t*(3-2*t.t))}}get pending(){return this.live.filter(e=>e.when(this.r)&&e.t<1).length}},E3=(e,t,n)=>{let r=t-e.x,i=n-e.z,a=Math.cos(e.ry),o=Math.sin(e.ry);return{x:r*a-i*o,z:r*o+i*a}},e6=(e,t,n)=>{let r=Math.cos(e.ry),i=Math.sin(e.ry);return{x:e.x+t*r+n*i,z:e.z-t*i+n*r}},t6=class{regions=[];blocks=[];region(e,t,n){this.regions.push({f:e,test:t,on:n})}disc(e,t,n,r,i=0,a){this.region(e,(e,a)=>Math.hypot(e-t,a-n)<r?i:null,a)}strip(e,t,n,r=0,i){let a=t.x-e.x,o=t.z-e.z,s=Math.hypot(a,o),c=a/s,l=o/s;this.region({x:0,z:0,ry:0},(t,i)=>{let a=t-e.x,o=i-e.z,u=a*c+o*l,d=Math.abs(a*l-o*c);return u>=-.4&&u<=s+.4&&d<n/2?Math.sin(Math.max(0,Math.min(1,u/s))*Math.PI)*r:null},i)}circle(e,t,n,r,i){this.blocks.push({f:e,on:i,reach:Math.hypot(t,n)+r+1,hit:(e,i,a)=>Math.hypot(e-t,i-n)<r+a})}box(e,t,n,r,i,a,o=0){let s=Math.cos(o),c=Math.sin(o);this.blocks.push({f:e,on:a,reach:Math.hypot(t,n)+r+i+1,hit:(e,a,o)=>{let l=e-t,u=a-n,d=l*s-u*c,f=l*c+u*s;return Math.abs(d)<r/2+o&&Math.abs(f)<i/2+o}})}wall(e,t,n,r){this.blocks.push({f:e,reach:t+2,hit:(e,i,a)=>Math.abs(Math.hypot(e,i)-t)>.25+a?!1:!n.some(t=>{let n=Math.sin(t)*e+Math.cos(t)*i,o=Math.abs(Math.cos(t)*e-Math.sin(t)*i);return n>0&&o<r-a*.5})})}height(e,t){let n=null;for(let r of this.regions){if(r.on&&!r.on())continue;let i=E3(r.f,e,t),a=r.test(i.x,i.z);a!==null&&(n===null||a>n)&&(n=a)}return n}free(e,t,n=.3){if(this.height(e,t)===null)return!1;for(let r of this.blocks){if(r.on&&!r.on())continue;let i=E3(r.f,e,t);if(Math.hypot(i.x,i.z)<r.reach&&r.hit(i.x,i.z,n))return!1}return!0}move(e,t,n,r){let i=Math.max(1,Math.ceil(Math.hypot(n,r)/.12));n/=i,r/=i;for(let a=0;a<i;a++){if(this.free(e+n,t+r)){e+=n,t+=r;continue}let i=!1,a=Math.hypot(n,r);for(let a of[.35,-.35,.75,-.75,1.15,-1.15]){let o=Math.cos(a),s=Math.sin(a),c=n*o-r*s,l=n*s+r*o;if(this.free(e+c*o,t+l*o)){e+=c*o,t+=l*o,i=!0;break}}if(!i||!a)break}return{x:e,z:t}}},n6=class{lamps=[];slots=[];constructor(e,t){for(let n=0;n<t;n++){let t=new eh(0xffffff,0,10,1.7);e.add(t),this.slots.push({light:t,lamp:null})}}add(e,t,n,r,i){let a={p:e,c:new q(t),power:n,dist:r,level:i,seed:this.lamps.length*2.3};return this.lamps.push(a),a}update(e,t,n){let r=this.lamps.map(t=>({l:t,v:t.level()*t.power/(4+t.p.distanceToSquared(e))})).filter(e=>e.v>.004).sort((e,t)=>t.v-e.v).slice(0,this.slots.length).map(e=>e.l),i=r.filter(e=>!this.slots.some(t=>t.lamp===e));for(let e of this.slots){let a=e.lamp&&r.includes(e.lamp),o=a?e.lamp.power*e.lamp.level()*(.93+.07*Math.sin(n*7+e.lamp.seed)*Math.sin(n*3.1+e.lamp.seed)):0;e.light.intensity=Q(e.light.intensity,o,a?6:12,t),!a&&e.light.intensity<.05&&(e.lamp=i.shift()??null,e.light.intensity=0,e.lamp&&(e.light.position.copy(e.lamp.p),e.light.color.copy(e.lamp.c),e.light.distance=e.lamp.dist))}}};function r6(e){let t=S2(e.seed??5),n=new Float32Array(e.n*3),r=new Float32Array(e.n);for(let i=0;i<e.n;i++){if(e.ring){let r=t()*6.283,a=e.ring[0]+t()*(e.ring[1]-e.ring[0]);n[i*3]=Math.cos(r)*a,n[i*3+2]=Math.sin(r)*a}else n[i*3]=(t()-.5)*e.box[0],n[i*3+2]=(t()-.5)*e.box[2];n[i*3+1]=t()*e.box[1],r[i]=t()}let i=new _o;i.setAttribute(`position`,new eo(n,3)),i.setAttribute(`seed`,new eo(r,1));let a={value:1},o=new Sl(i,new mp({transparent:!0,depthWrite:!1,blending:2,uniforms:{uTime:e3.uTime,uC:{value:new q(e.color).multiplyScalar(e.power??1)},uLevel:a},vertexShader:`attribute float seed; uniform float uTime; varying float vA; void main(){ vec3 p = position; float t = uTime * ${(e.drift??.2).toFixed(3)}, q = seed * 6.283; p += vec3(sin(t + q * 7.), sin(t * .7 + q * 3.) * .6, cos(t * .9 + q * 5.)) * .7; p.y = mod(p.y + uTime * ${(e.rise??0).toFixed(3)} * (.5 + seed), ${e.box[1].toFixed(2)}); vec4 v = modelViewMatrix * vec4(p, 1.); float b = ${(e.blink??0).toFixed(2)}; vA = mix(1., pow(max(0., sin(uTime * (.6 + seed) + q * 9.)), 3.), b) * smoothstep(.3, 1.2, -v.z) * smoothstep(46., 26., -v.z); gl_PointSize = min(64., ${e.size.toFixed(3)} * (.5 + seed) * 700. / -v.z); gl_Position = projectionMatrix * v; }`,fragmentShader:`uniform vec3 uC; uniform float uLevel; varying float vA; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = pow(max(0., 1. - d), 2.2) + smoothstep(.22, .0, d); gl_FragColor = vec4(uC * a * vA * uLevel, 1.); }`}));return o.position.set(...e.at),o.frustumCulled=!1,Object.assign(o,{level:a})}function i6(e,t,n){let r=new au(n,t,1,20,1,!0);r.translate(0,.5,0);let i={uC:{value:new q(e)},uA:{value:1},uTime:e3.uTime},a=new Y(r,new mp({uniforms:i,transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`varying vec2 vU; varying vec3 vN, vV; void main(){ vU = uv; vec4 v = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vV = normalize(-v.xyz); gl_Position = projectionMatrix * v; }`,fragmentShader:`varying vec2 vU; varying vec3 vN, vV; uniform vec3 uC; uniform float uA, uTime; void main(){ float e = pow(abs(dot(normalize(vN), normalize(vV))), 1.6); float d = .85 + .15 * sin(vU.x * 40. + uTime * .4) * sin(vU.y * 9. - uTime * .3); gl_FragColor = vec4(uC * e * uA * d * mix(1., .55, vU.y), 1.); }`})),o=new U(0,1,0),s=new U;return Object.assign(a,{aim(e,t){s.subVectors(t,e),a.position.copy(e),a.scale.set(1,s.length(),1),a.quaternion.setFromUnitVectors(o,s.normalize())},u:i})}var a6=null;function o6(e,t,n=1){if(!a6){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.15,`rgba(255,255,255,.55)`),n.addColorStop(.45,`rgba(255,255,255,.13)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),a6=new Tl(e)}let r=new hs(new ts({map:a6,color:new q(e).multiplyScalar(n),blending:2,depthWrite:!1,transparent:!0}));return r.scale.setScalar(t),r}var s6=class{obj=new K;wings=[];glow=o6(`#ffc879`,.9,.55);v=new U;t=0;trail=[];hist=[];flap=0;constructor(e){let t=new ld;t.moveTo(0,.01),t.bezierCurveTo(.03,.1,.12,.15,.17,.12),t.bezierCurveTo(.19,.07,.14,.02,.09,0),t.bezierCurveTo(.13,-.03,.12,-.1,.07,-.11),t.bezierCurveTo(.03,-.1,.01,-.05,0,-.02);let n=new tp(t,8),r=document.createElement(`canvas`);r.width=r.height=128;let i=r.getContext(`2d`);i.fillStyle=`#ffd99a`,i.fillRect(0,0,128,128),i.strokeStyle=`#b5662a`,i.lineWidth=1.6;for(let e=0;e<11;e++)i.beginPath(),i.moveTo(0,62),i.quadraticCurveTo(50,62+(e-5)*9,128,64+(e-5)*24),i.stroke();i.fillStyle=`#8f431c`,i.beginPath(),i.arc(84,24,7,0,7),i.fill(),i.fillStyle=`#fff3d0`,i.beginPath(),i.arc(84,24,3,0,7),i.fill();let a=n.attributes.uv,o=n.attributes.position;for(let e=0;e<a.count;e++)a.setXY(e,o.getX(e)/.19,o.getY(e)/.27+.45);let s=new Tl(r);s.colorSpace=dt;let c=new Ss({map:s,side:2,color:new q(2.1,1.8,1.4),fog:!1});for(let e of[1,-1]){let t=new Y(n,c);t.rotation.x=-Math.PI/2;let r=new K;r.add(t),r.scale.x=e,this.wings.push(r),this.obj.add(r)}let l=new Y(new ru(.009,.07,3,6).rotateX(Math.PI/2),new Ss({color:`#6b3a1c`}));this.obj.add(l,this.glow),e.add(this.obj);for(let t=0;t<9;t++){let n=o6(`#ffb860`,.13*(1-t/11),.45*(1-t/9));this.trail.push(n),e.add(n)}}update(e,t,n,r){this.t+=e;let i=r?.2:1,a=t.clone().add(new U(Math.sin(this.t*1.3)*.16,Math.sin(this.t*2.1)*.1,Math.cos(this.t*1.1)*.16).multiplyScalar(n?.35*i:i)).sub(this.obj.position);a.length()>26&&(this.obj.position.copy(t),this.v.set(0,0,0)),this.v.addScaledVector(a,e*5.5).multiplyScalar(Math.exp(-e*3.1)),this.obj.position.addScaledVector(this.v,e);let o=this.v.length();if(o>.12){let t=Math.atan2(this.v.x,this.v.z)-this.obj.rotation.y;t=Math.atan2(Math.sin(t),Math.cos(t)),this.obj.rotation.y+=t*Math.min(1,e*5)}this.flap+=e*(n?3:15+o*3);let s=n?.75+Math.sin(this.flap)*.28:Math.sin(this.flap)*.95+.15;this.wings[0].rotation.z=Q(this.wings[0].rotation.z,s,40,e),this.wings[1].rotation.z=-this.wings[0].rotation.z,this.hist.unshift(this.obj.position.clone()),this.hist.length>60&&this.hist.pop(),this.trail.forEach((e,t)=>{let n=this.hist[Math.min(this.hist.length-1,(t+1)*5)];e.position.copy(n),e.position.y-=t*.012,e.visible=o>.3})}};function c6(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new _o;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=l6(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=l6(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function l6(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new eo(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var u6=new U;function d6(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;u6.copy(t),u6[r]=0,u6.normalize();let l=.5*o/(o+s),u=1-u6.angleTo(e)/c;return Math.sign(u6[n])===1?u*l:s/(o+s)+l+l*(1-u)}var f6=class e extends nu{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new U,c=new U,l=new U(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new U,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=d6(m,c,`z`,`y`,i,n),f[a+1]=1-d6(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-d6(m,c,`z`,`y`,i,n),f[a+1]=1-d6(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-d6(m,c,`x`,`z`,i,e),f[a+1]=d6(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-d6(m,c,`x`,`z`,i,e),f[a+1]=1-d6(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-d6(m,c,`x`,`y`,i,e),f[a+1]=1-d6(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=d6(m,c,`x`,`y`,i,e),f[a+1]=1-d6(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},p6=new G,m6=new hn,h6=new yr,g6=new U,_6=new U,v6=new q,y6=class{layer;bins=new Map;frame=new G;constructor(e){this.layer=e}within(e,t){let n=this.frame;return this.frame=n.clone().multiply(e),t(),this.frame=n,this}at(e,t,n,r,i,a=1){return this.within(new G().compose(new U(e,t,n),new hn().setFromEuler(new yr(0,r,0)),new U(a,a,a)),i)}add(e,t,n={}){let r=t.index?t.toNonIndexed():t.clone();n.m?p6.copy(n.m):(h6.set(...n.r??[0,0,0]),_6.setScalar(1),typeof n.s==`number`?_6.setScalar(n.s):n.s&&_6.set(...n.s),p6.compose(g6.set(...n.p??[0,0,0]),m6.setFromEuler(h6),_6)),r.applyMatrix4(p6);let i=r.attributes.position,a=r.attributes.normal,o=i.count,s=new Float32Array(o*2),c=1/c3(e);if(n.uv&&r.attributes.uv)s.set(r.attributes.uv.array);else for(let e=0;e<o;e+=3){let t=Math.abs(a.getX(e)+a.getX(e+1)+a.getX(e+2)),n=Math.abs(a.getY(e)+a.getY(e+1)+a.getY(e+2)),r=Math.abs(a.getZ(e)+a.getZ(e+1)+a.getZ(e+2));for(let a=e;a<e+3;a++){let e=i.getX(a)*c,o=i.getY(a)*c,l=i.getZ(a)*c;n>=t&&n>=r?(s[a*2]=e,s[a*2+1]=l):t>=r?(s[a*2]=l,s[a*2+1]=o):(s[a*2]=e,s[a*2+1]=o)}}r.applyMatrix4(this.frame),v6.set(n.c??`#ffffff`).multiplyScalar(n.glow??1);let l=new Float32Array(o*3);for(let e=0;e<o;e++)l[e*3]=v6.r,l[e*3+1]=v6.g,l[e*3+2]=v6.b;let u=new _o;u.setAttribute(`position`,r.attributes.position),u.setAttribute(`normal`,r.attributes.normal),u.setAttribute(`uv`,new eo(s,2)),u.setAttribute(`color`,new eo(l,3));let d=this.bins.get(e);return d||this.bins.set(e,d=[]),d.push(u),this}box(e,t,n,r,i){return this.add(e,new nu(t,n,r),i)}soft(e,t,n,r,i,a=.02){return this.add(e,new f6(t,n,r,1,Math.min(a,t/2.1,n/2.1,r/2.1)),i)}cyl(e,t,n,r,i,a=14,o=!1){return this.add(e,new au(t,n,r,a,1,o),i)}ball(e,t,n,r=14){return this.add(e,new rp(t,r,Math.ceil(r*.7)),n)}ring(e,t,n,r,i=32,a=Math.PI*2){return this.add(e,new ip(t,n,6,i,a),r)}tube(e,t,n,r,i=0,a=6){return this.add(e,new ap(new Su(t.map(e=>new U(...e))),i||t.length*5,n,a),r)}lathe(e,t,n,r=24){return this.add(e,new Tf(t.map(e=>new H(...e)),r),n)}bar(e,t,n,r,i={},a=6){let o=new U().copy(t),s=new U().copy(n).sub(o),c=s.length();return this.add(e,new au(r,r,c,a),{...i,m:new G().compose(o.addScaledVector(s,.5),new hn().setFromUnitVectors(new U(0,1,0),s.normalize()),new U(1,1,1))})}build(e={}){let t=new K;for(let[n,r]of this.bins){let i=new Y(c6(r,!1),s3(n,this.layer)),a=n===`glass`||n===`crystal`||n===`glow`;i.castShadow=!a&&e.shadow!==!1,i.receiveShadow=!a&&e.receive!==!1,(n===`glass`||n===`crystal`)&&(i.renderOrder=5),t.add(i);for(let e of r)e.dispose()}return this.bins.clear(),this.layer&&(this.layer.objects.push(t),t.visible=!1),t}};function b6(){return new mp({transparent:!0,depthWrite:!1,uniforms:{uTime:e3.uTime},vertexShader:`varying vec3 vN, vV, vP; uniform float uTime; void main(){ vec3 p = position; p += normal * .012 * sin(uTime * 2. + position.y * 9. + position.x * 7.); vP = position; vec4 v = modelViewMatrix * vec4(p, 1.); vN = normalize(normalMatrix * normal); vV = normalize(-v.xyz); gl_Position = projectionMatrix * v; }`,fragmentShader:`varying vec3 vN, vV, vP; uniform float uTime; void main(){ float f = 1. - abs(dot(normalize(vN), normalize(vV))); float w = f * 5. + sin(vP.y * 6. + uTime * .5) * .5 + sin(vP.x * 5. - uTime * .3) * .5; vec3 c = .5 + .5 * cos(w + vec3(0., 2.1, 4.2)); float r = pow(f, 2.6); float hi = smoothstep(.955, .985, dot(normalize(vN), normalize(vec3(-.45, .6, .65)))) + .5 * smoothstep(.975, .99, dot(normalize(vN), normalize(vec3(.5, -.55, .65)))); gl_FragColor = vec4(mix(vec3(.75, .9, 1.), c, .55) * (r * 1.3 + .04) + hi * 1.4, r * .85 + hi + .05); }`})}function x6(e){let t=new y6,n=new K;if(e===`house`){t.box(`plaster`,.5,.42,.4,{p:[0,.02,0],c:`#c9b089`}),t.cyl(`planks`,.03,.42,.3,{p:[0,.38,0],r:[0,Math.PI/4,0],c:`#47586b`},4),t.box(`stone`,.07,.25,.07,{p:[.14,.45,.05],c:`#8a5b48`});for(let[e,n]of[[-.13,.1],[.13,.1],[.13,-.08]])t.box(`smoothed`,.08,.1,.02,{p:[e,n,.2],c:`#1c2238`});t.box(`glow`,.085,.105,.025,{p:[-.13,-.08,.2],c:`#ffb45e`,glow:4})}if(e===`tune`){t.soft(`planks`,.44,.2,.3,{p:[0,-.1,0],c:`#7b4a2c`},.02),t.soft(`planks`,.44,.05,.3,{p:[0,.16,-.18],r:[-1.1,0,0],c:`#7b4a2c`},.02),t.cyl(`brass`,.06,.06,.32,{p:[0,.02,0],r:[0,0,Math.PI/2],c:`#e8c078`},14);for(let e=0;e<9;e++)e!==5&&t.box(`brass`,.022,.012,.12,{p:[-.13+e*.033,.03,.09],c:`#ffe2a8`});t.cyl(`brass`,.012,.012,.12,{p:[.28,.02,0],r:[0,0,Math.PI/2],c:`#e8c078`},6)}if(e===`lights`)for(let[e,r]of[[0,.22],[-.2,-.13],[.2,-.13]]){t.ball(`glow`,.035,{p:[e,r,0],c:`#b8ffe9`,glow:4},8);let i=o6(`#7fe3d4`,.36,.7);i.position.set(e,r,0),n.add(i)}if(e===`key`){let e=S6.map(([e,t,n])=>new U(e*.3,t*.3,n*.3));for(let n of e)t.ball(`glow`,.018,{p:n.toArray(),c:`#dfe9ff`,glow:4},6);for(let[n,r]of C6)t.bar(`glow`,e[n],e[r],.004,{c:`#8fb8ff`,glow:1.2},4)}if(e===`seed`&&(t.lathe(`bark`,[[0,-.2],[.1,-.12],[.14,0],[.09,.14],[0,.24]],{c:`#c98d57`},14),t.box(`smoothed`,.5,.012,.42,{p:[0,-.2,0],r:[.1,.3,.05],c:`#efe2c4`})),e===`picture`){n.add(new Y(new Ef(.5,.4),new Ss({map:T6()})));for(let[e,n,r,i]of[[0,.22,.58,.05],[0,-.22,.58,.05],[-.27,0,.05,.48],[.27,0,.05,.48]])t.soft(`gold`,r,i,.05,{p:[e,n,0],c:`#d9aa5a`})}return n.add(t.build({shadow:!1})),n}var S6=[[-.95,.35,0],[-.6,.8,0],[-.1,.65,0],[-.1,.1,0],[-.6,-.05,0],[.55,-.45,0],[.95,-.8,0]],C6=[[0,1],[1,2],[2,3],[3,4],[4,0],[3,5],[5,6]],w6=null;function T6(){if(w6)return w6;let e=document.createElement(`canvas`);e.width=640,e.height=512;let t=e.getContext(`2d`),n=7,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;t.fillStyle=`#e8b48a`,t.fillRect(0,0,640,512),t.lineCap=`round`;let i=(e,n,i,a,o,s)=>{t.strokeStyle=s,t.lineWidth=a,t.beginPath(),t.moveTo(e,n),t.quadraticCurveTo(e+Math.cos(o)*i*.5+(r()-.5)*6,n+Math.sin(o)*i*.5+(r()-.5)*6,e+Math.cos(o)*i,n+Math.sin(o)*i),t.stroke()},a=e=>e[r()*e.length|0];for(let e=0;e<1500;e++){let e=r()*640,t=r()*270,n=t/270;i(e,t,34,7,Math.atan2(t-210,e-350)+1.57,a(n<.4?[`#5f7fb8`,`#7c92c4`,`#8e8fc2`,`#c59bb4`]:[`#f0c08c`,`#f6d6a0`,`#e9a57f`,`#d998a0`]))}for(let e=0;e<1300;e++)i(r()*640,250+r()*262,22,6,-1.2+r()*.8,a([`#3f6b54`,`#5b8a5a`,`#86a35a`,`#2f5350`,`#b98a9c`,`#a7b86a`]));for(let e=0;e<700;e++){let e=r(),t=256+e*256,n=12+e*150;i(350-Math.sin(e*2.4)*60+(r()-.5)*n,t,18+e*18,5+e*5,.05,a([`#f1d3a3`,`#e6bd8d`,`#d9a88a`,`#fbe6bd`,`#b792a4`]))}for(let e=0;e<13;e++){let t=e%2?1:-1,n=(e+1)/13,o=350+t*(50+n*260+r()*20),s=265+n*130,c=90+n*190;for(let e=0;e<12;e++)i(o+(r()-.5)*7*n,s-e*c/14,c/12,3+n*8,-1.57,a([`#4a3540`,`#5d4038`,`#33304a`]));for(let e=0;e<90;e++){let e=r()*6.28,t=Math.sqrt(r())*(22+n*70);i(o+Math.cos(e)*t,s-c+Math.sin(e)*t*.75,12+n*9,4+n*4,r()*6,a([`#ff9fc4`,`#e67fa8`,`#ffc9d8`,`#7fa866`,`#4e8060`,`#f7b38c`]))}}for(let e=0;e<26;e++)i(322+(r()-.5)*13,318+r()*34,14,5,1.5,a([`#26365e`,`#31467a`,`#1d2747`]));i(319,348,24,5,1.62,`#221c2e`),i(327,348,24,5,1.45,`#221c2e`),t.fillStyle=`#5a3524`,t.beginPath(),t.arc(323,309,8,0,7),t.fill();for(let e=0;e<14;e++)i(330+r()*40,372+r()*14,20,4,.2,`rgba(70,50,80,.5)`);return w6=new Tl(e),w6.colorSpace=dt,w6}var E6=class{obj=new K;made=new Map;shown=null;k=0;constructor(e){let t=new Y(new rp(.46,40,28),b6());t.renderOrder=20,this.obj.add(t),this.obj.visible=!1,e.add(this.obj)}update(e,t,n){if(this.k=Q(this.k,n&&n===this.shown?1:0,9,e),n!==this.shown&&this.k<.05&&(this.shown&&(this.made.get(this.shown).visible=!1),this.shown=n,n)){let e=this.made.get(n);e||(e=x6(n),e.scale.setScalar(.62),this.made.set(n,e),this.obj.add(e)),e.visible=!0}this.obj.visible=this.k>.02,this.shown&&(this.made.get(this.shown).rotation.y=this.shown===`picture`||this.shown===`key`?Math.sin(t*.7)*.35:t*.5);let r=this.k*.3;this.obj.scale.setScalar(r);let i=innerWidth<innerHeight;this.obj.position.set(i?.12:.36,-.3-(1-this.k)*.3+Math.sin(t*1.4)*.008,i?-.95:-.85)}},eb=e=>e/l4.length*Math.PI*2,tb=(e,t)=>(Math.atan2(e,t)/(Math.PI*2)+1)%1*l4.length,nb=e=>document.getElementById(e),rb=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),ib=class{s;cap=nb(`cap`);card=nb(`card`);placeEl=nb(`place`);tray=nb(`tray`);queue=[];capT=0;cardBusy=!1;cards=[];mark=nb(`mark`);panel=nb(`panel`);onHold=()=>{};onSettings=()=>{};onFresh=()=>{};onClosed=()=>{};constructor(e){this.s=e,addEventListener(`keydown`,e=>{let t=+e.key;this.chosen&&t>0&&t<=nb(`choose`).children.length&&this.unchoose(t-1),e.code===`Escape`&&!this.panel.hidden&&this.close()})}get talking(){return this.capT>0}get lastLine(){return!this.queue.length}say(e,t=!0){let n=Array.isArray(e)?e:[e];t?(this.queue=[...n],this.capT=0):this.queue.push(...n),this.capT<=0&&this.nextLine()}nextLine(){let e=this.queue.shift();e?(this.cap.innerHTML=`<span>${rb(e)}</span>`,this.cap.classList.add(`on`),this.capT=(1.9+e.length*.058)*this.s.pace):(this.cap.classList.remove(`on`),this.capT=0)}choose(e){this.unchoose();let t=nb(`choose`);return new Promise(n=>{this.chosen=n,t.replaceChildren(...e.map((e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.textContent=e,n.onclick=()=>this.unchoose(t),n})),t.hidden=!1,document.body.classList.add(`choosing`),document.body.style.setProperty(`--choices`,`${t.offsetHeight}px`)})}chosen=null;unchoose(e=-1){let t=this.chosen;this.chosen=null,nb(`choose`).hidden=!0,document.body.classList.remove(`choosing`),t?.(e)}get choosing(){return!!this.chosen}skip(){return this.capT>0&&this.queue.length?(this.nextLine(),!0):!1}update(e){this.capT>0&&(this.capT-=e,this.capT<=0&&(this.choosing&&!this.queue.length?this.capT=.2:this.nextLine()))}place(e){this.placeEl.textContent=e,this.placeEl.classList.add(`on`),clearTimeout(this.pt),this.pt=window.setTimeout(()=>this.placeEl.classList.remove(`on`),3600)}pt=0;understood(e){this.cards.push(e),this.cardBusy||this.play()}async play(){this.cardBusy=!0;let e=e=>new Promise(t=>setTimeout(t,e*1e3*this.s.pace)),t;for(;t=this.cards.shift();){let n=v3[t];this.card.innerHTML=`<h2>${rb(n.title)}</h2>`+n.lines.map(e=>`<p>${rb(e)}</p>`).join(``),this.card.classList.add(`on`),await e(1.3);for(let t of this.card.querySelectorAll(`p`))t.classList.add(`on`),await e(1.6+t.textContent.length*.05);await e(1.2),this.card.classList.remove(`on`),await e(1)}this.cardBusy=!1}bubbles(e,t){this.tray.dataset.k!==e.join()&&(this.tray.dataset.k=e.join(),this.tray.replaceChildren(...e.map(e=>{let t=document.createElement(`button`);t.type=`button`,t.dataset.b=e,t.setAttribute(`aria-label`,g3[e].name),t.title=g3[e].name;let n=document.createElement(`canvas`);n.width=n.height=132,ab(n.getContext(`2d`),e),t.append(n);let r=0;return t.onpointerup=t=>{t.pointerType===`touch`&&(r=t.timeStamp,this.onHold(e))},t.onclick=n=>{(!r||n.timeStamp-r>700)&&this.onHold(e),t.blur()},t})));for(let e of this.tray.children)e.classList.toggle(`on`,e.dataset.b===t),e.setAttribute(`aria-pressed`,String(e.dataset.b===t))}marker(e,t=!1,n=!1,r=``){let i=this.mark;if(i.hidden=!e,e){i.style.transform=`translate(${e.x.toFixed(1)}px,${e.y.toFixed(1)}px)`,i.classList.toggle(`new`,t),i.classList.toggle(`hold`,n);let a=i.lastElementChild;a.textContent!==r&&(a.textContent=r,i.setAttribute(`aria-label`,r))}}open(e,t,n){let r=(e,t)=>{let n=e/7*Math.PI*2;return[220+Math.sin(n)*t,220-Math.cos(n)*t]},i=e.m.understood.filter(e=>e!==`between`).map(e=>{let t=l4.indexOf(v3[e].place),[n,i]=r(t,150),[a,o]=r(t+1,150);return`<path d="M${n} ${i} Q${(n+a)/2+((n+a)/2-220)*.12} ${(i+o)/2+((i+o)/2-220)*.12} ${a} ${o}" stroke="${u4[l4[t]].color}" stroke-width="2.4" fill="none"/><path d="M${n} ${i} L220 220" stroke="${u4[l4[t]].color}" stroke-width="1" opacity=".45"/>`}).join(``),a=t=>t===0||e.has(v3[[`expected`,`listening`,`onething`,`standing`,`kept`,`away`][t-1]].id),[o,s]=r(t,172),c=l4.map((e,t)=>{let[n,i]=r(t,150),[o,s]=r(t,192),c=a(t);return`<circle cx="${n}" cy="${i}" r="${c?9:5}" fill="${c?u4[e].color:`none`}" stroke="${u4[e].color}" opacity="${c?1:.4}"/>`+(c?`<text x="${o}" y="${s+5}" text-anchor="${Math.abs(o-220)<30?`middle`:o>220?`start`:`end`}" fill="#fff3df" font-size="19" dx="${Math.abs(o-220)<30?0:o>220?-24:24}">${u4[e].name.replace(` of Little Things`,``)}</text>`:``)}).join(``),l=this.s;this.panel.innerHTML=`<button class="close" type="button">Back to the world</button><div class="in"><section><h2>Threads</h2><svg class="ring" viewBox="-92 -6 624 452" role="img" aria-label="Map of places and the threads between them">${i}${c}<circle cx="220" cy="220" r="${3+e.depth*2.2}" fill="#fff3df" opacity="${.25+e.depth*.09}"/><circle cx="${o}" cy="${s}" r="3.5" fill="#fff"/></svg></section><section>${e.depth?`<h2>Understood</h2><ul>${e.m.understood.map(e=>`<li><b>${rb(v3[e].title)}</b>${v3[e].lines.map(rb).join(` `)}</li>`).join(``)}</ul>`:`<h2>Nothing yet</h2><p>Things you understand will gather here.</p>`}${n.length?`<h2>Things you don’t know I notice</h2><ul>${n.map(e=>`<li><b>${rb(e.title)}</b>${rb(e.text)}</li>`).join(``)}</ul>`:``}
      <h2>Settings</h2><label>Sound<input type="range" name="volume" min="0" max="1" step=".05" value="${l.volume}"></label><label>Text size<input type="range" name="text" min=".85" max="1.5" step=".05" value="${l.text}"></label><label>Words stay longer<input type="range" name="pace" min=".7" max="2.5" step=".1" value="${l.pace}"></label><label>Looking speed<input type="range" name="look" min=".4" max="2" step=".1" value="${l.look}"></label><label>Invert up and down<input type="checkbox" name="invert" ${l.invert?`checked`:``}></label><label>Reduce motion<input type="checkbox" name="calm" ${l.calm?`checked`:``}></label><label>Detail (takes effect next visit)<select name="tier">${[`auto`,`low`,`medium`,`high`].map(e=>`<option ${e===l.tier?`selected`:``}>${e}</option>`).join(``)}</select></label><p>Move with the left of the screen, W A S D, or by tapping the ground. Drag to look. Tap a thing to look closer. Tap a bubble to hold it, then tap what it belongs to. The speaker, or M, turns the sound on and off.</p><p><button type="button" id="again" style="text-decoration:underline">Forget everything and begin again</button></p></section></div>`,this.panel.hidden=!1;let u=this.panel.querySelector(`.close`);u.onclick=()=>this.close(),u.focus(),this.panel.querySelectorAll(`[name]`).forEach(e=>e.addEventListener(`input`,()=>this.onSettings({[e.name]:e instanceof HTMLInputElement?e.type===`checkbox`?e.checked:+e.value:e.value})));let d=this.panel.querySelector(`#again`),f=!1;d.onclick=()=>{f?this.onFresh():(f=!0,d.textContent=`Everything you’ve found will be forgotten. Tap again to do it.`)}}close(){this.panel.hidden=!0,this.onClosed()}};function ab(e,t){e.translate(66,66),e.lineCap=e.lineJoin=`round`,e.strokeStyle=`#ffe3b8`,e.fillStyle=`#ffc879`,e.lineWidth=5;let n=(...t)=>{e.beginPath();for(let n=0;n<t.length;n+=2)e[n?`lineTo`:`moveTo`](t[n],t[n+1])};if(t===`house`&&(n(-34,-4,0,-40,34,-4),e.stroke(),n(-26,-8,-26,38,26,38,26,-8),e.stroke(),e.fillRect(-7,2,16,18)),t===`tune`){for(let[t,n]of[[-26,22],[24,12]])e.beginPath(),e.ellipse(t,n,11,8,-.3,0,7),e.fill();n(-16,20,-16,-28,34,-38,34,10),e.stroke(),e.setLineDash([3,8]),e.beginPath(),e.ellipse(2,32,10,7,-.3,0,7),e.stroke()}if(t===`lights`)for(let[t,n]of[[0,-28],[-28,20],[28,20]]){let r=e.createRadialGradient(t,n,0,t,n,24);r.addColorStop(0,`#fff`),r.addColorStop(.25,`#aef3e2`),r.addColorStop(1,`transparent`),e.fillStyle=r,e.fillRect(t-24,n-24,48,48)}if(t===`key`){let t=[[-30,-8],[-18,-26],[2,-20],[2,4],[-18,8],[22,24],[36,34]];e.lineWidth=2,e.strokeStyle=`rgba(170,200,255,.75)`,n(...t.slice(0,5).flat(),-30,-8),e.stroke(),n(2,4,22,24,36,34),e.stroke(),e.fillStyle=`#fff`;for(let[n,r]of t)e.beginPath(),e.arc(n,r,5,0,7),e.fill()}t===`seed`&&(e.fillStyle=`#d9a066`,e.rotate(.4),e.beginPath(),e.moveTo(0,-34),e.bezierCurveTo(30,-8,22,32,0,34),e.bezierCurveTo(-22,32,-30,-8,0,-34),e.fill(),e.strokeStyle=`#6d4322`,e.lineWidth=3,n(0,-24,2,24),e.stroke()),t===`picture`&&(e.strokeRect(-34,-28,68,56),e.lineWidth=3,e.strokeStyle=`#ffb6d8`,e.beginPath(),e.moveTo(-10,27),e.quadraticCurveTo(-4,6,10,-6),e.moveTo(14,27),e.quadraticCurveTo(10,8,14,-6),e.stroke(),e.fillStyle=`#fff`,e.beginPath(),e.arc(4,0,4,0,7),e.fill(),e.fillRect(1,3,6,12))}var ob=`eib.memory`,sb=[`They look at each other politely. Nothing to say.`,`Not this. But it was worth asking.`,`It dims a little, then forgives you. Somewhere else.`,`Close, or not close at all. Hard to tell with these.`],cb=class{settings;engine;input;player;walk=new t6;score=new m4;sky;hud;r;perspective;lamps;moth;held;things=[];places=[];pack=null;time=0;ring=0;inside=0;started=!1;grab=null;lean=null;leanK=0;leaned=null;pocket=null;outside=[];floor=()=>`stone`;wet=0;focus=null;dwell=0;dirty=0;lastRing=-1;ray=new xh;hintAt=null;wrong=0;constructor(e,t,n){this.settings=t,this.engine=new n4(e,n),S4(this.engine.q.texture),this.sky=new h3(this.engine.renderer,this.engine.scene,this.engine.q.shadow),this.input=new r4(e,document.getElementById(`knob`)),this.player=new i4(this.engine.camera,this.walk);let r=null;try{r=localStorage.getItem(ob)}catch{}this.r=new C3(w3(r)??S3()),this.perspective=new T3(this.r),this.lamps=new n6(this.engine.scene,this.engine.q.lamps),this.moth=new s6(this.engine.scene),this.hud=new ib(t),this.engine.scene.add(this.engine.camera),this.held=new E6(this.engine.camera),this.apply({}),this.player.onStep=()=>this.score.step(this.floor()),this.r.on(e=>{this.dirty=.4,e.type===`bubble`&&(this.score.bubble(),this.hud.say([`${g3[e.id].name}.`,g3[e.id].line],!1)),e.type===`understood`&&(this.score.understood(),this.hud.understood(e.id),this.engine.u.uPulse.value=+!this.settings.calm)}),this.hud.onHold=e=>{this.r.hold(this.r.held===e?null:e),this.score.click(),this.r.held&&this.hud.say(g3[e].line)},this.hud.onSettings=e=>this.apply(e),this.hud.onFresh=()=>this.forget(),this.hud.onClosed=()=>{this.input.enabled=!0},this.hud.mark.onclick=()=>{this.focus&&this.touch(this.focus,new xs(this.engine.camera.position.clone(),this.player.forward)),this.hud.mark.blur()},document.querySelectorAll(`[data-sound]`).forEach(e=>e.onclick=()=>this.setSound(!this.sound)),addEventListener(`keydown`,e=>{e.code===`KeyM`&&!e.repeat&&!e.target?.closest?.(`input,textarea,select`)&&this.setSound(!this.sound)}),document.getElementById(`ask`).onclick=()=>this.hint(),document.getElementById(`open`).onclick=()=>{this.input.enabled=!1,this.hud.open(this.r,this.ring,this.foundNotes())},document.addEventListener(`visibilitychange`,()=>{this.save(),this.score.suspend(document.hidden)}),addEventListener(`pagehide`,()=>this.save())}sound=!1;setSound(e){this.sound=e,e&&this.settings.volume<.05&&(this.settings.volume=.8),this.apply({});for(let t of document.querySelectorAll(`[data-sound]`))t.setAttribute(`aria-pressed`,String(e)),t.classList.toggle(`on`,e);let t=document.querySelector(`#hush span`);t&&(t.textContent=e?`Sound is on`:`Sound is off`)}apply(e){if(Object.assign(this.settings,e),e.volume&&!this.sound){this.setSound(!0);return}let t=this.settings;document.documentElement.style.setProperty(`--size`,String(t.text)),this.score.volume(this.sound?t.volume:0),this.input.sensitivity=t.look,this.input.invert=t.invert,this.player.calm=t.calm,e3.uWind.value=t.calm?.35:1,c4(t)}save(){if(this.started){this.pocket||(this.r.m.at={x:this.player.pos.x,z:this.player.pos.z,yaw:this.player.yaw});try{localStorage.setItem(ob,JSON.stringify(this.r.m))}catch{}}}forget(){this.started=!1;try{localStorage.removeItem(ob)}catch{}location.reload()}note(e){return this.pack?.observations.find(t=>t.slot===e)??null}tellNote(e){let t=this.note(e);return t?(this.r.tell(`note:`+e),this.dirty=.2,this.score.bubble(),this.hud.say(t.lines),!0):!1}gift(e){return this.pack?.gifts.find(t=>t.gift===e)??null}clock=()=>new Date;chance=()=>Math.random();night=0;foundNotes(){return[...this.foundGifts(),...this.foundSlots()]}foundGifts(){return(this.pack?.gifts??[]).filter(e=>this.r.m.told.includes(`gift:`+e.gift)).map(e=>({title:e.title,text:(e.say.done??[]).join(` `)}))}foundSlots(){return(this.pack?.observations??[]).filter(e=>e.slot!==`between.letter`&&this.r.m.told.includes(`note:`+e.slot)).map(e=>({title:e.title,text:e.lines.join(` `)}))}understand(e){return this.r.understand(e)}give(e){this.r.give(e)}hint(){let e=this.r.hint();if(!e)return;this.hud.say(e),this.dirty=.2;let t=[`expected`,`listening`,`onething`,`standing`,`kept`,`away`,`here`].find(e=>!this.r.has(e)),n=t?l4.indexOf(v3[t].place):-1,r=n>=0?this.places[n].root.position:new U;this.hintAt={p:r,t:7}}lookOf(e){let t=-1;return e.looks.forEach((e,n)=>{(!e.when||e.when(this.r))&&(t=n)}),t}fresh(e){let t=this.lookOf(e);return t>=0&&!this.r.m.told.includes(`${e.id}#${t}`)}notice(e){let t=this.lookOf(e);t<0||this.r.tell(`${e.id}#${t}`)&&(this.r.advance(e.id,`noticed`),this.dirty=.4,this.score.notice(),this.hud.say(e.looks[t].text))}touch(e,t){if(this.r.held){this.r.offer(e.id)===`joined`?(this.score.right(),e.join?.()):(this.score.no(),this.hud.say(sb[this.wrong++%sb.length]),this.r.hold(null));return}let n=this.fresh(e);if(this.notice(e),this.r.advance(e.id,`curious`),e.tap)e.tap({ray:t});else if(!n){let t=this.lookOf(e);t>=0&&this.hud.say(e.looks[t].text)}}at(e){return e.follow?e.follow.getWorldPosition(new U):e.pos}pick(e,t){this.ray.setFromCamera(new H(e/innerWidth*2-1,-(t/innerHeight)*2+1),this.engine.camera);let n=this.ray.ray,r=new U,i=null,a=1;for(let e of this.things){if(e.when&&!e.when())continue;let t=this.at(e),o=t.distanceTo(n.origin);if(o>e.near*1.5+1)continue;n.closestPointToPoint(t,r);let s=r.distanceTo(t),c=Math.max(e.r,o*.045);if(n.direction.dot(t.clone().sub(n.origin))<0)continue;let l=s/c;l<a&&(a=l,i=e)}return i}attention(e){let t=this.engine.camera,n=this.player.forward,r=null,i=1e9,a=!this.input.touch&&this.input.hover&&!this.input.dragging?this.pick(this.input.hover.x,this.input.hover.y):null;if(a&&this.at(a).distanceTo(t.position)<a.near)r=a;else for(let e of this.things){if(e.when&&!e.when())continue;let a=this.at(e).clone().sub(t.position),o=a.length();if(o>e.near)continue;let s=a.normalize().angleTo(n),c=Math.max(.2,Math.atan(e.r/o)*1.05);if(s>c)continue;let l=s/c+o*.05-(this.fresh(e)?.35:0)-(e===this.focus?.15:0);l<i&&(i=l,r=e)}if(r===this.focus?r&&(this.dwell+=e,this.dwell>.75&&this.fresh(r)&&!this.hud.talking&&this.notice(r)):(this.focus=r,this.dwell=0),r){let e=this.at(r).clone().project(t);this.hud.marker(e.z<1&&Math.abs(e.x)<1.05&&Math.abs(e.y)<1.05?{x:(e.x*.5+.5)*innerWidth,y:(.5-e.y*.5)*innerHeight}:null,this.fresh(r),!!this.r.held,r.then?.[0](this.r)?r.then[1]:r.name)}else this.hud.marker(null)}taps(){let e=this.input;if(e.act){this.focus?this.touch(this.focus,new xs(this.engine.camera.position.clone(),this.player.forward)):this.hud.skip();return}if(!e.tap)return;let t=this.pick(e.tap.x,e.tap.y);if(t){let e=this.at(t);e.distanceTo(this.engine.camera.position)<=t.near*1.15?this.touch(t,this.ray.ray.clone()):this.player.goal={x:e.x,z:e.z,t:0,last:0};return}if(this.hud.skip()||this.pocket)return;let n=this.ray.ray,r=(this.player.pos.y-n.origin.y)/n.direction.y;if(r>0&&r<22){let e=n.origin.x+n.direction.x*r,t=n.origin.z+n.direction.z*r;this.player.goal={x:e,z:t,t:0,last:0}}else this.r.held&&this.r.hold(null)}frame(e){let t=Math.min(e,.06),n=this.player;if(this.time+=t,e3.uTime.value=this.time,this.input.sample(t),this.input.enabled||this.input.clear(),this.grab&&this.started){let e=this.input;this.grab(e.lookX+e.moveX*t*1.6,e.lookY-e.moveY*t*1.6,!!e.tap||e.act),e.clear(),n.frozen=!0}else n.frozen=!this.started||!this.input.enabled;if(this.started&&this.input.enabled&&!this.grab&&this.taps(),this.lean&&(this.input.moveX||this.input.moveY||n.goal||this.input.enabled&&Math.abs(this.input.lookX)>.02)&&(this.lean=null),n.update(t,this.input),this.input.clear(),this.lean&&(this.leaned=this.lean),this.leanK=Q(this.leanK,+!!this.lean,4.5,t),this.leaned&&this.leanK>.002){let e=this.engine.camera,t=e.quaternion.clone(),n=new G().lookAt(this.leaned.eye,this.leaned.at,new U(0,1,0));e.position.lerp(this.leaned.eye,this.leanK),e.quaternion.copy(t).slerp(new hn().setFromRotationMatrix(n),this.leanK)}let r=Math.hypot(n.pos.x,n.pos.z);this.ring=this.pocket?this.pocket.ring:tb(n.pos.x,n.pos.z),this.inside=this.pocket?0:1-mn.smoothstep(r,27,58),this.started&&!this.grab&&this.input.enabled?this.attention(t):this.hud.marker(null);let i=r<19?7:r>67?Math.round(this.ring)%7:-1;this.started&&i>=0&&i!==this.lastRing&&(this.lastRing=i,this.r.m.told.includes(`place:`+i)||(this.r.tell(`place:`+i),this.hud.place(i===7?`The Place Between Everything`:u4[l4[i]].name),i===2&&!this.sound&&this.hud.say(`This place is made of sound. If nobody’s asleep, the speaker at the top turns it on.`,!1))),this.floor=()=>`stone`,this.wet=0;for(let e of this.outside)e.visible=!this.pocket;this.sky.dome.visible=this.sky.sea.visible=!this.pocket;for(let e of this.places){let n=e.distance(),r=e.id===`between`;e.shell.visible=!this.pocket,e.inner.visible=!this.pocket&&n<(r?82:62),e.update(t,this.time,n)}this.sky.update(this.engine.camera.position,this.pocket?.4:this.ring,this.inside,this.pocket?0:this.night),this.perspective.update(t),this.lamps.update(n.pos,t,this.time),this.held.update(t,this.time,this.r.held),this.hud.bubbles(this.r.m.bubbles,this.r.held),this.hud.update(t);let a=n.forward,o=!!this.focus&&this.fresh(this.focus);this.hintAt&&(this.hintAt.t-=t)<0&&(this.hintAt=null);let s=this.engine.camera,c=(this.grab?s.getWorldDirection(new U).multiplyScalar(5).add(s.position).add(new U(Math.sin(this.time*.3)*2,1.2,Math.cos(this.time*.23))):null)||(this.focus&&(o||this.dwell<2.5)?this.at(this.focus).clone().add(new U(0,this.focus.r*.5+.12,0)):this.hintAt?n.pos.clone().add(this.hintAt.p.clone().sub(n.pos).setY(0).clampLength(0,5)).setY(n.pos.y+1.8):new U(n.pos.x+a.x*2.3+Math.cos(n.yaw)*.85,n.pos.y+1.75,n.pos.z+a.z*2.3-Math.sin(n.yaw)*.85));this.moth.update(t,c,o||!!this.focus&&this.dwell<2.5,this.settings.calm),Math.round(this.ring)%7,this.score.where(this.ring,this.inside,this.r.depth,this.sky.now.stars,Q(this.wet,this.wet,1,t)),this.dirty>0&&(this.dirty-=t)<=0&&this.save(),this.engine.adapt(e),this.engine.render(t,this.time)}},lb=256;function ub(e,t,n,r,i,a,o){e.save(),e.translate(t,n),e.rotate(a);let s=Math.round(120+o*120),c=e.createLinearGradient(0,-i,0,i);c.addColorStop(0,`rgb(${s},${s},${s})`),c.addColorStop(1,`rgb(${s*.68|0},${s*.68|0},${s*.68|0})`),e.fillStyle=c,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(r*.3,-i,r*.75,-i*.8,r,0),e.bezierCurveTo(r*.75,i*.8,r*.3,i,0,0),e.fill(),e.strokeStyle=`rgba(255,255,255,.35)`,e.lineWidth=Math.max(.7,i*.08),e.beginPath(),e.moveTo(0,0),e.lineTo(r*.92,0),e.stroke(),e.restore()}var db={broad:(e,t)=>{for(let n=0;n<46;n++){let n=t()*6.28,r=Math.sqrt(t())*88;ub(e,128+Math.cos(n)*r,128+Math.sin(n)*r,30+t()*20,9+t()*5,n+(t()-.5)*1.6,.25+t()*.75)}},fine:(e,t)=>{e.strokeStyle=`#777`;for(let n=0;n<9;n++){let r=n/9*6.28+t();for(let n=1;n<9;n++){let i=n*12,a=128+Math.cos(r+n*.04)*i,o=128+Math.sin(r+n*.04)*i;ub(e,a,o,17,4.5,r+.9,.3+t()*.7),ub(e,a,o,17,4.5,r-.9,.3+t()*.7)}}},needle:(e,t)=>{for(let n=0;n<7;n++){let r=24+n*32;for(let n=0;n<44;n++){let i=8+n*5.5,a=Math.abs(i-128)*.22,o=90+t()*130|0;e.strokeStyle=`rgb(${o},${o},${o})`,e.lineWidth=4.2,e.beginPath(),e.moveTo(i,r+a),e.lineTo(i+(i<128?-10:10)*t()+(t()-.5)*8,r+a+14+t()*22),e.stroke()}}},palm:(e,t)=>{e.strokeStyle=`#999`,e.lineWidth=4,e.beginPath(),e.moveTo(128,256),e.lineTo(128,10),e.stroke();for(let n=0;n<34;n++){let r=246-n*7,i=112*Math.sin(Math.PI*Math.min(1,.22+n/34*.78))+14;for(let a of[-1,1])ub(e,128,r,i,5,-Math.PI/2+a*(1.12-n*.017),.35+t()*.65)}},fern:(e,t)=>{e.strokeStyle=`#888`,e.lineWidth=3,e.beginPath(),e.moveTo(128,256),e.lineTo(128,6),e.stroke();for(let n=0;n<24;n++){let r=250-n*10.4,i=104*(1-n/25)+6;for(let n of[-1,1])for(let a=1;a<i/9;a++)ub(e,128+n*a*9,r-a*2.4,13*(1-a*9/(i+30))+5,4,-Math.PI/2+n*.6+(a%2?.7:-.7),.35+t()*.65)}},ivy:(e,t)=>{for(let n=0;n<5;n++){let r=30+n*49,i=0;e.strokeStyle=`#666`,e.lineWidth=2;let a=150+t()*106;for(;i<a;){let n=r+(t()-.5)*12,a=i+11;e.beginPath(),e.moveTo(r,i),e.lineTo(n,a),e.stroke(),r=n,i=a;for(let n of[-1,1])t()>.18&&ub(e,r,i,14+t()*8,6.5,Math.PI/2+n*(.7+t()*.8),.2+t()*.8)}}},willow:(e,t)=>{for(let n=0;n<7;n++){let r=18+n*36.5,i=175+t()*80;e.strokeStyle=`#aaa`,e.lineWidth=1.6,e.beginPath(),e.moveTo(r,0),e.lineTo(r,i),e.stroke();for(let n=2;n<i;n+=7)for(let i of[-1,1])ub(e,r,n,19+t()*9,3,Math.PI/2+i*(.3+t()*.3),.4+t()*.6)}},grass:(e,t)=>{for(let n=0;n<38;n++){let n=20+t()*216,r=90+t()*156,i=(t()-.5)*80,a=100+t()*150|0;e.fillStyle=`rgb(${a},${a},${a})`,e.beginPath(),e.moveTo(n-3,256),e.quadraticCurveTo(n,256-r*.6,n+i,256-r),e.quadraticCurveTo(n+4,256-r*.5,n+3,256),e.fill()}},blossom:(e,t)=>{for(let n=0;n<21;n++){let n=t()*6.28,r=Math.sqrt(t())*88,i=128+Math.cos(n)*r,a=128+Math.sin(n)*r,o=13+t()*11,s=t();for(let n=0;n<5;n++)ub(e,i,a,o*1.25,o*.55,n*1.257+s,.7+t()*.3);e.fillStyle=`#7a7a7a`,e.beginPath(),e.arc(i,a,o*.2,0,7),e.fill()}},bigleaf:e=>{ub(e,128,252,246,78,-Math.PI/2,.62),e.strokeStyle=`rgba(255,255,255,.3)`,e.lineWidth=2;for(let t=1;t<9;t++)for(let n of[-1,1])e.beginPath(),e.moveTo(128,250-t*24),e.quadraticCurveTo(128+n*30,238-t*25,128+n*62*Math.sin(t/9*3.1),212-t*23),e.stroke()},lily:e=>{for(let t=0;t<6;t++)ub(e,128,128,116,31,t*1.047+.3,.86);e.fillStyle=`#c9c9c9`;for(let t=0;t<6;t++)e.beginPath(),e.arc(128+Math.cos(t)*24,128+Math.sin(t)*24,5,0,7),e.fill()}},fb=new Map;function pb(e){let t=fb.get(e);if(t)return t;let n=document.createElement(`canvas`);n.width=n.height=lb;let r=n.getContext(`2d`);db[e](r,S2(e.length*97+e.charCodeAt(0)));let i=r.getImageData(0,0,lb,lb);for(let e=0;e<i.data.length;e+=4)i.data[e+3]<8&&(i.data[e]=i.data[e+1]=i.data[e+2]=150,i.data[e+3]=0);t=new hc(new Uint8Array(i.data.buffer),lb,lb),t.flipY=!0,t.colorSpace=dt,t.magFilter=o,t.minFilter=c,t.generateMipmaps=!0,t.anisotropy=4;let a=t.image.data,s=lb*4,l=new Uint8Array(s);for(let e=0;e<lb/2;e++){let t=e*s,n=(255-e)*s;l.set(a.subarray(t,t+s)),a.copyWithin(t,n,n+s),a.set(l,n)}return t.flipY=!1,t.needsUpdate=!0,fb.set(e,t),t}function mb(e,t,n){let r=[];for(let i=0;i<e;i++){let a=new Ef(1,1,1,4),o=a.attributes.position,s=a.attributes.uv;for(let e=0;e<o.count;e++){let r=s.getY(e);o.setZ(e,o.getZ(e)+n*(r-.5)*(r-.5)*2*(t===`base`?r*2:1)),t===`base`&&o.setY(e,r),t===`top`&&(o.setY(e,r-1),s.setY(e,r))}a.rotateY(i/e*Math.PI),r.push(a)}let i=c6(r),a=i.attributes.position,o=i.attributes.normal,s=new U;for(let e=0;e<a.count;e++)s.set(a.getX(e),a.getY(e)+(t===`top`?.8:.45),a.getZ(e)).normalize(),o.setXYZ(e,s.x,s.y,s.z);return i}var hb={broad:[2,`mid`,.3,.05],fine:[2,`mid`,.3,.05],needle:[2,`mid`,.2,.03],palm:[1,`base`,-1.3,.05],fern:[1,`base`,-1.2,.04],ivy:[1,`top`,.1,.03],willow:[2,`top`,.12,.05],grass:[2,`base`,.1,.09],blossom:[2,`mid`,.3,.04],bigleaf:[1,`base`,-.9,.04],lily:[2,`mid`,.5,.03]},gb=class{layer;keep;sets=new Map;constructor(e,t=1){this.layer=e,this.keep=t}add(e,t){let n=this.sets.get(e);return n||this.sets.set(e,n=[]),n.push(t),this}build(e={}){let t=new K,n=new G,r=new hn,i=new yr,a=new q;for(let[o,s]of this.sets){let c=1/this.keep,l=this.keep>=1?s:s.filter((e,t)=>Math.floor(t/c)!==Math.floor((t-1)/c)),u=this.keep>=1?1:1+(1-this.keep)*.35,[d,f,p,m]=hb[o],h=o===`willow`||o===`ivy`,g=n3(new gp({map:pb(o),alphaTest:.3,side:2,roughness:.78,envMapIntensity:.7}),{layer:this.layer,soft:!0,sway:h?0:m});if(h){let e=g.onBeforeCompile;g.onBeforeCompile=(t,n)=>{e.call(g,t,n),t.vertexShader=t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        { vec3 ip = instanceMatrix[3].xyz; float a = ${m.toFixed(3)} * uWind * (1. - uv.y) * (1. - uv.y) * 2.4; float ph = ip.x * .35 + ip.z * .3; transformed.z += ${o===`willow`?`1.15`:`0.`} * (1. - exp(-5. * (1. - uv.y))); transformed.x += a * (sin(uTime * .8 + ph + uv.y * 2.) + .4 * sin(uTime * 2.1 + ph * 3.)); transformed.z += a * cos(uTime * .67 + ph * 1.2 + uv.y * 1.6); }`)};let t=g.customProgramCacheKey();g.customProgramCacheKey=()=>t+`hang`+m}let _=new wc(mb(d,f,p),g,l.length);l.forEach((e,t)=>{let o=e.s*u,s=(e.sy??e.s)*(h?1:u);r.setFromEuler(i.set(...e.r??[0,0,0],`YXZ`)),n.compose(new U(e.p.x,e.p.y,e.p.z),r,new U(o,s,o)),_.setMatrixAt(t,n),_.setColorAt(t,a.set(e.c))}),_.castShadow=e.shadow!==!1,_.receiveShadow=!0,_.computeBoundingSphere(),t.add(_),_.castShadow&&(_.customDepthMaterial=new _p({depthPacking:R,map:pb(o),alphaTest:.3,side:2}))}return this.sets.clear(),this.layer&&(this.layer.objects.push(t),t.visible=!1),t}},_b=(e,t,n)=>new U(e,t,n),vb=Math.PI*2;function yb(e,t,n,r,i=15){let a=e=>t*(.95+.1*T2(e/vb,.3,6,n,3)),o=new _o,s=[],c=[];for(let e=0;e<=9;e++)for(let t=0;t<=72;t++){let i=t/72*vb,o=r.inner?r.inner.r+(a(i)-r.inner.r)*(e/9):a(i)*(e/9),c=x2(.84,1,o/a(i));s.push(Math.sin(i)*o,-.07-c*.7+(o>14?(T2((Math.sin(i)*o/50+1)%1,(Math.cos(i)*o/50+1)%1,10,n,2)-.5)*.16*(1-c):0),Math.cos(i)*o)}for(let e=0;e<9;e++)for(let t=0;t<72;t++){let n=e*73+t,r=n+72+1;c.push(n,r,n+1,r,r+1,n+1)}o.setAttribute(`position`,new J(s,3)),o.setIndex(c),o.computeVertexNormals(),r.bare||e.add(r.mat,o,{c:r.c}),r.inner&&e.add(r.inner.mat,new iu(r.inner.r+.02,64).rotateX(-Math.PI/2),{c:r.inner.c});let l=new _o,u=[],d=[];for(let e=0;e<=16;e++)for(let t=0;t<=72;t++){let r=t/72*vb,o=e/16,s=r/vb,c=T2(s,o*.4,9,n+5,4,3),l=.35+.95*T2(s,.1,11,n+9,3),d=a(r)*((1-o)**.62*(.8+c*.4)+.02*(1-o))*(e===0?1/(.8+c*.4)/1.02:1);u.push(Math.sin(r)*d,-.7-o*i*l,Math.cos(r)*d)}for(let e=0;e<16;e++)for(let t=0;t<72;t++){let n=e*73+t,r=n+72+1;d.push(n,r,n+1,r,r+1,n+1)}l.setAttribute(`position`,new J(u,3)),l.setIndex(d),l.computeVertexNormals(),e.add(`rock`,l,{c:r.rim})}function bb(e,t,n,r,i){let a=S2(i.seed),o=[],s=[],c=i.levels??4,l=i.mat??`bark`,u=(t,n,r,d,f)=>{let p=[t.clone()],m=n.clone(),h=t.clone();for(let e=0;e<5;e++)m.x+=(a()-.5)*(i.twist??.35),m.z+=(a()-.5)*(i.twist??.35),m.y+=(i.lift??.08)*(f?1:.3),m.normalize(),h.addScaledVector(m,r/5),p.push(h.clone()),f>=c-2&&s.push(h.clone());let g=new Su(p),_=f===0?12:6,v=Math.max(4,11-f*2),y=new ap(g,_,d,v),b=y.attributes.position,x=f===c-1?.25:.62;for(let e=0;e<=_;e++){let t=e/_,n=g.getPointAt(t),r=1+(x-1)*t;f===0&&(r*=1+.85*(1-t)**5);for(let i=0;i<=v;i++){let a=e*(v+1)+i,o=f<2?1+.16*Math.sin(i/v*vb*3+t*5)*(1-t*.5):1;b.setXYZ(a,n.x+(b.getX(a)-n.x)*r*o,n.y+(b.getY(a)-n.y)*r,n.z+(b.getZ(a)-n.z)*r*o)}}if(y.computeVertexNormals(),e.add(l,y,{c:i.c,glow:i.pale??1}),f===c-1){o.push(h.clone());return}let S=(i.splits??3)+ +(a()>.6),C=a()*vb;for(let e=0;e<S;e++){let t=C+e/S*vb+(a()-.5)*.7,n=(i.spread??.85)*(.7+a()*.6),o=m.clone().multiplyScalar(1).add(_b(Math.cos(t)*n,.12,Math.sin(t)*n)).normalize(),s=e===0?1:.62+a()*.36;u(g.getPointAt(s),o,r*(.6+a()*.22),d*x*(.72-e*.04),f+1)}};u(_b(t,n,r),_b((a()-.5)*.2,1,(a()-.5)*.2).normalize(),i.h*.42,i.r,0);for(let o=0;o<(i.roots??7);o++){let s=o/(i.roots??7)*vb+a()*.5,c=i.r*(2+a()*2.4);e.tube(l,[[t+Math.cos(s)*i.r*.6,n+i.r*1.5,r+Math.sin(s)*i.r*.6],[t+Math.cos(s)*i.r*1.5,n+i.r*.45,r+Math.sin(s)*i.r*1.5],[t+Math.cos(s+.25)*c,n+.04,r+Math.sin(s+.25)*c],[t+Math.cos(s+.4)*c*1.3,n-.2,r+Math.sin(s+.4)*c*1.3]],i.r*.26,{c:i.c,glow:i.pale??1},12)}return{tips:o,limbs:s}}function xb(e,t,n,r,i,a,o,s,c=.3){let l=S2(a);e.cyl(`bark`,.09,.34*i/14,i,{p:[n,i/2-.2,r],c:s,r:[(l()-.5)*.03,0,(l()-.5)*.03]},9,!0);let u=new q(o);for(let e=0,a=i*c;a<i;a+=i*.045,e++){let e=(1-(a/i-c)/(1-c))*i*.21+.5;for(let o=0;o<4;o++){let o=l()*vb;t.add(`needle`,{p:{x:n+Math.cos(o)*e*.42,y:a,z:r+Math.sin(o)*e*.42},s:e*1.45,sy:e*.95,r:[0,o,-.3],c:u.clone().multiplyScalar(.6+.55*l()+.25*a/i)})}}}function Sb(e,t,n,r,i){let a=i.ribs??28,o=i.squash??.86,s=Math.PI/2-.2,c=(e,r)=>{let i=e/a*vb,c=r/7*s;return _b(Math.sin(i)*Math.cos(c)*t,n+Math.sin(c)*t*o,Math.cos(i)*Math.cos(c)*t)},l=e=>{let n=(e+.5)/a*vb%vb;return r.some(e=>{let r=Math.abs(n-(e%vb+vb)%vb);return(r=Math.min(r,vb-r))<1.75/t})};for(let r=0;r<a;r++){let o=r/a*vb,s=r%4==0,u=_b(Math.sin(o)*t,0,Math.cos(o)*t),d=l(r)&&l((r-1+a)%a);if(d||e.bar(`iron`,u,c(r,0),s?.1:.05,{c:i.iron},8),e.tube(`iron`,Array.from({length:8},(e,t)=>c(r,t).toArray()),s?.085:.04,{c:i.iron},14,5),s&&!d&&e.ball(`brass`,.16,{p:[u.x,n+.1,u.z],c:`#c9a56a`},8),!l(r)){let r=_b(Math.sin(o+vb/a)*t,0,Math.cos(o+vb/a)*t),s=u.clone().add(r).multiplyScalar(.5),c=u.distanceTo(r);e.box(`stone`,c+.05,.75,.34,{p:[s.x,.37,s.z],r:[0,o+Math.PI/a,0],c:`#cbb9a0`}),e.box(`iron`,c,.06,.1,{p:[s.x,n*.62,s.z],r:[0,o+Math.PI/a,0],c:i.iron}),e.box(`glass`,c,n-.75,.02,{p:[s.x,(n+.75)/2,s.z],r:[0,o+Math.PI/a,0],c:`#dff0ea`}),e.ring(`iron`,c*.33,.022,{p:[s.x,n-c*.42,s.z],r:[0,o+Math.PI/a,0],c:i.iron},16)}for(let t=0;t<7;t++)if(!i.skip?.(r,t)){let n=[c(r,t),c(r+1,t),c(r+1,t+1),c(r,t+1)],i=new _o().setFromPoints([n[0],n[1],n[2],n[0],n[2],n[3]]);i.computeVertexNormals(),e.add(`glass`,i,{c:C2(r,t,4)>.86?`#ffd9a0`:`#e4f2ee`})}}for(let r=0;r<=7;r++){let a=r/7*s;e.ring(`iron`,Math.cos(a)*t,r===0?.13:.04,{p:[0,n+Math.sin(a)*t*o,0],r:[Math.PI/2,0,0],c:i.iron},64)}let u=n+Math.sin(s)*t*o,d=Math.cos(s)*t;e.cyl(`iron`,d*.96,d,1.1,{p:[0,u+.5,0],c:i.iron},20,!0),e.lathe(`brass`,[[d*1.08,0],[d*.9,.5],[d*.45,1],[.16,1.5],[.1,2.6],[.03,5]],{p:[0,u+1,0],c:`#b98f55`},20)}function Cb(e,t,n,r,i,a,o={},s=!1){let c=new ld,l=n/2+i,u=s?r-n*.8:r-n/2;new cd,c.moveTo(-l,0),c.lineTo(-l,u),s?(c.quadraticCurveTo(-l,r*.86+i,0,r+i*1.3),c.quadraticCurveTo(l,r*.86+i,l,u)):c.absarc(0,u,l,Math.PI,0,!0),c.lineTo(l,0),c.lineTo(n/2,0),c.lineTo(n/2,u),s?(c.quadraticCurveTo(n/2,r*.84,0,r),c.quadraticCurveTo(-n/2,r*.84,-n/2,u)):c.absarc(0,u,n/2,0,Math.PI,!1),c.lineTo(-n/2,0);let d=new xf(c,{depth:a,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1,curveSegments:14});d.translate(0,0,-a/2),e.add(t,d,o)}function wb(e,t,n,r,i,a,o=`stone`,s=0){e.lathe(o,[[i*1.5,0],[i*1.5,i*.5],[i*1.25,i*.7],[i*1.32,i*.95],[i,i*1.25],[i*.88,r-i*1.9],[i*1.1,r-i*1.6],[i*.95,r-i*1.4],[i*1.5,r-i*.5],[i*1.6,r-i*.4],[i*1.6,r]],{p:[t,s,n],c:a},16)}var Tb=[`#6b2f2a`,`#2f4a4f`,`#7a5a2c`,`#3b3258`,`#5b6a45`,`#8a4a34`,`#26364f`,`#94805a`,`#4b2233`];function Eb(e,t,n,r,i,a,o,s=.3){e.at(t,n,r,a,()=>{let t=0;for(;t<i-.03;){let n=.025+o()*.045,r=s*(.68+o()*.32),i=.17+o()*.05,a=o()>.93?.16:0,c=Tb[o()*Tb.length|0];o()>.05&&(e.box(`smoothed`,n*.94,r,i,{p:[t+n/2,r/2,0],r:[0,0,a],c}),o()>.45&&e.box(`gold`,n*.96,.008,.01,{p:[t+n/2,r*.78,i/2],r:[0,0,a],c:`#d9b25e`})),t+=n}})}function e8(e,t,n,r,i,a,o=1,s=.34){e.box(`planks`,t,n,.03,{p:[0,n/2,-s/2],c:i});for(let r of[-1,1])e.box(`planks`,.07,n,s,{p:[t/2*r,n/2,0],c:i}),e.cyl(`planks`,.03,.03,n-.3,{p:[t/2*r,n/2,s/2],c:i},8);e.soft(`planks`,t+.22,.12,s+.12,{p:[0,n+.04,0],c:i}),e.box(`planks`,t+.12,.05,s+.06,{p:[0,n-.06,0],c:i}),e.box(`planks`,t+.1,.16,s+.05,{p:[0,.08,0],c:i});for(let c=0;c<r;c++){let l=.16+c/r*(n-.22);e.box(`planks`,t,.035,s,{p:[0,l,0],c:i}),a()<o&&Eb(e,-t/2+.06,l+.02,.02,t-.12,0,a,(n-.22)/r*.86)}}function t8(e,t,n,r,i=1,a=`#ffb45e`,o=3){e.at(t,n,r,0,()=>{for(let t=0;t<6;t++){let n=t/6*vb;e.bar(`brass`,_b(Math.cos(n)*.1,0,Math.sin(n)*.1),_b(Math.cos(n)*.12,.3,Math.sin(n)*.12),.008,{c:`#8a6a3c`},5)}e.cyl(`brass`,.12,.12,.03,{c:`#8a6a3c`},12),e.lathe(`brass`,[[.16,.3],[.12,.35],[.05,.42],[.02,.5],[0,.5]],{c:`#8a6a3c`},12),e.cyl(`glass`,.1,.09,.28,{p:[0,.16,0],c:`#ffe0b0`},10,!0),o&&e.ball(`glow`,.045,{p:[0,.12,0],s:[1,1.5,1],c:a,glow:o},8)},i)}function n8(e,t,n,r,i,a,o=.9){let s=new q(i);for(let i of n)e.add(t,{p:i,s:o*(.8+a()*.5),sy:r*(.5+a()*.8),r:[0,a()*vb,0],c:s.clone().multiplyScalar(.65+a()*.6)})}var $=_b,r8=[`expected`,`listening`,`onething`,`standing`,`kept`,`away`,`here`],i8={arrival:{deck:`planks`,c:`#b98658`,rail:`#3f5a50`,leaf:`#6f9a4a`},house:{deck:`planks`,c:`#7a5440`,rail:`#3a2c3e`,leaf:`#4c7a62`},garden:{deck:`stone`,c:`#7f9695`,rail:`#38504f`,leaf:`#4a9a8a`},observatory:{deck:`stone`,c:`#8a8c9c`,rail:`#4a4d66`,leaf:`#4f7a8a`},archive:{deck:`stone`,c:`#a8a294`,rail:`#6a5a44`,leaf:`#6fa25a`},unseen:{deck:`marble`,c:`#e6dcd2`,rail:`#5a7a68`,leaf:`#8ab860`},elsewhere:{deck:`planks`,c:`#a98a62`,rail:`#3f5a50`,leaf:`#7fae5a`}};function a8(e){l4.forEach((t,n)=>{let r=e=>{let t=eb(e);return{x:Math.sin(t)*88,z:Math.cos(t)*88,ry:t}},i=e6(r(n),19.2,0),a=e6(r(n+1),-19.2,0),o=r8[n],s=i8[t],c=S2(n+40),l=$(i.x,0,i.z),u=$(a.x,0,a.z),d=l.distanceTo(u),f=u.clone().sub(l).normalize(),p=$(f.z,0,-f.x),m=Math.atan2(f.x,f.z),h=1.6,g=e=>Math.sin(e*Math.PI)*h,_=new t3(l,d+6,u4[t].color),v=new y6(_),y=new gb(_,e.engine.q.leaves),b=Math.round(d/.52);for(let e=0;e<b;e++){let t=(e+.5)/b,n=l.clone().lerp(u,t),r=Math.atan2(g(t+.01)-g(t-.01),d*.02);v.soft(s.deck,2.5+(c()-.5)*.12,.1,d/b-.025,{m:new G().compose($(n.x,g(t)-.05,n.z),new hn().setFromEuler(new yr(-r,m,0,`YXZ`)),$(1,1,1)),c:new q(s.c).multiplyScalar(.82+c()*.3)})}for(let e of[-1,1]){let n=(t,n)=>{let r=l.clone().lerp(u,t).addScaledVector(p,e*1.3);return[r.x,g(t)+n,r.z]};v.tube(`iron`,Array.from({length:15},(e,t)=>n(t/14,1)),.045,{c:s.rail},48,7),v.tube(`iron`,Array.from({length:15},(e,t)=>n(t/14,-.22)),.13,{c:s.rail},40,6),v.tube(`iron`,Array.from({length:15},(e,t)=>n(t/14,-.4-(1-Math.abs(t/14-.5)*2)**.6*-.2-Math.abs(t/14-.5)*5)),.09,{c:s.rail},40,6);for(let e=0;e<=14;e++){let t=e/14,r=n(t,0);if(v.bar(`iron`,$(r[0],r[1]-.25,r[2]),$(r[0],r[1]+1.05,r[2]),.035,{c:s.rail}),v.bar(`iron`,$(r[0],r[1]-.2,r[2]),$(r[0],r[1]-.35-Math.abs(t-.5)*4.6,r[2]),.03,{c:s.rail}),e<14){let t=n((e+.5)/14,.52);v.ring(`iron`,.33,.018,{p:t,r:[0,m+Math.PI/2,0],c:s.rail},18)}n8(y,`ivy`,[{x:r[0],y:r[1]+(c()>.6?1.02:-.1),z:r[2]}],1.5,s.leaf,c,.95)}for(let e of[.06,.36,.64,.94]){let r=n(e,0);v.bar(`iron`,$(...r),$(r[0],r[1]+2.15,r[2]),.05,{c:s.rail}),t8(v,r[0],r[1]+2.12,r[2],.95,u4[t].color,3)}}let x=new K;x.add(v.build(),y.build()),e.outside.push(x),e.engine.scene.add(x);let S=()=>e.r.has(o),C=l.clone().lerp(u,.5);for(let n of[.06,.5,.94]){let r=l.clone().lerp(u,n);e.lamps.add($(r.x,g(n)+2,r.z),u4[t].color,5,9,()=>+!!S())}e.walk.strip(i,a,2.2,h,S),e.perspective.add(()=>C.distanceTo(e.player.pos)<60,{when:()=>S(),apply:e=>_.set(e),seconds:5,onset:()=>e.score.bloom()});let w=e6(r(n),0,-19.2),T={x:Math.sin(eb(n))*14,z:Math.cos(eb(n))*14},E=new t3($(w.x,0,w.z),60,u4[t].color),D=new y6(E),O=$(w.x,0,w.z),k=$(T.x,0,T.z),A=O.distanceTo(k),ee=Math.round(A/1.25);for(let e=0;e<=ee;e++){let r=O.clone().lerp(k,e/ee),i=1+c()*.25;if(D.lathe(`marble`,[[0,-.75-c()*.7],[i*.4,-.45],[i*.95,-.12],[i,-.03],[i*.97,0],[0,0]],{p:[r.x,0,r.z],r:[0,c()*6,0],c:new q(`#e8ddd8`).lerp(new q(u4[t].color),.22)},11),e%3==1)for(let e of[-1,1]){let i=r.clone().add($(Math.cos(eb(n))*e*1.5,.35+c()*.3,-Math.sin(eb(n))*e*1.5));D.ball(`glow`,.06,{p:i.toArray(),c:u4[t].color,glow:3},8)}}let j=new K;j.add(D.build()),e.outside.push(j),e.engine.scene.add(j),e.walk.strip(w,T,1.9,0,()=>e.r.has(`here`)),e.perspective.add(()=>O.distanceTo(e.player.pos)<40,{when:()=>e.r.has(`here`),apply:e=>E.set(e),seconds:7})})}var o8=class{g;id;frame;root=new K;shell=new K;inner=new K;constructor(e,t,n){this.g=e,this.id=t;let r=n<0?0:eb(n);this.frame=n<0?{x:0,z:0,ry:0}:{x:Math.sin(r)*88,z:Math.cos(r)*88,ry:r},this.root.position.set(this.frame.x,0,this.frame.z),this.root.rotation.y=this.frame.ry,this.root.add(this.shell,this.inner),this.root.updateMatrixWorld(!0),e.engine.scene.add(this.root)}update(e,t,n){}kit(e){return new y6(e)}leaves(e){return new gb(e,this.g.engine.q.leaves)}w(e,t,n){let r=e6(this.frame,e,n);return new U(r.x,t,r.z)}l(e){let t=E3(this.frame,e.x,e.z);return new U(t.x,e.y,t.z)}get player(){return this.l(this.g.player.pos)}distance(){return Math.hypot(this.g.player.pos.x-this.frame.x,this.g.player.pos.z-this.frame.z)}thing(e){let t={...e,id:e.id.includes(`.`)?e.id:`${this.id}.${e.id}`,pos:this.w(...e.at),near:e.near??4.6,looks:e.looks.map(e=>typeof e==`string`?{text:e}:e)};return this.g.things.push(t),t}facet(e,t=30){this.g.perspective.add(()=>this.distance()<t,e)}emerges(e,t,n,r={}){let i=new t3(this.w(...e),r.reach??26,r.glow),a=this.kit(i),o=this.leaves(i);return n(a,o),(r.shell?this.shell:this.inner).add(a.build(),o.build()),this.facet({when:t,apply:e=>i.set(e),seconds:r.seconds??5,onset:()=>{this.g.score.bloom(),r.onset?.()}},r.near??30),i}lamp(e,t,n,r=9,i=()=>1){return this.g.lamps.add(this.w(...e),t,n,r,i)}},s8=12.5,c8=4.2,l8=`#4d6b60`,u8=Math.PI*2,d8=class extends o8{mirrors=[];hollow;dust;awake=0;build(){let{g:e}=this,t=S2(3),n=this.kit(),r=this.kit(),i=this.leaves(),a=this.leaves();yb(r,21,3,{mat:`ground`,c:`#8fa05a`,rim:`#a88468`,inner:{r:s8,mat:`marble`,c:`#f0dfc8`}}),e.walk.disc(this.frame,0,0,19.7),e.walk.wall(this.frame,s8,[0,Math.PI/2,Math.PI,-Math.PI/2],1.6),Sb(r,s8,c8,[0,Math.PI/2,Math.PI,-Math.PI/2],{iron:l8,skip:(e,t)=>e===3&&(t===2||t===3)});for(let e of[0,Math.PI/2,Math.PI,-Math.PI/2])r.at(Math.sin(e)*s8,0,Math.cos(e)*s8,e,()=>{Cb(r,`stone`,3.1,3.7,.38,.7,{c:`#d8c4a6`}),r.lathe(`brass`,[[.3,0],[.22,.2],[.09,.34],[.03,.75]],{p:[0,4.15,0],c:`#c99f5c`},12);for(let e of[-1,1])t8(r,e*1.95,2.5,.5,1,`#ffb45e`,3)});for(let e of[0,Math.PI/2,Math.PI,-Math.PI/2]){r.box(`paving`,3,.1,8,{p:[Math.sin(e)*16.2,-.035,Math.cos(e)*16.2],r:[0,e,0],c:`#e0ccb0`});for(let n of[-1,1])for(let r=0;r<6;r++){let i=13.5+r*1.15,o=n*1.85,s={x:Math.sin(e)*i+Math.cos(e)*o,z:Math.cos(e)*i-Math.sin(e)*o};a.add(r%2?`blossom`:`broad`,{p:{x:s.x,y:.28,z:s.z},s:.85+t()*.3,r:[0,t()*6,0],c:r%2?[`#ffb0a0`,`#ffd9a8`,`#f7f0e0`][t()*3|0]:`#6d8f48`})}}for(let e=0;e<620;e++){let e=t()*u8,n=13.8+t()*6;Math.min(...[0,1,2,3].map(t=>{let r=Math.abs((e-t*Math.PI/2+u8+Math.PI)%u8-Math.PI);return Math.sin(Math.min(r,1.57))*n}))<1.6||a.add(`grass`,{p:{x:Math.sin(e)*n,y:-.06,z:Math.cos(e)*n},s:.55+t()*.5,sy:.28+t()*.34,r:[0,t()*6,0],c:new q(`#93a552`).lerp(new q(`#d8b25e`),t()*.7)})}for(let[t,n,i]of[[.62,16.8,8.5],[-.62,16.6,9.5],[2.45,17,8],[-2.4,16.6,9]]){let o=Math.sin(t)*n,s=Math.cos(t)*n;xb(r,a,o,s,i,t*91,`#7d9456`,`#7c6350`,.12),e.walk.circle(this.frame,o,s,.4)}for(let n of[.95,-.98,2.15,-2.1]){let i=Math.sin(n)*17,o=Math.cos(n)*17,s=bb(r,i,0,o,{h:6.5,r:.24,seed:n*70+200,c:`#8f6f5c`,levels:3,spread:1.1});e.walk.circle(this.frame,i,o,.35);for(let e of[...s.tips,...s.limbs])a.add(t()>.35?`blossom`:`broad`,{p:e,s:1.35+t()*.6,r:[t(),t()*6,t()],c:t()>.4?[`#ffc6b0`,`#ffe0c0`,`#f9b7a0`][t()*3|0]:`#a0aa5c`})}for(let e=0;e<70;e++){let e=t()*u8,n=20.685;n8(a,`ivy`,[{x:Math.sin(e)*n,y:-.55,z:Math.cos(e)*n}],3.4,`#6f8a4a`,t,1.7)}n.ring(`stone`,3.3,.3,{p:[0,.18,0],r:[Math.PI/2,0,0],c:`#d9c5a8`},56),n.add(`ground`,new iu(3.2,40).rotateX(-Math.PI/2),{p:[0,.16,0],c:`#74663f`}),e.walk.circle(this.frame,0,0,3.35);let o=bb(r,0,.1,0,{h:13.5,r:.82,seed:21,c:`#9a7b62`,levels:5,splits:2,spread:1,lift:.1,roots:10});for(let e=0;e<46;e++){let e=t()*u8,n=1.5+t()*1.5;i.add(t()>.5?`fern`:`grass`,{p:{x:Math.sin(e)*n,y:.15,z:Math.cos(e)*n},s:.5+t()*.5,r:[-.5-t()*.4,e,0],c:`#7b8f4c`})}for(let r=0;r<28;r++){let a=(r+.5)/28*u8;if([0,1,2,3,4].some(e=>Math.abs(a-e*Math.PI/2)<.24))continue;let o=Math.sin(a)*11.1,s=Math.cos(a)*11.1;if(r%3==0){n.lathe(`stone`,[[.28,0],[.42,.1],[.36,.2],[.56,.62],[.62,.7],[.52,.72],[.48,.6]],{p:[o,0,s],c:[`#c98a62`,`#b9774f`,`#d2a07a`][r%9/3|0]},18),e.walk.circle(this.frame,o,s,.55);for(let e=0;e<11;e++)i.add(`palm`,{p:{x:o,y:.62,z:s},s:1.15+t()*.5,sy:1.9+t()*.8,r:[-.35-t()*.75,e/11*u8+t()*.4,0],c:new q(`#7f9a52`).multiplyScalar(.7+t()*.5)})}else for(let e=0;e<4;e++)i.add(e%2?`bigleaf`:`fern`,{p:{x:o+(t()-.5)*1.6,y:0,z:s+(t()-.5)*1.6},s:.5+t()*.45,sy:.9+t()*.7,r:[-.3-t()*.6,t()*6,0],c:new q(`#67874c`).multiplyScalar(.7+t()*.6)})}for(let e=0;e<28;e+=2){let n=e/28*u8;n8(i,`ivy`,[{x:Math.sin(n)*12.3,y:4.3,z:Math.cos(n)*12.3}],2,`#7c9a50`,t,1.1)}n.at(-7.2,0,-5.8,.9,()=>{for(let e=0;e<4;e++)n.soft(`planks`,2,.05,.13,{p:[0,.46,-.24+e*.16],c:`#a9764c`});for(let e=0;e<3;e++)n.soft(`planks`,2,.13,.04,{p:[0,.64+e*.17,-.34-e*.03],c:`#a9764c`});for(let e of[-.9,.9])n.tube(`iron`,[[e,0,.3],[e,.42,.26],[e,.46,-.28],[e,1.08,-.42]],.025,{c:l8}),n.tube(`iron`,[[e,0,-.35],[e,.3,-.24],[e,.45,-.1]],.025,{c:l8})}),e.walk.box(this.frame,-7.2,-5.8,2.1,.8,void 0,.9),n.at(6.9,0,-6.4,-.8,()=>{for(let e of[-.26,.26])n.bar(`planks`,$(e,0,.4),$(e*.7,2.7,-.3),.03,{c:`#9a6f4a`});for(let e=1;e<8;e++)n.bar(`planks`,$(-.25+e*.009,e*.33,.4-e*.086),$(.25-e*.009,e*.33,.4-e*.086),.02,{c:`#9a6f4a`})}),e.walk.circle(this.frame,6.9,-6.4,.5),n.at(0,0,18.9,Math.PI,()=>{Cb(n,`planks`,1.3,2.75,.16,.3,{c:`#8a5a3c`}),n.at(-.65,0,0,-1.15,()=>{n.soft(`planks`,1.26,2.1,.06,{p:[.64,1.06,0],c:`#a4663f`});for(let e of[.55,1.45])for(let t of[.36,.92])n.soft(`planks`,.4,.62,.05,{p:[t,e,.025],c:`#8a5232`});n.ball(`brass`,.045,{p:[1.14,1.05,.08],c:`#e6bd72`},10)}),n.box(`stone`,1.9,.12,.8,{p:[0,.03,0],c:`#d5c2a4`})}),e.walk.box(this.frame,0,19,2,.6);let s=new Y(new Ef(1.3,2.7),new mp({side:2,uniforms:{t:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 u; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9, 78.2))) * 43758.5); } void main(){ if (length(max(vec2(abs(u.x - .5) * 1.3, u.y * 2.7 - 2.05), 0.)) > .65 && u.y > .7) discard; vec2 g = u * vec2(26., 54.); float s = step(.965, h(floor(g))) * smoothstep(.4, .0, length(fract(g) - .5)); gl_FragColor = vec4(vec3(.012, .014, .035) + s * vec3(1.2, 1.3, 1.7), 1.); }`}));s.position.set(0,1.38,18.92),this.inner.add(s),this.thing({id:`door`,at:[0,1.4,18.8],r:1,near:5,name:`The door`,tap:()=>e.hud.say(e.r.has(`between`)?`You could go back through. It would still be here tomorrow.`:`It’s still open. It’ll stay open. There’s no hurry.`),looks:[`The door you came through. It’s still open, and it doesn’t look worried.`,{when:e=>e.has(`kept`),text:`There’s a small leaf scratched into the door handle, on the outside. Someone held this open for you.`}]});let c=$(0,1.75,.98),l=[{at:$(5.6,1.35,5.4),key:`m1`,start:3},{at:$(-5.8,1.35,5.2),key:`m2`,start:2}],u=$(8.2,11.4,9.4),d=i6(`#ffb866`,.3,.42);d.aim(this.lw(u),this.lw(l[0].at)),d.u.uA.value=.2,e.engine.scene.add(d),this.sunbeams.push(d),l.forEach((t,r)=>{n.at(t.at.x,0,t.at.z,0,()=>{n.lathe(`brass`,[[.36,0],[.34,.06],[.12,.12],[.06,.3],[.05,.8],[.09,.84],[.04,.9]],{c:`#c79a58`},18),n.tube(`brass`,[[-.42,1.36,0],[-.36,1,0],[0,.86,0],[.36,1,0],[.42,1.36,0]],.028,{c:`#c79a58`},24)}),e.walk.circle(this.frame,t.at.x,t.at.z,.4);let i=new K,a=this.kit();a.ring(`brass`,.38,.035,{c:`#e0b36a`},36),a.add(`gold`,new iu(.37,36),{c:`#fff0d6`}),a.add(`brass`,new iu(.37,36).rotateY(Math.PI),{c:`#a87a42`}),a.ball(`brass`,.05,{p:[.42,0,0],c:`#e0b36a`},8),a.ball(`brass`,.05,{p:[-.42,0,0],c:`#e0b36a`},8),i.add(a.build()),i.position.copy(t.at),this.inner.add(i);let o=r?c:l[1].at,s=Math.atan2(o.x-t.at.x,o.z-t.at.z),u=e.r.stepped(`mirrors`,t.key)?0:e.r.m.dials[t.key]??t.start,d=i6(`#ffc070`,.2,.24);d.u.uA.value=0,e.engine.scene.add(d);let f=o6(`#ffcf8a`,1.1,.6),p=new Y(new iu(.42,32).rotateX(-Math.PI/2),new Ss({color:new q(`#ffc978`).multiplyScalar(1.1),transparent:!0,opacity:.6,blending:2,depthWrite:!1}));this.inner.add(f,p),this.mirrors.push({head:i,at:t.at,good:s,k:u,ang:s+u8/8*u,key:t.key,beam:d,coin:f,pool:p,target:o}),this.thing({id:t.key,at:[t.at.x,t.at.y,t.at.z],r:.55,near:4.8,name:r?`The second mirror`:`A brass mirror`,when:()=>!e.r.has(`expected`)||r===0,looks:r?[`A second mirror, facing the wrong way with great confidence.`,{when:e=>e.stepped(`mirrors`,`m1`),text:`The light has found the second mirror. Now it’s only a question of where to send it.`}]:[`A coin of sunlight on the floor, resting somewhere it has no reason to be. The mirror turns, if you ask it.`,{when:e=>e.done(`mirrors`),text:`It holds its angle now. It seems pleased to have been useful.`}],tap:()=>this.turn(r)})}),n.ring(`brass`,.2,.03,{p:[c.x,c.y,c.z+.05],c:`#d9a95a`},24),n.add(`gold`,new iu(.19,24),{p:[c.x,c.y,c.z+.045],c:`#ffe0a0`});for(let e=0;e<12;e++){let t=e/12*u8;n.bar(`brass`,$(Math.cos(t)*.22,c.y+Math.sin(t)*.22,c.z+.05),$(Math.cos(t)*(e%2?.3:.38),c.y+Math.sin(t)*(e%2?.3:.38),c.z+.03),.012,{c:`#d9a95a`},5)}this.hollow=o6(`#ffbd6a`,2.2,1.6),this.hollow.position.copy(c).add($(0,0,.35)),this.hollow.visible=!1,this.inner.add(this.hollow),this.thing({id:`trunk`,at:[0,1.75,1.3],r:.8,near:5.6,name:`A brass sun, set in the bark`,looks:[`A small brass sun, set into the bark. It’s cold. Nothing has reached it for a while.`,{when:e=>e.done(`mirrors`),text:`It’s warm. Behind the little sun there’s a hollow, and in the hollow there’s something waiting.`},{when:e=>e.has(`expected`),text:`The hollow is empty now. The bark has kept the shape of what was in it.`}],tap:()=>{e.r.done(`mirrors`)&&!e.r.joined(`house`)&&!e.r.m.bubbles.includes(`house`)?e.give(`house`):e.r.done(`mirrors`)||e.hud.say(`Cold brass. It’s made to face the light.`)}}),this.emerges([0,4,0],e=>e.done(`mirrors`),(e,n)=>{let r=new q(`#9db04e`),i=new q(`#f0b45a`);for(let e of o.tips)for(let a=0;a<2;a++)n.add(`broad`,{p:{x:e.x+(t()-.5)*.9,y:e.y+(t()-.5)*.7,z:e.z+(t()-.5)*.9},s:1.25+t()*.75,r:[t()-.5,t()*6,t()-.5],c:r.clone().lerp(i,t()*.75).multiplyScalar(.75+t()*.45)});for(let e of o.limbs)t()>.35&&n.add(`broad`,{p:e,s:.8+t()*.6,r:[0,t()*6,0],c:r.clone().lerp(i,t()*.5)});n8(n,`ivy`,o.limbs.filter((e,t)=>t%7==0),1.9,`#8fa851`,t,.9)},{reach:20,seconds:7,glow:`#ffd27a`,shell:!0,onset:()=>{this.awake=1}});let f=o.limbs.filter(e=>e.y>4.2&&e.y<9&&Math.hypot(e.x,e.z)>2.4),p=Array.from({length:11},(e,t)=>f[Math.floor(t/11*f.length)]).filter(Boolean);this.emerges([0,5,0],e=>e.done(`mirrors`),e=>{for(let n of p){let r=.8+t()*1.3;e.bar(`iron`,n,$(n.x,n.y-r,n.z),.008,{c:`#2c2622`},4),t8(e,n.x,n.y-r-.5,n.z,1.1,`#ffb050`,4)}},{reach:16,seconds:9}),p.slice(0,4).forEach(t=>this.lamp([t.x*.6,Math.max(2.4,t.y-1),t.z*.6],`#ffa850`,9,12,()=>+!!e.r.done(`mirrors`))),n.at(16.4,0,2.3,0,()=>{n.lathe(`stone`,[[.4,0],[.4,.2],[.26,.3],[.22,1],[.34,1.12],[.34,1.2]],{c:`#d5c0a0`},8);for(let[e,t]of[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]])n.bar(`brass`,$(e,1.2,t),$(e,1.78,t),.018,{c:`#a57f48`});n.cyl(`brass`,.03,.44,.34,{p:[0,1.95,0],r:[0,Math.PI/4,0],c:`#a57f48`},4),n.box(`glass`,.46,.56,.46,{p:[0,1.49,0],c:`#ffeccc`})}),e.walk.circle(this.frame,16.4,2.3,.4),this.emerges([16.4,1.5,2.3],e=>e.joined(`house`),e=>{e.at(16.4,1.36,2.3,-Math.PI/2,()=>{e.box(`plaster`,.24,.2,.2,{c:`#c9b089`}),e.cyl(`planks`,.015,.2,.14,{p:[0,.17,0],r:[0,Math.PI/4,0],c:`#47586b`},4),e.box(`glow`,.05,.07,.01,{p:[-.05,-.02,.1],c:`#ffb45e`,glow:6}),e.ball(`glow`,.03,{p:[0,0,.16],c:`#ffb45e`,glow:2},6)})},{reach:3,seconds:2}),this.lamp([16.4,1.6,2.6],`#ffa850`,7,8,()=>+!!e.r.joined(`house`)),this.thing({id:`lantern`,at:[16.4,1.5,2.3],r:.6,near:5,name:`The lantern at the gate`,looks:[`A lantern with no flame. The space inside it is the shape of a small house.`,{when:e=>e.has(`expected`),text:`One window lit. You can see it from the far side of the bridge. That’s the point of it.`}],join:()=>{setTimeout(()=>e.understand(`expected`),1500)}}),n.at(-3.9,0,2.6,.7,()=>{n.cyl(`metal`,.17,.19,.3,{p:[0,.15,0],c:`#7ea394`},18),n.ring(`metal`,.16,.018,{p:[-.08,.32,0],r:[0,0,.4],c:`#c9a87a`},20,Math.PI),n.tube(`metal`,[[.16,.08,0],[.3,.2,0],[.42,.4,0]],.022,{c:`#7ea394`}),n.cyl(`metal`,.06,.03,.05,{p:[.44,.43,0],r:[0,0,-.9],c:`#c98f55`},12)}),this.thing({id:`can`,at:[-3.9,.3,2.6],r:.42,near:3.8,name:`A watering can`,looks:[`A watering can. The paint has worn off the handle in exactly one place.`,{when:e=>e.has(`kept`),text:`There, under the handle where the paint has gone: the small leaf. You’d have sworn that wasn’t there before.`},{when:e=>e.has(`between`),text:`It’s full. It was always going to be full.`}],tap:()=>{e.r.has(`kept`)&&e.tellNote(`arrival.can`)||e.hud.say(e.r.has(`kept`)?`A small leaf, scratched with something sharp and a lot of patience.`:`Whoever it was, they came here often.`)}}),this.emerges([0,6,0],e=>e.has(`onething`),e=>{for(let t=0;t<7;t++){let n=-.9+t*.3,r=Math.sin(n)*3.4,i=Math.cos(n)*3.4,a=.5+t*.06;e.bar(`iron`,$(r,5.6,i),$(r,2.9,i),.005,{c:`#3a302a`},4),e.cyl(`brass`,.03,.03,a,{p:[r,2.65-a/2+.25,i],c:`#f0c980`},10,!0)}},{reach:8,seconds:4}),this.thing({id:`chimes`,at:[0,2.55,3.4],r:1,near:6,when:()=>e.r.has(`onething`),name:`Seven chimes`,looks:[`Chimes in the branches. They weren’t here when you left. Or they were, and you hadn’t learned to hear them.`],tap:()=>{[60,64,67].forEach((t,n)=>e.score.bell(t+12,.06,void 0,4+n)),setTimeout(()=>e.score.pluck(48,.12),60),e.hud.say(`C, E and G. The first place is the first chord.`)}}),this.emerges([0,8,0],e=>e.has(`standing`),e=>{for(let n of o.tips)t()>.4&&e.ball(`glow`,.03+t()*.03,{p:[n.x*1.03,n.y+.1,n.z*1.03],c:t()>.5?`#cfe0ff`:`#fff0d0`,glow:5},6)},{reach:14,seconds:5,glow:`#a8c4ff`,shell:!0}),this.thing({id:`view`,at:[0,1.4,-18.6],r:1.6,near:7,name:`Out in the middle`,looks:[`Nothing out there but evening. Although if you hold still, one part of the mist looks paler than the rest.`,{when:e=>e.depth>=1,text:`There’s something out in the middle of everything. It wasn’t there a moment ago. Or you weren’t looking.`},{when:e=>e.depth>=3,text:`A tree. It has more to it every time you turn round.`},{when:e=>e.depth>=5,text:`A willow. Each of its long strands is the colour of somewhere you’ve been.`},{when:e=>e.has(`here`),text:`There’s a path to it now.`}]});for(let e of[-1,1]){wb(n,e*2.2,-18.4,1.15,.2,`#d8c4a6`);for(let t=0;t<3;t++){let r=e*(.13+t*.075),i=e*(.13+(t+1)*.075),a=18.5;n.bar(`iron`,$(Math.sin(r)*a,1,-Math.cos(r)*a),$(Math.sin(i)*a,1,-Math.cos(i)*a),.04,{c:l8}),n.bar(`iron`,$(Math.sin(i)*a,0,-Math.cos(i)*a),$(Math.sin(i)*a,1.05,-Math.cos(i)*a),.04,{c:l8})}}this.dust=r6({n:240,box:[18,9,18],at:[0,.3,0],color:`#ffcf8a`,size:.026,drift:.16,rise:.05,power:.75}),this.inner.add(this.dust,r6({n:90,box:[44,7,44],at:[0,.4,0],color:`#ffd9a0`,size:.03,drift:.3,rise:.12,power:.8,seed:9})),this.shell.add(r.build(),a.build()),this.inner.add(n.build(),i.build())}sunbeams=[];lw(e){return this.w(e.x,e.y,e.z)}turn(e){let t=this.g,n=this.mirrors[e];t.r.done(`mirrors`)?t.hud.say(`It holds its angle now. It seems pleased to have been useful.`):(e===1&&!t.r.stepped(`mirrors`,`m1`)&&t.hud.say(`It turns easily. No light has reached it yet, so it’s hard to tell if that helped.`),n.k=(n.k+7)%8,t.r.m.dials[n.key]=n.k,t.score.turn(),n.k===0?(e===0||t.r.stepped(`mirrors`,`m1`))&&setTimeout(()=>this.settle(),700):e===0&&t.r.unstep(`mirrors`,`m1`))}settle(){let e=this.g,[t,n]=this.mirrors;t.k===0&&e.r.step(`mirrors`,`m1`)&&(e.score.right(),n.k!==0&&e.hud.say(`It lands on the second mirror, and waits to be told where to go next.`)),t.k===0&&n.k===0&&e.r.step(`mirrors`,`m2`)&&(e.score.right(),this.g.hud.say([`The light reaches the tree.`,`Something in the wood lets out a very long breath.`]))}update(e,t,n){let r=n<62&&!this.g.pocket;for(let e of this.sunbeams)e.visible=r;let i=!0;this.mirrors.forEach((t,n)=>{let a=t.good+t.k*(u8/8)-t.ang;a=Math.atan2(Math.sin(a),Math.cos(a)),t.ang+=a*(1-Math.exp(-6*e)),t.head.rotation.set(-.12,t.ang,0,`YXZ`);let o=t.k===0&&Math.abs(a)<.12,s=r&&(n===0||i),c=o?t.target.clone():$(t.at.x+Math.sin(t.ang)*3.6,.03,t.at.z+Math.cos(t.ang)*3.6);t.beam.visible=t.coin.visible=t.pool.visible=s,s&&(t.beam.aim(this.lw(t.at),this.lw(c)),t.beam.u.uA.value=.24,t.coin.position.copy(c).add($(0,o?0:.06,o&&n===1?.12:0)),t.pool.visible=!o,t.pool.position.copy(c),t.pool.position.y=.025),n===0&&(i=o)});let a=this.g.r.done(`mirrors`)&&!this.g.r.joined(`house`)&&!this.g.r.m.bubbles.includes(`house`);if(this.hollow.visible=a,a&&this.hollow.scale.setScalar(2+Math.sin(t*2)*.25),this.awake>0&&(this.awake-=e*.1),n<12.4)this.g.floor=()=>`stone`;else if(n<21){let e=this.player;this.g.floor=()=>Math.min(Math.abs(e.x),Math.abs(e.z))<1.5?`stone`:`grass`}}},f8=9,p8=6.5,m8=4.6,h8=`#6b4530`,g8=`#5a78bd`,_8=1/11,v8=$(-2.6,.98,-.4),y8=Math.PI*2,b8=$(0,3.35,5.98),x8=$(4.6,2.35,-6.42),S8=$(0,0,6.25),C8=null;function w8(){if(C8)return C8;let e=S2(5);return C8=[0,1,2].map(t=>{let n=document.createElement(`canvas`);n.width=320,n.height=240;let r=n.getContext(`2d`);r.lineCap=`round`;let i=[[`#2c5a86`,`#3f7fa8`,`#9cc4cf`,`#1d3f66`],[`#d9773a`,`#f0a850`,`#b8472e`,`#7a2c34`],[`#d8b24a`,`#efd27c`,`#c99a3a`,`#e6c364`]][t];r.fillStyle=i[0],r.fillRect(0,0,320,240);for(let t=0;t<1100;t++){r.strokeStyle=i[e()*4|0],r.lineWidth=3+e()*4;let t=e()*320,n=e()*240;r.globalAlpha=.7,r.beginPath(),r.moveTo(t,n),r.lineTo(t+14+e()*12,n+(e()-.5)*9),r.stroke()}if(r.globalAlpha=1,t===0&&(r.fillStyle=`#f4ead4`,r.beginPath(),r.moveTo(168,44),r.lineTo(168,150),r.lineTo(92,150),r.fill(),r.fillStyle=`#e3d2ae`,r.beginPath(),r.moveTo(176,62),r.lineTo(176,150),r.lineTo(230,150),r.fill(),r.fillStyle=`#6d3322`,r.beginPath(),r.moveTo(78,160),r.lineTo(248,160),r.lineTo(222,192),r.lineTo(104,192),r.fill()),t===1&&(r.fillStyle=`#3d2140`,r.beginPath(),r.moveTo(0,210),r.lineTo(96,70),r.lineTo(150,142),r.lineTo(214,40),r.lineTo(320,200),r.lineTo(320,240),r.lineTo(0,240),r.fill(),r.fillStyle=`#f7e6c8`,r.beginPath(),r.moveTo(214,40),r.lineTo(240,80),r.lineTo(214,72),r.lineTo(192,78),r.fill()),t===2){r.strokeStyle=`#3b2a1c`,r.lineWidth=17,r.beginPath(),r.moveTo(160,226),r.quadraticCurveTo(150,160,162,110),r.stroke();for(let t=0;t<260;t++){let t=e()*y8,n=Math.sqrt(e())*78;r.fillStyle=[`#23543a`,`#2f6e48`,`#4b8a4e`,`#1b4433`][e()*4|0],r.beginPath(),r.ellipse(160+Math.cos(t)*n*1.15,92+Math.sin(t)*n*.85,11,7,t,0,7),r.fill()}}let a=new Tl(n);return a.colorSpace=dt,a})}var T8=class{g=new K;hour=new K;minute=new K;pic;fire=[];shelf=new K;h=0;open=0;lit=0;want={fire:!1,hour:7,pic:2,open:!1};constructor(e,t,n){Object.assign(this.want,n),this.h=this.want.hour,this.open=+!!this.want.open,this.lit=+!!this.want.fire;let r=e();r.bar(`dark`,$(0,-.08,0),$(0,.27,0),.026,{c:`#151015`}),this.hour.add(r.build());let i=e();i.bar(`dark`,$(0,-.1,0),$(0,.42,0),.016,{c:`#151015`}),this.minute.add(i.build());for(let e of[this.hour,this.minute])e.position.copy(b8).add($(0,0,-.1)),e.rotation.y=Math.PI,this.g.add(e);this.pic=new Y(new Ef(1.6,1.2),new gp({map:w8()[this.want.pic],roughness:.6,emissive:`#ffffff`,emissiveMap:w8()[this.want.pic],emissiveIntensity:.16})),this.pic.position.copy(x8).add($(0,0,.06)),this.g.add(this.pic);for(let e=0;e<7;e++){let t=o6(e%2?`#ff7a2a`:`#ffb14a`,1,1.1);t.position.set(-.42+e*.14,.42,6.15),this.fire.push(t),this.g.add(t)}let a=e();e8(a,2.5,3.1,6,h8,t),this.shelf.add(a.build()),this.shelf.rotation.y=-Math.PI/2,this.g.add(this.shelf)}update(e,t){let n=this.want.hour-this.h;n=(n+18)%12-6,this.h+=n*(1-Math.exp(-4*e)),this.hour.rotation.z=-(this.h/12)*y8,this.minute.rotation.z=-this.h*y8;let r=this.pic.material;r.map!==w8()[this.want.pic]&&(r.map=r.emissiveMap=w8()[this.want.pic],this.pic.rotation.z=.12),this.pic.rotation.z=Q(this.pic.rotation.z,0,5,e),this.open=Q(this.open,+!!this.want.open,.9,e),this.shelf.position.set(8.64,0,-this.open*2.75),this.lit=Q(this.lit,+!!this.want.fire,2.5,e),this.fire.forEach((e,n)=>{e.visible=this.lit>.02;let r=(.5+.22*Math.sin(t*(6+n)+n*2))*this.lit;e.scale.set(r,r*1.7,1),e.position.y=.32+r*.42})}};function E8(e,t,n){e.box(`planks`,18,.1,p8*2,{p:[0,-.05,0],c:`#b87a52`});let r=(t,n,r,i,a,o)=>e.box(`damask`,t,n,.12,{p:[r,i,a],r:[0,o,0],c:g8}),i=(t,n,r,i)=>e.at(n,0,r,i,()=>{e.box(`planks`,t,1,.08,{p:[0,.5,.06],c:h8}),e.box(`planks`,t,.08,.15,{p:[0,1.02,.09],c:`#7d523a`}),e.box(`planks`,t,.18,.13,{p:[0,.09,.09],c:`#54331f`});for(let n=0;n<Math.floor(t/.9);n++)e.box(`planks`,.62,.56,.04,{p:[-t/2+(n+.5)*(t/Math.floor(t/.9)),.54,.11],c:`#7d523a`});e.box(`plaster`,t,.22,.22,{p:[0,4.489999999999999,.1],c:`#c4b291`}),e.box(`plaster`,t,.1,.12,{p:[0,4.3,.06],c:`#c4b291`})});r(18,m8,0,m8/2,p8,0),i(18,0,6.44,Math.PI);for(let[e,t]of[[5.2,3.9],[5.2,-3.9]])r(e,m8,-9,m8/2,t,Math.PI/2),i(e,-8.94,t,Math.PI/2);r(2.6,1.6999999999999997,-9,3.75,0,Math.PI/2);for(let e of[3.75,-3.75])r(5.5,m8,f8,m8/2,e,Math.PI/2),i(5.5,8.94,e,-Math.PI/2);if(r(2,1.6999999999999997,f8,3.75,0,Math.PI/2),!n){for(let[e,t]of[[5.4,-6.3],[7.4,5.3]])r(e,m8,t,m8/2,-6.5,0),i(e,t,-6.44,0);r(5.2,.9,-1,.45,-6.5,0),r(5.2,.7,-1,4.25,-6.5,0),e.box(`planks`,18,.1,p8*2,{p:[0,4.6499999999999995,0],c:`#4a2f22`});for(let t=-4;t<=4;t++)e.soft(`planks`,.24,.28,p8*2,{p:[t*2,4.4799999999999995,0],c:`#5a3826`});for(let t=0;t<=5;t++)e.box(`planks`,.09,3,.12,{p:[-3.6+t*1.04,2.4,-6.5],c:h8});for(let t of[.92,2.6,3.88])e.box(`planks`,5.2,.09,.14,{p:[-1,t,-6.5],c:h8});e.box(`glass`,5.2,3,.02,{p:[-1,2.4,-6.5],c:`#cfe0f0`})}e.box(`fabric`,6,.03,4.4,{p:[3.4,.02,0],c:`#c05a42`}),e.box(`fabric`,6.3,.02,4.7,{p:[3.4,.012,0],c:`#8a5a34`}),e.box(`fabric`,4.4,.025,3.4,{p:[v8.x,.015,v8.z],c:`#6a6f9c`}),e.at(0,0,6.4,Math.PI,()=>{for(let t of[-1,1])e.soft(`marble`,.42,1.5,.5,{p:[t*.92,.75,.2],c:`#a79a92`}),e.lathe(`marble`,[[.1,0],[.13,.08],[.09,.2],[.08,1],[.13,1.1],[.13,1.2]],{p:[t*.92,.15,.48],c:`#c9bdb2`},12);e.soft(`marble`,2.6,.32,.55,{p:[0,1.62,.22],c:`#b5a89f`}),e.soft(`marble`,3,.1,.72,{p:[0,1.83,.28],c:`#d2c7bd`}),e.box(`dark`,1.45,1.46,.08,{p:[0,.73,.02],c:`#16100f`}),e.box(`paving`,2.9,.06,.9,{p:[0,.03,.8],c:`#7d706a`});for(let t=0;t<4;t++)e.cyl(`bark`,.07,.08,.95,{p:[0,.16+(t>1?.13:0),.2+t%2*.17],r:[0,t*.18,Math.PI/2],c:`#7a5a44`},8);for(let t of[-1,1])e.lathe(`brass`,[[.09,0],[.07,.03],[.02,.07],[.025,.28],[.05,.31]],{p:[t*1.2,1.88,.3],c:`#c9a05c`},12),e.cyl(`plaster`,.022,.024,.16,{p:[t*1.2,2.26,.3],c:`#efe3c8`},8),e.ball(`glow`,.022,{p:[t*1.2,2.37,.3],s:[1,1.8,1],c:`#ffb65a`,glow:5},6)}),e.at(b8.x,b8.y,b8.z,Math.PI,()=>{e.add(`plaster`,new iu(.55,40),{p:[0,0,.05],c:`#f4e8cb`}),e.ring(`brass`,.58,.06,{p:[0,0,.05],c:`#c99a52`},48),e.cyl(`planks`,.7,.72,.2,{p:[0,0,-.08],r:[Math.PI/2,0,0],c:h8},40);for(let t=0;t<12;t++){let n=t/12*y8;e.box(`dark`,t%3?.02:.045,t%3?.08:.14,.01,{p:[Math.sin(n)*.45,Math.cos(n)*.45,.06],r:[0,0,-n],c:t?`#1c1418`:`#a8321f`})}}),e.at(x8.x,0,-6.08,0,()=>{e.soft(`planks`,2.2,1.12,.6,{p:[0,.6,0],c:`#7a4a30`}),e.soft(`planks`,2.36,.06,.7,{p:[0,1.19,0],c:`#8d5a3a`});for(let t=0;t<3;t++)for(let n of[-.53,.53])e.soft(`planks`,.98,.29,.04,{p:[n,.27+t*.34,.3],c:`#91603f`}),e.ball(`brass`,.028,{p:[n,.27+t*.34,.34],c:`#e0b56a`},8)}),e.at(x8.x,x8.y,-6.4,0,()=>{for(let[t,n,r,i]of[[0,.67,1.92,.16],[0,-.67,1.92,.16],[-.88,0,.16,1.5],[.88,0,.16,1.5]])e.soft(`gold`,r,i,.11,{p:[t,n,.02],c:`#c99a4c`},.03)});for(let[r,i,a,o]of[[-5.7,5.4,6.08,Math.PI],[5.7,5.4,6.08,Math.PI]])e.at(r,0,a,o,()=>{for(let r=0;r<4;r++){let a=.5+r*.86;if(e.box(`planks`,i,.05,.62,{p:[0,a,0],c:h8}),r<3){let r=n?4:6;for(let o=0;o<r;o++)nx(e,-i/2+(o+.5)*(i/r),a+.025,.02,.5+t()*.24,t,n)}}for(let t of[-1,0,1])e.box(`planks`,.07,3.2,.62,{p:[t*i/2,1.7,0],c:h8});e.soft(`planks`,i+.2,.14,.74,{p:[0,3.36,0],c:`#7d523a`})});e.at(-7.4,0,-6.05,0,()=>e8(e,2,3.1,6,h8,t)),e.at(6.4,0,2.2,-2.4,()=>{e.soft(`fabric`,.9,.24,.85,{p:[0,.42,0],c:`#58885e`},.08),e.soft(`fabric`,.95,.95,.22,{p:[0,.86,-.42],r:[-.16,0,0],c:`#58885e`},.09);for(let t of[-1,1])e.soft(`fabric`,.2,.36,.86,{p:[t*.5,.6,0],c:`#4c7a53`},.08);for(let t of[-.4,.4])for(let n of[-.36,.36])e.cyl(`planks`,.035,.022,.3,{p:[t,.15,n],c:`#4a2f22`},8)}),e.at(v8.x,0,v8.z,0,()=>{e.soft(`planks`,2.3,.12,1.75,{p:[0,.86,0],c:`#5d3a28`}),e.soft(`planks`,2.1,.7,1.55,{p:[0,.45,0],c:`#4a2e20`}),e.soft(`planks`,2.34,.12,1.78,{p:[0,.06,0],c:`#5d3a28`});for(let t of[-1.1,1.1])for(let n of[-.82,.82])e.bar(`brass`,$(t,.92,n),$(t,1.86,n),.016,{c:`#c99a52`});for(let t of[.93,1.86]){for(let n of[-.82,.82])e.bar(`brass`,$(-1.1,t,n),$(1.1,t,n),.016,{c:`#c99a52`});for(let n of[-1.1,1.1])e.bar(`brass`,$(n,t,-.82),$(n,t,.82),.016,{c:`#c99a52`})}if(!n){e.box(`glass`,2.2,.93,.01,{p:[0,1.4,.82],c:`#dfe8f4`});for(let t of[-1.1,1.1])e.box(`glass`,.01,.93,1.64,{p:[t,1.4,0],c:`#dfe8f4`})}})}var ex=[`#b98a62`,`#8f9aa8`,`#c9a878`,`#a8674f`,`#7f9484`,`#d2bfa0`],tx=[`#3f4a5e`,`#6a3a34`,`#4c5a48`,`#54404a`];function nx(e,t,n,r,i,a,o){let s=ex[a()*6|0],c=tx[a()*4|0],l=.36+a()*.18,u=.26+a()*.08,d=i*.58;if(e.box(`plaster`,l,d,u,{p:[t,n+d/2,r],c:s}),a()>.4?e.cyl(`planks`,.02,l*.78,i*.4,{p:[t,n+d+i*.2,r],r:[0,Math.PI/4,0],s:[1,1,u/l*1.15],c},4):(e.cyl(`planks`,l*.5,l*.76,i*.26,{p:[t,n+d+i*.13,r],r:[0,Math.PI/4,0],s:[1,1,u/l*1.15],c},4),e.box(`planks`,l*.66,.02,u*.7,{p:[t,n+d+i*.27,r],c})),o){e.box(`glow`,l*.7,d*.5,.01,{p:[t,n+d*.5,r+u/2+.005],c:`#ffa24a`,glow:1.3});return}e.box(`stone`,.05,i*.3,.05,{p:[t+l*.28,n+d+i*.22,r],c:`#7a5a4c`});let f=2+(a()*2|0);for(let i=0;i<2;i++)for(let o=0;o<f;o++){let s=t+(o-(f-1)/2)*(l/f),c=n+d*(.27+i*.46),p=a()>.16;e.box(p?`glow`:`dark`,.055,.075,.01,{p:[s,c,r+u/2+.004],c:p?`#ffa24a`:`#141826`,glow:p?1.7+a()*1.6:1}),e.box(`plaster`,.075,.012,.022,{p:[s,c-.045,r+u/2+.006],c:`#e6d8bc`})}e.box(`plaster`,l*1.06,.016,u*1.08,{p:[t,n+d*.5,r],c:`#e6d8bc`})}var rx=class extends o8{real;small;you;other;opening=-1;build(){let{g:e}=this,t=S2(8),n=this.kit(),r=this.kit(),i=this.leaves(),a=this.frame,o=()=>e.r.has(`listening`);yb(r,21,8,{mat:`ground`,c:`#5f6d58`,rim:`#7d6a78`}),e.walk.disc(a,0,0,19.7),E8(n,S2(4),!1);let s=9.25,c=6.75;for(let[e,t,n,i]of[[2*s,0,c,0],[2*s,0,-6.75,0]])r.box(`plaster`,e,8-(n<0?4.2:0),.28,{p:[t,n<0?6.1:4,n],r:[0,i,0],c:`#7f7390`});for(let[e,t]of[[5.6,-6.45],[7.6,5.45]])r.box(`plaster`,e,4.2,.28,{p:[t,2.1,-6.75],c:`#7f7390`});r.box(`plaster`,5.2,.9,.28,{p:[-1,.45,-6.75],c:`#7f7390`});for(let e of[-1,1]){for(let t of[-1,1])r.box(`plaster`,.28,8,5.45,{p:[e*s,4,t*8.05/2],c:`#7f7390`});r.box(`plaster`,.28,5.1,2.6,{p:[e*s,2.9+2.55,0],c:`#7f7390`}),r.at(e*9.35,0,0,e*Math.PI/2,()=>{Cb(r,`planks`,2.1,2.9,.2,.5,{c:`#c9b494`});for(let e of[-1,1])r.lathe(`plaster`,[[.2,0],[.2,.1],[.12,.18],[.11,2.7],[.18,2.8],[.2,2.95]],{p:[e*1.75,0,1.5],c:`#c9b494`},14),t8(r,e*1.35,2.1,.35,1,`#ff9a4e`,3);r.soft(`planks`,4.4,.16,2.1,{p:[0,3.02,.8],c:`#5a4a68`}),r.box(`paving`,3.4,.12,2.2,{p:[0,-.02,.9],c:`#9a8e96`}),r.box(`paving`,2.6,.1,9,{p:[0,-.04,6],c:`#a0949c`})})}let l=(e,t,n,i,a)=>r.at(e,t,i,n,()=>{r.box(a?`glow`:`dark`,.8,1.5,.05,{p:[0,0,.13],c:a?`#ff9f4c`:`#1a1c34`,glow:a?1.1:1});for(let[e,t,n,i]of[[0,.8,1.12,.12],[0,-.82,1.16,.14],[-.47,0,.12,1.6],[.47,0,.12,1.6],[0,0,.05,1.5],[0,.1,.8,.05]])r.box(`plaster`,n,i,.1,{p:[e,t,.17],c:`#cdbb9c`});r.cyl(`plaster`,.02,.6,.26,{p:[0,.98,.16],s:[1,1,.24],c:`#cdbb9c`},4)});for(let e=0;e<6;e++){let n=-7.2+e*2.88;l(n,6.3,0,c,t()>.35),l(n,6.3,Math.PI,-6.75,t()>.35),l(n,2.3,0,c,!1)}for(let e of[-1,1])for(let n of[-4.4,4.4,0])l(e*s,6.3,e*Math.PI/2,n,t()>.3);for(let e of[4.8,8])if(r.box(`plaster`,19.2,.26,14.2,{p:[0,e,0],c:`#cdbb9c`}),e>6)for(let t=0;t<44;t++){let n=t/44,i=t%2?1:-1;r.box(`plaster`,.12,.26,.3,{p:[-9.25+n*2*s+.2,e-.24,i*6.95],c:`#cdbb9c`})}let u=new au(.78,1,1,4,1).rotateY(Math.PI/4);r.add(`planks`,u,{p:[0,9.35,0],s:[9.45*Math.SQRT2,2.5,6.95*Math.SQRT2],c:`#4b5670`}),r.box(`iron`,s*1.6,.08,c*1.6,{p:[0,10.629999999999999,0],c:`#2b2a3a`});for(let e=0;e<26;e++)for(let t of[-1,1]){let n=-7.215+e/25*s*1.56;r.bar(`iron`,$(n,10.6,t*c*.78),$(n,11.149999999999999+e%2*.16,t*c*.78),.022,{c:`#2b2a3a`},4)}for(let e of[-1,1])r.bar(`iron`,$(-7.215,11,e*c*.78),$(s*.78,11,e*c*.78),.022,{c:`#2b2a3a`},4);for(let e of[-1,1])for(let t of[-5,0,5])r.at(t,9.2,e*6.4,e>0?0:Math.PI,()=>{r.box(`plaster`,1.3,1.5,1.1,{p:[0,0,.1],c:`#cdbb9c`}),r.box(`glow`,.7,1,.04,{p:[0,-.05,.67],c:`#ff9f4c`,glow:1.1}),r.box(`plaster`,.05,1,.06,{p:[0,-.05,.7],c:`#cdbb9c`}),r.cyl(`planks`,.03,1.02,.65,{p:[0,1.06,.1],r:[0,Math.PI/4,0],c:`#4b5670`},4)});for(let[e,t]of[[-6.5,2],[6.5,-2.5]])r.box(`stone`,.9,3.4,.9,{p:[e,10.7,t],c:`#8a5b50`}),r.box(`stone`,1.1,.2,1.1,{p:[e,12.3,t],c:`#8a5b50`});for(let[n,o]of[[.5,16],[-.55,16.5],[2.6,16.5],[-2.55,16]]){let s=Math.sin(n)*o,c=Math.cos(n)*o,l=bb(r,s,0,c,{h:11,r:.36,seed:n*60+300,c:`#6b5560`,levels:4,splits:2,spread:1});e.walk.circle(a,s,c,.5);for(let e of[...l.tips,...l.limbs])t()>.3&&i.add(`broad`,{p:e,s:1.5+t()*.8,r:[t(),t()*6,t()],c:[`#a8553c`,`#c9743c`,`#7a4a48`,`#8a6a3a`][t()*4|0]})}for(let e=0;e<420;e++){let e=t()*y8,n=9+t()*11,r=Math.sin(e)*n,a=Math.cos(e)*n;Math.abs(r)<9.9&&Math.abs(a)<7.3||Math.abs(a)<1.7||i.add(t()>.12?`grass`:`blossom`,{p:{x:r,y:-.05,z:a},s:.55+t()*.5,sy:.3+t()*.35,r:[0,t()*6,0],c:t()>.12?new q(`#6d7a58`).multiplyScalar(.7+t()*.6):`#b7a0d8`})}for(let e=0;e<15;e++)n8(i,`ivy`,[{x:-8.85+t()*5,y:7.6-t()*2,z:6.93}],4,`#5f7a52`,t,1.8);for(let e=0;e<60;e++){let e=t()*y8;n8(i,`ivy`,[{x:Math.sin(e)*20.6,y:-.55,z:Math.cos(e)*20.6}],3,`#5a6b56`,t,1.7)}for(let t of[-1,1]){e.walk.box(a,0,t*6.6,18.9,.7);for(let n of[-1,1])e.walk.box(a,t*9.1,n*7.55/2,.6,5.45)}e.walk.box(a,8.7,0,.9,2.6,()=>!o()),e.walk.box(a,0,6,17.6,.9),e.walk.box(a,0,5.7,2.9,1.2),e.walk.box(a,v8.x,v8.z,2.4,1.8),e.walk.box(a,x8.x,-6.05,2.4,.8),e.walk.box(a,-7.4,-6.05,2.1,.6),e.walk.circle(a,6.4,2.2,.75),e.walk.box(a,8.65,-2.9,.6,2.8,o),n.at(-1,0,-6.05,0,()=>{n.soft(`planks`,4.9,.1,.62,{p:[0,.86,0],c:`#7d523a`});for(let e of[-2.3,-.8,.8,2.3])n.lathe(`planks`,[[.05,0],[.07,.1],[.04,.3],[.07,.6],[.06,.82]],{p:[e,0,.1],c:h8},10)}),e.walk.box(a,-1,-6.05,4.9,.75),l4.forEach((e,t)=>{let r=-3.1+t*.7,i=u4[e].color;n.at(r,.92,-6,0,()=>ix(n,t)),this.emerges([r,1.05,-6],e=>e.has(_3[t]),e=>e.at(r,.92,-6,0,()=>{e.ball(`glow`,.028,{p:[0,.12,.02],c:i,glow:6},8),e.ring(`glow`,.2,.004,{p:[0,.008,0],r:[Math.PI/2,0,0],c:i,glow:2},32)}),{reach:1.8,seconds:2,glow:i})}),this.thing({id:`shelf`,at:[-1,1.1,-6],r:1.5,near:4.2,name:`Seven small places`,looks:[`Seven small places on a shelf. One of them has a tiny tree under a dome of glass, and its light is on.`,{when:e=>e.depth>=3,text:`More of them are lit now. You recognise the ones that are.`},{when:e=>e.has(`standing`),text:`They’re set out in a line, but the dust says they used to stand in a circle.`},{when:e=>e.has(`here`),text:`All seven. And between them, where the shelf is bare, somebody has polished the wood.`}],tap:()=>{e.r.has(`onething`)&&e.tellNote(`house.shelf`)||e.hud.say(e.r.depth>=2?`${e.r.m.understood.filter(e=>e!==`between`).length} of seven are awake.`:`The glass dome is the size of an egg cup. There’s a path to it, and a door left open.`)}});let d=()=>new y6,f=o();this.real=new T8(d,S2(12),{fire:e.r.stepped(`room`,`fire`),hour:e.r.stepped(`room`,`clock`)?7:e.r.m.dials.clock??3,pic:e.r.stepped(`room`,`painting`)?2:e.r.m.dials.picture??0,open:f}),this.small=new T8(d,S2(12),{fire:!0,open:f}),this.inner.add(this.real.g);let p=new K;p.position.copy(v8),p.scale.setScalar(_8);let m=this.kit();E8(m,S2(4),!0),m.box(`glow`,.5,.2,.4,{p:[v8.x,1.1,v8.z],c:`#ffb870`,glow:2}),p.add(m.build({shadow:!1}),this.small.g),this.inner.add(p),this.you=new K,this.you.add(o6(`#fff0c8`,2.6,1.6),new Y(new rp(.2,10,8),new Ss({color:new q(5,4,2.6)}))),p.add(this.you),this.other=o6(`#a8ffe0`,2.6,1.6),p.add(this.other),this.thing({id:`model`,at:[v8.x,1.2,v8.z],r:.95,near:4.4,name:`The model in the case`,looks:[`A model of a room, in a glass case. It’s very good. It’s this room.`,{when:e=>e.stage(`house.model`)===`curious`||e.count(`room`)>0,text:`The model has a fire lit. It also has its own opinion about the time, and about which picture belongs over the drawers.`},{when:e=>e.has(`listening`),text:`The speck of light moves when you move. It stops when you stop. It seems glad of the company.`},{when:e=>e.has(`here`),text:`There are two specks of light in the model now. One of them is you.`}],tap:()=>{let t=this.player,n=Math.abs(t.x-v8.x)*.75>Math.abs(t.z-v8.z)?$(Math.sign(t.x-v8.x)*1.15,0,0):$(0,0,Math.sign(t.z-v8.z)*.95),r=$(v8.x+n.x,1.95,v8.z+n.z);e.lean={eye:this.w(r.x,r.y,r.z),at:this.w(v8.x-n.x*.1,1.08,v8.z-n.z*.1)}}});let h=()=>{this.sync(),e.r.done(`room`)&&!o()&&(this.opening=0)};this.thing({id:`hearth`,at:[0,.8,S8.z-.2],r:.9,near:4.6,name:`The hearth`,looks:[`The hearth is laid and ready, but nobody has lit it.`,{when:e=>e.stepped(`room`,`fire`),text:`The fire has caught. In the model, for once, nothing had to change.`},{when:e=>e.has(`onething`),text:`If you listen, the fire is crackling in time.`}],tap:()=>{e.r.step(`room`,`fire`)&&(e.score.bloom(),e.score.right(),h())}}),this.thing({id:`clock`,at:[b8.x,b8.y,b8.z-.2],r:.7,near:6,name:`The clock`,looks:[`A clock that has stopped. It isn’t embarrassed about it.`,{when:e=>e.stepped(`room`,`clock`),text:`Seven o’clock, in both rooms. An hour when the light is good and nobody has to be anywhere.`}],tap:()=>{if(e.r.stepped(`room`,`clock`))return;let t=(this.real.want.hour+1)%12;this.real.want.hour=t,e.r.m.dials.clock=t,e.score.click(),t===7&&e.r.step(`room`,`clock`)&&(e.score.right(),h())}}),this.thing({id:`picture`,at:[x8.x,x8.y,x8.z+.2],r:.95,near:5,name:`The picture over the drawers`,looks:[`A picture on a turning frame, with others behind it. It’s showing a ship.`,{when:e=>e.stepped(`room`,`painting`),text:`A tree on a gold ground. You’ve met it.`}],tap:()=>{if(e.r.stepped(`room`,`painting`))return;let t=(this.real.want.pic+1)%3;this.real.want.pic=t,e.r.m.dials.picture=t,e.score.turn(),t===2&&e.r.step(`room`,`painting`)&&(e.score.right(),h())}}),this.thing({id:`case`,at:[8.4,1.6,0],r:1.1,near:4.4,when:()=>!o(),name:`A bookcase`,looks:[`A bookcase with a draught coming from behind it.`],tap:()=>e.hud.say(`It won’t be pushed. It looks like it’s waiting for something to be right.`)}),n.at(.75,1.88,6.08,0,()=>{n.cyl(`planks`,.055,.055,.02,{p:[0,.01,0],c:`#c99a6a`},14),n.cyl(`fabric`,.036,.036,.09,{p:[0,.065,0],c:`#4a78c8`},14),n.cyl(`planks`,.055,.055,.02,{p:[0,.12,0],c:`#c99a6a`},14)}),this.thing({id:`spool`,at:[.75,1.96,6.08],r:.25,near:3.6,name:`A spool of thread`,looks:[`A spool of blue thread. About a third of it has gone into something.`,{when:e=>e.has(`kept`),text:`The leaf again, on the end of the spool. And under the armrest of the chair, a neat blue mend.`}]}),this.emerges([-.75,2,6.08],e=>e.has(`onething`),e=>e.at(-.75,1.88,6.08,0,()=>{e.soft(`planks`,.26,.1,.18,{p:[0,.05,0],c:`#8a4a34`},.015),e.lathe(`gold`,[[0,.1],[.05,.11],[.02,.15],[.016,.2],[.028,.25],[.012,.28],[.022,.31],[0,.34]],{c:`#ffd890`},12)}),{reach:2.4,seconds:2}),this.thing({id:`box`,at:[-.75,2.05,6.08],r:.28,near:4,when:()=>e.r.has(`onething`),name:`A music box`,looks:[`The tune is home. It doesn’t wait where the missing note was any more. It leans on it.`],tap:()=>[64,67,71,74,71,67,64].forEach((t,n)=>setTimeout(()=>e.score.bell(t+12,.05),n*260))}),n.at(2.4,3.2,0,0,()=>{n.bar(`brass`,$(0,.3,0),$(0,1.4,0),.02,{c:`#b98a48`}),n.ring(`brass`,.7,.025,{r:[Math.PI/2,0,0],c:`#b98a48`},40),n.ball(`brass`,.1,{p:[0,.3,0],c:`#b98a48`});for(let e=0;e<8;e++){let t=e/8*y8,r=Math.cos(t)*.7,i=Math.sin(t)*.7;n.bar(`brass`,$(0,.3,0),$(r,0,i),.01,{c:`#b98a48`},4),n.cyl(`plaster`,.02,.022,.13,{p:[r,.08,i],c:`#efe3c8`},8),n.ball(`glow`,.024,{p:[r,.19,i],s:[1,1.8,1],c:`#ffb65a`,glow:5},6)}}),this.lamp([2.4,3,0],`#ffae6a`,46,17),this.lamp([v8.x,2.5,v8.z],`#ffd0a0`,17,9),this.lamp([0,.9,5.4],`#ff8440`,34,12,()=>+!!e.r.stepped(`room`,`fire`)),this.lamp([-5.7,2,4.9],`#ffa050`,22,10),this.lamp([5.7,2,4.9],`#ffa050`,22,10),this.lamp([-1,1.9,-5.3],`#ffbe88`,13,8),this.lamp([-10.4,2.3,0],`#ff9a4e`,14,10),this.lamp([10.4,2.3,0],`#ff9a4e`,8,9),this.shell.add(r.build(),i.build()),this.inner.add(n.build(),r6({n:120,box:[16,4,12],at:[0,.2,0],color:`#ffc68a`,size:.016,drift:.12,rise:.02,power:.5})),this.sync()}sync(){let e=this.g;this.real.want.fire=e.r.stepped(`room`,`fire`),this.real.want.open=this.small.want.open=e.r.has(`listening`)}update(e,t,n){if(n>40)return;let r=this.g,i=this.player;this.real.update(e,t),this.small.update(e,t),this.you.position.set(mn.clamp(i.x,-8.6,8.6),.9,mn.clamp(i.z,-6.1,6.1));let a=r.r.has(`here`);this.other.visible=a,a&&this.other.position.copy(this.you.position).add($(Math.sin(t*.4)*.5+1.1,0,Math.cos(t*.33)*.6));let o=Math.abs(i.x)<f8&&Math.abs(i.z)<p8;if(n<21&&(r.floor=()=>o?`wood`:Math.abs(i.z)<1.4?`stone`:`grass`),this.opening>=0){let t=this.opening;this.opening+=e,t<.9&&this.opening>=.9&&(r.lean=null,this.real.want.open=this.small.want.open=!0,r.score.turn(),r.hud.say(`Two rooms, agreeing. Behind you, something heavy decides to move.`)),this.opening>3.6&&(this.opening=-1,r.understand(`listening`))}}};function ix(e,t){if(e.cyl(`planks`,.2,.21,.02,{c:`#5a3826`},24),t===0){e.ring(`iron`,.14,.004,{p:[0,.03,0],r:[Math.PI/2,0,0],c:`#4d6b60`});for(let t=0;t<6;t++)e.ring(`iron`,.14,.003,{p:[0,.04,0],r:[0,t/6*Math.PI,0],c:`#4d6b60`},20,Math.PI);e.cyl(`bark`,.008,.016,.08,{p:[0,.05,0],c:`#8a6a52`},6),e.ball(`fabric`,.045,{p:[0,.11,0],c:`#c9a848`},8)}if(t===1){e.box(`plaster`,.2,.12,.14,{p:[0,.07,0],c:`#7f7390`}),e.cyl(`planks`,.11,.15,.07,{p:[0,.165,0],r:[0,Math.PI/4,0],s:[1,1,.75],c:`#4b5670`},4);for(let t of[-.06,0,.06])e.box(`glow`,.024,.036,.004,{p:[t,.08,.071],c:`#ff9f4c`,glow:1.4})}if(t===2){for(let t=0;t<6;t++){let n=t*1.05+.3;e.cyl(`ground`,.002,.045,.17,{p:[Math.cos(n)*.13,.1,Math.sin(n)*.13],c:`#5f9a8a`},7)}e.box(`planks`,.07,.025,.05,{p:[0,.045,0],c:`#1d2030`}),e.box(`planks`,.07,.004,.05,{p:[.01,.08,0],r:[0,0,.6],c:`#1d2030`})}if(t===3){e.cyl(`stone`,.15,.17,.14,{p:[0,.08,0],c:`#8a8c9c`},20,!0);for(let[t,n,r,i]of[[0,.17,0,.035],[.06,.12,.04,.02],[-.06,.2,.03,.022]])e.ball(`crystal`,i,{p:[t,n,r],c:`#bcd0ff`},10)}if(t===4)for(let t of[-.07,.07])Cb(e,`stone`,.17,.2,.025,.03,{p:[0,.01,t],c:`#a8a294`},!0);if(t===5){e.cyl(`glass`,.12,.12,.26,{p:[0,.03,0],r:[Math.PI/2,0,0],c:`#e8f4ff`},18);for(let t=0;t<4;t++)e.ring(`iron`,.12,.004,{p:[0,.03,-.12+t*.08],c:`#e6dcd2`},20,Math.PI);for(let t=0;t<9;t++)e.ball(`fabric`,.02,{p:[(t%3-1)*.055,.03,(Math.floor(t/3)-1)*.07],c:[`#ff8fc0`,`#ffb04a`,`#a87fe0`][t%3]},6)}t===6&&(e.box(`crystal`,.18,.18,.18,{p:[0,.1,0],c:`#b8e8c8`}),e.box(`gold`,.06,.09,.008,{p:[0,.08,0],c:`#d9aa5a`}))}var ax=(()=>{let e=null;return()=>{if(e)return e;let t=new Ef(1,1,8,12),n=t.attributes.position,r=new Float32Array(n.count*3);for(let e=0;e<n.count;e++){let t=n.getX(e)*2,i=n.getY(e)+.5,a=.36*Math.sin(Math.PI*Math.min(1,.06+i*.93))**.72*(1.1-i*.25);n.setXYZ(e,t*a,i,-.17*(1-t*t)*Math.sin(i*2.6)+i**4*.2+.02*Math.sin(t*9+i*5)*i);let o=.86+.14*Math.cos(t*16)*(1-i),s=(.42+i*.62)*o;r[e*3]=s,r[e*3+1]=s*(.72+i*.3),r[e*3+2]=s*(.85+i*.15)}return t.setAttribute(`color`,new eo(r,3)),t.computeVertexNormals(),e=t}})(),ox=class{size;rows;g=new K;mesh;at=-1;glow;m=new G;q=new hn;e=new yr;constructor(e,t,n=[6,6,5]){this.size=t,this.rows=n,this.glow=n3(new gp({color:e,vertexColors:!0,side:2,roughness:.55,emissive:e,emissiveIntensity:.1}),{}),this.mesh=new wc(ax(),this.glow,n.reduce((e,t)=>e+t)),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.g.add(this.mesh),this.set(0)}set(e){if(Math.abs(e-this.at)<.002)return;this.at=e;let t=0;this.rows.forEach((n,r)=>{for(let i=0;i<n;i++,t++){let a=(i+r*.5)/n*Math.PI*2,o=-.06+e*(1.18-r*.36),s=this.size*(1-r*.17);this.e.set(o,a,0,`YXZ`),this.q.setFromEuler(this.e),this.m.compose(new U(Math.sin(a)*.05*this.size*(1-r*.25),r*.03*this.size,Math.cos(a)*.05*this.size*(1-r*.25)),this.q,new U(s*(.8+e*.45),s,s)),this.mesh.setMatrixAt(t,this.m)}}),this.mesh.instanceMatrix.needsUpdate=!0,this.glow.emissiveIntensity=.08+e*.42}get open(){return this.at}},sx=Math.PI*2,cx=[60,62,64,65,67,69,71],lx=[`C`,`D`,`E`,`F`,`G`,`A`,`B`],ux=[`C`,`E minor`,`G`,`B diminished`,`D minor`,`F`,`A minor`],dx=26,fx=1.36,px=.74,mx=[0,2,4,5,7,9,11],hx=class extends o8{stones=[];lit=new Set([0,2,4]);flowers=[];pglow;pressed=[];keyMesh;flies;get awake(){return this.g.r.joined(`tune`)}build(){let{g:e}=this,t=S2(16),n=this.kit(),r=this.kit(),i=this.leaves(),a=this.leaves(),o=this.frame;yb(r,21,21,{mat:`ground`,c:`#4d7a66`,rim:`#4f6670`}),e.walk.disc(o,0,0,19.7);for(let a=0,s=0;a<400&&s<44;a++){let c=t()*sx,l=12.4+t()*8,u=Math.sin(c)*l,d=Math.cos(c)*l;if(!(Math.abs(d)<2.5||Math.abs(u)<2.6&&d<0)&&!this.trunks.some(e=>Math.hypot(e[0]-u,e[1]-d)<1.8)&&(this.trunks.push([u,d]),s++,xb(r,i,u,d,15+t()*7,a+900,t()>.5?`#3f8078`:`#356a72`,`#7a6e74`,.4),e.walk.circle(o,u,d,.45),s%3==0))for(let e=0;e<3;e++){let e=t()*sx;n.tube(`bark`,[[u,.45,d],[u+Math.cos(e)*.7,.16,d+Math.sin(e)*.7],[u+Math.cos(e+.4)*1.5,-.12,d+Math.sin(e+.4)*1.5]],.13,{c:`#6a6068`},8)}}for(let e=0;e<560;e++){let e=t()*sx,n=2.6+Math.sqrt(t())*17.5,r=Math.sin(e)*n,i=Math.cos(e)*n;if(Math.abs(i)<1.3&&Math.abs(r)>5)continue;let o=t();a.add(n>9.5&&o>.6?`fern`:o>.93?`blossom`:`grass`,{p:{x:r,y:-.07,z:i},s:n>9.5&&o>.6?.8+t()*.8:.45+t()*.35,sy:n>9.5&&o>.6?void 0:.2+t()*.3,r:[n>9.5&&o>.6?-.7:0,t()*6,0],c:o>.93?`#bfe9ff`:new q(`#5fa386`).lerp(new q(`#3f7f8f`),t()).multiplyScalar(.7+t()*.6)})}for(let e of[-1,1])for(let r=0;r<11;r++)n.lathe(`paving`,[[0,-.1],[.62,-.08],[.6,.02],[0,.03]],{p:[e*(8.6+r*1.08),0,(t()-.5)*.6],r:[0,t()*6,0],c:`#8aa0a0`},9);for(let e=0;e<20;e++){let e=t()*sx,r=10+t()*8;n.ball(`rock`,.35+t()*.5,{p:[Math.sin(e)*r,0,Math.cos(e)*r],s:[1,.6,1.2],r:[0,t()*6,0],c:`#6f8a88`},9)}this.piano(n),e.walk.box(o,.05,-.75,1.75,2.4),e.walk.box(o,0,1.12,.85,.35),this.pglow=o6(`#ffb95e`,3.4,.5),this.pglow.position.set(0,1.3,-.9),this.inner.add(this.pglow),this.lamp([1.5,2.7,1.5],`#ffb464`,15,13,()=>this.awake?1:.22),this.lamp([0,2.6,5],`#63d9cc`,9,12,()=>this.awake?1:.4);let s=new nu(fx/dx-.003,.02,.15);s.translate(0,0,.075),this.keyMesh=new wc(s,new gp({color:`#fbf4e4`,roughness:.25}),dx),this.keyMesh.position.set(0,.77,.3),this.inner.add(this.keyMesh),this.keys(!0),this.thing({id:`piano`,at:[0,.98,.15],r:.85,near:4.4,name:`The piano`,looks:[`A piano, out here, in tune with the trees and nothing else. One of its strings is waiting.`,{when:e=>e.joined(`tune`),text:`It’s awake. The keys are yours. The stones have started listening.`},{when:e=>e.has(`onething`),text:`Seven chords in a ring. You could begin on any of them and walk home.`}],join:()=>{e.score.hush(.15),[64,67,71,74,71,67].forEach((t,n)=>setTimeout(()=>e.score.pluck(t,.13),300+n*330)),setTimeout(()=>{e.score.pluck(76,.17,void 0,4),e.hud.say([`The missing note was here the whole time.`,`Three of the stones begin to sing.`]),this.heard(),e.score.hush(1)},2500)},tap:e=>this.play(e.ray)}),e.r.m.dials.stones&&(this.lit=new Set(cx.map((e,t)=>t).filter(t=>e.r.m.dials.stones>>t&1))),cx.forEach((t,r)=>{let i=-1.32+r*.44,a=6.2,s=Math.sin(i)*a,c=Math.cos(i)*a+.4,l=1.75-r*.12;n.at(s,0,c,i+Math.PI,()=>{n.lathe(`rock`,[[.46,-.2],[.43,.2],[.38,l*.6],[.29,l*.92],[.12,l],[0,l+.01]],{s:[1,1,.62],r:[0,r,0],c:`#8fa6a6`},9),n.ring(`brass`,.17,.014,{p:[0,l*.66,.27],r:[-.12,0,0],c:`#8fc9b8`},28);for(let e=0;e<=r;e++){let t=e/7*sx;n.ball(`brass`,.016,{p:[Math.sin(t)*.105,l*.66+Math.cos(t)*.105,.285],c:`#cfeee2`},6)}}),e.walk.circle(o,s,c,.42);let u=o6(`#8ff0dc`,1.3,1);u.position.set(s*.93,l*.66,c*.93);let d=new Y(new ep(.5,.62,40).rotateX(-Math.PI/2),new Ss({color:new q(`#8ff0dc`),transparent:!0,blending:2,depthWrite:!1}));d.position.set(s,.05,c),this.inner.add(u,d),this.stones.push({p:$(s,l,c),s:u,on:0,ring:d}),this.thing({id:`stone`+r,at:[s,l*.62,c],r:.5,near:7.5,name:`The ${lx[r]} stone`,looks:r===0?[`A standing stone with a ring cut into it. It hums if you’re near enough, always the same note.`]:[],tap:()=>this.tap(r,t)})}),l4.forEach((r,i)=>{let s=i/7*sx+.45,c=Math.sin(s)*9.4,l=Math.cos(s)*9.4,u=2.3+i%3*.35,d=new ox(u4[r].color,1.15);n.tube(`fabric`,[[c,0,l],[c*1.02+.12,u*.5,l*1.02],[c*.985,u,l*.985]],.045,{c:`#4f9a78`},14);for(let e=0;e<3;e++)a.add(`bigleaf`,{p:{x:c,y:.02,z:l},s:.55,sy:1.15+t()*.4,r:[-.5,s+e*2.1,0],c:`#4a9a84`});d.g.position.set(c*.985,u,l*.985),d.g.rotation.set(.5*Math.cos(s)*-1,0,.5*Math.sin(s)),this.inner.add(d.g),this.flowers.push({b:d,o:+!!e.r.stepped(`chords`,String(i))}),e.walk.circle(o,c,l,.2),this.lamp([c*.93,u+.5,l*.93],u4[r].color,5,7,()=>+!!e.r.stepped(`chords`,String(i))),i===0&&this.thing({id:`flower`,at:[c,u+.4,l],r:.7,near:6,name:`A flower, listening`,looks:[`A flower taller than you, shut tight, with its head on one side. It appears to be listening for something.`,{when:e=>e.count(`chords`)>0,text:`It opened for one chord, and it isn’t going to forget it.`}]})}),n.at(-3.3,0,3.1,.5,()=>{n.lathe(`rock`,[[.4,-.1],[.38,.35],[.3,.46],[0,.48]],{c:`#7c9492`},9),n.at(0,.5,0,0,()=>{n.bar(`brass`,$(-.16,.01,0),$(0,.01,0),.012,{c:`#e2c078`}),n.tube(`brass`,[[.2,.01,-.035],[.03,.01,-.035],[0,.01,0],[.03,.01,.035],[.2,.01,.035]],.009,{c:`#e2c078`},18)})}),e.walk.circle(o,-3.3,3.1,.4),this.thing({id:`fork`,at:[-3.3,.55,3.1],r:.35,near:3.8,name:`A tuning fork`,looks:[`A tuning fork. Still warm, or still ringing. It’s hard to tell which.`,{when:e=>e.has(`kept`),text:`A leaf, scratched on the stem. Somebody tuned this whole wood by ear, on their own, before you came.`}],tap:()=>{e.score.bell(69,.09,void 0,6),e.r.stage(`garden.fork`)===`curious`&&e.hud.say(`A. The note everyone else agrees to agree with.`)}}),this.emerges([0,1,0],e=>e.has(`standing`),e=>{for(let n=0;n<60;n++){let n=t()*sx,r=2.4+t()*6;e.ball(`glow`,.014+t()*.014,{p:[Math.sin(n)*r,.02,Math.cos(n)*r],c:`#bcd3ff`,glow:4},5)}},{reach:12,seconds:4,glow:`#8fb8ff`}),this.thing({id:`ground`,at:[3,.1,3.2],r:1,near:4,when:()=>e.r.has(`standing`),name:`The ground`,looks:[`The sky has started turning up in the grass. From where you’re standing it’s the willow.`]}),this.flies=r6({n:260,box:[34,5,34],at:[0,.2,0],color:`#ffc05e`,size:.05,drift:.35,blink:.75,power:1.5}),this.inner.add(this.flies,r6({n:60,box:[36,1.2,36],at:[0,0,0],color:`#3fb8b0`,size:.9,drift:.05,power:.05})),this.shell.add(r.build(),i.build()),this.inner.add(n.build(),a.build())}trunks=[];piano(e){let t=new ld;t.moveTo(-.76,.3),t.lineTo(-.76,-1.85),t.bezierCurveTo(-.72,-2.08,-.28,-2.08,-.1,-1.85),t.bezierCurveTo(.16,-1.5,.1,-1.05,.42,-.8),t.bezierCurveTo(.68,-.62,.78,-.45,.78,-.2),t.lineTo(.78,.3),t.closePath();let n=(e,n=.015)=>new xf(t,{depth:e,bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelSegments:2,curveSegments:20}).rotateX(Math.PI/2),r=`#1c2340`;e.add(`smoothed`,n(.32),{p:[0,1.06,0],c:r}),e.add(`gold`,new tp(t,20).rotateX(Math.PI/2).scale(.93,1,.93),{p:[0,1.085,-.05],c:`#ffd793`}),e.at(-.76,1.1099999999999999,0,0,()=>e.within(new G().makeRotationZ(.78),()=>{e.add(`smoothed`,n(.025,.008),{p:[.76,.02,0],c:r}),e.add(`smoothed`,new tp(t,20).rotateX(Math.PI/2).scale(.96,1,.96),{p:[.76,-.016,-.03],c:`#f0b45c`});for(let t=0;t<90;t++){let t=Math.random()*.9-.5,n=.1-Math.random()*1.5;t>0&&n<-.9||e.ball(`glow`,.006+Math.random()*.007,{p:[.76+t,-.03,n],c:`#ffcf80`,glow:1.6},4)}}));for(let t=0;t<38;t++){let n=-.66+t*.034,r=-1.8+Math.max(0,t-14)*.052;e.bar(`brass`,$(n,1.105,.1),$(n-.02,1.105,Math.min(-.2,r)),.0025,{c:`#ffe2a8`},3)}e.bar(`brass`,$(.62,1.07,-.35),$(.13,1.98,-.42),.014,{c:`#c79a50`}),e.soft(`smoothed`,1.56,.1,.34,{p:[0,.71,.42],c:r});for(let t of[-.74,.74])e.soft(`smoothed`,.1,.2,.36,{p:[t,.83,.42],c:r});e.soft(`smoothed`,1.4,.16,.03,{p:[0,.87,.31],c:r});for(let t=0;t<25;t++)[2,6].includes(t%7)||e.box(`dark`,.026,.022,.095,{p:[-.68+(t+1)*(fx/dx),.795,.35],c:`#14121c`});e.soft(`smoothed`,1.02,.34,.025,{p:[0,1.29,.16],r:[-.28,0,0],c:r}),e.soft(`gold`,.9,.02,.012,{p:[0,1.16,.21],c:`#d9ab5c`});for(let[t,n]of[[-.62,.32],[.62,.32],[-.42,-1.65]])e.lathe(`smoothed`,[[.05,.05],[.045,.12],[.07,.2],[.05,.3],[.085,.62],[.1,.74]],{p:[t,0,n],c:r},12),e.ball(`brass`,.045,{p:[t,.04,n],c:`#d9ab5c`},8);e.bar(`smoothed`,$(-.09,.1,.05),$(-.13,px,.05),.018,{c:r}),e.bar(`smoothed`,$(.09,.1,.05),$(.13,px,.05),.018,{c:r}),e.soft(`smoothed`,.34,.07,.1,{p:[0,.1,.05],c:r});for(let t of[-.08,0,.08])e.soft(`brass`,.03,.012,.16,{p:[t,.07,.14],c:`#e6bd72`});e.at(0,0,1.12,0,()=>{e.soft(`smoothed`,.8,.07,.36,{p:[0,.42,0],c:r}),e.soft(`fabric`,.76,.09,.33,{p:[0,.49,0],c:`#27407c`},.04);for(let t of[-.34,.34])for(let n of[-.12,.12])e.lathe(`smoothed`,[[.018,0],[.024,.1],[.034,.36],[.03,.4]],{p:[t,0,n],c:r},8)})}keys(e=!1){if(!e&&!this.pressed.length)return;let t=new G;for(let e=0;e<dx;e++){let n=this.pressed.find(t=>t.k===e);t.makeRotationX(n?.06*Math.min(1,n.t*6):0),t.setPosition(-.68+(e+.5)*(fx/dx),n?-.006:0,0),this.keyMesh.setMatrixAt(e,t)}this.keyMesh.instanceMatrix.needsUpdate=!0}press(e,t=.16){this.pressed=this.pressed.filter(t=>t.k!==e),this.pressed.push({k:e,t:.32}),this.g.score.pluck(48+Math.floor(e/7)*12+mx[e%7],t,void 0,3)}play(e){let t=this.g,n=e.intersectPlane(new To($(0,1,0),-.78),$(0,0,0));if(n){let e=this.l(n);if(Math.abs(e.x)<fx/2&&e.z>.2&&e.z<.62){if(!this.awake){t.hud.say(`The key goes down. No sound. It’s listening for one particular note first.`);return}this.press(Math.floor((e.x+fx/2)/(fx/dx)));return}}if(!this.awake){t.hud.say(`The keys move, but the sound stays inside.`);return}let r=t.r.has(`onething`)?t.note(`garden.melody`):null;if(r){let e=t.r.tell(`note:garden.melody`),n=0;t.score.hush(0);for(let[e,i]of r.melody??[])setTimeout(()=>t.score.pluck(e,.16,void 0,3),n*480),n+=i;setTimeout(()=>{t.score.hush(1),(e||!r.melody?.length)&&t.hud.say(r.lines)},n*480+300)}else[...this.lit].sort((e,t)=>e-t).forEach((e,t)=>setTimeout(()=>this.press(7+e,.13),t*110)),t.hud.say(`Tap the keys to play. It remembers whatever the stones are singing.`)}tap(e,t){let n=this.g;if(!this.awake){n.score.pluck(t,.08,void 0,1.4),n.hud.say(`It hums, then loses confidence. Something has to go first.`);return}if(n.r.done(`chords`)&&!n.r.has(`onething`))return;if(this.lit.has(e)){n.score.pluck(t,.15,void 0,3),n.hud.say(`This one is singing. Touch a quiet stone beside it, and the note will step across.`);return}let r=[(e+1)%7,(e+6)%7].filter(e=>this.lit.has(e));if(!r.length){n.score.no(),n.hud.say(`Too far for one step. The note has to come from next door.`);return}let i=r.find(t=>f4([...this.lit].filter(e=>e!==t).concat(e).map(e=>cx[e]))>=0)??r[0];this.lit.delete(i),this.lit.add(e),n.r.m.dials.stones=[...this.lit].reduce((e,t)=>e|1<<t,0),this.heard()}heard(){let e=this.g,t=[...this.lit].sort((e,t)=>e-t),n=f4(t.map(e=>cx[e]));if(t.forEach((t,n)=>setTimeout(()=>e.score.pluck(cx[t],.13,void 0,3.4),n*70)),n<0)e.hud.say(`${t.map(e=>lx[e]).join(`, `)}. Interesting. Nobody opens.`);else if(e.r.step(`chords`,String(n))){setTimeout(()=>e.score.bell(u4[l4[n]].chord[2]+12,.07),380);let t=e.r.count(`chords`);e.hud.say(t===1?`${ux[n]}. Across the clearing, a flower opens.`:t<7?`${ux[n]}. ${[``,``,`Two`,`Three`,`Four`,`Five`,`Six`][t]} of them awake now.`:`${ux[n]}. That’s all of them.`),e.r.done(`chords`)&&setTimeout(()=>e.understand(`onething`),2600)}else e.hud.say(`${ux[n]} again. It nods.`)}update(e,t,n){if(n>45)return;let r=this.g;if(n<21&&(r.floor=()=>Math.abs(this.player.z)<.9&&Math.abs(this.player.x)>8?`stone`:`grass`),this.stones.forEach((n,r)=>{let i=this.lit.has(r)?this.awake?1:.12:0;n.on=Q(n.on,i,5,e),n.s.scale.setScalar(.35+n.on*(1.15+Math.sin(t*3+r)*.12)),n.s.material.opacity=.12+n.on*.88,n.ring.material.opacity=n.on*(.35+.1*Math.sin(t*2.4+r)),n.ring.scale.setScalar(1+Math.sin(t*1.6+r)*.05*n.on)}),this.flowers.forEach((n,i)=>{n.o=Q(n.o,+!!r.r.stepped(`chords`,String(i)),1.3,e),n.b.set(n.o*(.7+.03*Math.sin(t*.8+i)))}),this.pglow.material.opacity=this.awake?.2+Math.sin(t*1.4)*.03:.07,this.flies.level.value=Q(this.flies.level.value,.35+r.r.count(`chords`)*.12,1,e),this.pressed.length){for(let t of this.pressed)t.t-=e;this.keys(),this.pressed=this.pressed.filter(e=>e.t>0),this.pressed.length||this.keys(!0)}}},gx=Math.PI*2,_x=14,vx=9.5,yx=`#9698a8`,bx=[{id:`house`,spot:[-8.2,5.4],col:`#ffb974`,say:`A house, with one star in its window.`,pts:[[-.75,-.8],[-.75,.15],[0,.85],[.75,.15],[.75,-.8],[.22,-.25]],lines:[[0,1],[1,2],[2,3],[3,4],[4,0],[1,3]]},{id:`willow`,spot:[8.4,4.6],col:`#a8f0c8`,say:`A tree, all its branches falling.`,pts:[[0,-.95],[.02,-.1],[-.5,.6],[.45,.68],[-1,.1],[-.92,-.5],[1,.16],[.95,-.46],[0,.95]],lines:[[0,1],[1,2],[1,3],[2,4],[4,5],[3,6],[6,7],[2,8],[8,3]]},{id:`key`,spot:[.5,-8.8],col:`#9fc0ff`,say:`A key. Only from here, and only to you.`,pts:S6.map(e=>[e[0],e[1]]),lines:C6}],xx=class extends o8{figs=[];orbs=[];lampOn=0;flame;get lit(){return this.g.r.joined(`lights`)}build(){let{g:e}=this,t=S2(44),n=this.kit(),r=this.kit(),i=this.frame,a=this.leaves();yb(r,21,40,{mat:`rock`,c:`#6d7088`,rim:`#5c5f78`,inner:{r:_x,mat:`marble`,c:`#5c6284`}}),e.walk.disc(i,0,0,19.7),e.walk.wall(i,_x,[Math.PI/2,-Math.PI/2,Math.PI],1.9);let o=[7,14,21];for(let e=0;e<28;e++){let n=e/28*gx,i=new q(yx).multiplyScalar(.86+t()*.24),a=o.includes(e);r.at(Math.sin(n)*_x,0,Math.cos(n)*_x,n,()=>{let t=gx*_x/28+.1;if(!a)r.box(`plaster`,t,vx,.4,{p:[0,vx/2,.1],c:i});else{r.box(`plaster`,t+1,5.8,.4,{p:[0,6.6,.1],c:i}),Cb(r,`plaster`,3,3.6,.45,1.2,{c:`#b4b6c4`});for(let e of[-1,1])t8(r,e*1.9,2.3,1,1,`#8fb8ff`,3)}if(!o.some(t=>Math.abs(t-e)<2))for(let e=0;e<5;e++)r.soft(`plaster`,.42,vx-e*1.5,.75+e*.42,{p:[t/2,vx-(vx-e*1.5)/2,-.5-e*.28-(.75+e*.42)/2+.4],c:i},.04);r.box(`plaster`,.6,10.9,1.1,{p:[t/2,5.45,.7],c:i})})}for(let[e,t,n]of[[13.4,vx,1.5],[11.7,10.3,1.4],[10,11.1,1.3],[8.5,11.9,1.1]]){let i=new Tf([[e-n,t],[e+.7,t],[e+.7,t+.9],[e-n,t+.9],[e-n,t]].map(e=>new H(...e)),56);r.add(`plaster`,i,{c:yx})}r.ring(`brass`,7.45,.12,{p:[0,12,0],r:[Math.PI/2,0,0],c:`#c79a55`},72);for(let e of[-1,1])r.box(`paving`,7,.1,3.2,{p:[e*17.2,-.03,0],c:`#8d90a4`});r.box(`paving`,3.2,.1,7,{p:[0,-.03,-17.2],c:`#8d90a4`});for(let e of[2.4,5.2,11.9])n.ring(`brass`,e,.035,{p:[0,.01,0],r:[Math.PI/2,0,0],c:`#c79a55`},72);for(let e=0;e<24;e++){let t=e/24*gx;n.box(`brass`,.05,.02,e%2?.7:2.8,{p:[Math.sin(t)*(e%2?4.85:3.8),.01,Math.cos(t)*(e%2?4.85:3.8)],r:[0,t,0],c:`#c79a55`})}n.lathe(`stone`,[[1.1,0],[1.1,.16],[.85,.2],[.8,.34],[.34,.42],[.26,.9],[.5,1.02],[.62,1.2],[.56,1.22],[.42,1.1],[0,1.06]],{c:`#8a8da2`},24),n.ring(`brass`,.6,.03,{p:[0,1.22,0],r:[Math.PI/2,0,0],c:`#d9ab5c`},40),e.walk.circle(i,0,0,1.1),this.flame=new K;for(let e=0;e<3;e++){let t=o6(`#9ff0e0`,.9,1.4);t.position.set(Math.cos(e*2.09)*.24,1.42+e%2*.1,Math.sin(e*2.09)*.24),this.flame.add(t)}this.inner.add(this.flame),this.lamp([0,2,0],`#8fe0e8`,34,17,()=>this.lampOn),this.lamp([-10,2.4,0],`#8fb0ff`,14,10,()=>.35+this.lampOn*.3),this.lamp([10,2.4,0],`#ffb974`,12,10,()=>.2+this.lampOn*.5),this.thing({id:`lamp`,at:[0,1.25,0],r:.8,near:5.2,name:`An empty lamp`,then:[e=>e.joined(`lights`),`Three lights`],looks:[`A stone lamp with three small hollows in it, and no flame. It’s very dark for a room about light.`,{when:e=>e.joined(`lights`),text:`Three lights, humming to each other. Up in the dark, all the glass has started to answer.`}],join:()=>{e.score.bloom(),e.hud.say([`Overhead, one after another, small points of glass catch it.`,`They don’t look like anything. Yet.`])}});let s=b6();for(let[e,n,r,i]of[[-4.6,6.4,-3.4,1.55],[5.2,7.2,-4.6,2.1],[6.2,5,5.8,1.05],[-6.6,7.4,4.8,1.3],[1.4,8.6,6.6,.9],[-1.4,5.3,-7.8,.75],[8.8,6.2,.4,.7],[-9.2,5,-1.6,.6],[2.6,5.6,1.2,.5],[-3,8.6,1.4,.62]]){let a=new K,o=new Y(new rp(i,36,24),s);o.renderOrder=8;let c=this.kit();for(let e=0;e<5;e++)c.ring(`brass`,i*1.004,.006+i*.004,{r:[t()*3,t()*3,0],c:`#dcc79a`},56);c.ball(`brass`,i*.13,{p:[0,0,0],c:`#e8b870`},12),c.ring(`brass`,i*.42,.008,{r:[1.2,.4,0],c:`#e8b870`},40),c.bar(`iron`,$(0,i,0),$(0,12.5-n,0),.008,{c:`#3a3c52`},4),a.add(o,c.build({receive:!1})),a.position.set(e,n,r),this.inner.add(a),this.orbs.push({m:a,y:n,s:t()*6})}bx.forEach(r=>{let i=$(r.spot[0],1.62,r.spot[1]),a=$(-r.spot[0]*.4,6.1,-r.spot[1]*.4),o=a.clone().sub(i).normalize(),s=$(0,1,0).cross(o).normalize().negate(),c=s.clone().cross(o).normalize(),l=r.pts.map(([e,r])=>{let a=o.clone().addScaledVector(s,e*.3).addScaledVector(c,r*.3).normalize(),l=5+t()*9;for(;;){let e=i.clone().addScaledVector(a,l);if(e.y<9.3&&Math.hypot(e.x,e.z)<11.6||(l*=.92)<3.4)break}let u=i.clone().addScaledVector(a,l),d=o6(`#eaf1ff`,.055*l,1.4);return d.position.copy(u),this.inner.add(d),n.bar(`iron`,u,$(u.x,11,u.z),.003,{c:`#50536a`},3),n.ball(`crystal`,.045,{p:u.toArray(),c:`#dfe8ff`},8),{m:d,p:u}}),u=new gl(new _o().setFromPoints(r.lines.flatMap(([e,t])=>[l[e].p,l[t].p])),new il({color:new q(r.col).multiplyScalar(1.7),transparent:!0,opacity:0,blending:2,depthWrite:!1}));this.inner.add(u),n.lathe(`marble`,[[0,.004],[.5,.006],[.66,.02],[.74,.012],[.78,0]],{p:[r.spot[0],.002,r.spot[1]],c:`#b9bfd8`},32);let d=new Y(new ep(.7,.8,48).rotateX(-Math.PI/2),new Ss({color:new q(r.col),transparent:!0,opacity:0,blending:2,depthWrite:!1}));d.position.set(r.spot[0],.04,r.spot[1]),this.inner.add(d);let f=e.r.stepped(`alignments`,r.id);this.figs.push({f:r,dir:o,mid:a,stars:l,line:u,o:+!!f,hold:0,ring:d}),this.thing({id:`spot-`+r.id,at:[r.spot[0],.15,r.spot[1]],r:.8,near:6.5,name:`A worn patch of floor`,looks:[`The stone is worn smooth here, in the shape of somebody standing still for a very long time.`,{when:e=>e.stepped(`alignments`,r.id),text:r.say}],tap:()=>{let t=this.w(r.spot[0],0,r.spot[1]);e.player.goal={x:t.x,z:t.z,t:0,last:0}}})}),n.at(-3.6,0,11.4,Math.PI,()=>{n.soft(`planks`,2.2,.08,.9,{p:[0,.84,0],c:`#5a4448`});for(let e of[-.95,.95])n.soft(`planks`,.12,.8,.8,{p:[e,.42,0],c:`#4a383e`});n.at(.55,.88,0,0,()=>{n.lathe(`brass`,[[.14,0],[.12,.03],[.03,.06],[.02,.22]],{c:`#c79a55`},14);for(let e=0;e<4;e++)n.ring(`brass`,.2-e*.03,.007,{p:[0,.42,0],r:[e*.7,e*.9,0],c:`#dfb468`},36);n.ball(`gold`,.04,{p:[0,.42,0],c:`#ffd890`},10)}),n.box(`smoothed`,.7,.006,.5,{p:[-.3,.885,.05],r:[0,.15,0],c:`#e4d8bc`}),n.at(-.75,.9,-.15,.6,()=>{n.cyl(`brass`,.055,.06,.04,{p:[0,.02,0],c:`#dfb468`},18),n.cyl(`crystal`,.05,.05,.012,{p:[0,.045,0],c:`#dfeaff`},18)})}),e.walk.box(i,-3.6,11.4,2.3,1),t8(n,-2.7,.88,11.2,.9,`#ffb974`,4),this.lamp([-3.2,1.8,10.6],`#ffb06a`,9,6),this.thing({id:`dial`,at:[-4.1,1.3,11.4],r:.45,near:4,name:`A brass star dial`,looks:[`A set of brass rings that agree about where the stars are. The chart underneath is covered in small corrections, all in the same hand.`,{when:e=>e.has(`standing`),text:`The last correction says: “depends who’s looking.” It’s underlined twice.`}],tap:()=>{e.r.has(`standing`)&&e.tellNote(`observatory.dial`)||e.hud.say(e.r.has(`standing`)?`“Depends who’s looking.”`:`They’ve worked out the position of everything except themselves.`)}}),this.thing({id:`lens`,at:[-2.8,1,11.55],r:.25,near:3.6,name:`A small lens`,looks:[`A small lens in a brass ring. It has been polished far more often than it has been used.`,{when:e=>e.has(`kept`),text:`The leaf is on the rim. If you hold the lens up to it, the scratch turns out to have veins.`}]});for(let e=0;e<90;e++){let e=t()*gx,n=15.6+t()*4.6,r=Math.sin(e)*n,i=Math.cos(e)*n;Math.abs(i)<2||i<0&&Math.abs(r)<2||a.add(`grass`,{p:{x:r,y:-.1,z:i},s:.5+t()*.5,sy:.35+t()*.35,r:[0,t()*6,0],c:`#7d8bb8`})}this.emerges([0,6,0],e=>e.has(`away`),(e,n)=>{for(let e=0;e<28;e++){let r=e/28*gx;for(let e=0;e<2;e++)n.add(`ivy`,{p:{x:Math.sin(r)*(10.5-e*2),y:10.2+e*.8,z:Math.cos(r)*(10.5-e*2)},s:1.6,sy:2.2+t()*2,r:[0,r,0],c:t()>.5?`#9fc8a0`:`#c8a0c8`})}},{reach:17,glow:`#ff9fd0`}),this.inner.add(r6({n:170,box:[24,9,24],at:[0,.2,0],color:`#a8c4ff`,size:.022,drift:.1,rise:.02,power:.8})),this.shell.add(r.build(),a.build()),this.inner.add(n.build())}update(e,t,n){if(n>45)return;let r=this.g,i=this.player;this.lampOn=Q(this.lampOn,this.lit?1:.02,1.2,e),this.flame.visible=this.lit,this.flame.rotation.y=t*.6;for(let e of this.orbs)e.m.position.y=e.y+Math.sin(t*.35+e.s)*.12,e.m.rotation.y=t*.05+e.s;n<21&&(r.floor=()=>`stone`);let a=r.player.forward,o=Math.cos(this.frame.ry),s=Math.sin(this.frame.ry),c=$(a.x*o-a.z*s,a.y,a.x*s+a.z*o);for(let n of this.figs){let a=r.r.stepped(`alignments`,n.f.id),o=Math.hypot(i.x-n.f.spot[0],i.z-n.f.spot[1]),s=$(i.x,1.62,i.z),l=c.angleTo(n.mid.clone().sub(s).normalize()),u=this.lit&&!a?Math.max(0,1-o/2.6)*Math.max(0,1-l/.9):0,d=Math.max(0,1-o/5)*Math.max(0,1-l/.8);this.lit&&!a&&o<.85&&l<.36?(n.hold+=e,n.hold>.7&&(r.r.step(`alignments`,n.f.id),r.score.right(),r.hud.say(n.f.say),r.r.done(`alignments`)&&setTimeout(()=>r.understand(`standing`),3200))):n.hold=0,n.o=Q(n.o,+!!a,1.5,e),n.line.material.opacity=n.o*(.1+d*.9)+u*.12,n.ring.material.opacity=this.lit&&!a?.3+.15*Math.sin(t*2):0,n.stars.forEach((e,r)=>{let i=e.m.material;i.opacity=this.lampOn*(.4+u*.6+n.o*.5+.12*Math.sin(t*2+r*2))})}}},Sx=class e extends Y{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new q(8355711):new q(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new To,d=new U,f=new U,p=new U,m=new G,h=new U(0,0,-1),_=new ar,v=new U,y=new U,b=new ar,x=new G,S=new sr(a,o,{samples:l,type:g}),C=new mp({name:c.name===void 0?`unspecified`:c.name,uniforms:dp.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});C.uniforms.tDiffuse.value=S.texture,C.uniforms.color.value=i,C.uniforms.textureMatrix.value=x,this.material=C,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),v.subVectors(f,p),v.dot(d)>0&&this.forceUpdate===!1)return;v.reflect(d).negate(),v.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),y.subVectors(f,h),y.reflect(d).negate(),y.add(f),i.position.copy(v),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(y),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(i.projectionMatrix),x.multiply(i.matrixWorldInverse),x.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),_.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(b.x=(Math.sign(_.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(_.y)+a.elements[9])/a.elements[5],b.z=-n.far,b.w=1):(b.x=(Math.sign(_.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(_.y)+a.elements[9])/a.elements[5],b.z=-1,b.w=(1+a.elements[10])/a.elements[14]),_.multiplyScalar(2/_.dot(b)),a.elements[2]=_.x,a.elements[6]=_.y,i.isOrthographicCamera?(a.elements[10]=_.z-s,a.elements[14]=_.w-1):(a.elements[10]=_.z+1-s,a.elements[14]=_.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(S),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let g=n.viewport;g!==void 0&&e.state.viewport(g),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=()=>{super.dispose(),S.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};Sx.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Cx(e,t){let n=new q(t.deep),r=new q(t.tint),i=`vec2 q = vP.xz; vec2 n1 = texture2D(uNoise, q * .06 + uTime * .006).rg - .5, n2 = texture2D(uNoise, q * .17 - uTime * .011).gb - .5; vec2 n = (n1 + n2 * .7) * uRip;`;return t.mirror?new Sx(e,{textureWidth:t.res??512,textureHeight:t.res??512,clipBias:.01,multisample:0,shader:{name:`StillWater`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uNoise:{value:E4()},uTime:e3.uTime,uDeep:{value:n},uTint:{value:r},uRip:{value:t.ripple??.35},uSunDir:e3.uSunDir,uSunCol:e3.uSunCol},vertexShader:`uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vP; void main(){ vUv = textureMatrix * vec4(position, 1.); vP = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform sampler2D tDiffuse, uNoise; uniform vec3 uDeep, uTint, uSunDir, uSunCol; uniform float uTime, uRip; varying vec4 vUv; varying vec3 vP;
        void main(){ ${i} vec3 v = normalize(cameraPosition - vP); float dist = length(cameraPosition - vP); vec2 uv = vUv.xy / vUv.w + n * .12 / (1. + dist * .03); vec3 ref = texture2D(tDiffuse, uv).rgb;
          float f = .06 + .94 * pow(1. - max(0., v.y), 3.2); vec3 N = normalize(vec3(n.x * .5, 1., n.y * .5)); float sp = pow(max(0., dot(reflect(-v, N), uSunDir)), 260.);
          gl_FragColor = vec4(mix(uDeep, uTint, .25 + n.x) * .55 * (1. - f) + ref * (f * .85 + .1) + uSunCol * sp * 3., 1.); }`}}):new Y(e,new mp({uniforms:{uNoise:{value:E4()},uTime:e3.uTime,uDeep:{value:n},uTint:{value:r},uRip:{value:t.ripple??.35},uSunDir:e3.uSunDir,uSunCol:e3.uSunCol},vertexShader:`varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform sampler2D uNoise; uniform vec3 uDeep, uTint, uSunDir, uSunCol; uniform float uTime, uRip; varying vec3 vP;
      void main(){ ${i} vec3 v = normalize(cameraPosition - vP); float f = .05 + .95 * pow(1. - max(0., v.y), 3.); vec3 N = normalize(vec3(n.x, 1., n.y)); float sp = pow(max(0., dot(reflect(-v, N), uSunDir)), 180.);
        gl_FragColor = vec4(mix(uDeep, uTint, f * .9 + n.x * .5) + uSunCol * sp * 3., 1.); }`}))}var wx=null;function Tx(){if(wx)return wx;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`);t.translate(64,64),t.rotate(-.5),t.strokeStyle=`#fff`,t.lineWidth=6,t.lineCap=`round`,t.beginPath(),t.moveTo(0,46),t.lineTo(0,-34),t.moveTo(0,28),t.bezierCurveTo(-42,12,-28,-28,0,-46),t.bezierCurveTo(28,-28,42,12,0,28),t.stroke(),t.lineWidth=3.5;for(let e of[12,-4,-20])t.beginPath(),t.moveTo(0,e),t.lineTo(-15,e-11),t.moveTo(0,e),t.lineTo(15,e-11),t.stroke();return wx=new Tl(e)}var Ex={can:{at:[-.19,-.01,0],to:[-1,0,.12],s:.1},spool:{at:[0,-.187,0],to:[.05,-1,0],s:.12},fork:{at:[0,-.17,-.021],to:[0,0,-1],s:.055},cloth:{at:[0,0,-.034],to:[0,0,-1],s:.11},tag:{at:[0,-.02,-.0075],to:[0,0,-1],s:.12}};function e5(e){let t=new y6,n=new K;if(e===`can`){t.lathe(`metal`,[[0,-.15],[.17,-.15],[.175,-.13],[.15,.1],[.155,.12],[.13,.13]],{c:`#5d9a8c`},24),t.tube(`metal`,[[.13,-.08,0],[.26,0,0],[.34,.14,0]],.022,{c:`#5d9a8c`},14,8),t.cyl(`brass`,.05,.024,.05,{p:[.355,.16,0],r:[0,0,-.75],c:`#cfa865`},14),t.tube(`metal`,[[-.12,.11,0],[-.13,.25,0],[0,.28,0],[.12,.2,0],[.13,.11,0]],.014,{c:`#5d9a8c`},22,7),t.tube(`brass`,[[-.05,.28,0],[0,.282,0],[.05,.26,0]],.0155,{c:`#d3b27a`},8,7);for(let e of[-.1,.06])t.ring(`metal`,.172-(e+.1)*.07,.006,{p:[0,e,0],r:[Math.PI/2,0,0],c:`#76b3a4`},32)}if(e===`spool`){for(let e of[-1,1])t.lathe(`planks`,[[0,0],[.13,0],[.14,.012],[.13,.03],[.07,.045],[0,.045]],{p:[0,e*.185,0],r:[e>0?Math.PI:0,0,0],c:`#d8a970`},28);t.cyl(`fabric`,.085,.085,.28,{c:`#28508f`},22);for(let e=0;e<22;e++)t.ring(`fabric`,.088+e%2*.003,.0075,{p:[0,-.13+e*.0124,0],r:[Math.PI/2+.05,0,0],c:e%3?`#3a6ab5`:`#4b80cf`},26);t.tube(`fabric`,[[.09,.1,0],[.14,.02,.05],[.11,-.12,.1],[.2,-.2,.06]],.005,{c:`#4b80cf`},20,5)}if(e===`fork`&&(t.tube(`brass`,[[-.045,.27,0],[-.045,.05,0],[0,0,0],[.045,.05,0],[.045,.27,0]],.015,{c:`#dcc08a`},30,8),t.soft(`brass`,.055,.24,.04,{p:[0,-.13,0],c:`#dcc08a`},.01),t.ball(`brass`,.026,{p:[0,-.265,0],c:`#e8cf9c`},12)),e===`cloth`&&(t.ring(`brass`,.15,.022,{c:`#d9ab5c`},44),t.cyl(`crystal`,.14,.14,.022,{r:[Math.PI/2,0,0],c:`#dfeaff`},36),t.cyl(`brass`,.075,.075,.012,{p:[0,0,-.024],r:[Math.PI/2,0,0],c:`#c99b50`},28),t.cyl(`brass`,.016,.02,.17,{p:[0,-.25,0],c:`#d9ab5c`},12),t.ball(`brass`,.028,{p:[0,-.34,0],c:`#e8c078`},12)),e===`tag`){t.soft(`smoothed`,.22,.3,.01,{p:[0,-.03,0],c:`#ecd9ae`},.02),t.ring(`brass`,.018,.005,{p:[0,.085,.004],c:`#cfa865`},18);for(let e=0;e<4;e++)t.box(`dark`,.13-e%2*.03,.005,.001,{p:[-.01,.03-e*.04,.0058],c:`#6b5644`});t.tube(`fabric`,[[0,.085,.02],[.05,.17,.02],[0,.24,0],[-.05,.17,-.02],[0,.085,-.02]],.006,{c:`#b38f5b`},26,5)}n.add(t.build({shadow:!1}));let r=Ex[e],i=$(...r.to).normalize(),a=new Ss({map:Tx(),alphaMap:null,color:`#3a2a1a`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),o=new Y(new Ef(r.s,r.s),a);return o.position.set(...r.at).addScaledVector(i,.004),o.quaternion.setFromUnitVectors($(0,0,1),i),n.add(o),{g:n,normal:i,mark:a}}var t5=Math.PI*2,n5=10.4,r5=12.6,i5=`#a8b4b8`,a5=`#7d5a45`,o5=[{id:`can`,name:`A bubble with a watering can in it`,at:[-5,3.4],say:`A leaf, under the handle. The can by the tree was never left there by accident.`},{id:`spool`,name:`A bubble with a spool of thread in it`,at:[-3.4,-4.6],say:`The same leaf, on the end where the thread runs out.`},{id:`fork`,name:`A bubble with a tuning fork in it`,at:[3.6,-5],say:`There it is again. Somebody was in the garden, tuning, long before you were.`},{id:`cloth`,name:`A bubble with a small lens in it`,at:[5.2,2.6],say:`On the back of the lens. You’d have to be holding it the wrong way round to see.`},{id:`tag`,name:`A bubble with a paper tag in it`,at:[.4,1.2],say:`The writing on the front has faded. The leaf on the back hasn’t.`}],s5=class extends o8{bubs=[];pages=[];pool;open=0;drawers;stars;hand=null;letter=null;get free(){return this.g.r.joined(`key`)}build(){let{g:e}=this,t=S2(81),n=this.kit(),r=this.kit(),i=this.frame,a=this.leaves(),o=this.leaves();yb(r,21,63,{mat:`rock`,c:`#7d949a`,rim:`#587079`,inner:{r:14,mat:`marble`,c:`#4a6a76`}}),e.walk.disc(i,0,0,19.7);let s=.5,c=7.2,l=e=>-12.6+e/6*2*r5;for(let t of[-1,1]){for(let[n,a]of[[-12.6,-1.7],[1.7,r5]])r.box(`stone`,s,c,a-n,{p:[t*10.65,c/2,(n+a)/2],c:i5}),e.walk.box(i,t*10.5,(n+a)/2,1.1,a-n);r.box(`stone`,s,3.2,3.4,{p:[t*10.65,5.6,0],c:i5}),r.at(t*10.6,0,0,Math.PI/2,()=>Cb(r,`plaster`,2.9,3.9,.35,.9,{c:`#c6ced0`},!0)),r.box(`paving`,9,.12,3,{p:[t*15.6,-.03,0],c:`#8fa2a6`});for(let e of[-1,1])t8(r,t*11.15,2.3,e*2.2,1,`#ffb868`,3)}for(let[t,n]of[[-10.9,-1.5],[1.5,10.9]])r.box(`stone`,n-t,8.2,s,{p:[(t+n)/2,4.1,-12.6-s/2],c:i5}),e.walk.box(i,(t+n)/2,-12.7,n-t,1.1);r.box(`stone`,3,4.2,s,{p:[0,6.1,-12.6-s/2],c:i5}),r.at(0,0,-12.6-.2,0,()=>Cb(r,`plaster`,2.6,3.9,.35,.9,{c:`#c6ced0`},!0)),r.box(`paving`,3,.12,6,{p:[0,-.03,-15.8],c:`#8fa2a6`}),e.walk.box(i,0,12.7,21.8,1.1);let u=e=>{let t=1-Math.abs(e);return[Math.sign(e)*n5*(1-t**1.75),6+6.9*t**.85]},d=[],f=[];for(let e=0;e<=22;e++)for(let t of[-12.6,r5]){let[n,r]=u(e/22*2-1);d.push(n,r,t)}for(let e=0;e<22;e++){let t=e*2;f.push(t,t+2,t+1,t+1,t+2,t+3)}let p=new _o;p.setAttribute(`position`,new J(d,3)),p.setIndex(f),p.computeVertexNormals();let m=p.toNonIndexed();r.add(`plaster`,m,{c:`#93a8ae`});let h=new _o;h.setAttribute(`position`,new J(d,3)),h.setIndex(f.slice().reverse()),h.computeVertexNormals(),r.add(`plaster`,h,{c:`#93a8ae`});for(let t=0;t<=6;t++){let r=l(t);if(n.tube(`plaster`,Array.from({length:19},(e,t)=>{let[n,i]=u(t/18*2-1);return[n*.97,i-.12,r*.985]}),.17,{c:`#c3ced0`},48,7),t<6)for(let e of[-1,1])n.tube(`plaster`,Array.from({length:13},(t,n)=>{let i=n/12,[a,o]=u(e*(1-i));return[a*.97,o-.1,r*.985+i*(2*r5/6)*.985]}),.08,{c:`#b4c0c4`},26,5);for(let a of[-1,1])t!==0&&t!==6&&t!==3&&(wb(n,a*9.65,r,6.2,.3,`#c9d3d4`,`plaster`),e.walk.circle(i,a*9.65,r,.45))}n.bar(`gold`,$(0,12.75,-12.6),$(0,12.75,r5),.1,{c:`#c9a25f`});for(let e of[-1,1]){let t=Math.hypot(11.6,7.2);r.box(`planks`,t,.24,27,{p:[e*11.5/2,11,0],r:[0,0,-e*Math.atan2(7.2,11.6)],c:`#3f5a6b`});for(let t=0;t<=6;t++)t!==3&&(r.box(`stone`,1.3,5.4,.8,{p:[e*11.4,2.7,l(t)*.97],c:`#98a6aa`}),r.box(`stone`,.8,1.6,.7,{p:[e*11.200000000000001,6.1,l(t)*.97],c:`#98a6aa`}),r.lathe(`stone`,[[.34,0],[.12,.9],[0,1.6]],{p:[e*11.5,5.4,l(t)*.97],c:`#b7c2c4`},6))}for(let e of[-12.85,12.85]){let t=new ld;if(t.moveTo(-11,0),t.lineTo(0,7.7),t.lineTo(11,0),t.closePath(),e>0){let e=new cd;e.absarc(0,2.95,2.45,0,t5,!0),t.holes.push(e)}r.add(`stone`,new xf(t,{depth:.5,bevelEnabled:!1}),{p:[0,6.8,e-.25],c:i5})}r.lathe(`metal`,[[1.1,0],[.9,.5],[.35,3.4],[.05,6.4],[0,6.5]],{p:[0,13.2,0],c:`#4b7a80`},8),r.ball(`gold`,.18,{p:[0,19.8,0],c:`#ffd890`},10);for(let[e,n]of[[-3.7,5],[0,5.6],[3.7,5]])r.at(e,.9,12.85,0,()=>{Cb(r,`plaster`,1.9,n,.22,.9,{c:`#c9d3d4`},!0);for(let e=0;e<11;e++)for(let i=0;i<4;i++){let a=.25+e*(n-.5)/11,o=a>n-1.7?Math.max(0,1-((a-n+1.7)/1.75)**1.6):1;if(Math.abs(i-1.5)/2>o*.82)continue;let s=t();r.soft(`glow`,.43,(n-.5)/11-.05,.03,{p:[-.69+i*.46,a+.2,0],c:s>.72?`#ffb45a`:s>.5?`#ff8a55`:s>.25?`#4fc0d8`:`#2b7fae`,glow:.35+t()*.7},.01)}});for(let[e,t]of[[-10.9,-4.75],[-2.65,-1.05],[1.05,2.65],[4.75,10.9]])r.box(`stone`,t-e,c,s,{p:[(e+t)/2,c/2,12.85],c:i5});for(let e of[-3.7,0,3.7])r.box(`stone`,2.2,.95,s,{p:[e,.47,12.85],c:i5}),r.box(`stone`,2.2,1.5,s,{p:[e,6.75,12.9],c:i5});r.at(0,9.75,12.8,0,()=>{r.ring(`plaster`,3,.2,{c:`#d5dcdc`},60),r.ring(`plaster`,1.1,.1,{c:`#d5dcdc`},36);for(let e=0;e<14;e++){let t=e/14*t5;r.bar(`plaster`,$(Math.sin(t)*1.1,Math.cos(t)*1.1,0),$(Math.sin(t)*2.95,Math.cos(t)*2.95,0),.055,{c:`#d5dcdc`}),r.add(`glow`,new iu(.4,14),{p:[Math.sin(t+t5/28)*2.35,Math.cos(t+t5/28)*2.35,0],r:[0,Math.PI,0],c:e%2?`#ffb45a`:`#46b8d6`,glow:1.1}),r.add(`glow`,new iu(.24,12),{p:[Math.sin(t)*1.55,Math.cos(t)*1.55,0],r:[0,Math.PI,0],c:e%2?`#e8638a`:`#ffd07a`,glow:1})}r.add(`glow`,new iu(.95,24),{r:[0,Math.PI,0],c:`#ffdca0`,glow:1.3})},.8);for(let r of[-1,1])for(let a of[0,1,4,5]){let o=(l(a)+l(a+1))/2;n.at(r*10.16,0,o,-r*Math.PI/2,()=>{e8(n,3.2,3.3,7,a5,t,.94,.4)}),e.walk.box(i,r*10.200000000000001,o,.6,3.6),n.at(r*10.16,3.6,o,-r*Math.PI/2,()=>e8(n,3.2,2.1,4,a5,t,.94,.4)),n.soft(`planks`,1.05,.12,4.1,{p:[r*9.700000000000001,3.52,o],c:`#6d4d3b`}),n.bar(`brass`,$(r*9.200000000000001,4.35,o-2),$(r*9.200000000000001,4.35,o+2),.025,{c:`#c79a55`});for(let e=0;e<=8;e++)n.bar(`brass`,$(r*9.200000000000001,3.55,o-2+e*.5),$(r*9.200000000000001,4.35,o-2+e*.5),.011,{c:`#a9803f`},5);(a===1||a===4)&&t8(n,r*9.05,2.55,o,1.3,`#ffb45e`,4)}for(let t of[-1,1])n.within(new G().compose($(t*9.05,0,-8.4),new hn().setFromEuler(new yr(0,0,t*.2)),$(1,1,1)),()=>{for(let e of[-.28,.28])n.bar(`planks`,$(0,0,e),$(0,3.9,e),.035,{c:`#8c6249`});for(let e=1;e<11;e++)n.bar(`planks`,$(0,e*.36,-.28),$(0,e*.36,.28),.022,{c:`#8c6249`})}),e.walk.circle(i,t*9.200000000000001,-8.4,.4);for(let[r,a,o]of[[-6.6,-9.6,9],[6.4,-9.9,7],[-7.2,7.4,8],[7,8.6,10],[-2.7,9.9,5],[2.9,9.7,6],[6.9,-3.9,5]]){for(let e=0;e<o;e++)n.at(r+(t()-.5)*.12,.04+e*.075,a+(t()-.5)*.12,t()*.9,()=>{let r=[`#6b2f2a`,`#2f5a5f`,`#7a5a2c`,`#3b3f68`,`#8a4a34`][t()*5|0];n.soft(`smoothed`,.42-e*.008,.07,.3,{c:r},.012),n.box(`smoothed`,.4-e*.008,.05,.29,{p:[.012,0,.012],c:`#e8d9b5`})});e.walk.circle(i,r,a,.3),t()>.4&&(n.cyl(`smoothed`,.03,.034,.16,{p:[r,.1+o*.075,a],c:`#f2e6cc`},10),n.ball(`glow`,.018,{p:[r,.21+o*.075,a],s:[1,1.9,1],c:`#ffb45e`,glow:5},8))}this.drawers=new K,this.drawers.position.set(0,0,10.4),this.inner.add(this.drawers),n.at(0,0,10.4,Math.PI,()=>{n.soft(`planks`,2.6,.22,.9,{p:[0,.1,0],c:`#5a3d30`}),n.box(`planks`,2.5,2.3,.05,{p:[0,1.35,-.38],c:`#5a3d30`});for(let e of[-1,1])n.box(`planks`,.08,2.3,.78,{p:[e*1.24,1.35,0],c:`#6d4a3a`});n.soft(`planks`,2.8,.14,.98,{p:[0,2.55,0],c:`#6d4a3a`});for(let e=0;e<5;e++)n.box(`planks`,2.45,.04,.72,{p:[0,.3+e*.5,0],c:`#6d4a3a`});Eb(n,-1.1,.33,0,.8,0,t,.34),Eb(n,.2,1.33,0,.9,0,t,.34)}),e.walk.box(i,0,10.4,2.7,1.1);let g=this.kit();for(let e of[-1,1])g.at(e*1.24,1.35,-.42,0,()=>{g.soft(`planks`,1.22,2.24,.06,{p:[-e*.61,0,0],c:`#8a5c44`}),g.soft(`planks`,.92,1.9,.02,{p:[-e*.61,0,-.035],c:`#744b38`}),g.ring(`brass`,.06,.012,{p:[-e*1.08,-.1,-.06],c:`#dfb468`},20)});let _=g.build();this.drawers.add(_),this.stars=new K;for(let[e,t]of S6){let n=o6(`#9fc8ff`,.16,.8);n.position.set(-e*.42,1.55+t*.42,-.5),this.stars.add(n)}this.drawers.add(this.stars),this.thing({id:`cabinet`,at:[0,1.45,9.9],r:1,near:5,name:`A tall cabinet`,looks:[`A tall cabinet with no keyhole. Just seven pinpricks, letting out a little light.`,{when:e=>e.joined(`key`),text:`It opened for something nobody else would have recognised as a key.`}],join:()=>{e.score.bloom(),e.hud.say([`Seven points, seven holes. It was never going to look like a key from the front.`,`Above you, five bubbles let go of the ceiling.`])}});let v=b6();o5.forEach((e,t)=>{let n=new K,r=new Y(new rp(.44,32,22),v),i=e5(e.id);r.renderOrder=8,i.g.scale.setScalar(.95),n.add(i.g,r,Object.assign(o6(`#8fe6ff`,1.5,.16),{})),n.position.set(e.at[0],this.free?1.5:7.4,e.at[1]),this.inner.add(n);let a={id:e.id,g:n,y:n.position.y,x:e.at[0],z:e.at[1],o:i,say:e.say};this.bubs.push(a),this.thing({id:`keep-`+e.id,at:[e.at[0],1.5,e.at[1]],follow:n,r:.5,near:(this.free,4.4),when:()=>this.free&&!this.hand,name:e.name,looks:t===0?[`Everything in here is something somebody could easily have thrown away.`]:[],tap:()=>this.take(a)})});for(let e=0;e<34;e++){let e=new Y(new rp(.08+t()*t()*.34,18,12),v);e.renderOrder=8,e.position.set((t()-.5)*15,2.6+t()*7,(t()-.5)*21),this.inner.add(e),this.pages.push({g:e,y:e.position.y,s:t()*9})}for(let e=0;e<5;e++){let n=this.kit();for(let e=0;e<7;e++){let e=(t()-.5)*14,r=(t()-.5)*20,i=2.7+t()*5.6;n.within(new G().compose($(e,i,r),new hn().setFromEuler(new yr((t()-.5)*1.2,t()*6,t()-.5)),$(1,1,1)),()=>{let e=[`#7d3a30`,`#2f5a66`,`#8a6a34`,`#454a80`][t()*4|0];for(let t of[-1,1]){n.box(`smoothed`,.3,.018,.42,{p:[t*.145,.03,0],r:[0,0,t*.32],c:e});for(let e=0;e<3;e++)n.box(`smoothed`,.27,.01,.39,{p:[t*.135,.055+e*.018,0],r:[0,0,t*(.34+e*.13)],c:`#f3e8cd`})}})}let r=n.build();this.inner.add(r),this.pages.push({g:r,y:0,s:e*1.7})}n8(o,`ivy`,Array.from({length:34},()=>$((t()>.5?1:-1)*9.15,3.5+(t()>.6?2.4:0),(t()-.5)*22)).filter(e=>Math.abs(e.z)>2.6),1.5,`#5f9f8c`,t,.8);for(let e=0;e<26;e++)o.add(`lily`,{p:{x:(t()-.5)*17,y:.07,z:(t()-.5)*22},s:.5+t()*.5,r:[0,t()*6,0],c:`#5fae98`});this.pool=Cx(new Ef(2*n5,2*r5),{deep:`#06202b`,tint:`#2e7486`,mirror:e.engine.q.mirror,res:e.engine.q.tier===`high`?1024:512,ripple:.22}),this.pool.rotation.x=-Math.PI/2,this.pool.position.y=.05,this.inner.add(this.pool);for(let e of[-3.7,0,3.7]){let t=i6(e?`#4a98a8`:`#c08a4a`,.7,2.4);t.aim($(e,4.6,12.4),$(e*.6,.1,3.5999999999999996)),t.u.uA.value=.14,this.inner.add(t)}this.lamp([0,4.6,9],`#ffb45e`,60,16),this.lamp([0,7.5,0],`#6fd0ea`,90,22),this.lamp([0,5,-8],`#5aa8d8`,30,15);for(let e of[-1,1])for(let t of[-6.3,6.3])this.lamp([e*8,2.8,t],`#ffac5c`,17,8);this.emerges([0,0,0],e=>e.has(`kept`),(e,n)=>{for(let e=0;e<30;e++){let r=e%2?1:-1,i=-11+e/30*22;Math.abs(i)<2.4||n.add(`fern`,{p:{x:r*(9.1-t()*.4),y:.03,z:i},s:.7+t()*.7,r:[-.5,-r*Math.PI/2+t()-.5,0],c:`#7fcfa8`})}for(let n=0;n<40;n++){let n=t()*t5,r=t()*8;e.add(`gold`,new iu(.06,5),{p:[Math.sin(n)*r,.065,Math.cos(n)*r],r:[-Math.PI/2,0,t()*6],s:[.6,1.2,1],c:`#e8c070`})}},{reach:16,glow:`#8fe6d0`});{let t=new K,n=new Y(new rp(.36,30,20),v);n.renderOrder=8;let r=this.kit();r.soft(`smoothed`,.32,.22,.012,{c:`#fff1d6`}),r.ball(`glow`,.02,{p:[0,-.01,.008],c:`#ff8f6a`,glow:1.4},8),t.add(r.build({shadow:!1}),n),t.position.set(-1.6,-1,6.6),t.visible=!1,this.inner.add(t),this.letter={g:t,on:0},this.thing({id:`letter`,at:[-1.6,1.5,6.6],follow:t,r:.45,near:4.4,name:`A bubble with no label`,when:()=>e.r.has(`kept`)&&!!e.note(`archive.letter`)&&!this.hand,looks:[`This one isn’t in the catalogue.`],tap:()=>{e.tellNote(`archive.letter`)}})}for(let e=0;e<90;e++){let e=t()*t5,n=17+t()*3.4,r=Math.sin(e)*n,i=Math.cos(e)*n;Math.abs(i)<2||Math.abs(r)<2&&i<0||a.add(t()>.5?`fern`:`grass`,{p:{x:r,y:-.1,z:i},s:.6+t()*.6,sy:.4+t()*.5,r:[0,t()*6,0],c:`#4f8f8c`})}this.inner.add(r6({n:190,box:[19,10,24],at:[0,.2,0],color:`#a8ecff`,size:.024,drift:.12,rise:.05,power:.8})),this.shell.add(r.build(),a.build()),this.inner.add(n.build(),o.build())}take(e){let t=this.g;if(this.hand)return;let n=new K,r=e5(e.id),i=new eh(`#ffe2b8`,1.5,3,1.6);i.position.set(.35,.4,.5),n.position.set(0,-.01,-.8),n.add(r.g),t.engine.camera.add(n,i),i.position.add(n.position),t.r.hold(null),t.score.bubble(),this.hand={b:e,o:r,pivot:n,held:0,k:0,done:0,light:i},r.g.rotation.set(.12,.25,0),t.r.stepped(`marks`,e.id)||t.hud.say(`Drag, or use the movement keys, to turn it over. Tap to let it go.`),t.grab=(e,t,n)=>{let i=this.hand;r.g.quaternion.premultiply(new hn().setFromEuler(new yr(t*1.9,e*1.9,0))),n&&i.k>.7&&!i.done&&this.drop()}}drop(){let e=this.hand;e&&(this.g.engine.camera.remove(e.pivot,e.light),e.light.dispose(),this.hand=null,this.g.grab=null,this.g.score.click(),this.g.r.done(`marks`)&&!this.g.r.has(`kept`)&&setTimeout(()=>this.g.understand(`kept`),1200))}update(e,t,n){if(n>45)return;let r=this.g;this.pool.visible=n<34;let i=this.player;Math.abs(i.x)<n5&&Math.abs(i.z)<r5&&(r.floor=()=>`water`,r.wet=.8),this.open=Q(this.open,+!!this.free,1.2,e);for(let e of this.drawers.children[0].children);this.drawers.children[0].position.z=-this.open*.02,this.drawers.children[0].visible=this.open<.9,this.stars.children.forEach((n,r)=>{let i=n.material;i.opacity=.55+.35*Math.sin(t*1.7+r)+this.open*.4,n.position.z=-.5-this.open*1.2,n.position.y+=this.open>.01&&this.open<.98?e*.3:0,n.visible=this.open<.97}),this.bubs.forEach((n,i)=>{let a=r.r.stepped(`marks`,n.id);n.y=Q(n.y,this.free?a?2.5:1.45:7.4,.8,e),n.g.position.set(n.x+Math.sin(t*.4+i)*.12,n.y+Math.sin(t*.8+i*2)*.09,n.z+Math.cos(t*.33+i)*.12),n.o.g.rotation.y=t*.3+i,n.o.mark.color.set(a?`#ffd890`:`#3a2a1a`),n.g.visible=this.hand?.b!==n});for(let e of this.pages)e.g.position.y=e.y+Math.sin(t*.3+e.s)*.16,e.y&&(e.g.position.x+=Math.sin(t*.2+e.s)*8e-4);this.letter&&r.r.has(`kept`)&&r.note(`archive.letter`)&&(this.letter.g.visible=!0,this.letter.on=Q(this.letter.on,1,.7,e),this.letter.g.position.y=-.6+this.letter.on*2.1+Math.sin(t*.9)*.07,this.letter.g.rotation.y=Math.sin(t*.4)*.6+Math.PI);let a=this.hand;if(a){a.k=Q(a.k,1,5,e),a.pivot.scale.setScalar(.62*a.k);let t=a.o.normal.clone().applyQuaternion(a.o.g.quaternion).angleTo($(0,0,1)),n=r.r.stepped(`marks`,a.b.id);a.o.mark.color.lerpColors(new q(`#3a2a1a`),new q(`#ffd890`).multiplyScalar(2.2),n?1:Math.max(0,1-t/.55)),n||(a.held=t<.42?a.held+e:0,a.held>.55&&(r.r.step(`marks`,a.b.id),r.score.right(),r.hud.say(a.b.say),a.done=3.4)),a.done>0&&(a.done-=e,a.done<=0&&this.drop())}}},c5=Math.PI*2,l5=13.4,u5=8.6,d5=3.6,f5=`#4c7f74`,p5=[[-8.6,4.7,1.5,`#ff86b8`],[-4.6,-5,1.25,`#ffb06a`],[8.7,4.4,1.7,`#c79aff`],[4.8,-5.1,1.35,`#ff7f7f`],[-10.6,-4.2,1.15,`#ffe08a`]],m5=class extends o8{buds=[];pool;bench=0;told=!1;get awake(){return this.g.r.joined(`seed`)}build(){let{g:e}=this,t=S2(29),n=this.kit(),r=this.kit(),i=this.frame,a=this.leaves(),o=this.leaves();yb(r,21,77,{mat:`ground`,c:`#83a36c`,rim:`#a98f86`}),e.walk.disc(i,0,0,19.7);let s=e=>-13.4+e/12*2*l5,c=(e,t)=>{let n=t/14*Math.PI;return $(e,d5+Math.sin(n)*u5*.86,-Math.cos(n)*u5)},l=e=>e===5||e===6;for(let e=0;e<=12;e++){let t=e%3==0;r.tube(`iron`,Array.from({length:15},(t,n)=>c(s(e),n).toArray()),t?.11:.05,{c:f5},40,6);for(let n of[-1,1])e===6&&n<0||(r.bar(`iron`,$(s(e),0,n*u5),$(s(e),d5,n*u5),t?.12:.06,{c:f5}),t&&r.lathe(`brass`,[[.2,0],[.12,.12],[.1,.3],[.18,.42],[0,.5]],{p:[s(e),3.4,n*u5],c:`#d5ab66`},12))}for(let e=0;e<=14;e++)r.bar(`iron`,c(-13.4,e),c(l5,e),e===0||e===14?.12:.04,{c:f5});for(let e=0;e<12;e++){for(let n=0;n<14;n++){let i=[c(s(e),n),c(s(e+1),n),c(s(e+1),n+1),c(s(e),n+1)],a=new _o().setFromPoints([i[0],i[1],i[2],i[0],i[2],i[3]]);a.computeVertexNormals(),r.add(`glass`,a,{c:t()>.88?`#ffc0d8`:`#e6f6ec`})}for(let t of[-1,1]){if(t<0&&l(e))continue;let n=(s(e)+s(e+1))/2,i=2*l5/12;r.box(`stone`,i,.7,.34,{p:[n,.35,t*u5],c:`#d9c5b4`}),r.box(`glass`,i,2.9000000000000004,.02,{p:[n,2.15,t*u5],c:`#e6f6ec`}),r.box(`iron`,i,.05,.07,{p:[n,2.2,t*u5],c:f5}),r.ring(`iron`,i*.36,.022,{p:[n,d5-i*.4,t*u5],c:f5},18)}}for(let t of[-1,1]){for(let e=1;e<9;e++){let n=e/9*Math.PI;r.bar(`iron`,$(t*l5,d5,0),$(t*l5,d5+Math.sin(n)*u5*.86,-Math.cos(n)*u5),.05,{c:f5})}for(let e of[.35,.68])r.tube(`iron`,Array.from({length:19},(n,r)=>{let i=r/18*Math.PI;return[t*l5,d5+Math.sin(i)*u5*.86*e,-Math.cos(i)*u5*e]}),.05,{c:f5},30,5);let n=new iu(u5,30,0,Math.PI);n.scale(1,.86,1),r.add(`glass`,n,{p:[t*l5,d5,0],r:[0,t*Math.PI/2,0],c:`#e6f6ec`});for(let n of[-1,1]){r.box(`stone`,.34,.7,7,{p:[t*l5,.35,n*10.2/2],c:`#d9c5b4`}),r.box(`glass`,.02,2.9000000000000004,7,{p:[t*l5,2.15,n*10.2/2],c:`#e6f6ec`});for(let e=0;e<5;e++)r.bar(`iron`,$(t*l5,0,n*(1.6+e*1.75)),$(t*l5,d5,n*(1.6+e*1.75)),e?.05:.11,{c:f5});e.walk.box(i,t*l5,n*10.2/2,.5,7),t8(r,t*13.65,2.4,n*1.6,1,`#ffb0c8`,3)}}e.walk.box(i,0,u5,2*l5,.5);for(let t of[-1,1])e.walk.box(i,t*15.600000000000001/2,-8.6,11.2,.5);r.ring(`gold`,.3,.06,{p:[0,11.496,0],c:`#e8c078`},24),r.box(`paving`,37.8,.1,2.7,{p:[0,-.025,0],c:`#dcbfa8`}),r.box(`paving`,2.6,.1,18,{p:[0,-.03,-9.6],c:`#dcbfa8`}),n.lathe(`paving`,[[0,.03],[3.7,.03],[3.75,-.05]],{c:`#d3b49c`},48);let u=(t,r,a,o)=>{for(let e of[-1,1])n.soft(`stone`,a,.34,.2,{p:[t,.13,r+e*o/2],c:`#cdb7a6`},.05),n.soft(`stone`,.2,.34,o,{p:[t+e*a/2,.13,r],c:`#cdb7a6`},.05);n.box(`ground`,a-.1,.2,o-.1,{p:[t,.13,r],c:`#6b5140`}),e.walk.box(i,t,r,a+.1,o+.1)},d=[[-8.2,5.2,7.6,4.6],[8.2,5.2,7.6,4.6],[-7.6,-5.4,8.8,4.2],[7.6,-5.4,8.8,4.2]];d.forEach(e=>u(...e));let f=[`#5fa866`,`#4b9172`,`#83b85a`,`#3e8068`,`#98bb62`];for(let[e,n,r,i]of d)for(let a=0;a<74;a++){let a=e+(t()-.5)*(r-.5),s=n+(t()-.5)*(i-.5),c=Math.min(1,Math.abs(s)/7.4),l=t(),u=c>.8?l>.5?`palm`:`bigleaf`:l>.72?`bigleaf`:l>.4?`fern`:l>.16?`blossom`:`fine`,d=u===`palm`?1+t()*.8:u===`bigleaf`?.7+t()*.8:.5+t()*.5;p5.some(e=>Math.hypot(e[0]-a,e[1]-s)<.75)||o.add(u,{p:{x:a,y:.2+(u===`fine`?.4:0),z:s},s:d,sy:d*(.8+t()*.5),r:[-.35-t()*.5,t()*c5,0],c:u===`blossom`?[`#ff9fc8`,`#ffd0a0`,`#e0a8ff`,`#fff0d8`,`#ff8f8f`][t()*5|0]:new q(f[t()*5|0]).multiplyScalar(.8+t()*.5)})}for(let[e,r,i]of[[-11.2,6.6,3],[11.2,6.4,8],[11.2,-6.4,14],[-6.6,-6.7,21],[4.6,6.8,33]]){let a=bb(n,e,.15,r,{h:7.2,r:.2,seed:i,c:`#8d6a55`,levels:4,splits:3,spread:.7,roots:4});for(let e of a.tips)if(e.y<9.6&&Math.abs(e.z)<8.2)for(let n=0;n<3;n++)o.add(n===2?`blossom`:`broad`,{p:{x:e.x+(t()-.5)*.9,y:e.y+(t()-.5)*.6,z:e.z+(t()-.5)*.9},s:1+t()*.6,r:[t(),t()*6,t()],c:n===2?`#ffb8d4`:f[t()*5|0]})}n8(o,`ivy`,Array.from({length:80},()=>{let e=c(s(t()*12),1+t()*12);return e.multiplyScalar(1).setY(e.y-.15)}),1.7,`#6fae6a`,t,.9),n8(o,`willow`,Array.from({length:34},()=>{let e=c(s(t()*12),3+t()*8);return e.setY(e.y-.1)}),2.3,`#d9a0e0`,t,.55);for(let e=0;e<9;e++){let r=-11+e*2.75,i=e%2?2.5:-2.5,a=5+e%3*.8,s=d5+Math.sqrt(1-(i/u5)**2)*u5*.86;if(n.bar(`iron`,$(r,a,i),$(r,s,i),.012,{c:`#3a4a48`},4),e%3==1)t8(n,r,a-.5,i,1.5,`#ffb27a`,4),this.lamp([r,a-.5,i],`#ffb080`,14,9);else{n.lathe(`stone`,[[0,-.36],[.2,-.3],[.34,0],[.36,.02],[.3,0]],{p:[r,a-.1,i],c:`#c9785a`},16);for(let e=0;e<6;e++)o.add(e%2?`ivy`:`fern`,{p:{x:r,y:a-.08,z:i},s:.6,sy:.7+t()*.8,r:[e%2?0:-.9,e*1.05,0],c:f[e%5]})}}n.lathe(`marble`,[[2.05,0],[2.05,.42],[2.2,.46],[2.45,.42],[2.4,0]],{p:[0,0,6.1],c:`#f0e2d8`},48),this.pool=Cx(new iu(2.1,48),{deep:`#0e3838`,tint:`#5aa89a`,mirror:e.engine.q.tier===`high`,res:512,ripple:.25}),this.pool.rotation.x=-Math.PI/2,this.pool.position.set(0,.36,6.1),this.inner.add(this.pool),e.walk.circle(i,0,6.1,2.4);for(let e=0;e<9;e++){let e=t()*c5,n=.7+t()*1.1;o.add(`lily`,{p:{x:Math.sin(e)*n,y:.385,z:6.1+Math.cos(e)*n},s:.45+t()*.3,r:[0,t()*6,0],c:`#6fc08a`})}n.at(2.35,0,2.55,0,()=>{n.lathe(`stone`,[[.62,0],[.7,.3],[.78,.34],[.64,.36],[.6,.24]],{c:`#c9785a`},28),n.lathe(`ground`,[[.64,.24],[.4,.3],[0,.24]],{c:`#5c4334`},20)}),e.walk.circle(i,2.35,2.55,.75),this.thing({id:`bed`,at:[2.35,.45,2.55],r:.7,near:4,name:`A bare pot`,then:[e=>e.joined(`seed`),`The one that was kept`],looks:[`Everything in here is overflowing except this. The soil has been turned over, ready, for a long time.`,{when:e=>e.joined(`seed`),text:`It came up overnight, in about four seconds.`}],join:()=>{e.score.bloom(),e.hud.say([`You press it in with your thumb.`,`All round the glass, five very large buds pretend they weren’t listening.`])}}),this.emerges([2.35,.3,2.55],e=>e.joined(`seed`),(e,n)=>{e.tube(`fabric`,[[2.35,.25,2.55],[2.4,.7,2.5],[2.33,1.25,2.56]],.022,{c:`#6fae6a`},12);for(let e=0;e<6;e++)n.add(`bigleaf`,{p:{x:2.35,y:.3+e*.13,z:2.55},s:.4,sy:.55,r:[-.8,e*1.1,0],c:`#8fcf7a`});for(let e=0;e<9;e++)n.add(`blossom`,{p:{x:2.35+(t()-.5)*.3,y:1.2+t()*.2,z:2.55+(t()-.5)*.3},s:.42,r:[t(),t()*6,0],c:`#fff3d8`})},{reach:3,seconds:4,glow:`#ffd890`}),p5.forEach(([t,r,i,a],s)=>{let c=new ox(a,1.05,[7,6,5]);n.tube(`fabric`,[[t,.15,r],[t+.1,i*.55,r-Math.sign(r)*.08],[t,i,r-Math.sign(r)*.3]],.05,{c:`#6fa85a`},14);for(let e=0;e<4;e++)o.add(`bigleaf`,{p:{x:t,y:.2,z:r},s:.55,sy:.9,r:[-.7,e*1.6+s,0],c:`#6fb070`});c.g.position.set(t,i,r-Math.sign(r)*.3),c.g.rotation.x=-Math.sign(r)*.42,this.inner.add(c.g);let l=o6(a,1.6,.5);l.position.copy(c.g.position).add($(0,.35,0)),this.inner.add(l);let u=e.r.stepped(`shy`,String(s));this.buds.push({b:c,p:$(t,i+.3,r-Math.sign(r)*.3),o:+!!u,heard:0,glow:l}),this.lamp([t,i+1.7,r-Math.sign(r)*1.3],a,5,6,()=>this.buds[s].o),this.thing({id:`bud`+s,at:[t,i+.35,r-Math.sign(r)*.3],r:.6,near:5.4,name:`A large, shut bud`,then:[e=>e.stepped(`shy`,String(s)),`A very large flower`],looks:s===0?[`A bud the size of a lampshade, shut tight. You have the distinct impression it was doing something just before you looked.`,{when:e=>e.has(`away`),text:`Wide open, and it doesn’t mind being looked at now.`}]:[],tap:()=>{e.r.stepped(`shy`,String(s))||e.hud.say(this.awake?`It holds very still, the way people do when they’d rather you hadn’t noticed.`:`Shut tight. It’s waiting for something to be planted first.`)}})}),n.at(-2.75,0,2.55,Math.PI*.86,()=>{for(let e of[-.75,.75])n.tube(`iron`,[[e,0,.24],[e,.4,.2],[e,.45,-.16],[e,.98,-.32]],.024,{c:`#3f6a60`},14),n.bar(`iron`,$(e,0,-.26),$(e,.45,-.14),.024,{c:`#3f6a60`});for(let e=0;e<4;e++)n.soft(`planks`,1.8,.035,.1,{p:[0,.47,.2-e*.12],c:`#c99a6c`});for(let e=0;e<3;e++)n.soft(`planks`,1.8,.1,.03,{p:[0,.65+e*.13,-.225-e*.03],r:[-.27,0,0],c:`#c99a6c`})}),e.walk.box(i,-2.75,2.55,1.9,.6),this.thing({id:`bench`,at:[-2.75,.75,2.6],r:.8,near:4.4,name:`A bench`,looks:[`A bench, facing nothing in particular. The best seat in the house, if you’re trying not to stare.`,{when:e=>e.has(`away`),text:`Worn at one end. Somebody sat here with their back to the flowers, on purpose, for hours.`}]}),n.bar(`planks`,$(-3.55,.1,-3.7),$(-3.55,.85,-3.62),.018,{c:`#a87c55`}),n.soft(`smoothed`,.13,.18,.008,{p:[-3.55,.73,-3.58],r:[.1,.05,.12],c:`#f0dfb8`}),this.thing({id:`tag`,at:[-3.55,.75,-3.55],r:.28,near:3.8,name:`A paper tag`,looks:[`A plant label, tied on with twine. It says: “don’t fuss over this one.”`,{when:e=>e.has(`kept`),text:`On the back, a small leaf, and in smaller writing: “(check on it anyway.)”`}]}),this.emerges([0,1,0],e=>e.has(`away`),(e,n)=>{for(let e=0;e<170;e++){let e=t()*c5,r=-12.4+t()*(2*l5-2),i=(t()>.5?1:-1)*(1.35+t()*1.2);Math.hypot(r,i)<2.6&&i<0||n.add(`blossom`,{p:{x:r,y:.02,z:i},s:.25+t()*.3,r:[0,e,0],c:[`#ffd0e4`,`#fff0d0`,`#e8c8ff`][t()*3|0]})}},{reach:17,seconds:7,glow:`#ffa8d8`});for(let e=0;e<170;e++){let e=t()*c5,n=15+t()*5.2,r=Math.sin(e)*n,i=Math.cos(e)*n;Math.abs(i)<2||Math.abs(r)<2&&i<0||Math.abs(r)<13.9&&Math.abs(i)<9.2||a.add(t()>.75?`blossom`:t()>.5?`fern`:`grass`,{p:{x:r,y:-.1,z:i},s:.6+t()*.6,sy:.4+t()*.5,r:[0,t()*6,0],c:[`#86b070`,`#a8c078`,`#6f9f78`][t()*3|0]})}this.lamp([-6,4,0],`#ffc8a0`,24,14),this.lamp([6,4,0],`#ffb8c8`,24,14),this.lamp([0,3,5.4],`#a0ffd8`,8,8),this.inner.add(r6({n:200,box:[26,8,16],at:[0,.2,0],color:`#ffe0b0`,size:.03,drift:.2,rise:.05,blink:.4,power:.9})),this.shell.add(r.build(),a.build()),this.inner.add(n.build(),o.build())}seen(e){let t=this.w(e.x,e.y,e.z),n=this.g.engine.camera;return t.clone().sub(n.position).dot(this.g.player.forward)<.2?!1:(t.project(n),Math.abs(t.x)<.8&&Math.abs(t.y)<1.15)}update(e,t,n){if(n>45)return;let r=this.g,i=this.player;if(n<21&&(r.floor=()=>Math.abs(i.z)<1.35||Math.hypot(i.x,i.z)<3.7||Math.abs(i.x)<1.3&&i.z<0?`stone`:`grass`),this.pool.visible=n<30,this.buds.forEach((n,a)=>{let o=String(a);if(r.r.stepped(`shy`,o))n.o=Q(n.o,1,2,e);else if(this.awake){let t=Math.hypot(i.x-n.p.x,i.z-n.p.z),a=this.seen(n.p);if(a||t>6.2)a&&n.o>.2&&t<7&&r.r.tell(`shy:caught`)&&r.hud.say(`It was open. You’re almost sure it was open.`),n.o=Q(n.o,0,a?7:1,e),n.heard=0;else{n.o=Math.min(1,n.o+e/3.2);let t=Math.floor(n.o*4);if(t>n.heard&&(n.heard=t,r.score.pluck([65,69,72,77][t-1]??77,.06,void 0,2.5)),n.o>=1){r.r.step(`shy`,o),r.score.right();let e=r.r.count(`shy`);r.hud.say(e===1?`Behind you, something very large and very quiet opens.`:e<5?`And another. You didn’t see it. That’s the point.`:`All five. Turn round slowly.`),r.r.done(`shy`)&&setTimeout(()=>r.understand(`away`),3800)}}}n.b.set(n.o*(.85+.03*Math.sin(t+a))),n.glow.material.opacity=n.o*.5}),r.r.has(`away`)&&r.note(`unseen.bench`)&&Math.hypot(i.x+2.75,i.z-2.55)<5){let t=this.seen($(-2.75,.75,2.6));t?this.bench>1.2&&!this.told?(this.told=!0,r.tellNote(`unseen.bench`)):t&&(this.bench=0):this.bench+=e}else this.bench=0,n>21&&(this.told=!1)}},h5=Math.PI*2,g5=6.4,_5=4.3,v5=4.6,y5=6.4,b5=[[0,-1],[1,0],[0,1],[-1,0]],x5=[1,0,1,2],S5=class extends o8{pocket=new K;c={x:0,z:0};real;shade;gold;goldA=0;easel;frameA=0;picture;enterT=0;mist={color:new q(`#2b2440`),density:.05};spill;get inside(){return!!this.g.pocket}get room(){return this.g.r.count(`rooms`)}build(){let{g:e}=this,t=S2(66),n=this.kit(),r=this.kit(),i=this.frame,a=this.leaves(),o=this.leaves();yb(r,21,91,{mat:`ground`,c:`#b9c08e`,rim:`#c2a79a`}),e.walk.disc(i,0,0,19.7);let s=new gp({color:`#f2f4ff`,metalness:1,roughness:.04,envMapIntensity:1.25}),c=new K;for(let e=0;e<8;e++){let t=e/8*h5,n=2*v5*Math.tan(Math.PI/8),i=Math.sin(t)*v5,a=y5+Math.cos(t)*v5;if(e!==4){let e=new Y(new nu(n,4.2,.1),s);e.position.set(i,2.2,a),e.rotation.y=t,e.castShadow=!0,c.add(e)}else r.at(i,.05,a,t,()=>Cb(r,`gold`,1.8,3.4,.16,.4,{c:`#e2b45e`}));let o=t+Math.PI/8,l=v5/Math.cos(Math.PI/8);r.lathe(`gold`,[[.17,0],[.12,.2],[.09,.4],[.09,4],[.17,4.25],[.2,4.4]],{p:[Math.sin(o)*l,0,y5+Math.cos(o)*l],c:`#e2b45e`},12),r.at(i,0,a,t,()=>{r.box(`gold`,n,.16,.2,{p:[0,.1,0],c:`#e0a860`}),r.box(`gold`,n,.2,.26,{p:[0,4.32,0],c:`#e0a860`}),e!==4&&r.box(`gold`,.05,4,.13,{p:[0,2.2,0],c:`#e0a860`})})}this.shell.add(c),e.walk.circle(i,0,y5,4.699999999999999),r.lathe(`metal`,[[v5*1.2,0],[v5*1.12,.25],[v5*.9,1],[v5*.45,2],[.5,2.7],[.42,3.3],[.62,3.4],[.2,4.1],[0,4.9]],{p:[0,4.4,y5],c:`#6fa792`},8),r.ball(`gold`,.22,{p:[0,9.4,y5],c:`#ffd890`},12),r.lathe(`marble`,[[0,.06],[6,.06],[6.1,-.1]],{p:[0,0,y5],c:`#e8dcd6`},48);let l=new Y(new Ef(1.8,3.4),new Ss({color:`#141026`}));l.position.set(0,1.75,1.9400000000000008),l.rotation.y=Math.PI,this.shell.add(l),this.spill=o6(`#c8b0ff`,3.6,.55),this.spill.position.set(0,1.7,1.7000000000000006),this.inner.add(this.spill),this.lamp([0,2,1.0000000000000007],`#b8a0ff`,13,9),this.thing({id:`door`,at:[0,1.6,1.8000000000000007],r:.95,near:4.2,when:()=>!this.inside,name:`A doorway full of lamps`,looks:[`From outside it’s about the size of a bandstand. Through the door, there are lamps for miles.`,{when:e=>e.has(`here`),text:`It’s still about the size of a bandstand. It always was.`}],tap:()=>this.enter()});for(let[t,r,a,o]of[[-8.5,4.4,.7,2.7],[8.8,3.6,-.8,3.1],[-10.8,-5.4,2.1,2.3],[10.6,-6.2,-2.2,2.6],[-5.6,-8.8,2.7,2],[6.2,-9.6,3.7,2.9],[-11.5,10,.5,3.2],[11.4,10.4,-.5,2.4]]){let c=new Y(new nu(o*.46,o,.05),s);c.position.set(t,o/2+.08,r),c.rotation.set(-.05,a,0,`YXZ`),c.castShadow=!0,this.shell.add(c),n.at(t,0,r,a,()=>{for(let e of[-1,1])n.soft(`gold`,.09,o+.16,.12,{p:[e*o*.23,o/2+.05,0],r:[-.05,0,0],c:`#e0a860`});for(let e of[.05,o+.1])n.soft(`gold`,o*.46+.16,.1,.12,{p:[0,e,e>1?-.07:0],c:`#e0a860`})}),e.walk.box(i,t,r,o*.5,.3,void 0,a)}this.thing({id:`mirror`,at:[-8.5,1.5,4.4],r:.9,near:4.6,when:()=>!this.inside,name:`A mirror in the grass`,looks:[`It shows the sky and the grass, a little later in the day than it is.`,{when:e=>e.has(`here`),text:`Now it’s showing the right time.`}]});for(let[n,o,s]of[[-13.2,4.8,5],[13.6,6.2,12],[-8,-12,19],[9.4,-12.4,27],[-4.4,15.4,41],[6.6,15,52]]){let c=bb(r,n,-.1,o,{h:6.4,r:.21,seed:s,c:`#e6ddd2`,pale:1.5,levels:4,spread:.75,roots:4});e.walk.circle(i,n,o,.35);for(let e of c.tips)for(let n=0;n<3;n++)a.add(`broad`,{p:{x:e.x+(t()-.5),y:e.y+(t()-.5)*.7,z:e.z+(t()-.5)},s:1+t()*.6,r:[t(),t()*6,t()],c:[`#d6e08a`,`#a9cf7c`,`#f0d487`][t()*3|0]})}for(let e=0;e<520;e++){let e=t()*h5,n=Math.sqrt(t())*19.5,r=Math.sin(e)*n,i=Math.cos(e)*n;Math.abs(i)<1.1||Math.hypot(r,i-y5)<6.1||Math.abs(r)<1.1&&i<2||o.add(t()>.86?`blossom`:`grass`,{p:{x:r,y:-.08,z:i},s:.5+t()*.5,sy:.3+t()*.5,r:[0,t()*6,0],c:[`#c3cf86`,`#a5bd78`,`#e3d592`,`#fff3d8`][t()*4|0]})}for(let e=0;e<13;e++)for(let r of[-1,1])n.lathe(`paving`,[[0,-.1],[.6,-.08],[.58,.02],[0,.03]],{p:[r*(1.4+e*1.45),0,(t()-.5)*.4],c:`#d9cbbb`},9);for(let e=0;e<14;e++)n.lathe(`paving`,[[0,-.1],[.6,-.08],[.58,.02],[0,.03]],{p:[(t()-.5)*.4,0,.9-e*1.4],c:`#d9cbbb`},9);this.inner.add(r6({n:120,box:[34,5,34],at:[0,.2,0],color:`#fff0c0`,size:.03,drift:.2,blink:.5,power:.8})),this.shell.add(r.build(),a.build()),this.inner.add(n.build(),o.build()),this.rooms()}rooms(){let{g:e}=this;this.c={x:this.frame.x,z:this.frame.z},this.pocket.position.set(this.c.x,0,this.c.z),this.pocket.visible=!1,e.engine.scene.add(this.pocket);let t=e.engine.q.tier===`low`?3:e.engine.q.tier===`medium`?4:5,n=this.kit(),r=g5/2;n.at(0,0,-3.2,0,()=>{Cb(n,`gold`,4.9,3.75,.1,.16,{c:`#e2b45e`}),Cb(n,`smoothed`,5.25,3.95,.05,.1,{c:`#f1e6dc`})}),n.at(r,0,0,Math.PI/2,()=>{Cb(n,`gold`,4.9,3.75,.1,.16,{c:`#e2b45e`}),Cb(n,`smoothed`,5.25,3.95,.05,.1,{c:`#f1e6dc`})});for(let[e,t]of[[0,0],[.26,0],[-.26,0],[0,.26],[0,-.26]])n.lathe(`smoothed`,[[.11,0],[.11,.12],[.065,.2],[.06,4],[.1,4.1],[.1,_5]],{p:[r+e,0,-3.2+t],c:`#f1e6dc`},9);n.lathe(`gold`,[[.42,0],[.42,.05],[.36,.09],[0,.09]],{p:[r,0,-3.2],c:`#e0a860`},16),n.box(`gold`,g5,.012,.05,{p:[0,.004,-3.2],c:`#c89a4c`}),n.box(`gold`,.05,.012,g5,{p:[r,.004,0],c:`#c89a4c`}),n.box(`gold`,g5,.06,.1,{p:[0,4.27,-3.2],c:`#c89a4c`}),n.box(`gold`,.1,.06,g5,{p:[r,4.27,0],c:`#c89a4c`});let i=n.build({shadow:!1}),a=new G,o=2*t+1,s=o*o;for(let e of[...i.children]){let n=e.geometry,r=n.clone().scale(1,-1,1);for(let e of Object.values(r.attributes))for(let t=0;t<e.count;t+=3)for(let n=0;n<e.itemSize;n++){let r=e.getComponent(t+1,n);e.setComponent(t+1,n,e.getComponent(t+2,n)),e.setComponent(t+2,n,r)}let i=(n,r)=>{let i=new wc(n,e.material,s*r.length),o=0;for(let e of r)for(let n=-t;n<=t;n++)for(let r=-t;r<=t;r++)i.setMatrixAt(o++,a.makeTranslation(n*g5,e,r*g5));i.frustumCulled=!1,this.pocket.add(i)};i(n,[0]),i(r,[0,2*_5])}let c=new rp(.085,12,8),l=e=>{let n=new wc(c,new Ss({color:`#ffffff`}),s*2*e.length),i=0;for(let o of e)for(let e=-t;e<=t;e++)for(let s=-t;s<=t;s++)n.setMatrixAt(i,a.makeTranslation(e*g5,o,s*g5-r)),n.setColorAt(i++,new q(`#b9a8ff`).multiplyScalar(2.4)),n.setMatrixAt(i,a.makeTranslation(e*g5+r,o,s*g5)),n.setColorAt(i++,new q(`#b9a8ff`).multiplyScalar(2.4));return n.frustumCulled=!1,this.pocket.add(n),n};this.real=l([3.2,2*_5-3.2]),this.shade=l([-3.2]);let u=C5(t,r);this.pocket.add(u);let d=this.leaves();for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++){let n=S2(9);for(let i=0;i<9;i++)for(let a of[1,-1]){let o=n()*h5,s=.35+n()*.35,c=.32+n()*.3;d.add(i%3?`fern`:`blossom`,{p:{x:e*g5+r+Math.sin(o)*s,y:0,z:t*g5-r+Math.cos(o)*s},s:c,sy:c*a,r:[a>0?-.5:.5,o,0],c:i%3?`#7f9fc8`:`#ffc8e8`})}}this.pocket.add(d.build({shadow:!1}));for(let e of[0,_5]){let t=new Y(new Ef(g5*o,g5*o).rotateX(-Math.PI/2),new Ss({color:`#120d24`,transparent:!0,opacity:e?.35:.42,side:2,depthWrite:!1}));t.position.y=e,t.renderOrder=3,this.pocket.add(t)}this.gold=new K;let f=new Y(new rp(.13,14,10),new Ss({color:new q(`#ffb03a`).multiplyScalar(4)}));f.renderOrder=4;let p=o6(`#ffb040`,1.9,1);p.renderOrder=6,this.gold.add(f,p),this.pocket.add(this.gold),this.easel=new K;let m=this.kit();for(let[e,t,n,r]of[[0,2.06,1.66,.13],[0,.94,1.66,.13],[-.77,1.5,.13,1.24],[.77,1.5,.13,1.24]])m.soft(`gold`,n,r,.09,{p:[e,t,0],c:`#e8b85e`});for(let e of[-1,1])m.bar(`planks`,$(e*.7,0,0),$(e*.25,2.5,-.12),.028,{c:`#8c6249`});m.bar(`planks`,$(0,0,-.8),$(0,2.3,-.12),.028,{c:`#8c6249`}),m.soft(`planks`,1.4,.05,.14,{p:[0,.85,.04],c:`#8c6249`}),this.picture=new Y(new Ef(1.44,1.02),new Ss({map:T6(),transparent:!0,opacity:0})),this.picture.position.set(0,1.5,.01),this.easel.add(m.build({shadow:!1}),this.picture),this.easel.position.set(0,0,-1.5),this.pocket.add(this.easel);let h=this.kit();h.ring(`gold`,.36,.035,{p:[0,1.4,0],c:`#e8b85e`},40),h.lathe(`gold`,[[.24,0],[.2,.05],[.03,.12],[.025,1.03]],{c:`#e0a860`},18);let g=h.build({shadow:!1}),_=new Y(new iu(.35,36),new mp({side:2,vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 u; void main(){ vec3 c = mix(vec3(.98,.78,.5), vec3(.42,.6,.86), smoothstep(.4, 1., u.y)); float h = .38 + .04 * sin(u.x * 9.) + .02 * sin(u.x * 31.); c = mix(vec3(.28,.42,.2) * (.6 + u.y), c, smoothstep(h - .01, h + .01, u.y)); gl_FragColor = vec4(c, 1.); }`}));_.position.y=1.4,g.add(_),g.position.set(-1.95,0,1.95),g.rotation.y=Math.PI*.75,this.pocket.add(g),this.lampIn([0,3,0],`#cbb8ff`,26,13),this.lampIn([-2,2.6,2],`#ffc890`,9,8),this.lampIn([0,2.7,-.4],`#ffd9a0`,11,6,()=>this.frameA),this.pocket.add(r6({n:90,box:[18,4,18],at:[0,.1,0],color:`#ffe8d0`,size:.02,drift:.15,power:.8}));let v=(e,t,n)=>$(this.c.x+e,t,this.c.z+n);this.thing({id:`wayout`,at:[0,0,0],r:.45,near:6.5,when:()=>this.inside,name:`A small round mirror`,looks:[`This one shows the lawn. You can leave whenever you like. It will all still be here.`],tap:()=>this.leave()}).pos.copy(v(-1.95,1.4,1.95)),this.thing({id:`frame`,at:[0,0,0],r:.95,near:4.4,when:()=>this.inside&&e.r.done(`rooms`),name:`An empty frame`,then:[e=>e.joined(`picture`),`The picture, home`],looks:[`An empty frame on an easel. It’s hung very precisely around nothing.`,{when:e=>e.joined(`picture`),text:`A path, some trees, someone walking. From behind, you can see that it’s you.`}],join:()=>{e.score.bloom(),e.hud.say([`It fits. Of course it fits.`,`A path, some trees, someone walking. From behind, you can see that it’s you.`]),setTimeout(()=>{e.understand(`here`)},6500),setTimeout(()=>{this.inside&&e.hud.say(`The small mirror still shows the lawn. There’s something new in it: a path, into the middle.`)},21e3)},tap:()=>{e.r.joined(`picture`)||e.hud.say(e.r.m.bubbles.includes(`picture`)?`It’s waiting for a picture. You’re carrying one.`:`It’s waiting for a picture you haven’t found yet.`)}}).pos.copy(v(0,1.5,-1.5)),this.thing({id:`reflection`,at:[0,0,0],r:.7,near:5,when:()=>this.inside&&e.r.has(`here`)&&!!e.note(`elsewhere.reflection`),name:`Your own reflection`,looks:[`In the dark glass of the floor, there you are.`],tap:()=>{e.tellNote(`elsewhere.reflection`)}}).pos.copy(v(1.7,.1,1.2))}lampIn(e,t,n,r,i=()=>1){this.g.lamps.add($(this.c.x+e[0],e[1],this.c.z+e[2]),t,n,r,()=>this.inside?i():0)}enter(){let e=this.g;e.r.hold(null),e.score.turn(),e.player.goal=null,e.pocket={ring:6},this.pocket.visible=!0,e.player.pos.set(this.c.x,0,this.c.z+1.6),e.player.yaw=0,e.player.pitch=-.08,e.sky.mist=this.mist,this.goldA=0,this.enterT=0,e.player.override=(t,n,r,i)=>{let a=t+r-this.c.x,o=n+i-this.c.z,s=g5/2;for(let e of[-1,1])for(let t of[-1,1]){let n=a-e*s,r=o-t*s,i=Math.hypot(n,r),c=.72;i<c&&i>.001&&(a=e*s+n/i*c,o=t*s+r/i*c)}let c=(e,t,n)=>{let r=a-e,i=o-t,s=Math.hypot(r,i);s<n&&s>.001&&(a=e+r/s*n,o=t+i/s*n)};c(-1.95,1.95,.45),e.r.done(`rooms`)&&c(0,-1.6,.85);let l=-1;return o<-3.2?(o+=g5,l=0):a>s?(a-=g5,l=1):o>s?(o-=g5,l=2):a<-3.2&&(a+=g5,l=3),l>=0&&this.through(l),{x:this.c.x+a,z:this.c.z+o,y:0}},e.r.tell(`elsewhere:in`)&&setTimeout(()=>{this.inside&&e.hud.say([`Four doorways, all the same.`,`The floor is very clean. You can see all the way down.`])},1200)}through(e){let t=this.g;if(t.score.click(),!t.r.done(`rooms`)){if(this.goldA=0,e===x5[this.room]){t.r.step(`rooms`,String(this.room)),t.score.right();let e=this.room;t.hud.say([``,`The same room. Slightly warmer.`,`The same room, but it seems pleased with you.`,`The same room. The flowers have turned to face the door.`,`The same room. This time there’s something in it.`][e])}else this.room>0&&t.r.unstep(`rooms`,String(this.room-1)),t.score.no(),t.hud.say(t.r.tell(`elsewhere:lost`)?`The same room. No warmer. Something about the floor, though.`:`The same room, a little cooler.`)}}leave(){let e=this.g,t=this.w(0,0,-1.6);e.pocket=null,e.sky.mist=null,e.player.override=null,this.pocket.visible=!1,e.r.hold(null),e.score.turn(),e.player.place(t.x,t.z,this.frame.ry)}update(e,t,n){let r=this.g;if(!this.inside){n<21&&(r.floor=()=>`grass`),this.spill.material.opacity=.5+.12*Math.sin(t*.9);return}r.floor=()=>`stone`,r.wet=.7,this.enterT+=e;let i=r.r.done(`rooms`),a=this.room/4;this.goldA=Q(this.goldA,i||this.enterT<.8?0:1,1.6,e);let o=b5[x5[Math.min(3,this.room)]],s=g5/2;this.gold.visible=this.goldA>.02,this.gold.position.set(o[0]*s,-3.2,o[1]*s),this.gold.scale.setScalar(this.goldA),this.frameA=Q(this.frameA,+!!i,1.2,e),this.easel.visible=this.frameA>.02,this.easel.scale.setScalar(Math.max(.01,this.frameA)),this.picture.material.opacity=Q(this.picture.material.opacity,+!!r.r.joined(`picture`),1,e),this.mist.color.lerpColors(new q(`#2b2440`),new q(`#6a4048`),a);let c=new q,l=r.r.has(`here`);for(let e of[this.real,this.shade]){if(!(Math.floor(t*12)&1))break;for(let n=0;n<e.count;n++)c.set(l?u4[l4[n*3%7]].color:`#b9a8ff`),l||c.lerp(new q(`#ffd0b0`),a*.55),e.setColorAt(n,c.multiplyScalar(2+.5*Math.sin(t*1.3+n*1.7)));e.instanceColor.needsUpdate=!0}}};function C5(e,t){let n=[];for(let r=-e;r<=e;r++)for(let i=-e;i<=e;i++)for(let e of[3.2,-3.2,2*_5-3.2])n.push(r*g5,e,i*g5-t,r*g5+t,e,i*g5);let r=new _o;r.setAttribute(`position`,new J(n,3));let i=new Sl(r,new mp({transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying float a; void main(){ vec4 v = modelViewMatrix * vec4(position, 1.); a = exp(v.z * .07); gl_PointSize = min(220., 620. / -v.z); gl_Position = projectionMatrix * v; }`,fragmentShader:`varying float a; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(.72, .62, 1.) * pow(max(0., 1. - d), 3.) * .5 * a, 1.); }`}));return i.frustumCulled=!1,i.renderOrder=5,i}var w5=Math.PI*2,T5=[60,64,67,71,74,77,81],E5=class extends o8{lights=[];pool;finaleT=-1;letterReady=!1;onLetter=()=>{};constructor(e){super(e,`between`,-1)}build(){let{g:e}=this,t=S2(77),n=this.kit(),r=this.kit(),i=this.leaves();yb(r,7.4,31,{mat:`ground`,c:`#8d9a86`,rim:`#a79aa0`},9),e.walk.disc(this.frame,0,0,6.6,0,()=>e.r.has(`here`)),e.walk.region(this.frame,(e,t)=>{let n=Math.hypot(e,t);return n>6&&n<16&&l4.some((n,r)=>{let i=r/7*w5,a=Math.sin(i)*e+Math.cos(i)*t,o=Math.abs(Math.cos(i)*e-Math.sin(i)*t);return a>0&&o<.95})?0:null},()=>e.r.has(`here`));let a=bb(r,0,-.1,0,{h:12.5,r:.78,seed:58,c:`#d9cdc6`,levels:4,splits:3,spread:1.25,lift:.14,twist:.7,roots:12,pale:2.1});e.walk.circle(this.frame,0,0,1);let o=[...a.tips,...a.limbs].filter(e=>e.y>4.2),s=e=>Math.floor((Math.atan2(e.x,e.z)/w5+1)%1*7);l4.forEach((n,r)=>{let i=new t3($(Math.sin((r+.5)/7*w5)*2,8,Math.cos((r+.5)/7*w5)*2),15,u4[n].color),a=this.leaves(i),c=new q(`#e9eee2`),l=new q(u4[n].color),u=o.filter(e=>s(e)===r||t()<.09);for(let e=0;e<150;e++){let e=u.length?u[t()*u.length|0]:$(Math.sin((r+t())/7*w5)*3,7,Math.cos((r+t())/7*w5)*3),n=1+t()*.28,i=e.y+t()*.5,o=Math.min(i-.7,1.6+t()*t()*5.4);a.add(`willow`,{p:{x:e.x*n+(t()-.5),y:i,z:e.z*n+(t()-.5)},s:.85+t()*.5,sy:o,r:[0,Math.atan2(e.x,e.z)+(t()-.5)*1.3,0],c:c.clone().lerp(l,t()>.82?.6:.1+t()*.16).multiplyScalar(.95+t()*.5)})}this.shell.add(a.build()),e.perspective.add(()=>!0,{when:e=>e.m.understood.filter(e=>e!==`between`).length>r&&e.has(_3[r]),apply:e=>i.set(e),seconds:9});let d=(r+.5)/7*w5,f=$(Math.sin(d)*3.1,1.75+r%2*.35,Math.cos(d)*3.1),p=o6(u4[n].color,.9,1.5);p.position.copy(f),this.inner.add(p),this.lights.push({s:p,p:f,on:0}),this.lamp([f.x,f.y,f.z],u4[n].color,4,6,()=>+!!e.r.stepped(`notes`,String(r))),this.thing({id:`light`+r,at:[f.x,f.y,f.z],r:.5,near:5,name:`A light from `+u4[n].name,when:()=>e.r.has(`here`),looks:[e7[r]],tap:()=>{e.score.bell(T5[r],.09,void 0,5),e.score.pluck(T5[r]-12,.12,void 0,4),e.hud.say(e7[r]),e.r.step(`notes`,String(r))&&e.r.done(`notes`)&&(this.finaleT=0)}})});for(let e=0;e<150;e++){let e=t()*w5,n=1.4+t()*5;i.add(t()>.22?`grass`:`blossom`,{p:{x:Math.sin(e)*n,y:t()>.5?0:.03,z:Math.cos(e)*n},s:.4+t()*.4,sy:.25+t()*.35,r:[0,t()*6,0],c:[`#a8b598`,`#8fa58c`,`#c7c3a2`,`#d8b9c4`][t()*4|0]})}this.pool=Cx(new ep(6.4,14.6,80,1),{deep:`#0d1230`,tint:`#5a5f96`,mirror:e.engine.q.mirror,res:e.engine.q.tier===`high`?1024:512,ripple:.2}),this.pool.rotation.x=-Math.PI/2,this.pool.position.y=-.42,this.inner.add(this.pool),r.ring(`marble`,14.65,.34,{p:[0,-.34,0],r:[Math.PI/2,0,0],c:`#e6dcda`},90),yb(r,15.1,12,{mat:`rock`,c:`#a79aa0`,rim:`#b5a49c`,bare:!0},11),l4.forEach((e,r)=>{let i=r/7*w5;for(let e=0;e<7;e++){let r=6.9+e*1.15;n.lathe(`marble`,[[0,-.6],[.7,-.4],[.9,-.05],[.86,0],[0,0]],{p:[Math.sin(i)*r,0,Math.cos(i)*r],r:[0,t()*6,0],c:`#efe6e2`},12)}}),this.inner.add(n.build(),i.build(),r6({n:220,box:[30,9,30],at:[0,0,0],color:`#ffe3c8`,size:.034,drift:.22,rise:.09,blink:.5,power:1.1})),this.shell.add(r.build()),this.thing({id:`letter`,at:[0,1.15,1.35],r:.6,near:4.6,name:`Something tucked into the roots`,when:()=>e.r.has(`between`),looks:[`Folded once. It has been here longer than you have.`],tap:()=>this.onLetter()}),this.emerges([0,1,1.3],e=>e.has(`between`),e=>{e.box(`smoothed`,.34,.012,.24,{p:[0,1.15,1.32],r:[.9,.15,.1],c:`#fff3d8`}),e.ball(`glow`,.03,{p:[0,1.17,1.36],c:`#ff8f6a`,glow:1.2},8)},{reach:3,seconds:3})}update(e,t,n){let r=this.g,i=r.r.has(`here`);if(this.pool.visible=n<60,this.lights.forEach((n,a)=>{let o=r.r.stepped(`notes`,String(a));n.on+=(+!!o-n.on)*Math.min(1,e*2),n.s.visible=i,n.s.position.y=n.p.y+Math.sin(t*.8+a)*.07,n.s.scale.setScalar(.55+n.on*.9+Math.sin(t*1.7+a*2)*.05)}),n<7&&(r.floor=()=>`grass`),n<15&&(r.wet=.35),this.finaleT>=0){let t=this.finaleT;this.finaleT+=e,T5.forEach((e,n)=>{let i=.6+n*.42;t<i&&this.finaleT>=i&&(r.score.bell(e,.1,void 0,7),r.score.pluck(e-12,.14,void 0,5))}),t<4.4&&this.finaleT>=4.4&&(T5.forEach(e=>r.score.pluck(e,.09,void 0,7)),r.understand(`between`),this.finaleT=-1)}this.letterReady}},e7=[`A light left on, so that somebody would know they were expected.`,`A room that kept pace with you, and never once mentioned it.`,`The note that moved, and the two that held the door.`,`The one spot on the floor where all of it made sense.`,`A small leaf, on the back, where hardly anyone would look.`,`The way it opened when you weren’t watching.`,`The same room every time. And you, looking closer.`],t7=class extends o8{words;waits=[];constructor(e,t,n,r){super(e,n,r),this.words=t}key(e){return`gift.${this.words.gift}.${e}`}has(e){return!!this.words.say[e]?.length}say(e,t=!0){let n=this.words.say[e];n?.length&&this.g.hud.say(n,t)}line(e,t){return this.words.say[e]?.[0]??t}looks(){return[{text:this.line(`look`,``)},{when:()=>this.done&&this.has(`after`),text:this.line(`after`,``)}]}get done(){return this.g.r.m.told.includes(`gift:`+this.words.gift)}finish(){return this.g.r.tell(`gift:`+this.words.gift)?(this.g.save(),!0):!1}dial(e=``){return this.g.r.m.dials[this.key(e)]??0}setDial(e,t=``){this.g.r.m.dials[this.key(t)]=e}until(e){return new Promise(t=>this.waits.push({ready:e,go:t}))}pause(e){let t=this.g.time+e;return this.until(()=>this.g.time>=t)}quiet(){return this.until(()=>!this.g.hud.talking)}update(e,t,n){if(this.waits.length){let e=this.waits.filter(e=>e.ready());this.waits=this.waits.filter(t=>!e.includes(t));for(let t of e)t.go()}n<45&&this.live(e,t,n)}live(e,t,n){}part(e,t=this.inner,n=!0){let r=new y6,i=new K;return e(r),i.add(r.build({shadow:n})),t.add(i),i}};function n7(e,t){let n=document.createElement(`canvas`);n.width=Math.round(t.w*400),n.height=Math.round(t.h*400);let r=new Tl(n);r.colorSpace=dt,r.anisotropy=4;let i=new Y(new Ef(t.w,t.h),t.glow?new Ss({map:r,transparent:!0,depthWrite:!1,toneMapped:!1}):new gp({map:r,transparent:!t.paper,roughness:.9})),a=(e,i=t.paper)=>{let a=n.getContext(`2d`);a.clearRect(0,0,n.width,n.height),i&&(a.fillStyle=i,a.fillRect(0,0,n.width,n.height)),a.fillStyle=t.ink,a.textAlign=`center`,a.textBaseline=`middle`;let o=t.size*400,s=()=>{a.font=`400 ${o}px Spectral, Georgia, serif`;let t=[];for(let r of e.split(`
`)){let e=``;for(let i of r.split(` `)){let r=e?e+` `+i:i;e&&a.measureText(r).width>n.width*.86?(t.push(e),e=i):e=r}t.push(e)}return t},c=s();for(;o>12&&(c.length*o*1.15>n.height*.9||c.some(e=>a.measureText(e).width>n.width*.9));)o*=.92,c=s();c.forEach((e,t)=>a.fillText(e,n.width/2,n.height/2+(t-(c.length-1)/2)*o*1.15)),r.needsUpdate=!0};a(e),document.fonts?.ready.then(()=>a(o));let o=e;return{m:i,write:(e,n)=>{o=e,a(e,n??t.paper)}}}var r7=class{n;points;v;life;base;next=0;constructor(e=700,t=.09){this.n=e;let n=new _o;n.setAttribute(`position`,new eo(new Float32Array(e*3),3)),n.setAttribute(`color`,new eo(new Float32Array(e*3),3)),this.v=new Float32Array(e*4),this.life=new Float32Array(e),this.base=new Float32Array(e*3);let r=document.createElement(`canvas`);r.width=r.height=32;let i=r.getContext(`2d`),a=i.createRadialGradient(16,16,0,16,16,16);a.addColorStop(0,`#fff`),a.addColorStop(.3,`rgba(255,255,255,.7)`),a.addColorStop(1,`rgba(255,255,255,0)`),i.fillStyle=a,i.fillRect(0,0,32,32),this.points=new Sl(n,new _l({size:t,map:new Tl(r),vertexColors:!0,transparent:!0,depthWrite:!1,blending:2,fog:!1})),this.points.frustumCulled=!1,this.points.visible=!1}burst(e,t,n=70,r=3,i=1.4,a=2.2){let o=new q(t).multiplyScalar(2.4),s=this.points.geometry.attributes.position;this.points.visible=!0;for(let t=0;t<n;t++){let t=this.next++%this.n,n=Math.random()*6.283,c=Math.random()*2-1,l=Math.sqrt(1-c*c),u=r*(.75+Math.random()*.3);s.setXYZ(t,e.x,e.y,e.z),this.v.set([Math.cos(n)*l*u,c*u,Math.sin(n)*l*u,i],t*4),this.life[t]=a*(.6+Math.random()*.5),this.base.set([o.r,o.g,o.b],t*3)}}snow(e,t,n=160,r=9,i=9){let a=this.points.geometry.attributes.position;this.points.visible=!0;for(let o=0;o<n;o++){let n=this.next++%this.n,s=Math.random()*6.283,c=Math.sqrt(Math.random())*r,l=new q(t[o%t.length]).multiplyScalar(2.2);a.setXYZ(n,e.x+Math.cos(s)*c,e.y+3+Math.random()*5,e.z+Math.sin(s)*c),this.v.set([(Math.random()-.5)*.4,-.5-Math.random()*.35,(Math.random()-.5)*.4,0],n*4),this.life[n]=i*(.5+Math.random()*.5),this.base.set([l.r,l.g,l.b],n*3)}}update(e){if(!this.points.visible)return;let t=!1,n=this.points.geometry.attributes.position,r=this.points.geometry.attributes.color,i=Math.exp(-e*1.1);for(let a=0;a<this.n;a++){if(this.life[a]<=0)continue;t=!0,this.life[a]-=e;let o=this.v[a*4+3],s=o?i:1;for(let e=0;e<3;e++)this.v[a*4+e]*=s;this.v[a*4+1]-=o*e,n.setXYZ(a,n.getX(a)+this.v[a*4]*e,n.getY(a)+this.v[a*4+1]*e,n.getZ(a)+this.v[a*4+2]*e);let c=Math.max(0,Math.min(1,this.life[a]));r.setXYZ(a,this.base[a*3]*c,this.base[a*3+1]*c,this.base[a*3+2]*c)}n.needsUpdate=r.needsUpdate=!0,this.points.visible=t}},i7=[-6.2,-5.2],a7=.87,o7=[{bpm:118,roots:[45,41,48,43],bass:[1,0,0,1,0,0,1,0,0,0,1,0,1,0,0,1],tune:[4,null,null,2,null,null,3,null,1,null,null,2,null,0,null,null]},{bpm:124,roots:[48,43,45,41],bass:[1,0,1,0,0,0,1,0,1,0,1,0,0,1,0,0],tune:[0,null,2,null,3,null,2,4,null,3,null,2,null,null,1,null]},{bpm:104,roots:[41,48,50,45],bass:[1,0,0,0,0,0,1,0,1,0,0,0,0,0,0,1],tune:[2,null,null,null,3,null,null,4,null,null,2,null,null,null,0,null]},{bpm:112,roots:[40,48,43,50],bass:[1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0],tune:[0,null,null,3,null,null,2,null,null,4,null,null,3,null,1,null]},{bpm:128,roots:[45,45,41,43],bass:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,1],tune:[4,null,4,null,null,3,null,null,4,null,2,null,null,0,null,1]}],s7=[0,3,7,10,12],c7=[0,4,7,9,12];function l7(e){let t=`#f2c25e`,n=(n,r,i,a=[0,0,0])=>e.ball(`gold`,n,{p:r,s:i,r:a,c:t,glow:1.7},14);n(.05,[0,.155,0],[.78,.85,1.65]),n(.032,[0,.21,.085],[.75,1.75,.95],[.55,0,0]),n(.025,[0,.262,.13],[.75,.8,1.75],[.5,0,0]);for(let r of[-1,1])n(.008,[r*.012,.288,.108],[.7,1.9,.7]),e.tube(`gold`,[[r*.024,.14,.06],[r*.026,.1,.1+r*.012],[r*.026,.06,.075+r*.02],[r*.026,.045,.05+r*.03]],.0085,{c:t,glow:1.7},12),e.tube(`gold`,[[r*.024,.14,-.06],[r*.028,.095,-.05-r*.012],[r*.026,.055,-.085],[r*.026,.03,-.075]],.009,{c:t,glow:1.7},12);e.tube(`gold`,[[0,.18,-.08],[0,.185,-.12],[0,.13,-.15],[0,.09,-.135]],.012,{c:t,glow:1.7},14);for(let t=0;t<6;t++)e.ball(`gold`,.011,{p:[0,.285-t*.017,.095-t*.014],s:[.5,1,1.4],c:`#ffe2a0`},7);e.cyl(`brass`,.0035,.0035,.33,{p:[0,.165,.005],c:`#fff0c8`},8)}var u7=class extends t7{plates=[];layers=0;spin=0;next=0;step=0;pulse=0;lights=[];sleeve;front;flip=0;rest=0;neon;get records(){return this.words.records??[]}get at(){return this.records.length?this.dial(`record`)%this.records.length:0}build(){let e=this.g,t=this.kit(),n=new K;n.position.set(i7[0],0,i7[1]),n.rotation.y=a7,this.inner.add(n),t.soft(`planks`,1.9,.07,.78,{p:[0,.88,0],c:`#6a4128`},.02);for(let e of[-.84,.84])t.soft(`planks`,.08,.86,.7,{p:[e,.43,0],c:`#54331f`});t.soft(`planks`,1.6,.34,.05,{p:[0,.62,.3],c:`#5e3a24`});for(let e of[-.56,.56])t.soft(`metal`,.62,.09,.5,{p:[e,.9600000000000001,0],c:`#272b38`},.02),t.ball(`brass`,.024,{p:[e+.25,1.03,-.17],c:`#d9b068`},12),t.tube(`brass`,[[e+.25,1.04,-.17],[e+.25,1.0450000000000002,.04],[e+.15,1.03,.12]],.007,{c:`#e6d2a0`},14),t.ball(`glow`,.009,{p:[e-.26,1.01,.2],c:`#ff6a4a`,glow:3},6);t.soft(`metal`,.36,.11,.5,{p:[0,.9650000000000001,0],c:`#343a4a`},.015);for(let e=0;e<9;e++)t.cyl(`brass`,.017,.02,.022,{p:[-.1+e%3*.1,1.03,-.16+Math.floor(e/3)*.085],c:`#cfa865`},12);t.soft(`dark`,.24,.006,.02,{p:[0,1.022,.17],c:`#0c0d14`}),t.soft(`brass`,.03,.03,.045,{p:[.02,1.03,.17],c:`#f1d79c`},.006),t.tube(`metal`,[[-.09,.93,.47],[-.1,1.05,.46],[0,1.12,.44],[.1,1.05,.46],[.09,.93,.47]].map(e=>[e[0]+.02,e[1]-.24,e[2]-.12]),.012,{c:`#20222e`},24);for(let e of[-1,1])t.cyl(`fabric`,.052,.052,.04,{p:[.02+e*.09,.68,.35],r:[0,0,Math.PI/2],c:`#c25a3c`},18);for(let e of[-1.5,1.5]){t.soft(`planks`,.62,1.5,.5,{p:[e,.75,-.15],c:`#3b2a2a`},.03);for(let[n,r]of[[.48,.21],[1.08,.14]])t.cyl(`dark`,r,r,.02,{p:[e,n,.105],r:[Math.PI/2,0,0],c:`#15151d`},30),t.ring(`brass`,r,.012,{p:[e,n,.115],c:`#b98f4e`},34),t.ball(`metal`,r*.38,{p:[e,n,.105],s:[1,1,.4],c:`#565a6e`},14)}let r=[2.45,0,.45];t.at(r[0],0,r[2],-.35,()=>{for(let[e,n,r,i]of[[0,.24,.6,.03],[0,-.24,.6,.03],[-.29,0,.03,.48],[.29,0,.03,.48]]){for(let a of[.42,.54,.66])t.soft(`planks`,r,.09,i,{p:[e,a,n],c:`#a97a4c`},.008);t.soft(`planks`,.05,.4,.05,{p:[e<0?-.26:.26,.2,n>0?.2:-.2],c:`#7d5636`})}for(let e=0;e<13;e++)t.soft(`smoothed`,.5,.5,.008,{p:[0,.68,-.19+e*.024],r:[-.12,0,0],c:[`#7a3b46`,`#3b5a7a`,`#c08a3c`,`#3f7a62`,`#6a4a84`,`#d8c8a4`][e%6]},.003)}),n.add(t.build()),e.walk.box(this.frame,i7[0],i7[1],3.6,.9,void 0,-.87),e.walk.circle(this.frame,...this.spot(r[0],r[2]),.42),this.plates=[-.56,.56].map((e,t)=>{let r=this.part(e=>{e.cyl(`metal`,.205,.21,.02,{c:`#8d93a4`},40),e.cyl(`dark`,.195,.195,.008,{p:[0,.014,0],c:`#0e0e15`},44);for(let t of[.1,.13,.16,.185])e.ring(`metal`,t,.0012,{p:[0,.019,0],r:[Math.PI/2,0,0],c:`#4a4d60`},48);e.cyl(`smoothed`,.062,.062,.003,{p:[0,.019,0],c:t?`#c25a3c`:`#e0a13c`},26),e.box(`glow`,.05,.001,.006,{p:[.03,.022,0],c:`#fff3df`,glow:1.2}),t||e.at(0,.02,0,.4,()=>l7(e),1.35)},n);return r.position.set(e,1.02,0),r}),this.front=new K,this.sleeve=n7(this.records[this.at]?.title??``,{w:.5,h:.5,size:.075,ink:`#fff6e0`,paper:this.records[this.at]?.color??`#7a3b46`}),this.sleeve.m.position.set(0,.25,.006),this.front.add(this.sleeve.m);let i=new K;i.position.set(r[0],0,r[2]),i.rotation.y=-.35,i.add(this.front),this.front.position.set(0,.56,.2),this.front.rotation.x=-.2,this.part(e=>e.soft(`smoothed`,.505,.505,.008,{p:[0,.25,0],c:`#20202a`},.002),this.front,!1),n.add(i),this.neon=n7(this.line(`sign`,``),{w:2.1,h:.5,size:.2,ink:`#ffd27a`,glow:!0}),this.neon.m.position.set(0,1.98,-.3),n.add(this.neon.m),this.part(e=>{for(let t of[-1.12,1.12])e.cyl(`iron`,.02,.026,2.3,{p:[t,1.15,-.32],c:`#3a3f50`},8);e.soft(`planks`,2.36,.58,.04,{p:[0,1.98,-.335],c:`#2b2030`},.02)},n);for(let e=0;e<14;e++){let t=e/14*6.283,r=o6([`#ff7fae`,`#ffc65a`,`#6fe0d0`,`#8fa8ff`][e%4],.5,1.3);r.position.set(Math.sin(t)*3.1,.22,Math.cos(t)*2.7+2.2),n.add(r),this.lights.push(r)}this.lamp([...this.spot(0,1.1),0].slice(0,1).concat(1.9,this.spot(0,1.1)[1]),`#ffbe7c`,24,10,()=>.7+this.pulse*.9*!!this.layers),this.thing({id:this.key(`decks`),at:[this.spot(-.1,.1)[0],1.09,this.spot(-.1,.1)[1]],r:.75,near:4.2,name:this.line(`name`,`Two turntables`),looks:this.looks(),tap:()=>this.tap()}),this.records.length&&this.thing({id:this.key(`crate`),at:[this.spot(r[0],r[2])[0],.74,this.spot(r[0],r[2])[1]],r:.42,near:3.8,name:this.line(`crate`,`A crate of records`),looks:[{text:this.line(`cratelook`,``)}],tap:()=>{let t=!this.dial(`dug`);this.setDial(1,`dug`),t||this.setDial((this.at+1)%this.records.length,`record`);let n=this.records[this.at];this.flip=1,e.score.turn(),this.sleeve.write(n.title,n.color),e.hud.say(n.lines),this.step=0}})}spot(e,t){let n=Math.cos(a7),r=Math.sin(a7);return[i7[0]+e*n+t*r,i7[1]-e*r+t*n]}tap(){let e=this.g;this.layers>=4?(this.layers=0,e.score.hush(1),e.score.turn(),this.say(`stop`)):(this.layers||(e.score.hush(0),this.next=e.score.now+.08,this.step=0),this.layers++,e.score.click(),this.say(`layer${this.layers}`),this.layers===4&&this.finish()&&this.until(()=>!e.hud.talking).then(()=>this.say(`done`)))}play(e,t){let n=this.g.score,r=o7[this.at%o7.length],i=Math.floor(t/16)%4,a=t%16,o=r.roots[i],s=[40,45,50].includes(o)?s7:c7,c=this.layers,l=c>=4&&Math.floor(t/16)%16==15&&a>=8;if(a%4==0&&!l&&(n.kick(e,.34),this.beats.push(e)),c>=2&&(a%4==2?n.hat(e,.05,!0):a%2==0&&n.hat(e,.022),a%8==4&&n.hat(e,.09,!0),l&&n.hat(e,.03+(a-8)*.008)),c>=3&&r.bass[a]&&!l&&n.bass(o-12+(a===14?12:0),e,.17,.13),c>=4){let t=r.tune[a];if(t!==null&&n.pluck(o+24+s[t],.085,e,.9),a===0)for(let t of[0,2,1])n.pluck(o+12+s[t],.045,e+t*.01,1.8);a===8&&i===3&&n.bell(o+36+s[2],.025,e,2)}}beats=[];live(e,t,n){let r=this.g,i=r.score.now,a=this.layers>0;if(a){let e=60/o7[this.at%o7.length].bpm/4;for(this.next<i-.3&&(this.next=i+.05);this.next<i+.22;)this.play(this.next,this.step++),this.next+=e;(n>23||r.pocket)&&(this.layers=0,r.score.hush(1))}for(;this.beats.length&&this.beats[0]<=i;)this.beats.shift(),this.pulse=1;this.pulse=Q(this.pulse,0,6,e);let o=r.settings.calm;(a||this.rest>.01)&&(this.rest=Q(this.rest,a&&this.layers>2?1:0,2,e),o||(e3.uWind.value=1+this.rest*(.5+this.pulse*.9))),this.spin=Q(this.spin,+!!a,a?2:1.2,e),this.plates.forEach((t,n)=>{t.rotation.y-=e*3.49*this.spin*(n&&this.layers<3?0:1)}),this.lights.forEach((n,r)=>{let i=a&&this.layers>r%4?1:0,s=n.material;s.opacity=Q(s.opacity,i*(o?.6:.25+this.pulse*.75),9,e),n.scale.setScalar(.45+(o?.1:this.pulse*.35)),n.position.y=.22+(o?0:Math.max(0,Math.sin(t*2+r*1.7))*.25*this.spin)}),this.neon.m.material.color.setScalar(.45+this.spin*(1+(o?0:this.pulse*.6))),this.flip=Q(this.flip,0,4,e),this.front.position.y=.56+Math.sin(this.flip*Math.PI)*.22}},d7=class extends t7{now=null;on=!1;lv=0;rings=[];glow;last=-1;ping=0;build(){let e=this.g,t=3.5,n=-3.6,r=this.kit();r.at(t,0,n,-.8,()=>{r.lathe(`iron`,[[.19,0],[.18,.025],[.03,.05],[.014,.08],[.013,1.36]],{c:`#3a4052`},26),r.ring(`brass`,.018,.008,{p:[0,.85,0],r:[Math.PI/2,0,0],c:`#d9b068`},16),r.within(new G().makeRotationX(.3).setPosition(0,1.38,0),()=>{r.soft(`metal`,.095,.15,.075,{p:[0,.075,0],c:`#dfe4ec`},.035);for(let e=-2;e<=2;e++)r.soft(`brass`,.008,.13,.08,{p:[e*.018,.078,0],c:`#c9a565`},.003);r.soft(`brass`,.1,.014,.082,{p:[0,.07,0],c:`#e8cd92`},.005)}),r.tube(`dark`,[[0,1.3,-.03],[.05,.7,-.06],[.03,.1,-.1],[.5,.01,-.3],[1,.01,.1]],.006,{c:`#1c1f2a`},30,5)}),this.inner.add(r.build()),e.walk.circle(this.frame,t,n,.24),this.glow=o6(`#ffd9a0`,1.4,.8),this.glow.position.set(t,1.5,n),this.inner.add(this.glow),this.lamp([3,2.3,-2.9000000000000004],`#ffcf96`,14,9,()=>.35+this.lv);for(let e=0;e<4;e++){let e=new Y(new ep(.97,1,72).rotateX(-Math.PI/2),new Ss({color:new q(`#ffcf96`).multiplyScalar(1.5),transparent:!0,opacity:0,blending:2,depthWrite:!1}));e.position.set(t,.04,n),this.inner.add(e),this.rings.push(e)}this.thing({id:this.key(`mic`),at:[t,1.42,n],r:.35,near:4.2,name:this.line(`name`,`A microphone`),looks:this.looks(),tap:()=>void this.tap()})}looks(){return this.words.voices?.length?super.looks():[{text:this.line(`look_waiting`,this.line(`look`,``))}]}test(){let e=this.g.score;this.lv=.8,this.ping=4,e.tick(),setTimeout(()=>{e.tick(),this.lv=.9},260),this.say(`waiting`)}async tap(){let e=this.g,t=this.words.voices??[];if(this.on){this.now?.stop();return}if(!t.length){this.test();return}this.last=(this.last+1)%t.length;let n=t[this.last];this.on=!0,e.score.hush(0),this.say(`before`),this.now=await e.score.voice(n.data,()=>{this.on=!1,this.now=null,e.score.hush(1),e.hud.say(n.lines.length?n.lines:this.words.say.done??[]),this.finish()}),this.now||(this.on=!1,e.score.hush(1),e.hud.say(`The recording wouldn’t play on this device.`))}live(e,t,n){let r=this.now?this.now.level():0;this.lv=Q(this.lv,r,r>this.lv?14:3,e),this.on&&n>30&&this.now?.stop(),this.glow.material.opacity=.18+this.lv*.8,this.glow.scale.setScalar(1.1+this.lv*1.4),this.ping=Math.max(0,this.ping-e),this.rings.forEach((e,n)=>{let r=(t*.22+n/4)%1;e.scale.setScalar(.4+r*8),e.material.opacity=this.on?(1-r)*(.08+this.lv*.8):(1-r)*Math.min(1,this.ping)*.3}),this.on&&!this.g.settings.calm&&(e3.uWind.value=1+this.lv*1.2)}},f7=[-5,-6],p7=class extends t7{die;num;busy=!1;roll=null;show=0;stage=-1;glows=[];build(){let e=this.g,t=this.kit(),[n,r]=f7;t.at(n,0,r,.6,()=>{t.lathe(`planks`,[[0,0],[.42,0],[.38,.06],[.1,.14],[.085,.5],[.16,.72],[0,.74]],{c:`#4d3226`},22),t.cyl(`planks`,.92,.88,.07,{p:[0,.7799999999999999,0],c:`#6a4632`},44),t.ring(`brass`,.91,.012,{p:[0,.7999999999999999,0],r:[Math.PI/2,0,0],c:`#c29a58`},60),t.soft(`smoothed`,1.15,.006,.86,{p:[0,.82,.02],r:[0,.08,0],c:`#c9ad78`},.002);let e=[[-.4,.26],[-.44,-.12],[-.1,-.26],[.27,-.2],[.42,.14]];for(let n=0;n<4;n++)for(let r=1;r<7;r++){let i=r/7,a=e[n],o=e[n+1];t.box(`dark`,.022,.002,.007,{p:[a[0]+(o[0]-a[0])*i,.825,a[1]+(o[1]-a[1])*i+Math.sin(i*9)*.014],r:[0,-Math.atan2(o[1]-a[1],o[0]-a[0]),0],c:`#a4442e`})}let i=(n,r)=>t.at(e[n][0],.824,e[n][1],[.5,.2,0,-.4,-.7][n],r);i(0,()=>{t.ball(`fabric`,.055,{p:[0,.175,0],s:[1.75,.85,.85],c:`#c9503c`},18);for(let e of[-1,0,1])t.ring(`brass`,.047-Math.abs(e)*.007,.002,{p:[e*.045,.175,0],r:[0,Math.PI/2,0],c:`#e8c98c`},20);t.soft(`planks`,.075,.022,.03,{p:[0,.092,0],c:`#7d5636`},.008);for(let e of[-1,1])t.bar(`dark`,{x:e*.03,y:.1,z:0},{x:e*.045,y:.14,z:0},.0015),t.soft(`brass`,.03,.026,.003,{p:[-.093,.175+e*.03,0],c:`#e8c98c`},.001);t.bar(`brass`,{x:0,y:0,z:0},{x:0,y:.09,z:0},.0025,{c:`#caa25a`})}),i(1,()=>{t.lathe(`smoothed`,[[0,0],[.032,0],[.034,.07],[.013,.1],[.013,.13],[0,.13]],{c:`#d8451f`},16),t.cyl(`smoothed`,.0145,.0145,.022,{p:[0,.138,0],c:`#3f7a4a`},12),t.cyl(`smoothed`,.0345,.0345,.034,{p:[0,.036,0],c:`#f8e7bd`},16)}),i(2,()=>{t.lathe(`smoothed`,[[.03,0],[.012,.014],[.012,.028],[.034,.05],[.036,.062]],{c:`#7f9fd0`},18),t.ball(`smoothed`,.034,{p:[0,.083,0],s:[1,1.3,1],c:`#fdf1dc`},18);for(let e of[-1,1])t.ball(`dark`,.0045,{p:[e*.012,.09,.031],c:`#20140e`},6),t.bar(`dark`,{x:e*.019,y:.103,z:.0285},{x:e*.006,y:.098,z:.0325},.0016,{c:`#20140e`}),t.add(`smoothed`,new ou(.007,.022,8),{p:[e*.017,.127,.004],r:[0,0,-e*.4],c:`#c23a2a`})}),i(3,()=>{t.ball(`planks`,.05,{p:[0,.03,0],s:[1.7,.6,.7],c:`#6e4a30`},14),t.soft(`planks`,.13,.012,.055,{p:[0,.05,0],c:`#8d6340`},.004);for(let[e,n]of[[-.025,.12],[.035,.1]])t.bar(`planks`,{x:e,y:.05,z:0},{x:e,y:.05+n,z:0},.003,{c:`#5a3a26`}),t.soft(`fabric`,.045,n*.55,.003,{p:[e+.004,.06+n*.5,.004],c:`#efe3cc`},.001);t.soft(`dark`,.026,.017,.002,{p:[-.011,.166,0],c:`#16131a`},.001)}),i(4,()=>{let e=`#4f8f6a`;t.tube(`smoothed`,[[.07,.018,.02],[.055,.024,-.05],[-.02,.032,-.065],[-.065,.034,-.01],[-.035,.036,.05],[.03,.034,.055]],.023,{c:e},40,10),t.ball(`smoothed`,.027,{p:[.058,.037,.05],s:[1.35,.85,1],c:e},12);for(let e of[-1,1])t.ball(`dark`,.004,{p:[.066,.052,.05+e*.017],c:`#16210f`},6),t.add(`smoothed`,new ou(.005,.022,6),{p:[.035,.066,.05+e*.011],r:[0,0,.7],c:`#e8d8a8`});for(let e=0;e<6;e++){let n=1.2+e*.62;t.add(`smoothed`,new ou(.008,.02,5),{p:[Math.cos(n)*.062-.004,.062,-Math.sin(n)*.055],c:`#c98a4e`})}}),t.soft(`fabric`,.2,.024,.27,{p:[.68,.83,.12],r:[0,-.4,0],c:`#5c3547`},.008),t.soft(`smoothed`,.18,.016,.25,{p:[.683,.83,.123],r:[0,-.4,0],c:`#f2e4c4`},.003),t.bar(`planks`,{x:.5,y:.83,z:.4},{x:.63,y:.83,z:.34},.006,{c:`#e0a13c`});for(let[e,n]of[[2.6,1.42],[5.7,1.4]])t.at(Math.sin(e)*n,0,Math.cos(e)*n,e,()=>{t.lathe(`planks`,[[.2,0],[.16,.03],[.05,.08],[.05,.36],[.2,.42],[.21,.46],[0,.47]],{c:`#5a3a2c`},20),t.lathe(`fabric`,[[.19,.465],[.17,.51],[0,.52]],{c:`#8a4a5a`},20)});for(let t of e)this.spots.push(new U(t[0],.94,t[1]).applyAxisAngle(new U(0,1,0),.6).add(new U(n,0,r)))}),this.inner.add(t.build()),e.walk.circle(this.frame,n,r,.95);for(let e of this.spots){let t=o6(`#ffd08a`,.42,1);t.position.copy(e),t.material.opacity=0,this.inner.add(t),this.glows.push(t)}this.die=this.part(e=>{let t=new wf(.066);e.add(`smoothed`,t,{c:`#7a2f52`});let n=new fu(t).attributes.position;for(let t=0;t<n.count;t+=2)e.bar(`gold`,{x:n.getX(t),y:n.getY(t),z:n.getZ(t)},{x:n.getX(t+1),y:n.getY(t+1),z:n.getZ(t+1)},.0028,{c:`#f0cf8a`},5)}),this.die.position.set(n,.8819999999999999,r),this.die.rotation.set(.5,.3,.2),this.num=n7(`20`,{w:.34,h:.24,size:.17,ink:`#ffe3ae`,glow:!0}),this.num.m.renderOrder=8,this.inner.add(this.num.m),this.num.m.visible=!1,this.lamp([n,2.3,r],`#ffc27a`,15,7,()=>this.busy?1:.6),this.part(e=>{e.lathe(`brass`,[[.02,.16],[.07,.1],[.2,0],[.21,-.01]],{c:`#caa25a`},26),e.ball(`glow`,.05,{p:[0,.03,0],c:`#ffd9a0`,glow:2.2},14),e.bar(`dark`,{x:0,y:.15,z:0},{x:0,y:6,z:0},.006,{c:`#1a1c26`})},this.inner,!1).position.set(n,2.35,r),this.thing({id:this.key(`die`),at:[n,.8999999999999999,r],r:.6,near:4,name:this.line(`name`,`A twenty-sided die`),when:()=>!this.busy,looks:this.looks(),tap:()=>void this.play()})}spots=[];async throwIt(){let e=1+Math.floor(this.g.chance()*20),t=()=>new hn().setFromEuler(new yr(Math.random()*6,Math.random()*6,Math.random()*6));return this.show=0,this.roll={t:0,from:this.die.quaternion.clone(),to:t(),spin:new U(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize()},this.g.score.turn(),this.num.write(String(e)),await this.until(()=>!this.roll),this.show=1,e>=10?this.g.score.right():this.g.score.click(),e}async play(){let e=this.g,t=e.hud,n=this.words.scenes??[];if(this.busy||!n.length)return;this.busy=!0;let r=()=>{let e=this.player;return Math.hypot(e.x-f7[0],e.z-f7[1])>6};this.say(`intro`);for(let[i,a]of n.entries()){if(await this.until(()=>!t.talking||r()),r()||(this.stage=i,t.say(a.text),await this.until(()=>t.lastLine||r()),r()))break;this.until(()=>r()||!t.choosing).then(()=>{t.choosing&&t.unchoose()});let o=await t.choose(a.choose.map(e=>e.label));if(o<0)break;let s=await this.throwIt(),c=[`${s}.`];s===20&&this.has(`twenty`)&&c.push(...this.words.say.twenty),s===1&&this.has(`one`)&&c.push(...this.words.say.one),t.say([c.join(` `),s>=10?a.choose[o].high:a.choose[o].low]),await this.until(()=>!t.talking||r()),this.show=0,i===n.length-1&&(e.score.understood(),this.finish(),this.say(`done`))}r()&&this.say(`left`),this.stage=-1,this.show=0,this.busy=!1}live(e,t){let n=this.roll;if(n){n.t=Math.min(1,n.t+e/1.15);let t=1-(1-n.t)**3,r=Math.abs(Math.sin(n.t*Math.PI*2.5))*(1-n.t)*.34;this.die.quaternion.copy(n.from).slerp(n.to,t).multiply(new hn().setFromAxisAngle(n.spin,(1-t)*22)),this.die.position.set(f7[0]+Math.sin(t*3)*.12*(1-t*.6),.8819999999999999+r,f7[1]+Math.cos(t*4)*.1*(1-t*.5)),n.t>=1&&(this.roll=null)}let r=this.num.m,i=r.material;i.opacity+=(this.show-i.opacity)*Math.min(1,e*7),r.visible=i.opacity>.02,r.position.copy(this.die.position).add(new U(0,.2,0)),r.visible&&r.quaternion.copy(this.root.getWorldQuaternion(new hn).invert()).multiply(this.g.engine.camera.quaternion),this.glows.forEach((n,r)=>{let i=n.material,a=this.stage===r?.7+Math.sin(t*3)*.12:this.done&&this.stage<0?.12:0;i.opacity+=(a-i.opacity)*Math.min(1,e*3)})}},m7=.25,h7=1.3,g7=.98,_7=.86,v7=Math.PI*2,y7=e=>{let t=e/v7*13,n=t-Math.floor(t);return g7+(n<.5?n*4-1:3-n*4)*.075+Math.sin(e*3)*.03},b7=(e,t,n=m7)=>[Math.sin(e)*Math.sin(t)*n,Math.cos(e)*n*h7,Math.sin(e)*Math.cos(t)*n];function x7(e,t=!1){let n=t?m7*.955:m7,r=[],i=[],a=[],o=[];for(let o=0;o<=22;o++)for(let s=0;s<=104;s++){let c=s/104*v7,l=y7(c),u=b7(e?o/22*l:l+o/22*(Math.PI-l),c,n),d=new U(u[0],u[1]/(h7*h7),u[2]).normalize().multiplyScalar(t?-1:1);r.push(...u),i.push(d.x,d.y,d.z),a.push(s/104,o/22)}for(let e=0;e<22;e++)for(let n=0;n<104;n++){let r=e*105+n,i=r+104+1;t?o.push(r,r+1,i,i,r+1,i+1):o.push(r,i,r+1,i,i+1,r+1)}let s=new _o;return s.setAttribute(`position`,new J(r,3)),s.setAttribute(`normal`,new J(i,3)),s.setAttribute(`uv`,new J(a,2)),s.setIndex(o),s}var S7=class extends t7{egg=new K;lid;brows=[];lids=[];cracks=[];note;mouth;glow;sparks=new r7(400,.05);busy=!1;stage=0;open=0;wobble=0;cross=1;blink=2;dim=1;at=new U(-1.75,0,-7.5);build(){let e=this.g,{x:t,z:n}=this.at,r=this.kit(),i=.35;r.at(t,0,n,i,()=>{r.lathe(`stone`,[[0,0],[.34,0],[.33,.06],[.25,.1],[.21,.16],[.2,.5],[.24,.56],[.27,.6],[.27,.64],[0,.64]],{c:`#a8b4bc`},30),r.lathe(`smoothed`,[[0,.64],[.16,.64],[.15,.665],[.055,.69],[.05,.72],[.1,.75],[.185,.82],[.225,.92],[.215,.925],[.17,.84],[0,.8]],{c:`#5f7fc0`,glow:1.5},40),r.ring(`gold`,.221,.007,{p:[0,.922,0],r:[Math.PI/2,0,0],c:`#e9c27a`},48)}),this.inner.add(r.build()),e.walk.circle(this.frame,t,n,.4),this.egg.position.set(t,_7,n),this.egg.rotation.y=i,this.inner.add(this.egg);let a=`#e2c194`,o=`#c23a2a`,s=`#1d120d`,c=m7*h7*.93,l=this.part(e=>{e.add(`smoothed`,x7(!1),{c:a,glow:1.05}),e.add(`smoothed`,x7(!1,!0),{c:`#dccaa8`,glow:1}),e.ball(`glow`,m7*.62,{p:[0,-.02,0],s:[1,.8,1],c:`#ffb52e`,glow:1.25},24);for(let t of[-1,1])e.ball(`smoothed`,.036,{p:b7(1.36,t*.34,m7*.975),s:[1,1.15,.7],c:`#fffdf6`,glow:1.6},18),e.ball(`dark`,.0165,{p:b7(1.37,t*.3,m7*1.075),s:[1,1.15,.7],c:s},12),e.ball(`glow`,.0045,{p:b7(1.335,t*.28,m7*1.12),c:`#ffffff`,glow:1.5},6);let t=S2(7);for(let n=0;n<26;n++)e.ball(`smoothed`,.003+t()*.004,{p:b7(1.25+t()*.9,(.6+t()*.75)*(n%2?1:-1),+m7),s:[1,1,.5],c:`#b5472c`},6);e.tube(`smoothed`,[[.03,-.12,-.23],[.16,-.1,-.31],[.3,.02,-.28],[.27,.17,-.24],[.36,.24,-.22]],.013,{c:o,glow:1.4},30,8),e.add(`smoothed`,new ou(.04,.07,4),{p:[.385,.26,-.215],r:[0,0,-.95],c:o,glow:1.4})},this.egg);l.position.y=c,this.mouth=this.part(e=>e.ring(`dark`,.046,.0065,{r:[0,0,.35],c:s},20,Math.PI-.7),this.egg,!1),this.mouth.position.set(0,c+b7(1.86,0)[1],b7(1.86,0)[2]*.99);let u=new U(0,c+Math.cos(g7)*m7*h7,-Math.sin(g7)*m7);this.lid=this.part(e=>e.within(new G().makeTranslation(0,c-u.y,-u.z),()=>{e.add(`smoothed`,x7(!0),{c:a,glow:1.05}),e.add(`smoothed`,x7(!0,!0),{c:`#dccaa8`,glow:1});for(let t of[-1,1])e.tube(`smoothed`,[b7(.52,t*1.35,m7*.95),b7(.56,t*1.4,m7*1.2),b7(.42,t*1.45,m7*1.42)],.021,{c:o,glow:1.4},14,9);for(let t of[-1,1])e.add(`smoothed`,new ou(.021,.05,9),{p:b7(.365,t*1.45,m7*1.5),r:[0,0,t*.35],c:o,glow:1.4})}),this.egg),this.lid.position.copy(u);for(let e of[-1,1]){let t=this.part(e=>e.soft(`dark`,.074,.015,.014,{c:s},.006),this.egg,!1),n=b7(1.155,e*.33,m7*1.06);t.position.set(n[0],n[1]+c,n[2]),this.brows.push(t);let r=this.part(e=>e.ball(`smoothed`,.041,{s:[1,1.12,.72],c:`#e6cda6`,glow:1.05},16),this.egg,!1),i=b7(1.36,e*.34,m7*.99);r.position.set(i[0],i[1]+c,i[2]),r.visible=!1,this.lids.push(r)}let d=S2(31);[[.75,3],[-.85,4],[.05,3],[-.35,5]].forEach(([e,t],n)=>this.cracks.push(this.part(r=>{let i=e,a=y7(e),o=(e,t,n,i)=>{for(let a=0;a<n;a++){let n=e+(a%2?-1:1)*(.07+d()*.09),s=t+.07+d()*.07,c=b7(t,e,m7*1.002),l=b7(s,n,m7*1.002);r.bar(`dark`,{x:c[0],y:c[1],z:c[2]},{x:l[0],y:l[1],z:l[2]},i,{c:`#3a2416`},5),e=n,t=s,a===1&&i>.002&&o(e,t,2,.0016)}};o(i,a,n===2?1:t,.0032);for(let t=0;t<14;t++){let n=e-.5+t*.07,i=b7(y7(n),n,m7*1.002),a=b7(y7(n+.07),n+.07,m7*1.002);r.bar(`dark`,{x:i[0],y:i[1],z:i[2]},{x:a[0],y:a[1],z:a[2]},.0026,{c:`#3a2416`},5)}},this.egg,!1)));for(let e of this.cracks)e.position.y=c,e.visible=!1;this.note=n7(this.line(`note`,``),{w:.34,h:.2,size:.029,ink:`#33241a`,paper:`#c9b58f`}).m,this.note.position.set(0,.32225000000000004,.02),this.note.visible=!1,this.egg.add(this.note),this.glow=o6(`#ffc85a`,1.3,1),this.glow.position.set(0,.48225,0),this.glow.material.opacity=0,this.egg.add(this.glow),this.shell.add(this.sparks.points),this.lamp([t+.35,2,n+1.05],`#ffcf98`,3.6,5,()=>this.dim*(this.busy?1:.75)),this.thing({id:this.key(`egg`),at:[t,.84,n],r:.5,near:4,name:this.line(`name`,`An egg, glaring`),when:()=>!this.busy,looks:this.looks(),tap:()=>void this.play()})}gone=()=>{let e=this.player;return Math.hypot(e.x-this.at.x,e.z-this.at.z)>6};async ask(e){let t=this.g.hud,n=!0;this.until(()=>!n||this.gone()).then(()=>{n&&t.choosing&&t.unchoose()});let r=await t.choose(e);return n=!1,r}crack(){this.stage++,this.wobble=1,this.cross=Math.max(-1,1-this.stage*.5),this.g.score.tick(),this.g.score.click()}async play(){let e=this.g,t=e.hud,n=this.words.rounds??[],r=()=>this.until(()=>!t.talking||this.gone());if(!this.busy&&n.length){this.busy=!0,this.stage=0,this.cross=1,this.open=0,this.wobble=.5,this.say(this.done?`again`:`intro`);for(let[i,a]of n.entries()){if(await r(),this.gone()||(t.say(a.text),await this.until(()=>t.lastLine||this.gone()),this.gone()))break;let o=await this.ask(a.choose.map(e=>e.label));if(o<0||a.force&&a.choose[o].label!==a.force.label&&(this.wobble=.6,t.say([a.choose[o].reply,...a.force.nudge]),await this.until(()=>t.talking&&t.lastLine||this.gone()),this.gone()||await this.ask([a.force.label])<0))break;if(i<n.length-1){this.crack(),t.say(a.choose[o].reply);continue}let s=e.score.now+.05;e.score.organ([38,50,57,62,65],s,.5),e.score.organ([37,49,57,61,64,70],s+.75,1.5,.055),this.dim=.08,this.wobble=2.2,this.cross=-1,this.stage=4,t.say(a.force?a.choose.find(e=>e.label===a.force.label)?.reply??``:a.choose[o].reply),await this.pause(2.3),this.open=1,this.dim=1,e.score.understood();let c=this.at;this.sparks.burst({x:c.x,y:1.4100000000000001,z:c.z},`#ffcf6a`,e.settings.calm?40:130,1.5,.9,2),this.sparks.burst({x:c.x,y:1.4100000000000001,z:c.z},`#fff3d8`,50,.9,.7,2.4),await r(),this.finish(),this.say(`done`)}this.gone()&&!this.open&&(this.say(`left`),this.stage=0,this.cross=1),this.busy=!1}}live(e,t){let n=this.g.settings.calm?.25:1;this.wobble=Q(this.wobble,0,1.5,e),this.egg.rotation.z=(Math.sin(t*15)*this.wobble*.07+Math.sin(t*.9)*.012)*n,this.egg.rotation.x=Math.sin(t*11+1)*this.wobble*.035*n,this.cracks.forEach((e,t)=>e.visible=this.stage>t&&!(this.open&&t===2));let r=this.open||this.done&&!this.busy?1:0;this.lid.rotation.x=Q(this.lid.rotation.x,-r*1.55,5,e);let i=-this.lid.rotation.x/1.55;this.note.visible=i>.15,this.note.position.y=.32225000000000004+i*.25,this.note.rotation.x=-.12,this.glow.material.opacity=i*.4,this.sparks.update(e),this.mouth.scale.y=Q(this.mouth.scale.y,r?-1:1-this.stage*.22,5,e),this.mouth.rotation.x=.25,(this.blink-=e)<0&&(this.blink=2+Math.random()*3.5),this.lids.forEach(e=>e.visible=this.blink<.13),this.brows.forEach((t,n)=>{let r=n?1:-1;t.rotation.z=Q(t.rotation.z,r*(this.cross>0?.42*this.cross:.3*this.cross),6,e)})}},C7=[-10.2,1.35],w7=140,T7=9,E7=class extends t7{steps=[];last=null;mesh;r=S2(143);m=new G;build(){let e=this.g,t=this.kit(),[n,r]=C7;t.at(n,0,r,Math.PI,()=>{t.lathe(`planks`,[[.24,0],[.2,.05],[.06,.12],[.05,.5],[.08,.62],[.05,.74],[.07,.98]],{c:`#8a6146`},18),t.within(new G().makeRotationX(.42).setPosition(0,1.03,0),()=>{t.soft(`planks`,.66,.03,.46,{c:`#94694a`},.01),t.soft(`planks`,.66,.05,.025,{p:[0,.03,.225],c:`#7d5636`},.008),t.soft(`fabric`,.58,.014,.4,{p:[0,.022,0],c:`#7f4a5c`},.004);for(let e of[-1,1]){let n=new Ef(.27,.36,12,1).rotateX(-Math.PI/2),r=n.attributes.position;for(let t=0;t<r.count;t++){let n=(r.getX(t)*e+.135)/.27;r.setY(t,.032+Math.sin(Math.min(1,n*1.25)*Math.PI)*.026)}n.computeVertexNormals(),t.add(`smoothed`,n,{p:[e*.137,0,0],c:`#fff6e2`})}t.tube(`fabric`,[[.004,.036,-.19],[0,.04,0],[.03,.05,.2],[.05,-.05,.27]],.004,{c:`#c9503c`},18,4)})}),this.inner.add(t.build()),e.walk.circle(this.frame,n,r,.34);let i=[],a=(e,t,n=1)=>{let r=e.toNonIndexed(),a=new Float32Array(r.attributes.position.count*3),o=new q(t).multiplyScalar(n);for(let e=0;e<a.length;e+=3)a.set([o.r,o.g,o.b],e);r.setAttribute(`color`,new eo(a,3)),r.deleteAttribute(`uv`),i.push(r)};a(new au(.006,.009,.24,5).translate(0,.12,0),`#4f8f52`);for(let e=0;e<6;e++)a(new rp(.036,8,6).scale(1,.32,.62).rotateZ(.35).translate(.043,.012,0).rotateY(e/6*6.283).translate(0,.24,0),`#ffffff`);a(new rp(.019,8,6).translate(0,.256,0),`#ffc44a`,1.6);for(let e of[.4,3.3])a(new rp(.045,6,5).scale(1,.12,.4).rotateZ(.5).translate(.04,.04,0).rotateY(e),`#5f9f58`);this.mesh=new wc(c6(i),new gp({vertexColors:!0,roughness:.8,side:2}),w7),this.mesh.count=0,this.mesh.castShadow=!0,this.mesh.frustumCulled=!1;for(let e=0;e<w7;e++)this.mesh.setColorAt(e,new q([`#ffd6e8`,`#ffffff`,`#d9c8ff`,`#ffe9b8`,`#ffc0b0`][e%5]));this.inner.add(this.mesh),this.thing({id:this.key(`book`),at:[n,1.08,r],r:.45,near:4,name:this.line(`name`,`An open book`),looks:this.looks(),tap:()=>{this.setDial(1,`read`),this.say(this.done?`after`:`book`)}})}live(e,t,n){let r=this.player;if(n<19){if(this.last||=r.clone(),Math.hypot(r.x-this.last.x,r.z-this.last.z)>.85){let e=this.steps.length%2?1:-1,t=r.x-this.last.x,n=r.z-this.last.z,i=Math.hypot(t,n);for(let r=0;r<2;r++)this.steps.push({x:this.last.x-n/i*(.2+this.r()*.35)*(r?-e:e),z:this.last.z+t/i*(.2+this.r()*.35)*(r?-e:e),s:.75+this.r()*.7,g:0});this.steps.length>w7&&this.steps.splice(0,2),this.last.copy(r)}}else this.last=null;let i=this.g.player.forward,a=this.l(new U(this.g.player.pos.x+i.x,0,this.g.player.pos.z+i.z)).sub(r),o=Math.hypot(a.x,a.z)||1,s=0,c=0;this.steps.forEach((t,n)=>{let i=t.x-r.x,l=t.z-r.z,u=Math.hypot(i,l),d=(i*a.x+l*a.z)/(u*o||1);(t.g>0||u>1.6&&d<.45)&&(t.g=Math.min(1,t.g+e*1.4)),t.g>.5&&(c++,d>.72&&u<12&&s++);let f=t.g*t.g*(3-2*t.g)*t.s;this.mesh.setMatrixAt(n,this.m.makeRotationY(n*2.4).scale(new U(f,f,f)).setPosition(t.x,-.03,t.z))}),this.mesh.count=this.steps.length,this.mesh.instanceMatrix.needsUpdate=!0,!this.done&&this.dial(`read`)&&c>=T7&&s>=6&&!this.g.hud.talking&&this.finish()&&(this.g.score.understood(),this.say(`done`))}},e9=[7.1,-1.7],t9=.92,n9=class extends t7{s=0;t=0;lid;rice;fire;steam=[];damp=0;heat=0;peeks=0;build(){let e=this.g,t=this.kit(),n=this.frame;t.at(e9[0],0,e9[1],-Math.PI/2,()=>{t.soft(`metal`,.86,.62,.62,{p:[0,.52,0],c:`#2d3444`},.05),t.soft(`iron`,.94,.06,.7,{p:[0,.8600000000000001,0],c:`#4b5262`},.02),t.ring(`iron`,.2,.014,{p:[0,.9,.02],r:[Math.PI/2,0,0],c:`#8b94a6`});for(let e of[-.34,.34])for(let n of[-.22,.22])t.lathe(`iron`,[[.03,0],[.045,.03],[.022,.1],[.045,.24]],{p:[e,0,n],c:`#30343f`},10);t.soft(`iron`,.42,.3,.03,{p:[0,.52,.32],c:`#3c4352`},.03);for(let e=0;e<4;e++)t.soft(`glow`,.26,.022,.01,{p:[0,.45+e*.05,.338],c:`#ff8a3c`,glow:1.5},.004);t.ball(`brass`,.022,{p:[.25,.52,.34],c:`#e2bb70`},10),t.cyl(`iron`,.075,.075,2.7,{p:[0,2.2,-.2],c:`#343a48`},16),t.ring(`brass`,.08,.012,{p:[0,1.2,-.2],r:[Math.PI/2,0,0],c:`#caa25a`},20),t.lathe(`metal`,[[0,0],[.165,0],[.178,.02],[.18,.17],[.19,.18],[.186,.188],[.17,.178],[.168,.03],[0,.026]],{p:[0,.9,.02],c:`#c96a4a`},34);for(let e of[-1,1])t.tube(`metal`,[[e*.178,1.02,-.03],[e*.225,1.0350000000000001,.02],[e*.178,1.02,.07]],.011,{c:`#a9553a`},12);t.cyl(`metal`,.04,.034,.075,{p:[.33,.9400000000000001,.18],c:`#dfe5ea`},18),t.cyl(`metal`,.034,.03,.055,{p:[.33,.93,.05],c:`#dfe5ea`},18),t.bar(`planks`,{x:-.36,y:.908,z:.24},{x:-.29,y:.908,z:-.12},.011,{c:`#c79460`},8),t.ball(`planks`,.036,{p:[-.285,.912,-.15],s:[.85,.3,1.25],c:`#c79460`},10)}),this.inner.add(t.build()),e.walk.box(n,e9[0],e9[1],.62,.94);let r=[e9[0]-.02,t9,e9[1]];this.rice=this.part(e=>{e.lathe(`fabric`,[[0,.028],[.1,.022],[.166,0]],{c:`#fff9ec`,glow:2.6},26);for(let t=0;t<90;t++){let t=Math.random()*6.283,n=Math.sqrt(Math.random())*.155;e.ball(`smoothed`,.0095,{p:[Math.cos(t)*n,.028-n*n*.8+Math.random()*.004,Math.sin(t)*n],s:[.55,.55,1.7],r:[0,Math.random()*6,0],c:`#fffaf0`,glow:1.7},5)}},this.inner,!1),this.rice.position.set(r[0],.98,r[2]),this.lid=this.part(e=>{e.lathe(`metal`,[[.19,0],[.18,.018],[.1,.045],[0,.055]],{c:`#c96a4a`},34),e.lathe(`brass`,[[.012,.05],[.012,.07],[.028,.082],[.022,.1],[0,.104]],{c:`#e2bb70`},14)}),this.fire=o6(`#ff7a2a`,1.1,1),this.fire.position.set(e9[0]-.34,.55,e9[1]);for(let e=0;e<9;e++){let e=o6(`#cfd8ff`,.3,.55);this.steam.push(e),this.inner.add(e)}this.inner.add(this.fire),this.lamp([e9[0]-.9,1.1,e9[1]],`#ff9a4a`,9,6,()=>this.heat),this.done&&(this.s=6),this.place(1),this.thing({id:this.key(`pot`),at:[r[0],1.04,r[2]],r:.36,near:3.6,name:this.line(`name`,`A pot`),looks:this.looks(),tap:()=>this.tap()})}place(e){let t=this.s<=2||this.s===6,n=e9[0]-.02+(t?.12:0),r=t9+(t?.02:.168),i=e9[1]+(t?-.32:0);this.lid.position.lerp(new U(n,r,i),e),this.lid.rotation.z=Q(this.lid.rotation.z,t?.5:0,6,e)}go(e,t){this.s=e,this.t=0,this.say(t)}tap(){let e=this.g;switch(this.s){case 0:e.score.click(),this.go(1,`start`);break;case 1:this.say(`watched`);break;case 2:e.score.turn(),this.go(3,`low`);break;case 3:case 4:e.score.no(),this.say(this.peeks++%2?`peek2`:`peek`),this.t=Math.max(0,this.t-2);break;case 5:e.score.understood(),this.go(6,`done`),this.finish();break;case 6:this.has(`after`)&&this.say(`after`),this.s=0}}live(e,t){this.t+=e,this.s===1&&this.t>5&&(this.g.score.bubble(),this.go(2,`boil`)),this.s===3&&this.t>12&&(this.g.score.bell(76,.07),this.go(4,`rest`)),this.s===4&&this.t>10&&(this.g.score.bell(79,.07),this.g.score.bell(84,.05,this.g.score.now+.2),this.go(5,`ready`));let n=[.12,.8,1,.35,.06,.06,.1][this.s];this.heat=Q(this.heat,n,2,e),this.fire.material.opacity=this.heat*(.55+.08*Math.sin(t*11)*Math.sin(t*7)),this.damp=Q(this.damp,[0,.25,1,.22,.12,.12,.75][this.s],1.6,e),this.steam.forEach((e,n)=>{let r=(t*.32+n/9)%1;e.position.set(e9[0]-.02+Math.sin(t*.9+n*2.2)*.09*r,1.06+r*.75,e9[1]+Math.cos(t*.7+n*1.7)*.09*r),e.scale.setScalar(.13+r*.3),e.material.opacity=this.damp*.3*Math.sin(r*Math.PI)}),this.place(1-Math.exp(-e*6)),(this.s===2||this.s===3)&&(this.lid.rotation.x=Math.sin(t*31)*.012),this.rice.visible=this.s===6||this.s===0,this.rice.position.y=t9+(this.s===6?.1:.03)}};function r9(e,t,n,r){let i=(n,r,i=[1,1,1],a=t)=>e.ball(`fabric`,n,{p:r,s:i,c:a,glow:2.3},16);i(.15,[0,.17,0],[1,1.1,.9]),i(.1,[0,.17,.052],[1,1.1,.95],n),i(.125,[0,.41,.01]);for(let t of[-1,1])i(.047,[t*.095,.51,0],[1,1,.6]),i(.028,[t*.095,.51,.02],[1,1,.5],n),i(.055,[t*.155,.22,.05],[.85,1.7,.85]),i(.068,[t*.095,.055,.14],[.9,.85,1.55]),i(.042,[t*.095,.06,.235],[1,1,.3],n),e.ball(`dark`,.0135,{p:[t*.045,.435,.117],c:`#0b0705`},8);i(.056,[0,.385,.105],[1.1,.85,.9],n),e.ball(`dark`,.017,{p:[0,.405,.155],s:[1.3,.8,.7],c:`#241510`},8),e.ring(`fabric`,.092,.017,{p:[0,.305,.01],r:[Math.PI/2,0,0],c:r,glow:2.4},24);for(let t of[-1,1])e.ball(`fabric`,.03,{p:[t*.036,.3,.105],s:[1.3,.85,.5],r:[0,0,t*.35],c:r,glow:2.4},8)}var i9=[-4.4,0,14.4],a9=[5.4,.05,6.3],o9=class extends t7{lone;pair=[];carried=!1;hold=0;lean=0;from=new U;build(){let e=this.g,t=this.kit();t.soft(`fabric`,2,.03,1.5,{p:[a9[0],.02,a9[2]],r:[0,.3,0],c:`#c4585a`,glow:2.2},.01);for(let e=-3;e<=3;e++)t.box(`fabric`,.07,.004,1.49,{p:[a9[0]+e*.27*Math.cos(.3),.037,a9[2]-e*.27*Math.sin(.3)],r:[0,.3,0],c:`#f0d9b0`,glow:1.8});this.inner.add(t.build()),this.pair=[[`#9a6a40`,`#e2c294`,`#3f6fae`,-.46,.55],[`#d9c7a8`,`#fff3dc`,`#5e9a78`,.46,-.05]].map(([e,t,n,r,i])=>{let a=this.part(r=>r9(r,e,t,n));return a.position.set(a9[0]+r,a9[1],a9[2]),a.rotation.y=i+.25,a.scale.setScalar(1.15),a}),this.lone=this.part(e=>r9(e,`#7a5a58`,`#d8b6a6`,`#e0a13c`)),this.lone.scale.setScalar(1.15),this.rest(),this.thing({id:this.key(`lone`),at:i9,follow:this.lone,r:.5,near:5.2,name:this.line(`lone`,`A bear, by itself`),when:()=>!this.carried&&!this.done,looks:this.looks(),tap:()=>{this.carried=!0,this.hold=0,this.lone.getWorldPosition(this.from),e.score.right(),this.say(`lift`)}}),this.thing({id:this.key(`pair`),at:[a9[0],.35,a9[2]],r:.85,near:4.4,name:this.line(`pair`,`Two bears and a space`),looks:[{text:this.line(`pairlook`,``)},{when:()=>this.done,text:this.line(`after`,``)}],tap:()=>{this.carried?(this.carried=!1,this.inner.attach(this.lone),this.finish(),this.lean=0,e.score.understood(),this.say(`done`)):this.say(this.done?`after`:`pairlook`)}})}rest(){this.inner.add(this.lone);let[e,t,n]=this.done?a9:i9;this.lone.position.set(e,t,n),this.lone.rotation.set(0,this.done?.3:.5,0),this.lone.scale.setScalar(1.15),this.done&&(this.lean=1)}live(e,t){if(this.carried){this.hold=Q(this.hold,1,4,e);let n=this.g.engine.camera;this.lone.parent!==n&&n.add(this.lone);let r=new U(.36,-.62+Math.sin(t*1.7)*.006,-.86),i=n.worldToLocal(this.from.clone());this.lone.position.lerpVectors(i,r,this.hold),this.lone.rotation.set(.1,-.5,.06),this.lone.scale.setScalar(.9),this.distance()>24&&(this.carried=!1,this.rest())}else if(this.done){this.lean=Q(this.lean,1,2.2,e);let t=new U(...a9);this.lone.position.lerp(t,1-Math.exp(-e*5)),this.lone.rotation.set(0,Q(this.lone.rotation.y,.3,4,e),0),this.lone.scale.setScalar(1.15),this.pair.forEach((e,t)=>{e.rotation.z=(t?1:-1)*.16*this.lean,e.position.x=a9[0]+(t?1:-1)*(.46-.1*this.lean)})}else this.lone.rotation.z=Math.sin(t*.6)*.015}},s9=Math.PI*2,c9=e=>e>=19||e<5?`night`:e<12?`morning`:`day`,l9=class extends t7{want=0;lying=!1;swing=0;bed;beams=[];flies;chirp=0;look={x:0,y:0};build(){let e=this.g,t=-5.35,n=this.kit(),r=e=>n.tube(`bark`,[[e*1.95,-.2,-5.449999999999999],[e*1.86,.6,t],[e*1.9,1.35,-5.3],[e*1.68,1.95,-5.29],[e*1.28,2.2,-5.25]],.062,{c:`#d9cdc6`,glow:2.1},26,9);r(-1),r(1);for(let r of[-1,1])n.bar(`dark`,{x:r*1.31,y:2.17,z:-5.25},{x:r*1.31,y:1.95,z:-5.25},.004),n.lathe(`brass`,[[0,.1],[.05,.075],[.055,.06],[.045,.055]],{p:[r*1.31,1.86,-5.25],c:`#d4a95c`},14),n.ball(`glow`,.036,{p:[r*1.31,1.89,-5.25],c:`#ffd9a0`,glow:2.2},12),e.walk.circle(this.frame,r*1.9,t,.14);let i=this.leaves(),a=S2(1143);for(let e=0;e<95;e++){let e=(a()-.5)*2.1,t=1.6+a()*1.5,n=4.3+a()*1.3;i.add(`willow`,{p:{x:Math.sin(e)*t*1.5,y:n,z:-5.55-Math.cos(e)*t},s:.8+a()*.5,sy:1.2+a()*a()*2.1,r:[0,e+(a()-.5)*1.2,0],c:new q([`#dfe8cf`,`#cfdcd8`,`#e6d5dc`,`#d5d3ea`][a()*4|0]).multiplyScalar(.9+a()*.4)})}if(this.inner.add(n.build(),i.build()),e.walk.box(this.frame,0,t,2.9,.5),this.bed=this.part(e=>{let t=new Ef(2.9,1,40,14).rotateX(-Math.PI/2),n=t.attributes.position;for(let e=0;e<n.count;e++){let t=n.getX(e)/1.45,r=n.getZ(e)*2,i=.16+.84*Math.max(0,1-t*t)**.55;n.setXYZ(e,t*1.45,-.86*(1-t*t)+r*r*.24*(1-t*t*.6)+Math.sin(t*40)*.003,r*.5*i)}t.computeVertexNormals();let r=t.clone(),i=r.index;for(let e=0;e<i.count;e+=3){let t=i.getX(e);i.setX(e,i.getX(e+1)),i.setX(e+1,t)}r.computeVertexNormals();for(let[n,i]of[[t,`#f0dcc0`],[r,`#d8bfa0`]])e.add(`fabric`,n,{c:i,glow:2.4});for(let t=-2;t<=2;t++)e.tube(`fabric`,Array.from({length:13},(e,n)=>{let r=n/12*2-1,i=t/2.35,a=.16+.84*Math.max(0,1-r*r)**.55;return[r*1.45,-.86*(1-r*r)+i*i*.24*(1-r*r*.6)+.006,i*.5*a]}),.012,{c:[`#c96a6a`,`#7f9fc0`,`#c96a6a`,`#7f9fc0`,`#c96a6a`][t+2],glow:2},40,5);for(let t of[-1,1])for(let n=-3;n<=3;n++)e.bar(`fabric`,{x:t*1.45,y:0,z:n*.026},{x:t*1.82,y:.33,z:0},.006,{c:`#d9c3a0`},5);e.soft(`fabric`,.42,.14,.5,{p:[-.78,-.42,0],r:[0,0,-.62],c:`#fff6e6`,glow:2.4},.06),e.soft(`fabric`,.36,.12,.4,{p:[-.62,-.42,.14],r:[.2,.5,-.4],c:`#a9b8dc`,glow:2.4},.055),e.soft(`fabric`,.85,.05,.62,{p:[.45,-.68,.02],r:[0,.12,.22],c:`#6f86b8`,glow:2.2},.02)}),this.bed.position.set(0,1.38,-5.33),this.has(`sign`)){let t=new K,n=n7(this.line(`sign`,``),{w:.62,h:.36,size:.085,ink:`#33241a`,paper:`#e8cf9f`});n.m.position.z=.017,t.add(n.m),this.part(e=>{e.soft(`planks`,.68,.42,.028,{c:`#a97a4c`},.01),e.cyl(`planks`,.026,.032,1.1,{p:[0,-.52,-.03],c:`#7d5636`},9)},t),t.position.set(2.72,.98,-4.1),t.rotation.y=-.45,this.inner.add(t),e.walk.circle(this.frame,2.72,-4.1,.1),this.thing({id:this.key(`sign`),at:[2.72,1,-4.1],r:.36,near:3.6,name:this.line(`signname`,`A sign`),looks:[{text:this.line(`signlook`,``)}]})}for(let e=0;e<4;e++){let t=i6(`#b8c8ff`,.5,.12);t.aim(new U(-3+e*1.9,0,-3.6-e%2*1.8),new U(-.4+e*1.5,9,-7+e%2)),t.u.uA.value=0,this.inner.add(t),this.beams.push(t)}this.flies=r6({n:90,box:[11,2.6,11],at:[0,.2,0],color:`#ffd98a`,size:.05,drift:.3,blink:.8,power:1.4}),this.flies.level.value=0,this.inner.add(this.flies),this.lamp([0,2,-4.75],`#ffc98a`,7,6,()=>.5+this.g.night*.6),this.thing({id:this.key(`bed`),at:[0,.8,t],r:.95,near:4.4,name:this.line(`name`,`A hammock`),when:()=>!this.lying,looks:this.looks(),tap:()=>void this.lie()})}async lie(){let e=this.g,t=e.hud;if(this.lying)return;this.lying=!0,this.finish();let n=c9(e.clock().getHours());this.want=+(n===`night`),this.look={x:0,y:0},e.grab=(e,t)=>{this.look.x=mn.clamp(this.look.x+e,-.9,.9),this.look.y=mn.clamp(this.look.y+t,-.5,.5)},e.score.right();for(let r=0;r===0;)t.say([...this.words.say[n]??[]]),(r=await t.choose(n===`night`?[this.line(`till_morning`,`Stay until morning`),this.line(`up`,`Get up`)]:[this.line(`till_night`,`Stay until night`),this.line(`up`,`Get up`)]))===0&&(n=n===`night`?`morning`:`night`,this.want=+(n===`night`),e.score.bloom());e.grab=null,e.lean=null,this.lying=!1,this.say(`leave`)}live(e,t,n){let r=this.g;n>17&&(this.want=0),r.night=Q(r.night,this.want,.9,e),r.night<.002&&(r.night=0);let i=r.settings.calm?.2:1;if(this.swing=Q(this.swing,this.lying?.13:.03,.8,e),this.bed.rotation.x=Math.sin(t*1.05)*this.swing*i,this.lying){let e=Math.sin(t*1.05)*this.swing*i,n=this.w(-.55,.98,-5.33+e*.4),a=this.w(-.55+Math.sin(this.look.x+.12)*3,2.75-this.look.y*3,-5.33-3*Math.cos(this.look.x+.12)+e*.6);r.lean?(r.lean.eye.copy(n),r.lean.at.copy(a)):r.lean={eye:n,at:a}}this.beams.forEach((e,n)=>{e.u.uA.value=r.night*(.085+.02*Math.sin(t*.5+n)),e.visible=r.night>.01}),this.flies.level.value=r.night,r.night>.4&&n<9&&(this.chirp-=e)<0&&(this.chirp=1.1+Math.random()*2.4,Math.random()>.35?r.score.cricket():r.score.frog())}},u9=720,d9={wish:671,also:34,love:103},f9=(e,t)=>Object.keys(d9).find(n=>d9[n]===(e%12*60+t)%u9)??null,p9=class extends t7{min=0;hour;hand;turning=!1;still=0;hushed=0;sparks=new r7(500,.1);glow;light=0;check=0;struck=``;face=new U;out=new U;held=0;moved=!1;build(){let e=this.g,t=1.5/7*s9,n=Math.sin(t)*5.75,r=Math.cos(t)*5.75,i=t+Math.PI,a=1.34,o=this.kit(),s=new K;s.position.set(n,0,r),s.rotation.y=i,this.inner.add(s),o.lathe(`bark`,[[.36,-.1],[.3,.06],[.25,.3],[.27,.62],[.24,.7],[0,.71]],{c:`#c7ad99`,glow:1.4},13),o.lathe(`brass`,[[.13,.7],[.11,.73],[.035,.77],[.03,.98]],{c:`#c99b50`},22),o.cyl(`brass`,.31,.31,.11,{p:[0,a,0],r:[Math.PI/2,0,0],c:`#d4a95c`},56),o.ring(`brass`,.305,.026,{p:[0,a,.05],c:`#efcd8a`},60),o.cyl(`smoothed`,.285,.285,.112,{p:[0,a,.0015],r:[Math.PI/2,0,0],c:`#d8cbb0`},56);for(let e=0;e<60;e++){let t=e/60*s9,n=e%5==0;o.box(`dark`,n?.011:.004,n?.034:.013,.003,{p:[Math.sin(t)*.255,a+Math.cos(t)*.255,.059],r:[0,0,-t],c:`#3a2a1c`})}o.lathe(`brass`,[[0,.09],[.012,.075],[.03,.05],[.02,.03],[.045,0]],{p:[0,1.6600000000000001,0],c:`#efcd8a`},16),s.add(o.build()),e.walk.circle(this.frame,n,r,.32);let c=(e,t,n)=>this.part(r=>{r.soft(`dark`,e,t,.006,{p:[0,t/2-.02,0],c:n},.002),r.ball(`gold`,e*.95,{p:[0,t*.78,.001],s:[1,1,.4],c:`#c99b50`},10)},s,!1);this.hour=c(.017,.15,`#2a1c12`),this.hour.position.set(0,a,.066),this.hand=c(.011,.24,`#7a2f3a`),this.hand.position.set(0,a,.073),this.part(e=>e.ball(`gold`,.017,{p:[0,a,.076],s:[1,1,.6],c:`#efcd8a`},12),s,!1),this.glow=o6(`#ffd9a0`,1.5,.5),this.glow.position.set(0,a,-.1),s.add(this.glow),this.shell.add(this.sparks.points),this.lamp([n*.86,1.9,r*.86],`#ffd2a0`,3,6,()=>.3+this.light),s.updateWorldMatrix(!0,!1),this.face.set(0,a,.05).applyMatrix4(s.matrixWorld),this.out.set(.02,1.4000000000000001,1.15).applyMatrix4(s.matrixWorld);let l=e.clock();this.min=l.getHours()%12*60+l.getMinutes(),this.thing({id:this.key(`face`),at:[n,a,r],r:.42,near:4,name:this.line(`name`,`A clock`),when:()=>!this.turning,looks:this.looks(),tap:()=>this.take()})}take(){let e=this.g;this.turning=!0,this.still=0,this.held=0,this.moved=!1,e.score.click(),this.say(this.done?`after`:`turn`),e.lean={eye:this.out.clone(),at:this.face.clone()},e.grab=(t,n,r)=>{if(r&&this.held>.3){this.drop();return}let i=-(Math.abs(t)>Math.abs(n)?t:-n)*58;if(Math.abs(i)>.02){this.moved=!0;let t=Math.floor(this.min/5);this.min=(this.min+i+u9*2)%u9,this.still=0,Math.floor(this.min/5)!==t&&e.score.tick()}}}drop(){this.turning=!1,this.g.grab=null,this.g.lean=null,this.hushed=6}settle(e){if(this.moved){this.still+=e;for(let t of Object.keys(d9)){let n=d9[t]-this.min;if(n>360&&(n-=u9),n<-360&&(n+=u9),Math.abs(n)<5&&this.still>.25){this.min+=n*Math.min(1,e*7),Math.abs(n)<.4&&this.still>.9&&(this.min=d9[t],this.drop(),this.hushed=14,this.strike(t,!1));return}}}}async strike(e,t){let n=this.g,r=t?this.l(n.player.pos.clone()):new U(this.face.x,.4,this.face.z);if(t){let e=n.player.forward;r.copy(this.l(n.player.pos.clone().add(new U(e.x,0,e.z).normalize().multiplyScalar(3)))),r.y=n.player.pos.y+.2}this.light=1,n.r.tell(this.key(e)),n.r.m.told.includes(this.key(`love`))&&(n.r.m.told.includes(this.key(`wish`))||n.r.m.told.includes(this.key(`also`)))&&this.finish(),n.save();let i=n.settings.calm?.4:1;if(e===`love`){this.say(t?`love_now`:`love`);let e=n.score.now+.2;for(let[t,r]of[[1,72],[4,76],[3,79]]){for(let i=0;i<t;i++)n.score.bell(r,.075,e+i*.26,3);e+=t*.26+.42}for(let[e,t]of[1,4,3].entries()){for(let n=0;n<t;n++)this.sparks.burst({x:r.x+(e-1)*.55,y:r.y+1.5+n*.14,z:r.z},[`#ffd28a`,`#ff8fa8`,`#ffc0e0`][e],Math.round(26*i),.9,-.12,3.4),await this.pause(.26);await this.pause(.42)}}else this.say(t?`wish_now`:e),[67,72,76,79,84].forEach((e,t)=>n.score.bell(e,.05,n.score.now+.2+t*.16,5)),this.sparks.snow(r,[`#fff0c8`,`#cfe0ff`,`#ffd9e8`],Math.round((t?260:200)*i),t?9:5)}update(e,t,n){if(super.update(e,t,n),this.sparks.update(e),(this.check-=e)<0){this.check=1;let e=this.g.clock(),t=f9(e.getHours(),e.getMinutes()),n=`${e.getDate()}-${e.getHours()}-${t}`;t&&this.g.started&&!this.g.pocket&&!this.turning&&!this.g.hud.choosing&&!this.g.hud.talking&&this.struck!==n&&(this.struck=n,this.strike(t,!0))}}live(e,t){if(this.turning)this.held+=e,this.settle(e);else if((this.hushed-=e)<0){let t=this.g.clock(),n=t.getHours()%12*60+t.getMinutes()+t.getSeconds()/60-this.min;n>360&&(n-=u9),n<-360&&(n+=u9),this.min=(this.min+n*Math.min(1,e*1.6)+u9)%u9}this.hand.rotation.z=-(this.min/60)*s9,this.hour.rotation.z=-(this.min/u9)*s9,this.light=Q(this.light,0,.35,e),this.glow.material.opacity=.22+this.light*.7+Math.sin(t*1.3)*.03}},m9=[7.4,7.2],h9=Math.PI+.8,g9=7,_9=class extends t7{moon;panes=[];glows=[];lit=[0,0];a=0;way=1;build(){let e=this.g,t=this.kit(),n=new K;n.position.set(m9[0],0,m9[1]),n.rotation.y=h9,this.inner.add(n),t.soft(`planks`,2.7,.07,.62,{p:[0,.86,0],c:`#54382c`},.02);for(let e of[-1.15,1.15])t.lathe(`planks`,[[.12,0],[.1,.05],[.045,.12],[.07,.4],[.04,.68],[.09,.82]],{p:[e,0,0],c:`#4a3026`},16);t.bar(`planks`,{x:-1.15,y:.2,z:0},{x:1.15,y:.2,z:0},.025,{c:`#4a3026`},8);for(let e of[-1,1])t.at(e*1.02,.895,0,0,()=>{let n=e<0?`#5a6fa8`:`#a8697a`;t.soft(`smoothed`,.5,.02,.4,{p:[0,.01,0],c:`#6e4a36`},.005),t.soft(`smoothed`,.02,.4,.4,{p:[e*.25,.2,0],c:n},.005),t.soft(`smoothed`,.5,.11,.02,{p:[0,.055,-.2],c:n},.005),t.soft(`smoothed`,.5,.05,.02,{p:[0,.385,-.2],c:n},.005);for(let e of[-.21,.21])t.soft(`smoothed`,.08,.4,.02,{p:[e,.2,-.2],c:n},.005);for(let e of[-.17,0,.17])t.box(`planks`,.012,.25,.02,{p:[e,.235,-.19],c:`#f3e6cf`});for(let e of[.112,.235,.358])t.box(`planks`,.35,.012,.02,{p:[0,e,-.19],c:`#f3e6cf`});t.soft(`planks`,.17,.05,.27,{p:[e*.13,.05,.03],c:`#8a5c3c`},.01),t.soft(`fabric`,.165,.035,.2,{p:[e*.13,.085,.06],c:e<0?`#e0a13c`:`#7fb8a8`},.015),t.soft(`fabric`,.12,.03,.055,{p:[e*.13,.088,-.07],c:`#fff4e2`},.014),t.lathe(`fabric`,[[.036,0],[.034,.06],[.018,.105],[0,.11]],{p:[-e*.07,.02,-.11],c:e<0?`#39425e`:`#c98a5e`},12),t.ball(`fabric`,.022,{p:[-e*.07,.146,-.112],c:e<0?`#8c8c94`:`#5c3b2a`},10)});t.ring(`brass`,1.02,.009,{p:[0,1,-.36],c:`#c9a05a`},60,Math.PI);for(let e=0;e<g9;e++){let n=Math.PI-(e+.5)/g9*Math.PI;t.ball(`brass`,.017,{p:[Math.cos(n)*1.02,1+Math.sin(n)*1.02,-.36],c:`#f0d090`},8)}n.add(t.build()),e.walk.box(this.frame,m9[0],m9[1],2.7,.7,void 0,-h9),this.panes=[-1,1].map(e=>{let t=new Y(new Ef(.34,.25),new Ss({color:`#0a1030`}));t.position.set(e*1.02,1.13,-.197),n.add(t);let r=o6(`#b9ccff`,.95,.8);return r.position.set(e*1.02,1.13,.02),n.add(r),this.glows.push(r),t}),this.moon=this.part(e=>{e.ball(`glow`,.105,{c:`#fff3d0`,glow:1.7},26);for(let[t,n,r]of[[-.03,.03,.03],[.035,-.01,.022],[-.005,-.045,.018]])e.ball(`glow`,r,{p:[t,n,Math.sqrt(.0112-t*t-n*n)-r*.82],c:`#ffe0ac`,glow:1.25},10)},n,!1),this.moon.add(o6(`#dfe6ff`,.9,.8)),this.done&&this.setDial(3),this.a=this.dial(),this.lamp([m9[0]-.9,2.1,m9[1]-.9],`#cfdcff`,8,7,()=>.5+(this.lit[0]+this.lit[1])*.25),this.thing({id:this.key(`moon`),at:[m9[0],1.7,m9[1]],follow:this.moon,r:.42,near:5,name:this.line(`name`,`A small moon`),looks:this.looks(),tap:()=>this.tap()})}tap(){let e=this.g,t=this.dial()+this.way;(t<0||t>=g9)&&(this.way*=-1,t=this.dial()+this.way),this.setDial(t),e.score.bell(60+[0,2,4,7,9,12,14][t],.07),t===3?(e.score.understood(),this.finish()?this.say(`done`):this.say(`again`)):this.say(t<3?`left`:`right`)}live(e,t){let n=this.dial();this.a=Q(this.a,n,3,e);let r=Math.PI-(this.a+.5)/g9*Math.PI;this.moon.position.set(Math.cos(r)*1.02,1+Math.sin(r)*1.02+Math.sin(t*.7)*.006,-.36),[n<=3,n>=3].forEach((t,n)=>{this.lit[n]=Q(this.lit[n],+!!t,2.4,e),this.panes[n].material.color.set(`#0a1030`).lerp(new q(`#dfe8ff`).multiplyScalar(1.5),this.lit[n]),this.glows[n].material.opacity=this.lit[n]*.55})}},v9=[5,-10.6],y9=-.5,b9=.78,x9=[`#6fe0b0`,`#ff7a6a`,`#ffd25e`,`#7fb0ff`,`#d69aff`],S9={teddies:[o9,`arrival`,0],rice:[n9,`house`,1],decks:[u7,`garden`,2],singing:[d7,`garden`,2],windows:[_9,`observatory`,3],dice:[p7,`archive`,4],duel:[S7,`archive`,4],footsteps:[E7,`unseen`,5],workbench:[class extends t7{orbs=[];parts=[];sparks=new r7(1400,.3);show=-1;base;minute;get got(){return this.dial(`got`)}build(){let e=this.g,t=this.kit(),n=new K;n.position.set(v9[0],0,v9[1]),n.rotation.y=y9,this.inner.add(n),n.updateMatrix(),this.base=new U(0,.81,0).applyMatrix4(n.matrix),t.soft(`planks`,1.7,.06,.8,{p:[0,.75,0],c:`#8a5f42`},.015);for(let e of[-.76,.76])for(let n of[-.33,.33])t.lathe(`planks`,[[.02,0],[.028,.3],[.04,.66],[.045,.74]],{p:[e,0,n],c:`#6e4a34`},10);t.soft(`planks`,.5,.13,.7,{p:[.5,.66,0],c:`#7a5239`}),t.ball(`brass`,.018,{p:[.5,.66,.36],c:`#e2bb70`},10),t.soft(`metal`,.4,.016,.27,{p:[-.46,.79,.05],c:`#a9adba`},.006);for(let e=0;e<4;e++)t.soft(`dark`,.34,.004,.026,{p:[-.46,.799,-.03+e*.035],c:`#22242e`},.002);t.within(new G().makeRotationX(-.28).setPosition(-.46,.795,-.085),()=>{t.soft(`metal`,.4,.26,.012,{p:[0,.13,0],c:`#a9adba`},.006),t.box(`glow`,.37,.225,.002,{p:[0,.133,.0075],c:`#1b2550`,glow:1.3});for(let e=0;e<9;e++)t.box(`glow`,.05+e*37%17*.011,.007,.002,{p:[-.13+e%3*.02+e*37%17*.011/2,.22-e*.021,.0092],c:x9[e%5],glow:1.7})}),t.lathe(`brass`,[[.085,0],[.08,.014],[.012,.022]],{p:[.7,b9,-.22],c:`#d4a95c`},24),t.tube(`brass`,[[.7,.79,-.22],[.74,1.04,-.24],[.62,1.25,-.18],[.5,1.22,-.12]],.009,{c:`#d4a95c`},24),t.lathe(`brass`,[[.02,.09],[.035,.06],[.095,-.01]],{p:[.47,1.1600000000000001,-.1],r:[.1,0,-.35],c:`#e2bd74`},22),t.ball(`glow`,.03,{p:[.465,1.15,-.1],c:`#ffdca0`,glow:2.6},12),t.lathe(`smoothed`,[[0,0],[.034,0],[.04,.09],[.036,.09],[.031,.01],[0,.01]],{p:[-.13,b9,.25],c:`#e07a55`},18),t.ring(`smoothed`,.024,.006,{p:[-.175,.8250000000000001,.25],c:`#e07a55`},16);for(let e=0;e<5;e++)t.soft(`smoothed`,.15,.002,.11,{p:[.55+e%2*.05,.782+e*.002,.2+e%3*.03],r:[0,e*.7,0],c:`#c4b697`},6e-4);t.cyl(`brass`,.1,.1,.045,{p:[.2,.9,-.28],r:[Math.PI/2,0,0],c:`#cfa865`},30),t.cyl(`smoothed`,.088,.088,.047,{p:[.2,.9,-.279],r:[Math.PI/2,0,0],c:`#cdbf9f`},30);for(let e=0;e<12;e++)t.box(`dark`,.005,.014,.002,{p:[.2+Math.sin(e*.5236)*.074,.9+Math.cos(e*.5236)*.074,-.2545],r:[0,0,-e*.5236],c:`#33241a`});t.soft(`dark`,.009,.05,.003,{p:[.2,.922,-.253],c:`#33241a`},.001);for(let e of[-1,1])t.ball(`brass`,.016,{p:[.2+e*.055,.792,-.28],c:`#cfa865`},8);t.at(0,0,.95,.35,()=>{t.soft(`planks`,.42,.045,.4,{p:[0,.46,0],c:`#7a5239`});for(let e of[-.17,.17])for(let n of[-.16,.16])t.cyl(`planks`,.018,.022,.45,{p:[e,.22,n],c:`#6a4530`},8);for(let e of[-.17,.17])t.cyl(`planks`,.018,.018,.5,{p:[e,.71,.18],c:`#6a4530`},8);for(let e of[.66,.8,.92])t.soft(`planks`,.36,.06,.018,{p:[0,e,.18],c:`#8a5f42`},.006)}),n.add(t.build()),e.walk.box(this.frame,v9[0],v9[1],1.7,.85,void 0,.5),this.minute=this.part(e=>e.soft(`dark`,.006,.07,.003,{p:[0,.03,0],c:`#c23a2a`},.001),n,!1),this.minute.position.set(.2,.9,-.251);let r=e=>{let t=this.part(e,n);t.position.set(.02,.782,.02),this.parts.push(t)};r(e=>{e.lathe(`smoothed`,[[0,0],[.12,0],[.13,.02],[.115,.03],[0,.036]],{c:`#7fae78`},26)}),r(e=>{e.tube(`bark`,[[0,.02,0],[.012,.09,.004],[-.004,.17,0],[.01,.24,.006]],.014,{c:`#c9a58c`},18,8);for(let[t,n]of[[.07,.02],[-.06,.03],[.01,-.06]])e.tube(`bark`,[[.004,.17,0],[t*.5,.215,n*.5],[t,.25,n]],.007,{c:`#c9a58c`},10,6)}),r(e=>{for(let[t,n,r,i]of[[.01,.3,.005,.07],[.08,.265,.025,.05],[-.07,.27,.035,.052],[.015,.265,-.07,.05]])e.ball(`ground`,i,{p:[t,n,r],s:[1,.8,1],c:`#a8d080`,glow:1.6},12)}),r(e=>{for(let t=0;t<16;t++){let n=t*2.4,r=.05+t%4*.018;e.ball(`glow`,.0075,{p:[Math.cos(n)*r,.3-t%3*.022+.03,Math.sin(n)*r],c:x9[t%5],glow:2.6},6)}}),r(e=>{e.soft(`planks`,.04,.04,.034,{p:[-.075,.052,.05],c:`#f4dfbb`},.004),e.add(`smoothed`,new ou(.036,.028,4).rotateY(.785),{p:[-.075,.086,.05],c:`#c9503c`}),e.box(`glow`,.013,.017,.002,{p:[-.075,.05,.068],c:`#ffd08a`,glow:3})}),x9.forEach((e,t)=>{let n=this.part(t=>{t.ball(`crystal`,.115,{c:e},22),t.ball(`glow`,.045,{c:e,glow:2.6},12)},this.inner,!1);n.add(o6(e,.75,1)),this.orbs.push({g:n,caught:this.got&1<<t?1:0,seed:t*2.1+1,from:new U}),this.thing({id:this.key(`idea`+t),at:[v9[0],1.4,v9[1]],follow:n,r:.45,near:6.5,name:this.line(`orb`,`A loose idea`),when:()=>!(this.got&1<<t),looks:t?[]:this.looks(),tap:()=>this.catch(t)})}),this.thing({id:this.key(`desk`),at:[v9[0],.98,v9[1]],r:.7,near:4,name:this.line(`name`,`A desk, with the lamp on`),looks:[{text:this.line(`desk`,``)},{when:()=>this.done,text:this.line(`after`,``)}],tap:()=>{this.done?(this.show=0,this.say(`after`)):this.say(`desk`)}}),this.shell.add(this.sparks.points),this.lamp([v9[0],1.75,v9[1]+.6],`#ffcb8a`,5,7,()=>1)}catch(e){if(this.got&1<<e)return;let t=this.g,n=this.orbs[e];n.from.copy(n.g.position),n.caught=.001,this.setDial(this.got|1<<e,`got`);let r=x9.filter((e,t)=>this.got&1<<t).length;t.score.bubble(),this.say(`idea`+r),r===x9.length&&this.quiet().then(()=>{this.show=0,this.finish(),this.say(`done`)})}live(e,t){let n=0;if(this.orbs.forEach(r=>{if(r.caught){r.caught=Math.min(1,r.caught+e/.9);let t=r.caught*r.caught*(3-2*r.caught);r.g.position.lerpVectors(r.from,this.base,t),r.g.position.y+=Math.sin(t*Math.PI)*.5,r.g.scale.setScalar(1-t),r.g.visible=r.caught<1,r.caught>=1&&n++}else{let e=r.seed,n=t*(this.g.settings.calm?.25:.55);r.g.position.set(v9[0]+Math.sin(n*.7+e)*1.75,1+Math.abs(Math.sin(n*1.9+e*3))*.95,v9[1]+.55+Math.cos(n*.53+e*2)*1.3)}}),this.parts.forEach((t,r)=>{t.scale.setScalar(Math.max(.001,Q(t.scale.x,+(r<n),5,e))),t.visible=t.scale.x>.01}),n===0&&this.parts[0].scale.x===1&&this.parts.forEach(e=>e.scale.setScalar(.001)),this.minute.rotation.z=this.done||this.show>=0?0:.42-n/5*.3,this.sparks.update(e),this.show>=0){let t=this.show;this.show+=e;for(let e=0;e<11;e++){let n=.3+e*.62;t<n&&this.show>=n&&(this.sparks.burst({x:v9[0]+Math.sin(e*2.4)*6,y:7.5+e%3*1.6,z:v9[1]-7+Math.cos(e*1.9)*4},x9[e%5],this.g.settings.calm?35:120,3.6+e%3,1.3,2.4),this.g.score.boom(e))}this.show>8&&(this.show=-1)}}},`elsewhere`,6],hammock:[l9,`between`,-1],clock:[p9,`between`,-1]};function C9(e){for(let t of e.pack?.gifts??[]){let[n,r,i]=S9[t.gift],a=new n(e,t,r,i);a.build(),e.places.push(a)}}async function w9(e,t){let n=[[`Opening the glasshouse`,()=>new d8(e,`arrival`,0)],[`Polishing the glass case`,()=>new rx(e,`house`,1)],[`Tuning the stones`,()=>new hx(e,`garden`,2)],[`Hanging the glass`,()=>new xx(e,`observatory`,3)],[`Letting the water in`,()=>new s5(e,`archive`,4)],[`Looking the other way`,()=>new m5(e,`unseen`,5)],[`Hanging mirrors opposite mirrors`,()=>new S5(e,`elsewhere`,6)],[`Leaving the middle empty, for now`,()=>new E5(e)]];for(let[r,i]of n){await t(r);let n=i();n.build(),e.places.push(n)}await t(`Rolling up the bridges`),a8(e),e.pack?.gifts.length&&(await t(`Setting out a few small things`),C9(e))}var T9={"arrival.can":`The watering can by the tree`,"house.shelf":`The seven small houses on the shelf`,"garden.melody":`The piano, after it wakes: can play a short melody of its own`,"observatory.dial":`The brass star dial`,"archive.letter":`An unlabelled bubble that drifts up when the five things are done`,"unseen.bench":`The bench among the flowers. Words appear only once you look away and back`,"elsewhere.reflection":`The mirror beside the frame`,"between.letter":`The letter under the willow`},E9={teddies:`Arrival: a bear on its own, and two that have room`,rice:`Curiosity House: a pot on a small stove, and some patience`,decks:`Sound Garden: two turntables and a crate of records`,singing:`Sound Garden: a microphone that plays a real recording`,windows:`Observatory: two small rooms and one moon`,dice:`Archive: a very short roleplaying adventure`,duel:`Archive: a contest of terrible puns, against an egg`,footsteps:`Unseen Garden: a blank book, and what grows behind you`,workbench:`Somewhere Else: the last night of a year, and some loose ideas`,hammock:`The willow: somewhere to meet, morning and night`,clock:`The willow: a clock that is looking for a time`};function eS(e){let t=e;if(t?.v!==1||!Array.isArray(t.observations))return null;let n=e=>Array.isArray(e)&&e.every(e=>typeof e==`string`);return{v:1,gifts:(Array.isArray(t.gifts)?t.gifts:[]).filter(e=>e&&e.approved===!0&&e.gift in E9&&typeof e.title==`string`&&e.say&&Object.values(e.say).every(n)),observations:t.observations.filter(e=>e&&e.approved===!0&&e.slot in T9&&typeof e.title==`string`&&Array.isArray(e.lines)&&e.lines.every(e=>typeof e==`string`))}}var tS=e=>Uint8Array.from(atob(e),e=>e.charCodeAt(0)),nS=e=>e.normalize(`NFKC`).toLowerCase().replace(/[^\p{L}\p{N}]+/gu,` `).trim();async function rS(e,t){try{let n=await crypto.subtle.importKey(`raw`,new TextEncoder().encode(nS(t)),`PBKDF2`,!1,[`deriveKey`]),r=await crypto.subtle.deriveKey({name:`PBKDF2`,hash:`SHA-256`,salt:tS(e.salt),iterations:e.rounds},n,{name:`AES-GCM`,length:256},!1,[`decrypt`]);return eS(JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:`AES-GCM`,iv:tS(e.iv)},r,tS(e.data)))))}catch{return null}}async function iS(){try{let e=await fetch(`sealed.json`);return!e.ok||!/json/.test(e.headers.get(`content-type`)??``)?null:await e.json()}catch{return null}}async function aS(){try{let e=await fetch(`words.json`,{cache:`no-cache`});return!e.ok||!/json/.test(e.headers.get(`content-type`)??``)?null:eS(await e.json())}catch{return null}}var oS=(e,t)=>new Promise(n=>{try{let r=indexedDB.open(`eib`,1);r.onupgradeneeded=()=>r.result.createObjectStore(`kept`),r.onerror=()=>n(null),r.onsuccess=()=>{let i=t(r.result.transaction(`kept`,e).objectStore(`kept`));i.onsuccess=()=>n(i.result),i.onerror=()=>n(null)}}catch{n(null)}}),sS=(e,t,n)=>oS(`readwrite`,r=>r.put({salt:t.salt,phrase:n,pack:e},`pack`));async function cS(e,t=``){let n=await oS(`readonly`,e=>e.get(`pack`)),r=``;try{r=decodeURIComponent(t.replace(/^#/,``)).replace(/[-_+]/g,` `)}catch{}if(!e)return n?eS(n.pack):null;if(n?.salt===e.salt)return eS(n.pack);for(let t of[r,n?.phrase])if(t){let n=await rS(e,t);if(n)return await sS(n,e,t),n}return null}function lS(e,t){let n=!1;document.getElementById(`letter`)?.remove();let r=document.createElement(`div`);r.id=`letter`,r.setAttribute(`role`,`dialog`),r.setAttribute(`aria-modal`,`true`),r.setAttribute(`aria-label`,`A letter`);let i=document.createElement(`div`);i.className=`page`,r.append(i),document.body.append(r),e.input.enabled=!1,e.score.hush(.5);let a=e=>{let t=document.createElement(`p`);return t.textContent=e,i.append(t),t},o=(e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.textContent=e,n.onclick=t,i.append(n),n},s=()=>{n?(e.save(),location.reload()):(r.remove(),e.input.enabled=!0,e.score.hush(1))};r.addEventListener(`keydown`,e=>{e.key===`Escape`&&s()});let c=()=>{i.replaceChildren();let t=e.note(`between.letter`);return t?(t.lines.forEach(a),o(`Fold it up again`,s).focus(),!0):!1};if(!c()){if(t&&!e.pack){a(`It’s sealed. There’s a line for a word or two that only the right person would know.`);let r=document.createElement(`input`);r.setAttribute(`aria-label`,`The phrase`),r.autocomplete=`off`,i.append(r);let l=a(``);o(`Open it`,async()=>{l.textContent=`Listening…`;let i=await rS(t,r.value);i?(e.pack=i,n=!0,await sS(i,t,r.value),c()||(a(`It opened. The words are out in the world now, in the places they belong.`),o(`Go and see`,s).focus())):l.textContent=`Not that. Try again, there’s no limit.`}),i.append(document.createTextNode(`  `)),o(`Later`,s),r.onkeydown=e=>{e.key===`Enter`&&i.querySelector(`button`).click()},r.focus()}else a(`The page is blank.`),a(`This is where the real letter goes. It hasn’t been written yet, and nothing here will pretend otherwise.`),o(`Fold it up again`,s).focus()}}var uS=e=>document.getElementById(e),dS=new URLSearchParams(location.search),fS=uS(`title`),pS=uS(`load`);fS.classList.add(`dark`);var mS=()=>new Promise(e=>setTimeout(e,0));(async function(){let e=document.createElement(`canvas`).getContext(`webgl2`);if(!e){pS.textContent=`This world needs WebGL 2, which this browser doesn’t offer.`;return}e.getExtension(`WEBGL_lose_context`)?.loseContext();let t=s4(),n=dS.get(`q`)??t.tier,r=new cb(uS(`world`),t,n),i=async e=>{pS.textContent=e,await mS()},a=dS.has(`dry`);a&&(S4(16),r.engine.render=()=>{r.engine.camera.updateMatrixWorld()});for(let e of w4)C4(e),await mS();await i(`Hanging the sky`),a||r.sky.prepare();let o=await aS(),s=o?null:await iS();s&&await i(`Looking for your name`),r.pack=o??await cS(s,location.hash),location.hash.length>1&&history.replaceState(null,``,location.pathname+location.search),await w9(r,i),await i(`Opening the door`);let c=r.r.m.at;if(c&&r.walk.free(c.x,c.z))r.player.place(c.x,c.z,c.yaw);else{let e=r.places[0].root.position;r.player.place(e.x,e.z+16.4,0)}r.engine.camera.updateMatrixWorld(),r.frame(.016),a||r.engine.renderer.compile(r.engine.scene,r.engine.camera),fS.classList.remove(`dark`),pS.textContent=``;let l=r.r.depth>0||Object.keys(r.r.m.things).length>0;if(uS(`begin`).textContent=l?`Go back in`:`Step through`,uS(`go`).hidden=!1,uS(`fresh`).hidden=!l,uS(`fresh`).onclick=()=>r.forget(),uS(`begin`).onclick=()=>{r.score.start(),r.started=!0,r.r.settle(),fS.classList.add(`off`),document.body.classList.add(`in`),setTimeout(()=>fS.remove(),1700);let e=l?[]:[`There you are.`,`Take your time. Nothing here is in a hurry.`];r.sound||e.push(`The sound’s off, in case anyone’s asleep. The speaker at the top turns it on.`),e.length&&setTimeout(()=>r.hud.say(e),2200)},uS(`begin`).focus(),s&&!r.pack){let e=uS(`said`),t=uS(`phrase`),n=t.querySelector(`input`),r=t.querySelector(`p`);e.hidden=!1,e.onclick=()=>{e.hidden=!0,t.hidden=!1,n.focus()},t.onsubmit=async e=>{e.preventDefault(),r.textContent=`Listening`;let t=await rS(s,n.value);t?(await sS(t,s,n.value),r.textContent=`There you are. One moment.`,location.reload()):r.textContent=`Not that. Try again, there’s no limit.`}}let u=uS(`meet`);r.gift(`hammock`)&&r.r.has(`here`)&&(u.hidden=!1,u.textContent=r.gift(`hammock`).say.meet?.[+!!r.r.has(`between`)]??r.gift(`hammock`).say.meet?.[0]??`Meet at the willow`,u.onclick=()=>{r.player.place(.4,-2.2,0),uS(`begin`).click()});let d=r.places.find(e=>e.id===`between`);d.onLetter=async()=>lS(r,s);let f=new ch;f.connect(document),r.engine.renderer.setAnimationLoop(e=>{f.update(e),r.frame(f.getDelta())}),dS.has(`dev`)&&(window.game=r)})().catch(e=>{console.error(e),pS.textContent=`Something went wrong while waking the world. Reloading usually helps.`});