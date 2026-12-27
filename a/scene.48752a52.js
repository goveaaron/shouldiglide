/* Includes three.js, (c) 2010-2023 three.js authors, MIT licence: threejs.org/license. Star data: d3-celestial, (c) 2015 Olaf Frohn, BSD-3-Clause */
(()=>{var Bd=0,ph=1,kd=2;var Wu=1,Vd=2,Ti=3,hi=0,yn=1,Ke=2;var Xi=0,pr=1,xr=2,mh=3,gh=4,Tr=5,xs=100,Hd=101,Gd=102,xh=103,vh=104,Wd=200,Er=201,qd=202,Xd=203,Xc=204,Ki=205,Yd=206,Zd=207,Jd=208,Kd=209,Qd=210,$d=211,jd=212,tf=213,ef=214,nf=0,sf=1,rf=2,io=3,af=4,of=5,cf=6,lf=7,qu=0,hf=1,uf=2,Yi=0,df=1,ff=2,pf=3,mf=4,gf=5,xf=6;var Xu=300,vr=301,_r=302,Yc=303,Zc=304,Po=306,Yr=1e3,jn=1001,Jc=1002,mn=1003,_h=1004;var fc=1005;var fn=1006,vf=1007;var Zr=1008;var Zi=1009,_f=1010,yf=1011,Il=1012,Yu=1013,Wi=1014,qi=1015,Ri=1016,Zu=1017,Ju=1018,ys=1020,Mf=1021,ti=1023,bf=1024,Sf=1025,Ms=1026,yr=1027,na=1028,Ku=1029,wf=1030,Qu=1031,$u=1033,pc=33776,mc=33777,gc=33778,xc=33779,yh=35840,Mh=35841,bh=35842,Sh=35843,ju=36196,wh=37492,Th=37496,Eh=37808,Ah=37809,Ch=37810,Rh=37811,Ph=37812,Ih=37813,Lh=37814,Nh=37815,Uh=37816,Dh=37817,Fh=37818,Oh=37819,zh=37820,Bh=37821,vc=36492,kh=36494,Vh=36495,Tf=36283,Hh=36284,Gh=36285,Wh=36286;var so=2300,ro=2301,_c=2302,qh=2400,Xh=2401,Yh=2402;var td=3e3,bs=3001,Ef=3200,Af=3201,Cf=0,Rf=1,Gn="",gn="srgb",ei="srgb-linear",Ll="display-p3",Io="display-p3-linear",ao="linear",qe="srgb",oo="rec709",co="p3";var Xs=7680;var Zh=519,Pf=512,If=513,Lf=514,ed=515,Nf=516,Uf=517,Df=518,Ff=519,Kc=35044;var Jh="300 es",Qc=1035,Ci=2e3,lo=2001,Qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yc=Math.PI/180,$c=180/Math.PI;function Ji(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function Tn(i,t,e){return Math.max(t,Math.min(e,i))}function Of(i,t){return(i%t+t)%t}function Mc(i,t,e){return(1-e)*i+e*t}function Kh(i){return(i&i-1)===0&&i!==0}function jc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ei(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ee=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_e=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],g=n[5],x=n[8],_=s[0],p=s[3],u=s[6],S=s[1],v=s[4],I=s[7],z=s[2],U=s[5],N=s[8];return r[0]=o*_+a*S+c*z,r[3]=o*p+a*v+c*U,r[6]=o*u+a*I+c*N,r[1]=l*_+h*S+d*z,r[4]=l*p+h*v+d*U,r[7]=l*u+h*I+d*N,r[2]=f*_+g*S+x*z,r[5]=f*p+g*v+x*U,r[8]=f*u+g*I+x*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,f=a*c-h*r,g=l*r-o*c,x=e*d+n*f+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=d*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=g*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(bc.makeScale(t,e)),this}rotate(t){return this.premultiply(bc.makeRotation(-t)),this}translate(t,e){return this.premultiply(bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bc=new _e;function nd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zf(){let i=ho("canvas");return i.style.display="block",i}var Qh={};function qr(i){i in Qh||(Qh[i]=!0,console.warn(i))}var $h=new _e().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),jh=new _e().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ca={[ei]:{transfer:ao,primaries:oo,toReference:i=>i,fromReference:i=>i},[gn]:{transfer:qe,primaries:oo,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Io]:{transfer:ao,primaries:co,toReference:i=>i.applyMatrix3(jh),fromReference:i=>i.applyMatrix3($h)},[Ll]:{transfer:qe,primaries:co,toReference:i=>i.convertSRGBToLinear().applyMatrix3(jh),fromReference:i=>i.applyMatrix3($h).convertLinearToSRGB()}},Bf=new Set([ei,Io]),ze={enabled:!0,_workingColorSpace:ei,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Bf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Ca[t].toReference,s=Ca[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Ca[i].primaries},getTransfer:function(i){return i===Gn?ao:Ca[i].transfer}};function mr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ys,uo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ys===void 0&&(Ys=ho("canvas")),Ys.width=t.width,Ys.height=t.height;let n=Ys.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ys}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=ho("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mr(e[n]/255)*255):e[n]=mr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kf=0,fo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Ji(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wc(s[o].image)):r.push(wc(s[o]))}else r=wc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?uo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vf=0,zn=class i extends Qi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=jn,s=jn,r=fn,o=Zr,a=ti,c=Zi,l=i.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Ji(),this.name="",this.source=new fo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(qr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===bs?gn:Gn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yr:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case Jc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yr:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case Jc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return qr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===gn?bs:td}set encoding(t){qr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===bs?gn:Gn}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Xu;zn.DEFAULT_ANISOTROPY=1;var sn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],g=c[5],x=c[9],_=c[2],p=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(x+p)<.1&&Math.abs(l+g+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,I=(g+1)/2,z=(u+1)/2,U=(h+f)/4,N=(d+_)/4,Q=(x+p)/4;return v>I&&v>z?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=U/n,r=N/n):I>z?I<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(I),n=U/s,r=Q/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=N/r,s=Q/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-x)*(p-x)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(p-x)/S,this.y=(d-_)/S,this.z=(f-h)/S,this.w=Math.acos((l+g+u-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends Qi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new sn(0,0,t,e),this.scissorTest=!1,this.viewport=new sn(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(qr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===bs?gn:Gn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new zn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new fo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},po=class extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jr=class extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $i=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],g=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=g,t[e+2]=x,t[e+3]=_;return}if(d!==_||c!==f||l!==g||h!==x){let p=1-a,u=c*f+l*g+h*x+d*_,S=u>=0?1:-1,v=1-u*u;if(v>Number.EPSILON){let z=Math.sqrt(v),U=Math.atan2(z,u*S);p=Math.sin(p*U)/z,a=Math.sin(a*U)/z}let I=a*S;if(c=c*p+f*I,l=l*p+g*I,h=h*p+x*I,d=d*p+_*I,p===1-a){let z=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=z,l*=z,h*=z,d*=z}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],f=r[o+1],g=r[o+2],x=r[o+3];return t[e]=a*x+h*d+c*g-l*f,t[e+1]=c*x+h*f+l*d-a*g,t[e+2]=l*x+h*g+a*f-c*d,t[e+3]=h*x-a*d-c*f-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),f=c(n/2),g=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=f*h*d+l*g*x,this._y=l*g*d-f*h*x,this._z=l*h*x+f*g*d,this._w=l*h*d-f*g*x;break;case"YXZ":this._x=f*h*d+l*g*x,this._y=l*g*d-f*h*x,this._z=l*h*x-f*g*d,this._w=l*h*d+f*g*x;break;case"ZXY":this._x=f*h*d-l*g*x,this._y=l*g*d+f*h*x,this._z=l*h*x+f*g*d,this._w=l*h*d-f*g*x;break;case"ZYX":this._x=f*h*d-l*g*x,this._y=l*g*d+f*h*x,this._z=l*h*x-f*g*d,this._w=l*h*d+f*g*x;break;case"YZX":this._x=f*h*d+l*g*x,this._y=l*g*d+f*h*x,this._z=l*h*x-f*g*d,this._w=l*h*d-f*g*x;break;case"XZY":this._x=f*h*d-l*g*x,this._y=l*g*d-f*h*x,this._z=l*h*x+f*g*d,this._w=l*h*d+f*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(h-c)*g,this._y=(r-l)*g,this._z=(o-s)*g}else if(n>a&&n>d){let g=2*Math.sqrt(1+n-a-d);this._w=(h-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+l)/g}else if(a>d){let g=2*Math.sqrt(1+a-n-d);this._w=(r-l)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+h)/g}else{let g=2*Math.sqrt(1+d-n-a);this._w=(o-s)/g,this._x=(r+l)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Tn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let g=1-e;return this._w=g*o+e*this._w,this._x=g*n+e*this._x,this._y=g*s+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tc.copy(this).projectOnVector(t),this.sub(Tc)}reflect(t){return this.sub(Tc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tc=new k,tu=new $i,Ss=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ra.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ra.copy(n.boundingBox)),Ra.applyMatrix4(t.matrixWorld),this.union(Ra)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zr),Pa.subVectors(this.max,zr),Zs.subVectors(t.a,zr),Js.subVectors(t.b,zr),Ks.subVectors(t.c,zr),Bi.subVectors(Js,Zs),ki.subVectors(Ks,Js),ds.subVectors(Zs,Ks);let e=[0,-Bi.z,Bi.y,0,-ki.z,ki.y,0,-ds.z,ds.y,Bi.z,0,-Bi.x,ki.z,0,-ki.x,ds.z,0,-ds.x,-Bi.y,Bi.x,0,-ki.y,ki.x,0,-ds.y,ds.x,0];return!Ec(e,Zs,Js,Ks,Pa)||(e=[1,0,0,0,1,0,0,0,1],!Ec(e,Zs,Js,Ks,Pa))?!1:(Ia.crossVectors(Bi,ki),e=[Ia.x,Ia.y,Ia.z],Ec(e,Zs,Js,Ks,Pa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},yi=[new k,new k,new k,new k,new k,new k,new k,new k],Jn=new k,Ra=new Ss,Zs=new k,Js=new k,Ks=new k,Bi=new k,ki=new k,ds=new k,zr=new k,Pa=new k,Ia=new k,fs=new k;function Ec(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fs.fromArray(i,r);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),c=t.dot(fs),l=e.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Hf=new Ss,Br=new k,Ac=new k,ws=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Br.subVectors(t,this.center);let e=Br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Br.copy(t.center).add(Ac)),this.expandByPoint(Br.copy(t.center).sub(Ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Mi=new k,Cc=new k,La=new k,Vi=new k,Rc=new k,Na=new k,Pc=new k,Mr=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Cc.copy(t).add(e).multiplyScalar(.5),La.copy(e).sub(t).normalize(),Vi.copy(this.origin).sub(Cc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(La),a=Vi.dot(this.direction),c=-Vi.dot(La),l=Vi.lengthSq(),h=Math.abs(1-o*o),d,f,g,x;if(h>0)if(d=o*c-a,f=o*a-c,x=r*h,d>=0)if(f>=-x)if(f<=x){let _=1/h;d*=_,f*=_,g=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),g=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),g=-d*d+f*(f+2*c)+l;else f<=-x?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),g=-d*d+f*(f+2*c)+l):f<=x?(d=0,f=Math.min(Math.max(-r,-c),r),g=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),g=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),g=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Cc).addScaledVector(La,f),g}intersectSphere(t,e){Mi.subVectors(t.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,s,r){Rc.subVectors(e,t),Na.subVectors(n,t),Pc.crossVectors(Rc,Na);let o=this.direction.dot(Pc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vi.subVectors(this.origin,t);let c=a*this.direction.dot(Na.crossVectors(Vi,Na));if(c<0)return null;let l=a*this.direction.dot(Rc.cross(Vi));if(l<0||c+l>o)return null;let h=-a*Vi.dot(Pc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class i{constructor(t,e,n,s,r,o,a,c,l,h,d,f,g,x,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,f,g,x,_,p)}set(t,e,n,s,r,o,a,c,l,h,d,f,g,x,_,p){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=g,u[7]=x,u[11]=_,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Qs.setFromMatrixColumn(t,0).length(),r=1/Qs.setFromMatrixColumn(t,1).length(),o=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,g=o*d,x=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=g+x*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=x+g*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,g=c*d,x=l*h,_=l*d;e[0]=f+_*a,e[4]=x*a-g,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=g*a-x,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,g=c*d,x=l*h,_=l*d;e[0]=f-_*a,e[4]=-o*d,e[8]=x+g*a,e[1]=g+x*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,g=o*d,x=a*h,_=a*d;e[0]=c*h,e[4]=x*l-g,e[8]=f*l+_,e[1]=c*d,e[5]=_*l+f,e[9]=g*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,g=o*l,x=a*c,_=a*l;e[0]=c*h,e[4]=_-f*d,e[8]=x*d+g,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=g*d+x,e[10]=f-_*d}else if(t.order==="XZY"){let f=o*c,g=o*l,x=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+_,e[5]=o*h,e[9]=g*d-x,e[2]=x*d-g,e[6]=a*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gf,t,Wf)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Hi.crossVectors(n,Fn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Hi.crossVectors(n,Fn)),Hi.normalize(),Ua.crossVectors(Fn,Hi),s[0]=Hi.x,s[4]=Ua.x,s[8]=Fn.x,s[1]=Hi.y,s[5]=Ua.y,s[9]=Fn.y,s[2]=Hi.z,s[6]=Ua.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],g=n[13],x=n[2],_=n[6],p=n[10],u=n[14],S=n[3],v=n[7],I=n[11],z=n[15],U=s[0],N=s[4],Q=s[8],M=s[12],b=s[1],P=s[5],it=s[9],at=s[13],B=s[2],q=s[6],et=s[10],ot=s[14],rt=s[3],st=s[7],dt=s[11],vt=s[15];return r[0]=o*U+a*b+c*B+l*rt,r[4]=o*N+a*P+c*q+l*st,r[8]=o*Q+a*it+c*et+l*dt,r[12]=o*M+a*at+c*ot+l*vt,r[1]=h*U+d*b+f*B+g*rt,r[5]=h*N+d*P+f*q+g*st,r[9]=h*Q+d*it+f*et+g*dt,r[13]=h*M+d*at+f*ot+g*vt,r[2]=x*U+_*b+p*B+u*rt,r[6]=x*N+_*P+p*q+u*st,r[10]=x*Q+_*it+p*et+u*dt,r[14]=x*M+_*at+p*ot+u*vt,r[3]=S*U+v*b+I*B+z*rt,r[7]=S*N+v*P+I*q+z*st,r[11]=S*Q+v*it+I*et+z*dt,r[15]=S*M+v*at+I*ot+z*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],g=t[14],x=t[3],_=t[7],p=t[11],u=t[15];return x*(+r*c*d-s*l*d-r*a*f+n*l*f+s*a*g-n*c*g)+_*(+e*c*g-e*l*f+r*o*f-s*o*g+s*l*h-r*c*h)+p*(+e*l*d-e*a*g-r*o*d+n*o*g+r*a*h-n*l*h)+u*(-s*a*h-e*c*d+e*a*f+s*o*d-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],g=t[11],x=t[12],_=t[13],p=t[14],u=t[15],S=d*p*l-_*f*l+_*c*g-a*p*g-d*c*u+a*f*u,v=x*f*l-h*p*l-x*c*g+o*p*g+h*c*u-o*f*u,I=h*_*l-x*d*l+x*a*g-o*_*g-h*a*u+o*d*u,z=x*d*c-h*_*c-x*a*f+o*_*f+h*a*p-o*d*p,U=e*S+n*v+s*I+r*z;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/U;return t[0]=S*N,t[1]=(_*f*r-d*p*r-_*s*g+n*p*g+d*s*u-n*f*u)*N,t[2]=(a*p*r-_*c*r+_*s*l-n*p*l-a*s*u+n*c*u)*N,t[3]=(d*c*r-a*f*r-d*s*l+n*f*l+a*s*g-n*c*g)*N,t[4]=v*N,t[5]=(h*p*r-x*f*r+x*s*g-e*p*g-h*s*u+e*f*u)*N,t[6]=(x*c*r-o*p*r-x*s*l+e*p*l+o*s*u-e*c*u)*N,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*g+e*c*g)*N,t[8]=I*N,t[9]=(x*d*r-h*_*r-x*n*g+e*_*g+h*n*u-e*d*u)*N,t[10]=(o*_*r-x*a*r+x*n*l-e*_*l-o*n*u+e*a*u)*N,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*g-e*a*g)*N,t[12]=z*N,t[13]=(h*_*s-x*d*s+x*n*f-e*_*f-h*n*p+e*d*p)*N,t[14]=(x*a*s-o*_*s-x*n*c+e*_*c+o*n*p-e*a*p)*N,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*f+e*a*f)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,f=r*l,g=r*h,x=r*d,_=o*h,p=o*d,u=a*d,S=c*l,v=c*h,I=c*d,z=n.x,U=n.y,N=n.z;return s[0]=(1-(_+u))*z,s[1]=(g+I)*z,s[2]=(x-v)*z,s[3]=0,s[4]=(g-I)*U,s[5]=(1-(f+u))*U,s[6]=(p+S)*U,s[7]=0,s[8]=(x+v)*N,s[9]=(p-S)*N,s[10]=(1-(f+_))*N,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Qs.set(s[0],s[1],s[2]).length(),o=Qs.set(s[4],s[5],s[6]).length(),a=Qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Kn.copy(this);let l=1/r,h=1/o,d=1/a;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=d,Kn.elements[9]*=d,Kn.elements[10]*=d,e.setFromRotationMatrix(Kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ci){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,x;if(a===Ci)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===lo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ci){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(o-r),f=(e+t)*l,g=(n+s)*h,x,_;if(a===Ci)x=(o+r)*d,_=-2*d;else if(a===lo)x=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Qs=new k,Kn=new rn,Gf=new k(0,0,0),Wf=new k(1,1,1),Hi=new k,Ua=new k,Fn=new k,eu=new rn,nu=new $i,mo=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Tn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Tn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nu.setFromEuler(this),this.setFromQuaternion(nu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mo.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qf=0,iu=new k,$s=new $i,bi=new rn,Da=new k,kr=new k,Xf=new k,Yf=new $i,su=new k(1,0,0),ru=new k(0,1,0),au=new k(0,0,1),Zf={type:"added"},Jf={type:"removed"},Nn=class i extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new mo,n=new $i,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rn},normalMatrix:{value:new _e}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(su,t)}rotateY(t){return this.rotateOnAxis(ru,t)}rotateZ(t){return this.rotateOnAxis(au,t)}translateOnAxis(t,e){return iu.copy(t).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(su,t)}translateY(t){return this.translateOnAxis(ru,t)}translateZ(t){return this.translateOnAxis(au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Da.copy(t):Da.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(kr,Da,this.up):bi.lookAt(Da,kr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(bi),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Zf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jf)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,t,Xf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,Yf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),g=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Nn.DEFAULT_UP=new k(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new k,Si=new k,Ic=new k,wi=new k,js=new k,tr=new k,ou=new k,Lc=new k,Nc=new k,Uc=new k,Fa=!1,_s=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qn.subVectors(s,e),Si.subVectors(n,e),Ic.subVectors(t,e);let o=Qn.dot(Qn),a=Qn.dot(Si),c=Qn.dot(Ic),l=Si.dot(Si),h=Si.dot(Ic),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,g=(l*c-a*h)*f,x=(o*h-a*c)*f;return r.set(1-g-x,x,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getUV(t,e,n,s,r,o,a,c){return Fa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Fa=!0),this.getInterpolation(t,e,n,s,r,o,a,c)}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wi.x),c.addScaledVector(o,wi.y),c.addScaledVector(a,wi.z),c)}static isFrontFacing(t,e,n,s){return Qn.subVectors(n,e),Si.subVectors(t,e),Qn.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Qn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Fa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Fa=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;js.subVectors(s,n),tr.subVectors(r,n),Lc.subVectors(t,n);let c=js.dot(Lc),l=tr.dot(Lc);if(c<=0&&l<=0)return e.copy(n);Nc.subVectors(t,s);let h=js.dot(Nc),d=tr.dot(Nc);if(h>=0&&d<=h)return e.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(js,o);Uc.subVectors(t,r);let g=js.dot(Uc),x=tr.dot(Uc);if(x>=0&&g<=x)return e.copy(r);let _=g*l-c*x;if(_<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(tr,a);let p=h*x-g*d;if(p<=0&&d-h>=0&&g-x>=0)return ou.subVectors(r,s),a=(d-h)/(d-h+(g-x)),e.copy(s).addScaledVector(ou,a);let u=1/(p+_+f);return o=_*u,a=f*u,e.copy(n).addScaledVector(js,o).addScaledVector(tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Oa={h:0,s:0,l:0};function Dc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var we=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ze.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ze.workingColorSpace){return this.r=t,this.g=e,this.b=n,ze.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ze.workingColorSpace){if(t=Of(t,1),e=Tn(e,0,1),n=Tn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Dc(o,r,t+1/3),this.g=Dc(o,r,t),this.b=Dc(o,r,t-1/3)}return ze.toWorkingColorSpace(this,s),this}setStyle(t,e=gn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gn){let n=id[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mr(t.r),this.g=mr(t.g),this.b=mr(t.b),this}copyLinearToSRGB(t){return this.r=Sc(t.r),this.g=Sc(t.g),this.b=Sc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return ze.fromWorkingColorSpace(vn.copy(this),t),Math.round(Tn(vn.r*255,0,255))*65536+Math.round(Tn(vn.g*255,0,255))*256+Math.round(Tn(vn.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ze.workingColorSpace){ze.fromWorkingColorSpace(vn.copy(this),e);let n=vn.r,s=vn.g,r=vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ze.workingColorSpace){return ze.fromWorkingColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=gn){ze.fromWorkingColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,s=vn.b;return t!==gn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(Oa);let n=Mc(Gi.h,Oa.h,e),s=Mc(Gi.s,Oa.s,e),r=Mc(Gi.l,Oa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new we;we.NAMES=id;var Kf=0,Pi=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=pr,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xc,this.blendDst=Ki,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xs,this.stencilZFail=Xs,this.stencilZPass=Xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pr&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ki&&(n.blendDst=this.blendDst),this.blendEquation!==xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==io&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ji=class extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ai=Qf();function Qf(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function $f(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Tn(i,-65504,65504),Ai.floatView[0]=i;let t=Ai.uint32View[0],e=t>>23&511;return Ai.baseTable[e]+((t&8388607)>>Ai.shiftTable[e])}function jf(i){let t=i>>10;return Ai.uint32View[0]=Ai.mantissaTable[Ai.offsetTable[t]+(i&1023)]+Ai.exponentTable[t],Ai.floatView[0]}var sd={toHalfFloat:$f,fromHalfFloat:jf},je=new k,za=new ee,Ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)za.fromBufferAttribute(this,e),za.applyMatrix3(t),this.setXY(e,za.x,za.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array),r=Ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kc&&(t.usage=this.usage),t}};var go=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xo=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}};var tp=0,Hn=new rn,Fc=new Nn,er=new k,On=new Ss,Vr=new Ss,dn=new k,Te=class i extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nd(t)?xo:go)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new _e().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return Fc.lookAt(t),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new me(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(On.min,Vr.min),On.expandByPoint(dn),dn.addVectors(On.max,Vr.max),On.expandByPoint(dn)):(On.expandByPoint(Vr.min),On.expandByPoint(Vr.max))}On.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(dn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)dn.fromBufferAttribute(a,l),c&&(er.fromBufferAttribute(t,l),dn.add(er)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let b=0;b<a;b++)l[b]=new k,h[b]=new k;let d=new k,f=new k,g=new k,x=new ee,_=new ee,p=new ee,u=new k,S=new k;function v(b,P,it){d.fromArray(s,b*3),f.fromArray(s,P*3),g.fromArray(s,it*3),x.fromArray(o,b*2),_.fromArray(o,P*2),p.fromArray(o,it*2),f.sub(d),g.sub(d),_.sub(x),p.sub(x);let at=1/(_.x*p.y-p.x*_.y);isFinite(at)&&(u.copy(f).multiplyScalar(p.y).addScaledVector(g,-_.y).multiplyScalar(at),S.copy(g).multiplyScalar(_.x).addScaledVector(f,-p.x).multiplyScalar(at),l[b].add(u),l[P].add(u),l[it].add(u),h[b].add(S),h[P].add(S),h[it].add(S))}let I=this.groups;I.length===0&&(I=[{start:0,count:n.length}]);for(let b=0,P=I.length;b<P;++b){let it=I[b],at=it.start,B=it.count;for(let q=at,et=at+B;q<et;q+=3)v(n[q+0],n[q+1],n[q+2])}let z=new k,U=new k,N=new k,Q=new k;function M(b){N.fromArray(r,b*3),Q.copy(N);let P=l[b];z.copy(P),z.sub(N.multiplyScalar(N.dot(P))).normalize(),U.crossVectors(Q,P);let at=U.dot(h[b])<0?-1:1;c[b*4]=z.x,c[b*4+1]=z.y,c[b*4+2]=z.z,c[b*4+3]=at}for(let b=0,P=I.length;b<P;++b){let it=I[b],at=it.start,B=it.count;for(let q=at,et=at+B;q<et;q+=3)M(n[q+0]),M(n[q+1]),M(n[q+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,h=new k,d=new k;if(t)for(let f=0,g=t.count;f<g;f+=3){let x=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,g=e.count;f<g;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h),g=0,x=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?g=c[_]*a.data.stride+a.offset:g=c[_]*h;for(let u=0;u<h;u++)f[x++]=l[g++]}return new Ie(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let f=l[h],g=t(f,n);c.push(g)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let g=l[d];h.push(g.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,g=d.length;f<g;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cu=new rn,ps=new Mr,Ba=new ws,lu=new k,nr=new k,ir=new k,sr=new k,Oc=new k,ka=new k,Va=new ee,Ha=new ee,Ga=new ee,hu=new k,uu=new k,du=new k,Wa=new k,qa=new k,ye=class extends Nn{constructor(t=new Te,e=new ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ka.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Oc.fromBufferAttribute(d,t),o?ka.addScaledVector(Oc,h):ka.addScaledVector(Oc.sub(e),h))}e.add(ka)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(Ba.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Ba,lu)===null||ps.origin.distanceToSquared(lu)>(t.far-t.near)**2))&&(cu.copy(r).invert(),ps.copy(t.ray).applyMatrix4(cu),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=f.length;x<_;x++){let p=f[x],u=o[p.materialIndex],S=Math.max(p.start,g.start),v=Math.min(a.count,Math.min(p.start+p.count,g.start+g.count));for(let I=S,z=v;I<z;I+=3){let U=a.getX(I),N=a.getX(I+1),Q=a.getX(I+2);s=Xa(this,u,t,n,l,h,d,U,N,Q),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(a.count,g.start+g.count);for(let p=x,u=_;p<u;p+=3){let S=a.getX(p),v=a.getX(p+1),I=a.getX(p+2);s=Xa(this,o,t,n,l,h,d,S,v,I),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=f.length;x<_;x++){let p=f[x],u=o[p.materialIndex],S=Math.max(p.start,g.start),v=Math.min(c.count,Math.min(p.start+p.count,g.start+g.count));for(let I=S,z=v;I<z;I+=3){let U=I,N=I+1,Q=I+2;s=Xa(this,u,t,n,l,h,d,U,N,Q),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(c.count,g.start+g.count);for(let p=x,u=_;p<u;p+=3){let S=p,v=p+1,I=p+2;s=Xa(this,o,t,n,l,h,d,S,v,I),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function ep(i,t,e,n,s,r,o,a){let c;if(t.side===yn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===hi,a),c===null)return null;qa.copy(a),qa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(qa);return l<e.near||l>e.far?null:{distance:l,point:qa.clone(),object:i}}function Xa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,nr),i.getVertexPosition(c,ir),i.getVertexPosition(l,sr);let h=ep(i,t,e,n,nr,ir,sr,Wa);if(h){s&&(Va.fromBufferAttribute(s,a),Ha.fromBufferAttribute(s,c),Ga.fromBufferAttribute(s,l),h.uv=_s.getInterpolation(Wa,nr,ir,sr,Va,Ha,Ga,new ee)),r&&(Va.fromBufferAttribute(r,a),Ha.fromBufferAttribute(r,c),Ga.fromBufferAttribute(r,l),h.uv1=_s.getInterpolation(Wa,nr,ir,sr,Va,Ha,Ga,new ee),h.uv2=h.uv1),o&&(hu.fromBufferAttribute(o,a),uu.fromBufferAttribute(o,c),du.fromBufferAttribute(o,l),h.normal=_s.getInterpolation(Wa,nr,ir,sr,hu,uu,du,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new k,materialIndex:0};_s.getNormal(nr,ir,sr,d.normal),h.face=d}return h}var Ts=class i extends Te{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],f=0,g=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(d,2));function x(_,p,u,S,v,I,z,U,N,Q,M){let b=I/N,P=z/Q,it=I/2,at=z/2,B=U/2,q=N+1,et=Q+1,ot=0,rt=0,st=new k;for(let dt=0;dt<et;dt++){let vt=dt*P-at;for(let Lt=0;Lt<q;Lt++){let j=Lt*b-it;st[_]=j*S,st[p]=vt*v,st[u]=B,l.push(st.x,st.y,st.z),st[_]=0,st[p]=0,st[u]=U>0?1:-1,h.push(st.x,st.y,st.z),d.push(Lt/N),d.push(1-dt/Q),ot+=1}}for(let dt=0;dt<Q;dt++)for(let vt=0;vt<N;vt++){let Lt=f+vt+q*dt,j=f+vt+q*(dt+1),ct=f+(vt+1)+q*(dt+1),At=f+(vt+1)+q*dt;c.push(Lt,j,At),c.push(j,ct,At),rt+=6}a.addGroup(g,rt,M),g+=rt,f+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function br(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function wn(i){let t={};for(let e=0;e<i.length;e++){let n=br(i[e]);for(let s in n)t[s]=n[s]}return t}function np(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rd(i){return i.getRenderTarget()===null?i.outputColorSpace:ze.workingColorSpace}var ip={clone:br,merge:wn},sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sp,this.fragmentShader=rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=np(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},vo=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=Ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},En=class extends vo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$c*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $c*2*Math.atan(Math.tan(yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rr=-90,ar=1,el=class extends Nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(rr,ar,t,e);s.layers=this.layers,this.add(s);let r=new En(rr,ar,t,e);r.layers=this.layers,this.add(r);let o=new En(rr,ar,t,e);o.layers=this.layers,this.add(o);let a=new En(rr,ar,t,e);a.layers=this.layers,this.add(a);let c=new En(rr,ar,t,e);c.layers=this.layers,this.add(c);let l=new En(rr,ar,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,g),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},_o=class extends zn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:vr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},nl=class extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(qr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===bs?gn:Gn),this.texture=new _o(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ts(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Xi});r.uniforms.tEquirect.value=e;let o=new ye(s,r),a=e.minFilter;return e.minFilter===Zr&&(e.minFilter=fn),new el(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},zc=new k,ap=new k,op=new _e,$n=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=zc.subVectors(n,e).cross(ap.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(zc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||op.getNormalMatrix(t),s=this.coplanarPoint(zc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new ws,Ya=new k,yo=class{constructor(t=new $n,e=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ci){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],g=s[8],x=s[9],_=s[10],p=s[11],u=s[12],S=s[13],v=s[14],I=s[15];if(n[0].setComponents(c-r,f-l,p-g,I-u).normalize(),n[1].setComponents(c+r,f+l,p+g,I+u).normalize(),n[2].setComponents(c+o,f+h,p+x,I+S).normalize(),n[3].setComponents(c-o,f-h,p-x,I-S).normalize(),n[4].setComponents(c-a,f-d,p-_,I-v).normalize(),e===Ci)n[5].setComponents(c+a,f+d,p+_,I+v).normalize();else if(e===lo)n[5].setComponents(a,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){return ms.center.set(0,0,0),ms.radius=.7071067811865476,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ya.x=s.normal.x>0?t.max.x:t.min.x,Ya.y=s.normal.y>0?t.max.y:t.min.y,Ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ad(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function cp(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let d=l.array,f=l.usage,g=d.byteLength,x=i.createBuffer();i.bindBuffer(h,x),i.bufferData(h,d,f),l.onUploadCallback();let _;if(d instanceof Float32Array)_=i.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=i.SHORT;else if(d instanceof Uint32Array)_=i.UNSIGNED_INT;else if(d instanceof Int32Array)_=i.INT;else if(d instanceof Int8Array)_=i.BYTE;else if(d instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:g}}function r(l,h,d){let f=h.array,g=h._updateRange,x=h.updateRanges;if(i.bindBuffer(d,l),g.count===-1&&x.length===0&&i.bufferSubData(d,0,f),x.length!==0){for(let _=0,p=x.length;_<p;_++){let u=x[_];e?i.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f,u.start,u.count):i.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f.subarray(u.start,u.start+u.count))}h.clearUpdateRanges()}g.count!==-1&&(e?i.bufferSubData(d,g.offset*f.BYTES_PER_ELEMENT,f,g.offset,g.count):i.bufferSubData(d,g.offset*f.BYTES_PER_ELEMENT,f.subarray(g.offset,g.offset+g.count)),g.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=n.get(l);if(d===void 0)n.set(l,s(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,l,h),d.version=l.version}}return{get:o,remove:a,update:c}}var Es=class i extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,f=e/c,g=[],x=[],_=[],p=[];for(let u=0;u<h;u++){let S=u*f-o;for(let v=0;v<l;v++){let I=v*d-r;x.push(I,-S,0),_.push(0,0,1),p.push(v/a),p.push(1-u/c)}}for(let u=0;u<c;u++)for(let S=0;S<a;S++){let v=S+l*u,I=S+l*(u+1),z=S+1+l*(u+1),U=S+1+l*u;g.push(v,I,U),g.push(I,z,U)}this.setIndex(g),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(_,3)),this.setAttribute("uv",new me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hp=`#ifdef USE_ALPHAHASH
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
#endif`,up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mp=`#ifdef USE_AOMAP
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
#endif`,gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xp=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,_p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bp=`#ifdef USE_IRIDESCENCE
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
#endif`,Sp=`#ifdef USE_BUMPMAP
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
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Lp=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Np=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Up=`vec3 transformedNormal = objectNormal;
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
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",kp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Vp=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kp=`#ifdef USE_GRADIENTMAP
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
}`,Qp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,$p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,em=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,nm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,om=`PhysicalMaterial material;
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
#endif`,cm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,lm=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,hm=`#if defined( RE_IndirectDiffuse )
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
#endif`,um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,mm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_m=`#if defined( USE_POINTS_UV )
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
#endif`,ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,wm=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Am=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Im=`#ifdef USE_NORMALMAP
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
#endif`,Lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Om=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Xm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ym=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jm=`#ifdef USE_SKINNING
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
#endif`,Km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,$m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e0=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,n0=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,i0=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l0=`uniform sampler2D t2D;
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`#include <common>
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
}`,m0=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,g0=`#define DISTANCE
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
}`,x0=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,M0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,b0=`#include <common>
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
}`,S0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,w0=`#define LAMBERT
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
}`,T0=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,E0=`#define MATCAP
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
}`,A0=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,C0=`#define NORMAL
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
}`,R0=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,P0=`#define PHONG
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
}`,I0=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,L0=`#define STANDARD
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
}`,N0=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,U0=`#define TOON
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
}`,D0=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,F0=`uniform float size;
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
}`,O0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,z0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,B0=`uniform vec3 color;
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
}`,k0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,V0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ge={alphahash_fragment:lp,alphahash_pars_fragment:hp,alphamap_fragment:up,alphamap_pars_fragment:dp,alphatest_fragment:fp,alphatest_pars_fragment:pp,aomap_fragment:mp,aomap_pars_fragment:gp,batching_pars_vertex:xp,batching_vertex:vp,begin_vertex:_p,beginnormal_vertex:yp,bsdfs:Mp,iridescence_fragment:bp,bumpmap_pars_fragment:Sp,clipping_planes_fragment:wp,clipping_planes_pars_fragment:Tp,clipping_planes_pars_vertex:Ep,clipping_planes_vertex:Ap,color_fragment:Cp,color_pars_fragment:Rp,color_pars_vertex:Pp,color_vertex:Ip,common:Lp,cube_uv_reflection_fragment:Np,defaultnormal_vertex:Up,displacementmap_pars_vertex:Dp,displacementmap_vertex:Fp,emissivemap_fragment:Op,emissivemap_pars_fragment:zp,colorspace_fragment:Bp,colorspace_pars_fragment:kp,envmap_fragment:Vp,envmap_common_pars_fragment:Hp,envmap_pars_fragment:Gp,envmap_pars_vertex:Wp,envmap_physical_pars_fragment:nm,envmap_vertex:qp,fog_vertex:Xp,fog_pars_vertex:Yp,fog_fragment:Zp,fog_pars_fragment:Jp,gradientmap_pars_fragment:Kp,lightmap_fragment:Qp,lightmap_pars_fragment:$p,lights_lambert_fragment:jp,lights_lambert_pars_fragment:tm,lights_pars_begin:em,lights_toon_fragment:im,lights_toon_pars_fragment:sm,lights_phong_fragment:rm,lights_phong_pars_fragment:am,lights_physical_fragment:om,lights_physical_pars_fragment:cm,lights_fragment_begin:lm,lights_fragment_maps:hm,lights_fragment_end:um,logdepthbuf_fragment:dm,logdepthbuf_pars_fragment:fm,logdepthbuf_pars_vertex:pm,logdepthbuf_vertex:mm,map_fragment:gm,map_pars_fragment:xm,map_particle_fragment:vm,map_particle_pars_fragment:_m,metalnessmap_fragment:ym,metalnessmap_pars_fragment:Mm,morphcolor_vertex:bm,morphnormal_vertex:Sm,morphtarget_pars_vertex:wm,morphtarget_vertex:Tm,normal_fragment_begin:Em,normal_fragment_maps:Am,normal_pars_fragment:Cm,normal_pars_vertex:Rm,normal_vertex:Pm,normalmap_pars_fragment:Im,clearcoat_normal_fragment_begin:Lm,clearcoat_normal_fragment_maps:Nm,clearcoat_pars_fragment:Um,iridescence_pars_fragment:Dm,opaque_fragment:Fm,packing:Om,premultiplied_alpha_fragment:zm,project_vertex:Bm,dithering_fragment:km,dithering_pars_fragment:Vm,roughnessmap_fragment:Hm,roughnessmap_pars_fragment:Gm,shadowmap_pars_fragment:Wm,shadowmap_pars_vertex:qm,shadowmap_vertex:Xm,shadowmask_pars_fragment:Ym,skinbase_vertex:Zm,skinning_pars_vertex:Jm,skinning_vertex:Km,skinnormal_vertex:Qm,specularmap_fragment:$m,specularmap_pars_fragment:jm,tonemapping_fragment:t0,tonemapping_pars_fragment:e0,transmission_fragment:n0,transmission_pars_fragment:i0,uv_pars_fragment:s0,uv_pars_vertex:r0,uv_vertex:a0,worldpos_vertex:o0,background_vert:c0,background_frag:l0,backgroundCube_vert:h0,backgroundCube_frag:u0,cube_vert:d0,cube_frag:f0,depth_vert:p0,depth_frag:m0,distanceRGBA_vert:g0,distanceRGBA_frag:x0,equirect_vert:v0,equirect_frag:_0,linedashed_vert:y0,linedashed_frag:M0,meshbasic_vert:b0,meshbasic_frag:S0,meshlambert_vert:w0,meshlambert_frag:T0,meshmatcap_vert:E0,meshmatcap_frag:A0,meshnormal_vert:C0,meshnormal_frag:R0,meshphong_vert:P0,meshphong_frag:I0,meshphysical_vert:L0,meshphysical_frag:N0,meshtoon_vert:U0,meshtoon_frag:D0,points_vert:F0,points_frag:O0,shadow_vert:z0,shadow_frag:B0,sprite_vert:k0,sprite_frag:V0},Et={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},li={basic:{uniforms:wn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:wn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new we(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:wn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:wn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:wn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new we(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:wn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:wn([Et.points,Et.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:wn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:wn([Et.common,Et.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:wn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:wn([Et.sprite,Et.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:wn([Et.common,Et.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:wn([Et.lights,Et.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};li.physical={uniforms:wn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var Za={r:0,b:0,g:0};function H0(i,t,e,n,s,r,o){let a=new we(0),c=r===!0?0:1,l,h,d=null,f=0,g=null;function x(p,u){let S=!1,v=u.isScene===!0?u.background:null;v&&v.isTexture&&(v=(u.backgroundBlurriness>0?e:t).get(v)),v===null?_(a,c):v&&v.isColor&&(_(v,1),S=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Po)?(h===void 0&&(h=new ye(new Ts(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:br(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(z,U,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=ze.getTransfer(v.colorSpace)!==qe,(d!==v||f!==v.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,d=v,f=v.version,g=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ye(new Es(2,2),new Ce({name:"BackgroundMaterial",uniforms:br(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,l.material.toneMapped=ze.getTransfer(v.colorSpace)!==qe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||f!==v.version||g!==i.toneMapping)&&(l.material.needsUpdate=!0,d=v,f=v.version,g=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function _(p,u){p.getRGB(Za,rd(i)),n.buffers.color.setClear(Za.r,Za.g,Za.b,u,o)}return{getClearColor:function(){return a},setClearColor:function(p,u=1){a.set(p),c=u,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,_(a,c)},render:x}}function G0(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=p(null),l=c,h=!1;function d(B,q,et,ot,rt){let st=!1;if(o){let dt=_(ot,et,q);l!==dt&&(l=dt,g(l.object)),st=u(B,ot,et,rt),st&&S(B,ot,et,rt)}else{let dt=q.wireframe===!0;(l.geometry!==ot.id||l.program!==et.id||l.wireframe!==dt)&&(l.geometry=ot.id,l.program=et.id,l.wireframe=dt,st=!0)}rt!==null&&e.update(rt,i.ELEMENT_ARRAY_BUFFER),(st||h)&&(h=!1,Q(B,q,et,ot),rt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(rt).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function g(B){return n.isWebGL2?i.bindVertexArray(B):r.bindVertexArrayOES(B)}function x(B){return n.isWebGL2?i.deleteVertexArray(B):r.deleteVertexArrayOES(B)}function _(B,q,et){let ot=et.wireframe===!0,rt=a[B.id];rt===void 0&&(rt={},a[B.id]=rt);let st=rt[q.id];st===void 0&&(st={},rt[q.id]=st);let dt=st[ot];return dt===void 0&&(dt=p(f()),st[ot]=dt),dt}function p(B){let q=[],et=[],ot=[];for(let rt=0;rt<s;rt++)q[rt]=0,et[rt]=0,ot[rt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:et,attributeDivisors:ot,object:B,attributes:{},index:null}}function u(B,q,et,ot){let rt=l.attributes,st=q.attributes,dt=0,vt=et.getAttributes();for(let Lt in vt)if(vt[Lt].location>=0){let ct=rt[Lt],At=st[Lt];if(At===void 0&&(Lt==="instanceMatrix"&&B.instanceMatrix&&(At=B.instanceMatrix),Lt==="instanceColor"&&B.instanceColor&&(At=B.instanceColor)),ct===void 0||ct.attribute!==At||At&&ct.data!==At.data)return!0;dt++}return l.attributesNum!==dt||l.index!==ot}function S(B,q,et,ot){let rt={},st=q.attributes,dt=0,vt=et.getAttributes();for(let Lt in vt)if(vt[Lt].location>=0){let ct=st[Lt];ct===void 0&&(Lt==="instanceMatrix"&&B.instanceMatrix&&(ct=B.instanceMatrix),Lt==="instanceColor"&&B.instanceColor&&(ct=B.instanceColor));let At={};At.attribute=ct,ct&&ct.data&&(At.data=ct.data),rt[Lt]=At,dt++}l.attributes=rt,l.attributesNum=dt,l.index=ot}function v(){let B=l.newAttributes;for(let q=0,et=B.length;q<et;q++)B[q]=0}function I(B){z(B,0)}function z(B,q){let et=l.newAttributes,ot=l.enabledAttributes,rt=l.attributeDivisors;et[B]=1,ot[B]===0&&(i.enableVertexAttribArray(B),ot[B]=1),rt[B]!==q&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](B,q),rt[B]=q)}function U(){let B=l.newAttributes,q=l.enabledAttributes;for(let et=0,ot=q.length;et<ot;et++)q[et]!==B[et]&&(i.disableVertexAttribArray(et),q[et]=0)}function N(B,q,et,ot,rt,st,dt){dt===!0?i.vertexAttribIPointer(B,q,et,rt,st):i.vertexAttribPointer(B,q,et,ot,rt,st)}function Q(B,q,et,ot){if(n.isWebGL2===!1&&(B.isInstancedMesh||ot.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let rt=ot.attributes,st=et.getAttributes(),dt=q.defaultAttributeValues;for(let vt in st){let Lt=st[vt];if(Lt.location>=0){let j=rt[vt];if(j===void 0&&(vt==="instanceMatrix"&&B.instanceMatrix&&(j=B.instanceMatrix),vt==="instanceColor"&&B.instanceColor&&(j=B.instanceColor)),j!==void 0){let ct=j.normalized,At=j.itemSize,Gt=e.get(j);if(Gt===void 0)continue;let Bt=Gt.buffer,he=Gt.type,ne=Gt.bytesPerElement,Qt=n.isWebGL2===!0&&(he===i.INT||he===i.UNSIGNED_INT||j.gpuType===Yu);if(j.isInterleavedBufferAttribute){let xe=j.data,W=xe.stride,Ne=j.offset;if(xe.isInstancedInterleavedBuffer){for(let Zt=0;Zt<Lt.locationSize;Zt++)z(Lt.location+Zt,xe.meshPerAttribute);B.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Zt=0;Zt<Lt.locationSize;Zt++)I(Lt.location+Zt);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let Zt=0;Zt<Lt.locationSize;Zt++)N(Lt.location+Zt,At/Lt.locationSize,he,ct,W*ne,(Ne+At/Lt.locationSize*Zt)*ne,Qt)}else{if(j.isInstancedBufferAttribute){for(let xe=0;xe<Lt.locationSize;xe++)z(Lt.location+xe,j.meshPerAttribute);B.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let xe=0;xe<Lt.locationSize;xe++)I(Lt.location+xe);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let xe=0;xe<Lt.locationSize;xe++)N(Lt.location+xe,At/Lt.locationSize,he,ct,At*ne,At/Lt.locationSize*xe*ne,Qt)}}else if(dt!==void 0){let ct=dt[vt];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(Lt.location,ct);break;case 3:i.vertexAttrib3fv(Lt.location,ct);break;case 4:i.vertexAttrib4fv(Lt.location,ct);break;default:i.vertexAttrib1fv(Lt.location,ct)}}}}U()}function M(){it();for(let B in a){let q=a[B];for(let et in q){let ot=q[et];for(let rt in ot)x(ot[rt].object),delete ot[rt];delete q[et]}delete a[B]}}function b(B){if(a[B.id]===void 0)return;let q=a[B.id];for(let et in q){let ot=q[et];for(let rt in ot)x(ot[rt].object),delete ot[rt];delete q[et]}delete a[B.id]}function P(B){for(let q in a){let et=a[q];if(et[B.id]===void 0)continue;let ot=et[B.id];for(let rt in ot)x(ot[rt].object),delete ot[rt];delete et[B.id]}}function it(){at(),h=!0,l!==c&&(l=c,g(l.object))}function at(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:it,resetDefaultState:at,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:I,disableUnusedAttributes:U}}function W0(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,d){i.drawArrays(r,h,d),e.update(d,r,1)}function c(h,d,f){if(f===0)return;let g,x;if(s)g=i,x="drawArraysInstanced";else if(g=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",g===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[x](r,h,d,f),e.update(d,r,f)}function l(h,d,f){if(f===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<f;x++)this.render(h[x],d[x]);else{g.multiDrawArraysWEBGL(r,h,0,d,0,f);let x=0;for(let _=0;_<f;_++)x+=d[_];e.update(x,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function q0(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let N=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),u=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,I=o||t.has("OES_texture_float"),z=v&&I,U=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:f,maxTextureSize:g,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:p,maxVaryings:u,maxFragmentUniforms:S,vertexTextures:v,floatFragmentTextures:I,floatVertexTextures:z,maxSamples:U}}function X0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new $n,a=new _e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let g=d.length!==0||f||n!==0||s;return s=f,n=d.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,g){let x=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,u=i.get(d);if(!s||x===null||x.length===0||r&&!p)r?h(null):l();else{let S=r?0:n,v=S*4,I=u.clippingState||null;c.value=I,I=h(x,f,v,g);for(let z=0;z!==v;++z)I[z]=e[z];u.clippingState=I,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,g,x){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=c.value,x!==!0||p===null){let u=g+_*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<u)&&(p=new Float32Array(u));for(let v=0,I=g;v!==_;++v,I+=4)o.copy(d[v]).applyMatrix4(S,a),o.normal.toArray(p,I),p[I+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Y0(i){let t=new WeakMap;function e(o,a){return a===Yc?o.mapping=vr:a===Zc&&(o.mapping=_r),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Yc||a===Zc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new nl(c.height/2);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var il=class extends vo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dr=4,fu=[.125,.215,.35,.446,.526,.582],vs=20,Bc=new il,pu=new we,kc=null,Vc=0,Hc=0,gs=(1+Math.sqrt(5))/2,or=1/gs,mu=[new k(1,1,1),new k(-1,1,1),new k(1,1,-1),new k(-1,1,-1),new k(0,gs,or),new k(0,gs,-or),new k(or,0,gs),new k(-or,0,gs),new k(gs,or,0),new k(-gs,or,0)],Mo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){kc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),Hc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kc,Vc,Hc),t.scissorTest=!1,Ja(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vr||t.mapping===_r?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),Hc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Ri,format:ti,colorSpace:ei,depthBuffer:!1},s=gu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Z0(r)),this._blurMaterial=J0(r,t,e)}return s}_compileMaterial(t){let e=new ye(this._lodPlanes[0],t);this._renderer.compile(e,Bc)}_sceneToCubeUV(t,e,n,s){let a=new En(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(pu),h.toneMapping=Yi,h.autoClear=!1;let g=new ji({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),x=new ye(new Ts,g),_=!1,p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,_=!0):(g.color.copy(pu),_=!0);for(let u=0;u<6;u++){let S=u%3;S===0?(a.up.set(0,c[u],0),a.lookAt(l[u],0,0)):S===1?(a.up.set(0,0,c[u]),a.lookAt(0,l[u],0)):(a.up.set(0,c[u],0),a.lookAt(0,0,l[u]));let v=this._cubeSize;Ja(s,S*v,u>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===vr||t.mapping===_r;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ja(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Bc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=mu[(s-1)%mu.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new ye(this._lodPlanes[s],l),f=l.uniforms,g=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*vs-1),_=r/x,p=isFinite(r)?1+Math.floor(h*_):vs;p>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${vs}`);let u=[],S=0;for(let N=0;N<vs;++N){let Q=N/_,M=Math.exp(-Q*Q/2);u.push(M),N===0?S+=M:N<p&&(S+=2*M)}for(let N=0;N<u.length;N++)u[N]=u[N]/S;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=x,f.mipInt.value=v-n;let I=this._sizeLods[s],z=3*I*(s>v-dr?s-v+dr:0),U=4*(this._cubeSize-I);Ja(e,z,U,3*I,2*I),c.setRenderTarget(e),c.render(d,Bc)}};function Z0(i){let t=[],e=[],n=[],s=i,r=i-dr+1+fu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-dr?c=fu[o-i+dr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],g=6,x=6,_=3,p=2,u=1,S=new Float32Array(_*x*g),v=new Float32Array(p*x*g),I=new Float32Array(u*x*g);for(let U=0;U<g;U++){let N=U%3*2/3-1,Q=U>2?0:-1,M=[N,Q,0,N+2/3,Q,0,N+2/3,Q+1,0,N,Q,0,N+2/3,Q+1,0,N,Q+1,0];S.set(M,_*x*U),v.set(f,p*x*U);let b=[U,U,U,U,U,U];I.set(b,u*x*U)}let z=new Te;z.setAttribute("position",new Ie(S,_)),z.setAttribute("uv",new Ie(v,p)),z.setAttribute("faceIndex",new Ie(I,u)),t.push(z),s>dr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function gu(i,t,e){let n=new ni(i,t,e);return n.texture.mapping=Po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ja(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function J0(i,t,e){let n=new Float32Array(vs),s=new k(0,1,0);return new Ce({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nl(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function xu(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nl(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function vu(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Nl(){return`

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
	`}function K0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Yc||c===Zc,h=c===vr||c===_r;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=t.get(a);return e===null&&(e=new Mo(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),t.set(a,d),d.texture}else{if(t.has(a))return t.get(a).texture;{let d=a.image;if(l&&d&&d.height>0||h&&d&&s(d)){e===null&&(e=new Mo(i));let f=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Q0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function $0(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);for(let x in f.morphAttributes){let _=f.morphAttributes[x];for(let p=0,u=_.length;p<u;p++)t.remove(_[p])}f.removeEventListener("dispose",o),delete s[f.id];let g=r.get(f);g&&(t.remove(g),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let x in f)t.update(f[x],i.ARRAY_BUFFER);let g=d.morphAttributes;for(let x in g){let _=g[x];for(let p=0,u=_.length;p<u;p++)t.update(_[p],i.ARRAY_BUFFER)}}function l(d){let f=[],g=d.index,x=d.attributes.position,_=0;if(g!==null){let S=g.array;_=g.version;for(let v=0,I=S.length;v<I;v+=3){let z=S[v+0],U=S[v+1],N=S[v+2];f.push(z,U,U,N,N,z)}}else if(x!==void 0){let S=x.array;_=x.version;for(let v=0,I=S.length/3-1;v<I;v+=3){let z=v+0,U=v+1,N=v+2;f.push(z,U,U,N,N,z)}}else return;let p=new(nd(f)?xo:go)(f,1);p.version=_;let u=r.get(d);u&&t.remove(u),r.set(d,p)}function h(d){let f=r.get(d);if(f){let g=d.index;g!==null&&f.version<g.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function j0(i,t,e,n){let s=n.isWebGL2,r;function o(g){r=g}let a,c;function l(g){a=g.type,c=g.bytesPerElement}function h(g,x){i.drawElements(r,x,a,g*c),e.update(x,r,1)}function d(g,x,_){if(_===0)return;let p,u;if(s)p=i,u="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[u](r,x,a,g*c,_),e.update(x,r,_)}function f(g,x,_){if(_===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<_;u++)this.render(g[u]/c,x[u]);else{p.multiDrawElementsWEBGL(r,x,0,a,g,0,_);let u=0;for(let S=0;S<_;S++)u+=x[S];e.update(u,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=d,this.renderMultiDraw=f}function tg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function eg(i,t){return i[0]-t[0]}function ng(i,t){return Math.abs(t[1])-Math.abs(i[1])}function ig(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new sn,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,d){let f=l.morphTargetInfluences;if(t.isWebGL2===!0){let g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=g!==void 0?g.length:0,_=r.get(h);if(_===void 0||_.count!==x){let B=function(){it.dispose(),r.delete(h),h.removeEventListener("dispose",B)};_!==void 0&&_.texture.dispose();let S=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,I=h.morphAttributes.color!==void 0,z=h.morphAttributes.position||[],U=h.morphAttributes.normal||[],N=h.morphAttributes.color||[],Q=0;S===!0&&(Q=1),v===!0&&(Q=2),I===!0&&(Q=3);let M=h.attributes.position.count*Q,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let P=new Float32Array(M*b*4*x),it=new po(P,M,b,x);it.type=qi,it.needsUpdate=!0;let at=Q*4;for(let q=0;q<x;q++){let et=z[q],ot=U[q],rt=N[q],st=M*b*4*q;for(let dt=0;dt<et.count;dt++){let vt=dt*at;S===!0&&(o.fromBufferAttribute(et,dt),P[st+vt+0]=o.x,P[st+vt+1]=o.y,P[st+vt+2]=o.z,P[st+vt+3]=0),v===!0&&(o.fromBufferAttribute(ot,dt),P[st+vt+4]=o.x,P[st+vt+5]=o.y,P[st+vt+6]=o.z,P[st+vt+7]=0),I===!0&&(o.fromBufferAttribute(rt,dt),P[st+vt+8]=o.x,P[st+vt+9]=o.y,P[st+vt+10]=o.z,P[st+vt+11]=rt.itemSize===4?o.w:1)}}_={count:x,texture:it,size:new ee(M,b)},r.set(h,_),h.addEventListener("dispose",B)}let p=0;for(let S=0;S<f.length;S++)p+=f[S];let u=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(i,"morphTargetBaseInfluence",u),d.getUniforms().setValue(i,"morphTargetInfluences",f),d.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),d.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let g=f===void 0?0:f.length,x=n[h.id];if(x===void 0||x.length!==g){x=[];for(let v=0;v<g;v++)x[v]=[v,0];n[h.id]=x}for(let v=0;v<g;v++){let I=x[v];I[0]=v,I[1]=f[v]}x.sort(ng);for(let v=0;v<8;v++)v<g&&x[v][1]?(a[v][0]=x[v][0],a[v][1]=x[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(eg);let _=h.morphAttributes.position,p=h.morphAttributes.normal,u=0;for(let v=0;v<8;v++){let I=a[v],z=I[0],U=I[1];z!==Number.MAX_SAFE_INTEGER&&U?(_&&h.getAttribute("morphTarget"+v)!==_[z]&&h.setAttribute("morphTarget"+v,_[z]),p&&h.getAttribute("morphNormal"+v)!==p[z]&&h.setAttribute("morphNormal"+v,p[z]),s[v]=U,u+=U):(_&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),p&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let S=h.morphTargetsRelative?1:1-u;d.getUniforms().setValue(i,"morphTargetBaseInfluence",S),d.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function sg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var bo=class extends zn{constructor(t,e,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:Ms,h!==Ms&&h!==yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ms&&(n=Wi),n===void 0&&h===yr&&(n=ys),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:mn,this.minFilter=c!==void 0?c:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},od=new zn,cd=new bo(1,1);cd.compareFunction=ed;var ld=new po,hd=new Jr,ud=new _o,_u=[],yu=[],Mu=new Float32Array(16),bu=new Float32Array(9),Su=new Float32Array(4);function Ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_u[s];if(r===void 0&&(r=new Float32Array(s),_u[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Lo(i,t){let e=yu[t];e===void 0&&(e=new Int32Array(t),yu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function rg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;Su.set(n),i.uniformMatrix2fv(this.addr,!1,Su),on(e,n)}}function hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;bu.set(n),i.uniformMatrix3fv(this.addr,!1,bu),on(e,n)}}function ug(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;Mu.set(n),i.uniformMatrix4fv(this.addr,!1,Mu),on(e,n)}}function dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function gg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?cd:od;e.setTexture2D(t||r,s)}function Mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hd,s)}function bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ud,s)}function Sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ld,s)}function wg(i){switch(i){case 5126:return rg;case 35664:return ag;case 35665:return og;case 35666:return cg;case 35674:return lg;case 35675:return hg;case 35676:return ug;case 5124:case 35670:return dg;case 35667:case 35671:return fg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return xg;case 36295:return vg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Sg}}function Tg(i,t){i.uniform1fv(this.addr,t)}function Eg(i,t){let e=Ar(t,this.size,2);i.uniform2fv(this.addr,e)}function Ag(i,t){let e=Ar(t,this.size,3);i.uniform3fv(this.addr,e)}function Cg(i,t){let e=Ar(t,this.size,4);i.uniform4fv(this.addr,e)}function Rg(i,t){let e=Ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Pg(i,t){let e=Ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ig(i,t){let e=Ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Lg(i,t){i.uniform1iv(this.addr,t)}function Ng(i,t){i.uniform2iv(this.addr,t)}function Ug(i,t){i.uniform3iv(this.addr,t)}function Dg(i,t){i.uniform4iv(this.addr,t)}function Fg(i,t){i.uniform1uiv(this.addr,t)}function Og(i,t){i.uniform2uiv(this.addr,t)}function zg(i,t){i.uniform3uiv(this.addr,t)}function Bg(i,t){i.uniform4uiv(this.addr,t)}function kg(i,t,e){let n=this.cache,s=t.length,r=Lo(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||od,r[o])}function Vg(i,t,e){let n=this.cache,s=t.length,r=Lo(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||hd,r[o])}function Hg(i,t,e){let n=this.cache,s=t.length,r=Lo(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ud,r[o])}function Gg(i,t,e){let n=this.cache,s=t.length,r=Lo(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ld,r[o])}function Wg(i){switch(i){case 5126:return Tg;case 35664:return Eg;case 35665:return Ag;case 35666:return Cg;case 35674:return Rg;case 35675:return Pg;case 35676:return Ig;case 5124:case 35670:return Lg;case 35667:case 35671:return Ng;case 35668:case 35672:return Ug;case 35669:case 35673:return Dg;case 5125:return Fg;case 36294:return Og;case 36295:return zg;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Gg}}var sl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wg(e.type)}},rl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wg(e.type)}},al=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Gc=/(\w+)(\])?(\[|\.)?/g;function wu(i,t){i.seq.push(t),i.map[t.id]=t}function qg(i,t,e){let n=i.name,s=n.length;for(Gc.lastIndex=0;;){let r=Gc.exec(n),o=Gc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){wu(e,l===void 0?new sl(a,i,t):new rl(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new al(a),wu(e,d)),e=d}}}var gr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);qg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Tu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Xg=37297,Yg=0;function Zg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Jg(i){let t=ze.getPrimaries(ze.workingColorSpace),e=ze.getPrimaries(i),n;switch(t===e?n="":t===co&&e===oo?n="LinearDisplayP3ToLinearSRGB":t===oo&&e===co&&(n="LinearSRGBToLinearDisplayP3"),i){case ei:case Io:return[n,"LinearTransferOETF"];case gn:case Ll:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Eu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Zg(i.getShaderSource(t),o)}else return s}function Kg(i,t){let e=Jg(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Qg(i,t){let e;switch(t){case df:e="Linear";break;case ff:e="Reinhard";break;case pf:e="OptimizedCineon";break;case mf:e="ACESFilmic";break;case xf:e="AgX";break;case gf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function $g(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(fr).join(`
`)}function jg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(fr).join(`
`)}function tx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ex(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function fr(i){return i!==""}function Au(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ol(i){return i.replace(nx,sx)}var ix=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function sx(i,t){let e=ge[t];if(e===void 0){let n=ix.get(t);if(n!==void 0)e=ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ol(e)}var rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ru(i){return i.replace(rx,ax)}function ax(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pu(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ox(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ti&&(t="SHADOWMAP_TYPE_VSM"),t}function cx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vr:case _r:t="ENVMAP_TYPE_CUBE";break;case Po:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case _r:t="ENVMAP_MODE_REFRACTION";break}return t}function hx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qu:t="ENVMAP_BLENDING_MULTIPLY";break;case hf:t="ENVMAP_BLENDING_MIX";break;case uf:t="ENVMAP_BLENDING_ADD";break}return t}function ux(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function dx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=ox(e),l=cx(e),h=lx(e),d=hx(e),f=ux(e),g=e.isWebGL2?"":$g(e),x=jg(e),_=tx(r),p=s.createProgram(),u,S,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(fr).join(`
`),u.length>0&&(u+=`
`),S=[g,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(fr).join(`
`),S.length>0&&(S+=`
`)):(u=[Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),S=[g,Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?ge.tonemapping_pars_fragment:"",e.toneMapping!==Yi?Qg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,Kg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),o=ol(o),o=Au(o,e),o=Cu(o,e),a=ol(a),a=Au(a,e),a=Cu(a,e),o=Ru(o),a=Ru(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,u=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,S=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let I=v+u+o,z=v+S+a,U=Tu(s,s.VERTEX_SHADER,I),N=Tu(s,s.FRAGMENT_SHADER,z);s.attachShader(p,U),s.attachShader(p,N),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function Q(it){if(i.debug.checkShaderErrors){let at=s.getProgramInfoLog(p).trim(),B=s.getShaderInfoLog(U).trim(),q=s.getShaderInfoLog(N).trim(),et=!0,ot=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,U,N);else{let rt=Eu(s,U,"vertex"),st=Eu(s,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+at+`
`+rt+`
`+st)}else at!==""?console.warn("THREE.WebGLProgram: Program Info Log:",at):(B===""||q==="")&&(ot=!1);ot&&(it.diagnostics={runnable:et,programLog:at,vertexShader:{log:B,prefix:u},fragmentShader:{log:q,prefix:S}})}s.deleteShader(U),s.deleteShader(N),M=new gr(s,p),b=ex(s,p)}let M;this.getUniforms=function(){return M===void 0&&Q(this),M};let b;this.getAttributes=function(){return b===void 0&&Q(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,Xg)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=U,this.fragmentShader=N,this}var fx=0,cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ll(t),e.set(t,n)),n}},ll=class{constructor(t){this.id=fx++,this.code=t,this.usedTimes=0}};function px(i,t,e,n,s,r,o){let a=new Kr,c=new cl,l=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,f=s.vertexTextures,g=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function p(M,b,P,it,at){let B=it.fog,q=at.geometry,et=M.isMeshStandardMaterial?it.environment:null,ot=(M.isMeshStandardMaterial?e:t).get(M.envMap||et),rt=ot&&ot.mapping===Po?ot.image.height:null,st=x[M.type];M.precision!==null&&(g=s.getMaxPrecision(M.precision),g!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));let dt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,vt=dt!==void 0?dt.length:0,Lt=0;q.morphAttributes.position!==void 0&&(Lt=1),q.morphAttributes.normal!==void 0&&(Lt=2),q.morphAttributes.color!==void 0&&(Lt=3);let j,ct,At,Gt;if(st){let cn=li[st];j=cn.vertexShader,ct=cn.fragmentShader}else j=M.vertexShader,ct=M.fragmentShader,c.update(M),At=c.getVertexShaderID(M),Gt=c.getFragmentShaderID(M);let Bt=i.getRenderTarget(),he=at.isInstancedMesh===!0,ne=at.isBatchedMesh===!0,Qt=!!M.map,xe=!!M.matcap,W=!!ot,Ne=!!M.aoMap,Zt=!!M.lightMap,ce=!!M.bumpMap,kt=!!M.normalMap,Ue=!!M.displacementMap,Ht=!!M.emissiveMap,T=!!M.metalnessMap,y=!!M.roughnessMap,Y=M.anisotropy>0,mt=M.clearcoat>0,ht=M.iridescence>0,pt=M.sheen>0,Vt=M.transmission>0,Ct=Y&&!!M.anisotropyMap,Ft=mt&&!!M.clearcoatMap,Jt=mt&&!!M.clearcoatNormalMap,ue=mt&&!!M.clearcoatRoughnessMap,ut=ht&&!!M.iridescenceMap,Re=ht&&!!M.iridescenceThicknessMap,de=pt&&!!M.sheenColorMap,ie=pt&&!!M.sheenRoughnessMap,Wt=!!M.specularMap,Ot=!!M.specularColorMap,se=!!M.specularIntensityMap,Ee=Vt&&!!M.transmissionMap,Xe=Vt&&!!M.thicknessMap,fe=!!M.gradientMap,bt=!!M.alphaMap,O=M.alphaTest>0,Tt=!!M.alphaHash,wt=!!M.extensions,qt=!!q.attributes.uv1,Xt=!!q.attributes.uv2,be=!!q.attributes.uv3,Se=Yi;return M.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(Se=i.toneMapping),{isWebGL2:h,shaderID:st,shaderType:M.type,shaderName:M.name,vertexShader:j,fragmentShader:ct,defines:M.defines,customVertexShaderID:At,customFragmentShaderID:Gt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:ne,instancing:he,instancingColor:he&&at.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:ei,map:Qt,matcap:xe,envMap:W,envMapMode:W&&ot.mapping,envMapCubeUVHeight:rt,aoMap:Ne,lightMap:Zt,bumpMap:ce,normalMap:kt,displacementMap:f&&Ue,emissiveMap:Ht,normalMapObjectSpace:kt&&M.normalMapType===Rf,normalMapTangentSpace:kt&&M.normalMapType===Cf,metalnessMap:T,roughnessMap:y,anisotropy:Y,anisotropyMap:Ct,clearcoat:mt,clearcoatMap:Ft,clearcoatNormalMap:Jt,clearcoatRoughnessMap:ue,iridescence:ht,iridescenceMap:ut,iridescenceThicknessMap:Re,sheen:pt,sheenColorMap:de,sheenRoughnessMap:ie,specularMap:Wt,specularColorMap:Ot,specularIntensityMap:se,transmission:Vt,transmissionMap:Ee,thicknessMap:Xe,gradientMap:fe,opaque:M.transparent===!1&&M.blending===pr,alphaMap:bt,alphaTest:O,alphaHash:Tt,combine:M.combine,mapUv:Qt&&_(M.map.channel),aoMapUv:Ne&&_(M.aoMap.channel),lightMapUv:Zt&&_(M.lightMap.channel),bumpMapUv:ce&&_(M.bumpMap.channel),normalMapUv:kt&&_(M.normalMap.channel),displacementMapUv:Ue&&_(M.displacementMap.channel),emissiveMapUv:Ht&&_(M.emissiveMap.channel),metalnessMapUv:T&&_(M.metalnessMap.channel),roughnessMapUv:y&&_(M.roughnessMap.channel),anisotropyMapUv:Ct&&_(M.anisotropyMap.channel),clearcoatMapUv:Ft&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:de&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:ie&&_(M.sheenRoughnessMap.channel),specularMapUv:Wt&&_(M.specularMap.channel),specularColorMapUv:Ot&&_(M.specularColorMap.channel),specularIntensityMapUv:se&&_(M.specularIntensityMap.channel),transmissionMapUv:Ee&&_(M.transmissionMap.channel),thicknessMapUv:Xe&&_(M.thicknessMap.channel),alphaMapUv:bt&&_(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(kt||Y),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,vertexUv1s:qt,vertexUv2s:Xt,vertexUv3s:be,pointsUvs:at.isPoints===!0&&!!q.attributes.uv&&(Qt||bt),fog:!!B,useFog:M.fog===!0,fogExp2:B&&B.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:at.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Lt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Qt&&M.map.isVideoTexture===!0&&ze.getTransfer(M.map.colorSpace)===qe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ke,flipSided:M.side===yn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:wt&&M.extensions.derivatives===!0,extensionFragDepth:wt&&M.extensions.fragDepth===!0,extensionDrawBuffers:wt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:wt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:wt&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function u(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)b.push(P),b.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(S(b,M),v(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function S(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function I(M){let b=x[M.type],P;if(b){let it=li[b];P=ip.clone(it.uniforms)}else P=M.uniforms;return P}function z(M,b){let P;for(let it=0,at=l.length;it<at;it++){let B=l[it];if(B.cacheKey===b){P=B,++P.usedTimes;break}}return P===void 0&&(P=new dx(i,b,M,r),l.push(P)),P}function U(M){if(--M.usedTimes===0){let b=l.indexOf(M);l[b]=l[l.length-1],l.pop(),M.destroy()}}function N(M){c.remove(M)}function Q(){c.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:I,acquireProgram:z,releaseProgram:U,releaseShaderCache:N,programs:l,dispose:Q}}function mx(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function gx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Iu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,g,x,_,p){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:g,groupOrder:x,renderOrder:d.renderOrder,z:_,group:p},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=g,u.groupOrder=x,u.renderOrder=d.renderOrder,u.z=_,u.group=p),t++,u}function a(d,f,g,x,_,p){let u=o(d,f,g,x,_,p);g.transmission>0?n.push(u):g.transparent===!0?s.push(u):e.push(u)}function c(d,f,g,x,_,p){let u=o(d,f,g,x,_,p);g.transmission>0?n.unshift(u):g.transparent===!0?s.unshift(u):e.unshift(u)}function l(d,f){e.length>1&&e.sort(d||gx),n.length>1&&n.sort(f||Iu),s.length>1&&s.sort(f||Iu)}function h(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function xx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Lu,i.set(n,[o])):s>=r.length?(o=new Lu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function vx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new we};break;case"SpotLight":e={position:new k,direction:new k,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new we,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new we,groundColor:new we};break;case"RectAreaLight":e={color:new we,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function _x(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var yx=0;function Mx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function bx(i,t){let e=new vx,n=_x(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new k);let r=new k,o=new rn,a=new rn;function c(h,d){let f=0,g=0,x=0;for(let it=0;it<9;it++)s.probe[it].set(0,0,0);let _=0,p=0,u=0,S=0,v=0,I=0,z=0,U=0,N=0,Q=0,M=0;h.sort(Mx);let b=d===!0?Math.PI:1;for(let it=0,at=h.length;it<at;it++){let B=h[it],q=B.color,et=B.intensity,ot=B.distance,rt=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)f+=q.r*et*b,g+=q.g*et*b,x+=q.b*et*b;else if(B.isLightProbe){for(let st=0;st<9;st++)s.probe[st].addScaledVector(B.sh.coefficients[st],et);M++}else if(B.isDirectionalLight){let st=e.get(B);if(st.color.copy(B.color).multiplyScalar(B.intensity*b),B.castShadow){let dt=B.shadow,vt=n.get(B);vt.shadowBias=dt.bias,vt.shadowNormalBias=dt.normalBias,vt.shadowRadius=dt.radius,vt.shadowMapSize=dt.mapSize,s.directionalShadow[_]=vt,s.directionalShadowMap[_]=rt,s.directionalShadowMatrix[_]=B.shadow.matrix,I++}s.directional[_]=st,_++}else if(B.isSpotLight){let st=e.get(B);st.position.setFromMatrixPosition(B.matrixWorld),st.color.copy(q).multiplyScalar(et*b),st.distance=ot,st.coneCos=Math.cos(B.angle),st.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),st.decay=B.decay,s.spot[u]=st;let dt=B.shadow;if(B.map&&(s.spotLightMap[N]=B.map,N++,dt.updateMatrices(B),B.castShadow&&Q++),s.spotLightMatrix[u]=dt.matrix,B.castShadow){let vt=n.get(B);vt.shadowBias=dt.bias,vt.shadowNormalBias=dt.normalBias,vt.shadowRadius=dt.radius,vt.shadowMapSize=dt.mapSize,s.spotShadow[u]=vt,s.spotShadowMap[u]=rt,U++}u++}else if(B.isRectAreaLight){let st=e.get(B);st.color.copy(q).multiplyScalar(et),st.halfWidth.set(B.width*.5,0,0),st.halfHeight.set(0,B.height*.5,0),s.rectArea[S]=st,S++}else if(B.isPointLight){let st=e.get(B);if(st.color.copy(B.color).multiplyScalar(B.intensity*b),st.distance=B.distance,st.decay=B.decay,B.castShadow){let dt=B.shadow,vt=n.get(B);vt.shadowBias=dt.bias,vt.shadowNormalBias=dt.normalBias,vt.shadowRadius=dt.radius,vt.shadowMapSize=dt.mapSize,vt.shadowCameraNear=dt.camera.near,vt.shadowCameraFar=dt.camera.far,s.pointShadow[p]=vt,s.pointShadowMap[p]=rt,s.pointShadowMatrix[p]=B.shadow.matrix,z++}s.point[p]=st,p++}else if(B.isHemisphereLight){let st=e.get(B);st.skyColor.copy(B.color).multiplyScalar(et*b),st.groundColor.copy(B.groundColor).multiplyScalar(et*b),s.hemi[v]=st,v++}}S>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Et.LTC_FLOAT_1,s.rectAreaLTC2=Et.LTC_FLOAT_2):(s.rectAreaLTC1=Et.LTC_HALF_1,s.rectAreaLTC2=Et.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Et.LTC_FLOAT_1,s.rectAreaLTC2=Et.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Et.LTC_HALF_1,s.rectAreaLTC2=Et.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=g,s.ambient[2]=x;let P=s.hash;(P.directionalLength!==_||P.pointLength!==p||P.spotLength!==u||P.rectAreaLength!==S||P.hemiLength!==v||P.numDirectionalShadows!==I||P.numPointShadows!==z||P.numSpotShadows!==U||P.numSpotMaps!==N||P.numLightProbes!==M)&&(s.directional.length=_,s.spot.length=u,s.rectArea.length=S,s.point.length=p,s.hemi.length=v,s.directionalShadow.length=I,s.directionalShadowMap.length=I,s.pointShadow.length=z,s.pointShadowMap.length=z,s.spotShadow.length=U,s.spotShadowMap.length=U,s.directionalShadowMatrix.length=I,s.pointShadowMatrix.length=z,s.spotLightMatrix.length=U+N-Q,s.spotLightMap.length=N,s.numSpotLightShadowsWithMaps=Q,s.numLightProbes=M,P.directionalLength=_,P.pointLength=p,P.spotLength=u,P.rectAreaLength=S,P.hemiLength=v,P.numDirectionalShadows=I,P.numPointShadows=z,P.numSpotShadows=U,P.numSpotMaps=N,P.numLightProbes=M,s.version=yx++)}function l(h,d){let f=0,g=0,x=0,_=0,p=0,u=d.matrixWorldInverse;for(let S=0,v=h.length;S<v;S++){let I=h[S];if(I.isDirectionalLight){let z=s.directional[f];z.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),z.direction.sub(r),z.direction.transformDirection(u),f++}else if(I.isSpotLight){let z=s.spot[x];z.position.setFromMatrixPosition(I.matrixWorld),z.position.applyMatrix4(u),z.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),z.direction.sub(r),z.direction.transformDirection(u),x++}else if(I.isRectAreaLight){let z=s.rectArea[_];z.position.setFromMatrixPosition(I.matrixWorld),z.position.applyMatrix4(u),a.identity(),o.copy(I.matrixWorld),o.premultiply(u),a.extractRotation(o),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),z.halfWidth.applyMatrix4(a),z.halfHeight.applyMatrix4(a),_++}else if(I.isPointLight){let z=s.point[g];z.position.setFromMatrixPosition(I.matrixWorld),z.position.applyMatrix4(u),g++}else if(I.isHemisphereLight){let z=s.hemi[p];z.direction.setFromMatrixPosition(I.matrixWorld),z.direction.transformDirection(u),p++}}}return{setup:c,setupView:l,state:s}}function Nu(i,t){let e=new bx(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(d){n.push(d)}function a(d){s.push(d)}function c(d){e.setup(n,d)}function l(d){e.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Sx(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Nu(i,t),e.set(r,[c])):o>=a.length?(c=new Nu(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var hl=class extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ul=class extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tx=`uniform sampler2D shadow_pass;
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
}`;function Ex(i,t,e){let n=new yo,s=new ee,r=new ee,o=new sn,a=new hl({depthPacking:Af}),c=new ul,l={},h=e.maxTextureSize,d={[hi]:yn,[yn]:hi,[Ke]:Ke},f=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:wx,fragmentShader:Tx}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let x=new Te;x.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ye(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wu;let u=this.type;this.render=function(U,N,Q){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||U.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),it=i.state;it.setBlending(Xi),it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);let at=u!==Ti&&this.type===Ti,B=u===Ti&&this.type!==Ti;for(let q=0,et=U.length;q<et;q++){let ot=U[q],rt=ot.shadow;if(rt===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(rt.autoUpdate===!1&&rt.needsUpdate===!1)continue;s.copy(rt.mapSize);let st=rt.getFrameExtents();if(s.multiply(st),r.copy(rt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,rt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,rt.mapSize.y=r.y)),rt.map===null||at===!0||B===!0){let vt=this.type!==Ti?{minFilter:mn,magFilter:mn}:{};rt.map!==null&&rt.map.dispose(),rt.map=new ni(s.x,s.y,vt),rt.map.texture.name=ot.name+".shadowMap",rt.camera.updateProjectionMatrix()}i.setRenderTarget(rt.map),i.clear();let dt=rt.getViewportCount();for(let vt=0;vt<dt;vt++){let Lt=rt.getViewport(vt);o.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),it.viewport(o),rt.updateMatrices(ot,vt),n=rt.getFrustum(),I(N,Q,rt.camera,ot,this.type)}rt.isPointLightShadow!==!0&&this.type===Ti&&S(rt,Q),rt.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(M,b,P)};function S(U,N){let Q=t.update(_);f.defines.VSM_SAMPLES!==U.blurSamples&&(f.defines.VSM_SAMPLES=U.blurSamples,g.defines.VSM_SAMPLES=U.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new ni(s.x,s.y)),f.uniforms.shadow_pass.value=U.map.texture,f.uniforms.resolution.value=U.mapSize,f.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(N,null,Q,f,_,null),g.uniforms.shadow_pass.value=U.mapPass.texture,g.uniforms.resolution.value=U.mapSize,g.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(N,null,Q,g,_,null)}function v(U,N,Q,M){let b=null,P=Q.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(P!==void 0)b=P;else if(b=Q.isPointLight===!0?c:a,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let it=b.uuid,at=N.uuid,B=l[it];B===void 0&&(B={},l[it]=B);let q=B[at];q===void 0&&(q=b.clone(),B[at]=q,N.addEventListener("dispose",z)),b=q}if(b.visible=N.visible,b.wireframe=N.wireframe,M===Ti?b.side=N.shadowSide!==null?N.shadowSide:N.side:b.side=N.shadowSide!==null?N.shadowSide:d[N.side],b.alphaMap=N.alphaMap,b.alphaTest=N.alphaTest,b.map=N.map,b.clipShadows=N.clipShadows,b.clippingPlanes=N.clippingPlanes,b.clipIntersection=N.clipIntersection,b.displacementMap=N.displacementMap,b.displacementScale=N.displacementScale,b.displacementBias=N.displacementBias,b.wireframeLinewidth=N.wireframeLinewidth,b.linewidth=N.linewidth,Q.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let it=i.properties.get(b);it.light=Q}return b}function I(U,N,Q,M,b){if(U.visible===!1)return;if(U.layers.test(N.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&b===Ti)&&(!U.frustumCulled||n.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,U.matrixWorld);let at=t.update(U),B=U.material;if(Array.isArray(B)){let q=at.groups;for(let et=0,ot=q.length;et<ot;et++){let rt=q[et],st=B[rt.materialIndex];if(st&&st.visible){let dt=v(U,st,M,b);U.onBeforeShadow(i,U,N,Q,at,dt,rt),i.renderBufferDirect(Q,null,at,dt,U,rt),U.onAfterShadow(i,U,N,Q,at,dt,rt)}}}else if(B.visible){let q=v(U,B,M,b);U.onBeforeShadow(i,U,N,Q,at,q,null),i.renderBufferDirect(Q,null,at,q,U,null),U.onAfterShadow(i,U,N,Q,at,q,null)}}let it=U.children;for(let at=0,B=it.length;at<B;at++)I(it[at],N,Q,M,b)}function z(U){U.target.removeEventListener("dispose",z);for(let Q in l){let M=l[Q],b=U.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function Ax(i,t,e){let n=e.isWebGL2;function s(){let O=!1,Tt=new sn,wt=null,qt=new sn(0,0,0,0);return{setMask:function(Xt){wt!==Xt&&!O&&(i.colorMask(Xt,Xt,Xt,Xt),wt=Xt)},setLocked:function(Xt){O=Xt},setClear:function(Xt,be,Se,Le,cn){cn===!0&&(Xt*=Le,be*=Le,Se*=Le),Tt.set(Xt,be,Se,Le),qt.equals(Tt)===!1&&(i.clearColor(Xt,be,Se,Le),qt.copy(Tt))},reset:function(){O=!1,wt=null,qt.set(-1,0,0,0)}}}function r(){let O=!1,Tt=null,wt=null,qt=null;return{setTest:function(Xt){Xt?ne(i.DEPTH_TEST):Qt(i.DEPTH_TEST)},setMask:function(Xt){Tt!==Xt&&!O&&(i.depthMask(Xt),Tt=Xt)},setFunc:function(Xt){if(wt!==Xt){switch(Xt){case nf:i.depthFunc(i.NEVER);break;case sf:i.depthFunc(i.ALWAYS);break;case rf:i.depthFunc(i.LESS);break;case io:i.depthFunc(i.LEQUAL);break;case af:i.depthFunc(i.EQUAL);break;case of:i.depthFunc(i.GEQUAL);break;case cf:i.depthFunc(i.GREATER);break;case lf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Xt}},setLocked:function(Xt){O=Xt},setClear:function(Xt){qt!==Xt&&(i.clearDepth(Xt),qt=Xt)},reset:function(){O=!1,Tt=null,wt=null,qt=null}}}function o(){let O=!1,Tt=null,wt=null,qt=null,Xt=null,be=null,Se=null,Le=null,cn=null;return{setTest:function(De){O||(De?ne(i.STENCIL_TEST):Qt(i.STENCIL_TEST))},setMask:function(De){Tt!==De&&!O&&(i.stencilMask(De),Tt=De)},setFunc:function(De,tn,Mn){(wt!==De||qt!==tn||Xt!==Mn)&&(i.stencilFunc(De,tn,Mn),wt=De,qt=tn,Xt=Mn)},setOp:function(De,tn,Mn){(be!==De||Se!==tn||Le!==Mn)&&(i.stencilOp(De,tn,Mn),be=De,Se=tn,Le=Mn)},setLocked:function(De){O=De},setClear:function(De){cn!==De&&(i.clearStencil(De),cn=De)},reset:function(){O=!1,Tt=null,wt=null,qt=null,Xt=null,be=null,Se=null,Le=null,cn=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,d=new WeakMap,f={},g={},x=new WeakMap,_=[],p=null,u=!1,S=null,v=null,I=null,z=null,U=null,N=null,Q=null,M=new we(0,0,0),b=0,P=!1,it=null,at=null,B=null,q=null,et=null,ot=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),rt=!1,st=0,dt=i.getParameter(i.VERSION);dt.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(dt)[1]),rt=st>=1):dt.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(dt)[1]),rt=st>=2);let vt=null,Lt={},j=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),At=new sn().fromArray(j),Gt=new sn().fromArray(ct);function Bt(O,Tt,wt,qt){let Xt=new Uint8Array(4),be=i.createTexture();i.bindTexture(O,be),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<wt;Se++)n&&(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)?i.texImage3D(Tt,0,i.RGBA,1,1,qt,0,i.RGBA,i.UNSIGNED_BYTE,Xt):i.texImage2D(Tt+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Xt);return be}let he={};he[i.TEXTURE_2D]=Bt(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=Bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(he[i.TEXTURE_2D_ARRAY]=Bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=Bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),ne(i.DEPTH_TEST),c.setFunc(io),Ht(!1),T(ph),ne(i.CULL_FACE),kt(Xi);function ne(O){f[O]!==!0&&(i.enable(O),f[O]=!0)}function Qt(O){f[O]!==!1&&(i.disable(O),f[O]=!1)}function xe(O,Tt){return g[O]!==Tt?(i.bindFramebuffer(O,Tt),g[O]=Tt,n&&(O===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=Tt),O===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=Tt)),!0):!1}function W(O,Tt){let wt=_,qt=!1;if(O)if(wt=x.get(Tt),wt===void 0&&(wt=[],x.set(Tt,wt)),O.isWebGLMultipleRenderTargets){let Xt=O.texture;if(wt.length!==Xt.length||wt[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Se=Xt.length;be<Se;be++)wt[be]=i.COLOR_ATTACHMENT0+be;wt.length=Xt.length,qt=!0}}else wt[0]!==i.COLOR_ATTACHMENT0&&(wt[0]=i.COLOR_ATTACHMENT0,qt=!0);else wt[0]!==i.BACK&&(wt[0]=i.BACK,qt=!0);qt&&(e.isWebGL2?i.drawBuffers(wt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(wt))}function Ne(O){return p!==O?(i.useProgram(O),p=O,!0):!1}let Zt={[xs]:i.FUNC_ADD,[Hd]:i.FUNC_SUBTRACT,[Gd]:i.FUNC_REVERSE_SUBTRACT};if(n)Zt[xh]=i.MIN,Zt[vh]=i.MAX;else{let O=t.get("EXT_blend_minmax");O!==null&&(Zt[xh]=O.MIN_EXT,Zt[vh]=O.MAX_EXT)}let ce={[Wd]:i.ZERO,[Er]:i.ONE,[qd]:i.SRC_COLOR,[Xc]:i.SRC_ALPHA,[Qd]:i.SRC_ALPHA_SATURATE,[Jd]:i.DST_COLOR,[Yd]:i.DST_ALPHA,[Xd]:i.ONE_MINUS_SRC_COLOR,[Ki]:i.ONE_MINUS_SRC_ALPHA,[Kd]:i.ONE_MINUS_DST_COLOR,[Zd]:i.ONE_MINUS_DST_ALPHA,[$d]:i.CONSTANT_COLOR,[jd]:i.ONE_MINUS_CONSTANT_COLOR,[tf]:i.CONSTANT_ALPHA,[ef]:i.ONE_MINUS_CONSTANT_ALPHA};function kt(O,Tt,wt,qt,Xt,be,Se,Le,cn,De){if(O===Xi){u===!0&&(Qt(i.BLEND),u=!1);return}if(u===!1&&(ne(i.BLEND),u=!0),O!==Tr){if(O!==S||De!==P){if((v!==xs||U!==xs)&&(i.blendEquation(i.FUNC_ADD),v=xs,U=xs),De)switch(O){case pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xr:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}I=null,z=null,N=null,Q=null,M.set(0,0,0),b=0,S=O,P=De}return}Xt=Xt||Tt,be=be||wt,Se=Se||qt,(Tt!==v||Xt!==U)&&(i.blendEquationSeparate(Zt[Tt],Zt[Xt]),v=Tt,U=Xt),(wt!==I||qt!==z||be!==N||Se!==Q)&&(i.blendFuncSeparate(ce[wt],ce[qt],ce[be],ce[Se]),I=wt,z=qt,N=be,Q=Se),(Le.equals(M)===!1||cn!==b)&&(i.blendColor(Le.r,Le.g,Le.b,cn),M.copy(Le),b=cn),S=O,P=!1}function Ue(O,Tt){O.side===Ke?Qt(i.CULL_FACE):ne(i.CULL_FACE);let wt=O.side===yn;Tt&&(wt=!wt),Ht(wt),O.blending===pr&&O.transparent===!1?kt(Xi):kt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),c.setFunc(O.depthFunc),c.setTest(O.depthTest),c.setMask(O.depthWrite),a.setMask(O.colorWrite);let qt=O.stencilWrite;l.setTest(qt),qt&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Y(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):Qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(O){it!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),it=O)}function T(O){O!==Bd?(ne(i.CULL_FACE),O!==at&&(O===ph?i.cullFace(i.BACK):O===kd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Qt(i.CULL_FACE),at=O}function y(O){O!==B&&(rt&&i.lineWidth(O),B=O)}function Y(O,Tt,wt){O?(ne(i.POLYGON_OFFSET_FILL),(q!==Tt||et!==wt)&&(i.polygonOffset(Tt,wt),q=Tt,et=wt)):Qt(i.POLYGON_OFFSET_FILL)}function mt(O){O?ne(i.SCISSOR_TEST):Qt(i.SCISSOR_TEST)}function ht(O){O===void 0&&(O=i.TEXTURE0+ot-1),vt!==O&&(i.activeTexture(O),vt=O)}function pt(O,Tt,wt){wt===void 0&&(vt===null?wt=i.TEXTURE0+ot-1:wt=vt);let qt=Lt[wt];qt===void 0&&(qt={type:void 0,texture:void 0},Lt[wt]=qt),(qt.type!==O||qt.texture!==Tt)&&(vt!==wt&&(i.activeTexture(wt),vt=wt),i.bindTexture(O,Tt||he[O]),qt.type=O,qt.texture=Tt)}function Vt(){let O=Lt[vt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ft(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Jt(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function de(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ie(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Wt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ot(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(O){At.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),At.copy(O))}function Ee(O){Gt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Gt.copy(O))}function Xe(O,Tt){let wt=d.get(Tt);wt===void 0&&(wt=new WeakMap,d.set(Tt,wt));let qt=wt.get(O);qt===void 0&&(qt=i.getUniformBlockIndex(Tt,O.name),wt.set(O,qt))}function fe(O,Tt){let qt=d.get(Tt).get(O);h.get(Tt)!==qt&&(i.uniformBlockBinding(Tt,qt,O.__bindingPointIndex),h.set(Tt,qt))}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},vt=null,Lt={},g={},x=new WeakMap,_=[],p=null,u=!1,S=null,v=null,I=null,z=null,U=null,N=null,Q=null,M=new we(0,0,0),b=0,P=!1,it=null,at=null,B=null,q=null,et=null,At.set(0,0,i.canvas.width,i.canvas.height),Gt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:ne,disable:Qt,bindFramebuffer:xe,drawBuffers:W,useProgram:Ne,setBlending:kt,setMaterial:Ue,setFlipSided:Ht,setCullFace:T,setLineWidth:y,setPolygonOffset:Y,setScissorTest:mt,activeTexture:ht,bindTexture:pt,unbindTexture:Vt,compressedTexImage2D:Ct,compressedTexImage3D:Ft,texImage2D:Wt,texImage3D:Ot,updateUBOMapping:Xe,uniformBlockBinding:fe,texStorage2D:de,texStorage3D:ie,texSubImage2D:Jt,texSubImage3D:ue,compressedTexSubImage2D:ut,compressedTexSubImage3D:Re,scissor:se,viewport:Ee,reset:bt}}function Cx(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,y){return g?new OffscreenCanvas(T,y):ho("canvas")}function _(T,y,Y,mt){let ht=1;if((T.width>mt||T.height>mt)&&(ht=mt/Math.max(T.width,T.height)),ht<1||y===!0)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap){let pt=y?jc:Math.floor,Vt=pt(ht*T.width),Ct=pt(ht*T.height);d===void 0&&(d=x(Vt,Ct));let Ft=Y?x(Vt,Ct):d;return Ft.width=Vt,Ft.height=Ct,Ft.getContext("2d").drawImage(T,0,0,Vt,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Vt+"x"+Ct+")."),Ft}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function p(T){return Kh(T.width)&&Kh(T.height)}function u(T){return a?!1:T.wrapS!==jn||T.wrapT!==jn||T.minFilter!==mn&&T.minFilter!==fn}function S(T,y){return T.generateMipmaps&&y&&T.minFilter!==mn&&T.minFilter!==fn}function v(T){i.generateMipmap(T)}function I(T,y,Y,mt,ht=!1){if(a===!1)return y;if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let pt=y;if(y===i.RED&&(Y===i.FLOAT&&(pt=i.R32F),Y===i.HALF_FLOAT&&(pt=i.R16F),Y===i.UNSIGNED_BYTE&&(pt=i.R8)),y===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(pt=i.R8UI),Y===i.UNSIGNED_SHORT&&(pt=i.R16UI),Y===i.UNSIGNED_INT&&(pt=i.R32UI),Y===i.BYTE&&(pt=i.R8I),Y===i.SHORT&&(pt=i.R16I),Y===i.INT&&(pt=i.R32I)),y===i.RG&&(Y===i.FLOAT&&(pt=i.RG32F),Y===i.HALF_FLOAT&&(pt=i.RG16F),Y===i.UNSIGNED_BYTE&&(pt=i.RG8)),y===i.RGBA){let Vt=ht?ao:ze.getTransfer(mt);Y===i.FLOAT&&(pt=i.RGBA32F),Y===i.HALF_FLOAT&&(pt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(pt=Vt===qe?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function z(T,y,Y){return S(T,Y)===!0||T.isFramebufferTexture&&T.minFilter!==mn&&T.minFilter!==fn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function U(T){return T===mn||T===_h||T===fc?i.NEAREST:i.LINEAR}function N(T){let y=T.target;y.removeEventListener("dispose",N),M(y),y.isVideoTexture&&h.delete(y)}function Q(T){let y=T.target;y.removeEventListener("dispose",Q),P(y)}function M(T){let y=n.get(T);if(y.__webglInit===void 0)return;let Y=T.source,mt=f.get(Y);if(mt){let ht=mt[y.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&b(T),Object.keys(mt).length===0&&f.delete(Y)}n.remove(T)}function b(T){let y=n.get(T);i.deleteTexture(y.__webglTexture);let Y=T.source,mt=f.get(Y);delete mt[y.__cacheKey],o.memory.textures--}function P(T){let y=T.texture,Y=n.get(T),mt=n.get(y);if(mt.__webglTexture!==void 0&&(i.deleteTexture(mt.__webglTexture),o.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(Y.__webglFramebuffer[ht]))for(let pt=0;pt<Y.__webglFramebuffer[ht].length;pt++)i.deleteFramebuffer(Y.__webglFramebuffer[ht][pt]);else i.deleteFramebuffer(Y.__webglFramebuffer[ht]);Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer[ht])}else{if(Array.isArray(Y.__webglFramebuffer))for(let ht=0;ht<Y.__webglFramebuffer.length;ht++)i.deleteFramebuffer(Y.__webglFramebuffer[ht]);else i.deleteFramebuffer(Y.__webglFramebuffer);if(Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer)for(let ht=0;ht<Y.__webglColorRenderbuffer.length;ht++)Y.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(Y.__webglColorRenderbuffer[ht]);Y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Y.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let ht=0,pt=y.length;ht<pt;ht++){let Vt=n.get(y[ht]);Vt.__webglTexture&&(i.deleteTexture(Vt.__webglTexture),o.memory.textures--),n.remove(y[ht])}n.remove(y),n.remove(T)}let it=0;function at(){it=0}function B(){let T=it;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),it+=1,T}function q(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function et(T,y){let Y=n.get(T);if(T.isVideoTexture&&Ue(T),T.isRenderTargetTexture===!1&&T.version>0&&Y.__version!==T.version){let mt=T.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{At(Y,T,y);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+y)}function ot(T,y){let Y=n.get(T);if(T.version>0&&Y.__version!==T.version){At(Y,T,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+y)}function rt(T,y){let Y=n.get(T);if(T.version>0&&Y.__version!==T.version){At(Y,T,y);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+y)}function st(T,y){let Y=n.get(T);if(T.version>0&&Y.__version!==T.version){Gt(Y,T,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+y)}let dt={[Yr]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[Jc]:i.MIRRORED_REPEAT},vt={[mn]:i.NEAREST,[_h]:i.NEAREST_MIPMAP_NEAREST,[fc]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[vf]:i.LINEAR_MIPMAP_NEAREST,[Zr]:i.LINEAR_MIPMAP_LINEAR},Lt={[Pf]:i.NEVER,[Ff]:i.ALWAYS,[If]:i.LESS,[ed]:i.LEQUAL,[Lf]:i.EQUAL,[Df]:i.GEQUAL,[Nf]:i.GREATER,[Uf]:i.NOTEQUAL};function j(T,y,Y){if(Y?(i.texParameteri(T,i.TEXTURE_WRAP_S,dt[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,dt[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,dt[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,vt[y.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,vt[y.minFilter])):(i.texParameteri(T,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(T,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(y.wrapS!==jn||y.wrapT!==jn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(T,i.TEXTURE_MAG_FILTER,U(y.magFilter)),i.texParameteri(T,i.TEXTURE_MIN_FILTER,U(y.minFilter)),y.minFilter!==mn&&y.minFilter!==fn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Lt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let mt=t.get("EXT_texture_filter_anisotropic");if(y.magFilter===mn||y.minFilter!==fc&&y.minFilter!==Zr||y.type===qi&&t.has("OES_texture_float_linear")===!1||a===!1&&y.type===Ri&&t.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||n.get(y).__currentAnisotropy)&&(i.texParameterf(T,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy)}}function ct(T,y){let Y=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",N));let mt=y.source,ht=f.get(mt);ht===void 0&&(ht={},f.set(mt,ht));let pt=q(y);if(pt!==T.__cacheKey){ht[pt]===void 0&&(ht[pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ht[pt].usedTimes++;let Vt=ht[T.__cacheKey];Vt!==void 0&&(ht[T.__cacheKey].usedTimes--,Vt.usedTimes===0&&b(y)),T.__cacheKey=pt,T.__webglTexture=ht[pt].texture}return Y}function At(T,y,Y){let mt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(mt=i.TEXTURE_3D);let ht=ct(T,y),pt=y.source;e.bindTexture(mt,T.__webglTexture,i.TEXTURE0+Y);let Vt=n.get(pt);if(pt.version!==Vt.__version||ht===!0){e.activeTexture(i.TEXTURE0+Y);let Ct=ze.getPrimaries(ze.workingColorSpace),Ft=y.colorSpace===Gn?null:ze.getPrimaries(y.colorSpace),Jt=y.colorSpace===Gn||Ct===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let ue=u(y)&&p(y.image)===!1,ut=_(y.image,ue,!1,s.maxTextureSize);ut=Ht(y,ut);let Re=p(ut)||a,de=r.convert(y.format,y.colorSpace),ie=r.convert(y.type),Wt=I(y.internalFormat,de,ie,y.colorSpace,y.isVideoTexture);j(mt,y,Re);let Ot,se=y.mipmaps,Ee=a&&y.isVideoTexture!==!0&&Wt!==ju,Xe=Vt.__version===void 0||ht===!0,fe=z(y,ut,Re);if(y.isDepthTexture)Wt=i.DEPTH_COMPONENT,a?y.type===qi?Wt=i.DEPTH_COMPONENT32F:y.type===Wi?Wt=i.DEPTH_COMPONENT24:y.type===ys?Wt=i.DEPTH24_STENCIL8:Wt=i.DEPTH_COMPONENT16:y.type===qi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===Ms&&Wt===i.DEPTH_COMPONENT&&y.type!==Il&&y.type!==Wi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=Wi,ie=r.convert(y.type)),y.format===yr&&Wt===i.DEPTH_COMPONENT&&(Wt=i.DEPTH_STENCIL,y.type!==ys&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=ys,ie=r.convert(y.type))),Xe&&(Ee?e.texStorage2D(i.TEXTURE_2D,1,Wt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,Wt,ut.width,ut.height,0,de,ie,null));else if(y.isDataTexture)if(se.length>0&&Re){Ee&&Xe&&e.texStorage2D(i.TEXTURE_2D,fe,Wt,se[0].width,se[0].height);for(let bt=0,O=se.length;bt<O;bt++)Ot=se[bt],Ee?e.texSubImage2D(i.TEXTURE_2D,bt,0,0,Ot.width,Ot.height,de,ie,Ot.data):e.texImage2D(i.TEXTURE_2D,bt,Wt,Ot.width,Ot.height,0,de,ie,Ot.data);y.generateMipmaps=!1}else Ee?(Xe&&e.texStorage2D(i.TEXTURE_2D,fe,Wt,ut.width,ut.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut.width,ut.height,de,ie,ut.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,ut.width,ut.height,0,de,ie,ut.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ee&&Xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Wt,se[0].width,se[0].height,ut.depth);for(let bt=0,O=se.length;bt<O;bt++)Ot=se[bt],y.format!==ti?de!==null?Ee?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,Ot.width,Ot.height,ut.depth,de,Ot.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,Wt,Ot.width,Ot.height,ut.depth,0,Ot.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,Ot.width,Ot.height,ut.depth,de,ie,Ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,Wt,Ot.width,Ot.height,ut.depth,0,de,ie,Ot.data)}else{Ee&&Xe&&e.texStorage2D(i.TEXTURE_2D,fe,Wt,se[0].width,se[0].height);for(let bt=0,O=se.length;bt<O;bt++)Ot=se[bt],y.format!==ti?de!==null?Ee?e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,Ot.width,Ot.height,de,Ot.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,Wt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?e.texSubImage2D(i.TEXTURE_2D,bt,0,0,Ot.width,Ot.height,de,ie,Ot.data):e.texImage2D(i.TEXTURE_2D,bt,Wt,Ot.width,Ot.height,0,de,ie,Ot.data)}else if(y.isDataArrayTexture)Ee?(Xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Wt,ut.width,ut.height,ut.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,de,ie,ut.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,ut.width,ut.height,ut.depth,0,de,ie,ut.data);else if(y.isData3DTexture)Ee?(Xe&&e.texStorage3D(i.TEXTURE_3D,fe,Wt,ut.width,ut.height,ut.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,de,ie,ut.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,ut.width,ut.height,ut.depth,0,de,ie,ut.data);else if(y.isFramebufferTexture){if(Xe)if(Ee)e.texStorage2D(i.TEXTURE_2D,fe,Wt,ut.width,ut.height);else{let bt=ut.width,O=ut.height;for(let Tt=0;Tt<fe;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,Wt,bt,O,0,de,ie,null),bt>>=1,O>>=1}}else if(se.length>0&&Re){Ee&&Xe&&e.texStorage2D(i.TEXTURE_2D,fe,Wt,se[0].width,se[0].height);for(let bt=0,O=se.length;bt<O;bt++)Ot=se[bt],Ee?e.texSubImage2D(i.TEXTURE_2D,bt,0,0,de,ie,Ot):e.texImage2D(i.TEXTURE_2D,bt,Wt,de,ie,Ot);y.generateMipmaps=!1}else Ee?(Xe&&e.texStorage2D(i.TEXTURE_2D,fe,Wt,ut.width,ut.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,de,ie,ut)):e.texImage2D(i.TEXTURE_2D,0,Wt,de,ie,ut);S(y,Re)&&v(mt),Vt.__version=pt.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Gt(T,y,Y){if(y.image.length!==6)return;let mt=ct(T,y),ht=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+Y);let pt=n.get(ht);if(ht.version!==pt.__version||mt===!0){e.activeTexture(i.TEXTURE0+Y);let Vt=ze.getPrimaries(ze.workingColorSpace),Ct=y.colorSpace===Gn?null:ze.getPrimaries(y.colorSpace),Ft=y.colorSpace===Gn||Vt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let Jt=y.isCompressedTexture||y.image[0].isCompressedTexture,ue=y.image[0]&&y.image[0].isDataTexture,ut=[];for(let bt=0;bt<6;bt++)!Jt&&!ue?ut[bt]=_(y.image[bt],!1,!0,s.maxCubemapSize):ut[bt]=ue?y.image[bt].image:y.image[bt],ut[bt]=Ht(y,ut[bt]);let Re=ut[0],de=p(Re)||a,ie=r.convert(y.format,y.colorSpace),Wt=r.convert(y.type),Ot=I(y.internalFormat,ie,Wt,y.colorSpace),se=a&&y.isVideoTexture!==!0,Ee=pt.__version===void 0||mt===!0,Xe=z(y,Re,de);j(i.TEXTURE_CUBE_MAP,y,de);let fe;if(Jt){se&&Ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Ot,Re.width,Re.height);for(let bt=0;bt<6;bt++){fe=ut[bt].mipmaps;for(let O=0;O<fe.length;O++){let Tt=fe[O];y.format!==ti?ie!==null?se?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,O,0,0,Tt.width,Tt.height,ie,Tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,O,Ot,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,O,0,0,Tt.width,Tt.height,ie,Wt,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,O,Ot,Tt.width,Tt.height,0,ie,Wt,Tt.data)}}}else{fe=y.mipmaps,se&&Ee&&(fe.length>0&&Xe++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Ot,ut[0].width,ut[0].height));for(let bt=0;bt<6;bt++)if(ue){se?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,ut[bt].width,ut[bt].height,ie,Wt,ut[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Ot,ut[bt].width,ut[bt].height,0,ie,Wt,ut[bt].data);for(let O=0;O<fe.length;O++){let wt=fe[O].image[bt].image;se?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,O+1,0,0,wt.width,wt.height,ie,Wt,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,O+1,Ot,wt.width,wt.height,0,ie,Wt,wt.data)}}else{se?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,ie,Wt,ut[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Ot,ie,Wt,ut[bt]);for(let O=0;O<fe.length;O++){let Tt=fe[O];se?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,O+1,0,0,ie,Wt,Tt.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,O+1,Ot,ie,Wt,Tt.image[bt])}}}S(y,de)&&v(i.TEXTURE_CUBE_MAP),pt.__version=ht.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Bt(T,y,Y,mt,ht,pt){let Vt=r.convert(Y.format,Y.colorSpace),Ct=r.convert(Y.type),Ft=I(Y.internalFormat,Vt,Ct,Y.colorSpace);if(!n.get(y).__hasExternalTextures){let ue=Math.max(1,y.width>>pt),ut=Math.max(1,y.height>>pt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,pt,Ft,ue,ut,y.depth,0,Vt,Ct,null):e.texImage2D(ht,pt,Ft,ue,ut,0,Vt,Ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),kt(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ht,n.get(Y).__webglTexture,0,ce(y)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,ht,n.get(Y).__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function he(T,y,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer&&!y.stencilBuffer){let mt=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Y||kt(y)){let ht=y.depthTexture;ht&&ht.isDepthTexture&&(ht.type===qi?mt=i.DEPTH_COMPONENT32F:ht.type===Wi&&(mt=i.DEPTH_COMPONENT24));let pt=ce(y);kt(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,mt,y.width,y.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,mt,y.width,y.height)}else i.renderbufferStorage(i.RENDERBUFFER,mt,y.width,y.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,T)}else if(y.depthBuffer&&y.stencilBuffer){let mt=ce(y);Y&&kt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,i.DEPTH24_STENCIL8,y.width,y.height):kt(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,i.DEPTH24_STENCIL8,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,T)}else{let mt=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let ht=0;ht<mt.length;ht++){let pt=mt[ht],Vt=r.convert(pt.format,pt.colorSpace),Ct=r.convert(pt.type),Ft=I(pt.internalFormat,Vt,Ct,pt.colorSpace),Jt=ce(y);Y&&kt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Ft,y.width,y.height):kt(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,Ft,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ft,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),et(y.depthTexture,0);let mt=n.get(y.depthTexture).__webglTexture,ht=ce(y);if(y.depthTexture.format===Ms)kt(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(y.depthTexture.format===yr)kt(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function Qt(T){let y=n.get(T),Y=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");ne(y.__webglFramebuffer,T)}else if(Y){y.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[mt]),y.__webglDepthbuffer[mt]=i.createRenderbuffer(),he(y.__webglDepthbuffer[mt],T,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=i.createRenderbuffer(),he(y.__webglDepthbuffer,T,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(T,y,Y){let mt=n.get(T);y!==void 0&&Bt(mt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Qt(T)}function W(T){let y=T.texture,Y=n.get(T),mt=n.get(y);T.addEventListener("dispose",Q),T.isWebGLMultipleRenderTargets!==!0&&(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=y.version,o.memory.textures++);let ht=T.isWebGLCubeRenderTarget===!0,pt=T.isWebGLMultipleRenderTargets===!0,Vt=p(T)||a;if(ht){Y.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(a&&y.mipmaps&&y.mipmaps.length>0){Y.__webglFramebuffer[Ct]=[];for(let Ft=0;Ft<y.mipmaps.length;Ft++)Y.__webglFramebuffer[Ct][Ft]=i.createFramebuffer()}else Y.__webglFramebuffer[Ct]=i.createFramebuffer()}else{if(a&&y.mipmaps&&y.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Ct=0;Ct<y.mipmaps.length;Ct++)Y.__webglFramebuffer[Ct]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(pt)if(s.drawBuffers){let Ct=T.texture;for(let Ft=0,Jt=Ct.length;Ft<Jt;Ft++){let ue=n.get(Ct[Ft]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&T.samples>0&&kt(T)===!1){let Ct=pt?y:[y];Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Ft=0;Ft<Ct.length;Ft++){let Jt=Ct[Ft];Y.__webglColorRenderbuffer[Ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Ft]);let ue=r.convert(Jt.format,Jt.colorSpace),ut=r.convert(Jt.type),Re=I(Jt.internalFormat,ue,ut,Jt.colorSpace,T.isXRRenderTarget===!0),de=ce(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Re,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),he(Y.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),j(i.TEXTURE_CUBE_MAP,y,Vt);for(let Ct=0;Ct<6;Ct++)if(a&&y.mipmaps&&y.mipmaps.length>0)for(let Ft=0;Ft<y.mipmaps.length;Ft++)Bt(Y.__webglFramebuffer[Ct][Ft],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ft);else Bt(Y.__webglFramebuffer[Ct],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);S(y,Vt)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(pt){let Ct=T.texture;for(let Ft=0,Jt=Ct.length;Ft<Jt;Ft++){let ue=Ct[Ft],ut=n.get(ue);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture),j(i.TEXTURE_2D,ue,Vt),Bt(Y.__webglFramebuffer,T,ue,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,0),S(ue,Vt)&&v(i.TEXTURE_2D)}e.unbindTexture()}else{let Ct=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(a?Ct=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Ct,mt.__webglTexture),j(Ct,y,Vt),a&&y.mipmaps&&y.mipmaps.length>0)for(let Ft=0;Ft<y.mipmaps.length;Ft++)Bt(Y.__webglFramebuffer[Ft],T,y,i.COLOR_ATTACHMENT0,Ct,Ft);else Bt(Y.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,Ct,0);S(y,Vt)&&v(Ct),e.unbindTexture()}T.depthBuffer&&Qt(T)}function Ne(T){let y=p(T)||a,Y=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let mt=0,ht=Y.length;mt<ht;mt++){let pt=Y[mt];if(S(pt,y)){let Vt=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ct=n.get(pt).__webglTexture;e.bindTexture(Vt,Ct),v(Vt),e.unbindTexture()}}}function Zt(T){if(a&&T.samples>0&&kt(T)===!1){let y=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],Y=T.width,mt=T.height,ht=i.COLOR_BUFFER_BIT,pt=[],Vt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(T),Ft=T.isWebGLMultipleRenderTargets===!0;if(Ft)for(let Jt=0;Jt<y.length;Jt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Jt=0;Jt<y.length;Jt++){pt.push(i.COLOR_ATTACHMENT0+Jt),T.depthBuffer&&pt.push(Vt);let ue=Ct.__ignoreDepthValues!==void 0?Ct.__ignoreDepthValues:!1;if(ue===!1&&(T.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),Ft&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Jt]),ue===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Vt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Vt])),Ft){let ut=n.get(y[Jt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,Y,mt,0,0,Y,mt,ht,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ft)for(let Jt=0;Jt<y.length;Jt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Jt]);let ue=n.get(y[Jt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.TEXTURE_2D,ue,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}}function ce(T){return Math.min(s.maxSamples,T.samples)}function kt(T){let y=n.get(T);return a&&T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ue(T){let y=o.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function Ht(T,y){let Y=T.colorSpace,mt=T.format,ht=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===Qc||Y!==ei&&Y!==Gn&&(ze.getTransfer(Y)===qe?a===!1?t.has("EXT_sRGB")===!0&&mt===ti?(T.format=Qc,T.minFilter=fn,T.generateMipmaps=!1):y=uo.sRGBToLinear(y):(mt!==ti||ht!==Zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),y}this.allocateTextureUnit=B,this.resetTextureUnits=at,this.setTexture2D=et,this.setTexture2DArray=ot,this.setTexture3D=rt,this.setTextureCube=st,this.rebindTextures=xe,this.setupRenderTarget=W,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=kt}function Rx(i,t,e){let n=e.isWebGL2;function s(r,o=Gn){let a,c=ze.getTransfer(o);if(r===Zi)return i.UNSIGNED_BYTE;if(r===Zu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Ju)return i.UNSIGNED_SHORT_5_5_5_1;if(r===_f)return i.BYTE;if(r===yf)return i.SHORT;if(r===Il)return i.UNSIGNED_SHORT;if(r===Yu)return i.INT;if(r===Wi)return i.UNSIGNED_INT;if(r===qi)return i.FLOAT;if(r===Ri)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Mf)return i.ALPHA;if(r===ti)return i.RGBA;if(r===bf)return i.LUMINANCE;if(r===Sf)return i.LUMINANCE_ALPHA;if(r===Ms)return i.DEPTH_COMPONENT;if(r===yr)return i.DEPTH_STENCIL;if(r===Qc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===na)return i.RED;if(r===Ku)return i.RED_INTEGER;if(r===wf)return i.RG;if(r===Qu)return i.RG_INTEGER;if(r===$u)return i.RGBA_INTEGER;if(r===pc||r===mc||r===gc||r===xc)if(c===qe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===pc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===mc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===gc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===xc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===pc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===mc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===gc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===xc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===yh||r===Mh||r===bh||r===Sh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===yh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Mh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===bh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Sh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ju)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===wh||r===Th)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===wh)return c===qe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Th)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Eh||r===Ah||r===Ch||r===Rh||r===Ph||r===Ih||r===Lh||r===Nh||r===Uh||r===Dh||r===Fh||r===Oh||r===zh||r===Bh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Eh)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ah)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ch)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Rh)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ph)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ih)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Lh)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Nh)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Uh)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Dh)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Fh)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Oh)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===zh)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Bh)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===vc||r===kh||r===Vh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===vc)return c===qe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===kh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Vh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Tf||r===Hh||r===Gh||r===Wh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===vc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Hh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Gh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Wh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ys?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var dl=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},_n=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Px={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),u=this._getHandJoint(l,_);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),g=.02,x=.005;l.inputState.pinching&&f>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Px)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},fl=class extends Qi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,g=null,x=null,_=e.getContextAttributes(),p=null,u=null,S=[],v=[],I=new ee,z=null,U=new En;U.layers.enable(1),U.viewport=new sn;let N=new En;N.layers.enable(2),N.viewport=new sn;let Q=[U,N],M=new dl;M.layers.enable(1),M.layers.enable(2);let b=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ct=S[j];return ct===void 0&&(ct=new Xr,S[j]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(j){let ct=S[j];return ct===void 0&&(ct=new Xr,S[j]=ct),ct.getGripSpace()},this.getHand=function(j){let ct=S[j];return ct===void 0&&(ct=new Xr,S[j]=ct),ct.getHandSpace()};function it(j){let ct=v.indexOf(j.inputSource);if(ct===-1)return;let At=S[ct];At!==void 0&&(At.update(j.inputSource,j.frame,l||o),At.dispatchEvent({type:j.type,data:j.inputSource}))}function at(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",at),s.removeEventListener("inputsourceschange",B);for(let j=0;j<S.length;j++){let ct=v[j];ct!==null&&(v[j]=null,S[j].disconnect(ct))}b=null,P=null,t.setRenderTarget(p),g=null,f=null,d=null,s=null,u=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(z),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",at),s.addEventListener("inputsourceschange",B),_.xrCompatible!==!0&&await e.makeXRCompatible(),z=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ct={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),u=new ni(g.framebufferWidth,g.framebufferHeight,{format:ti,type:Zi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let ct=null,At=null,Gt=null;_.depth&&(Gt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=_.stencil?yr:Ms,At=_.stencil?ys:Wi);let Bt={colorFormat:e.RGBA8,depthFormat:Gt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),u=new ni(f.textureWidth,f.textureHeight,{format:ti,type:Zi,depthTexture:new bo(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let he=t.properties.get(u);he.__ignoreDepthValues=f.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function B(j){for(let ct=0;ct<j.removed.length;ct++){let At=j.removed[ct],Gt=v.indexOf(At);Gt>=0&&(v[Gt]=null,S[Gt].disconnect(At))}for(let ct=0;ct<j.added.length;ct++){let At=j.added[ct],Gt=v.indexOf(At);if(Gt===-1){for(let he=0;he<S.length;he++)if(he>=v.length){v.push(At),Gt=he;break}else if(v[he]===null){v[he]=At,Gt=he;break}if(Gt===-1)break}let Bt=S[Gt];Bt&&Bt.connect(At)}}let q=new k,et=new k;function ot(j,ct,At){q.setFromMatrixPosition(ct.matrixWorld),et.setFromMatrixPosition(At.matrixWorld);let Gt=q.distanceTo(et),Bt=ct.projectionMatrix.elements,he=At.projectionMatrix.elements,ne=Bt[14]/(Bt[10]-1),Qt=Bt[14]/(Bt[10]+1),xe=(Bt[9]+1)/Bt[5],W=(Bt[9]-1)/Bt[5],Ne=(Bt[8]-1)/Bt[0],Zt=(he[8]+1)/he[0],ce=ne*Ne,kt=ne*Zt,Ue=Gt/(-Ne+Zt),Ht=Ue*-Ne;ct.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ht),j.translateZ(Ue),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert();let T=ne+Ue,y=Qt+Ue,Y=ce-Ht,mt=kt+(Gt-Ht),ht=xe*Qt/y*T,pt=W*Qt/y*T;j.projectionMatrix.makePerspective(Y,mt,ht,pt,T,y),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}function rt(j,ct){ct===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ct.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;M.near=N.near=U.near=j.near,M.far=N.far=U.far=j.far,(b!==M.near||P!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),b=M.near,P=M.far);let ct=j.parent,At=M.cameras;rt(M,ct);for(let Gt=0;Gt<At.length;Gt++)rt(At[Gt],ct);At.length===2?ot(M,U,N):M.projectionMatrix.copy(U.projectionMatrix),st(j,M,ct)};function st(j,ct,At){At===null?j.matrix.copy(ct.matrixWorld):(j.matrix.copy(At.matrixWorld),j.matrix.invert(),j.matrix.multiply(ct.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ct.projectionMatrix),j.projectionMatrixInverse.copy(ct.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=$c*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&g===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=j)};let dt=null;function vt(j,ct){if(h=ct.getViewerPose(l||o),x=ct,h!==null){let At=h.views;g!==null&&(t.setRenderTargetFramebuffer(u,g.framebuffer),t.setRenderTarget(u));let Gt=!1;At.length!==M.cameras.length&&(M.cameras.length=0,Gt=!0);for(let Bt=0;Bt<At.length;Bt++){let he=At[Bt],ne=null;if(g!==null)ne=g.getViewport(he);else{let xe=d.getViewSubImage(f,he);ne=xe.viewport,Bt===0&&(t.setRenderTargetTextures(u,xe.colorTexture,f.ignoreDepthValues?void 0:xe.depthStencilTexture),t.setRenderTarget(u))}let Qt=Q[Bt];Qt===void 0&&(Qt=new En,Qt.layers.enable(Bt),Qt.viewport=new sn,Q[Bt]=Qt),Qt.matrix.fromArray(he.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(he.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(ne.x,ne.y,ne.width,ne.height),Bt===0&&(M.matrix.copy(Qt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Gt===!0&&M.cameras.push(Qt)}}for(let At=0;At<S.length;At++){let Gt=v[At],Bt=S[At];Gt!==null&&Bt!==void 0&&Bt.update(Gt,ct,l||o)}dt&&dt(j,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),x=null}let Lt=new ad;Lt.setAnimationLoop(vt),this.setAnimationLoop=function(j){dt=j},this.dispose=function(){}}};function Ix(i,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,rd(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,S,v,I){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),d(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),f(p,u),u.isMeshPhysicalMaterial&&g(p,u,I)):u.isMeshMatcapMaterial?(r(p,u),x(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),_(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?c(p,u,S,v):u.isSpriteMaterial?l(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===yn&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===yn&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let S=t.get(u).envMap;if(S&&(p.envMap.value=S,p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap){p.lightMap.value=u.lightMap;let v=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=u.lightMapIntensity*v,e(u.lightMap,p.lightMapTransform)}u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function c(p,u,S,v){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*S,p.scale.value=v*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function l(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),t.get(u).envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function g(p,u,S){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===yn&&p.clearcoatNormalScale.value.negate())),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,u){u.matcap&&(p.matcap.value=u.matcap)}function _(p,u){let S=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Lx(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(S,v){let I=v.program;n.uniformBlockBinding(S,I)}function l(S,v){let I=s[S.id];I===void 0&&(x(S),I=h(S),s[S.id]=I,S.addEventListener("dispose",p));let z=v.program;n.updateUBOMapping(S,z);let U=t.render.frame;r[S.id]!==U&&(f(S),r[S.id]=U)}function h(S){let v=d();S.__bindingPointIndex=v;let I=i.createBuffer(),z=S.__size,U=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,z,U),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,I),I}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let v=s[S.id],I=S.uniforms,z=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let U=0,N=I.length;U<N;U++){let Q=Array.isArray(I[U])?I[U]:[I[U]];for(let M=0,b=Q.length;M<b;M++){let P=Q[M];if(g(P,U,M,z)===!0){let it=P.__offset,at=Array.isArray(P.value)?P.value:[P.value],B=0;for(let q=0;q<at.length;q++){let et=at[q],ot=_(et);typeof et=="number"||typeof et=="boolean"?(P.__data[0]=et,i.bufferSubData(i.UNIFORM_BUFFER,it+B,P.__data)):et.isMatrix3?(P.__data[0]=et.elements[0],P.__data[1]=et.elements[1],P.__data[2]=et.elements[2],P.__data[3]=0,P.__data[4]=et.elements[3],P.__data[5]=et.elements[4],P.__data[6]=et.elements[5],P.__data[7]=0,P.__data[8]=et.elements[6],P.__data[9]=et.elements[7],P.__data[10]=et.elements[8],P.__data[11]=0):(et.toArray(P.__data,B),B+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,it,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(S,v,I,z){let U=S.value,N=v+"_"+I;if(z[N]===void 0)return typeof U=="number"||typeof U=="boolean"?z[N]=U:z[N]=U.clone(),!0;{let Q=z[N];if(typeof U=="number"||typeof U=="boolean"){if(Q!==U)return z[N]=U,!0}else if(Q.equals(U)===!1)return Q.copy(U),!0}return!1}function x(S){let v=S.uniforms,I=0,z=16;for(let N=0,Q=v.length;N<Q;N++){let M=Array.isArray(v[N])?v[N]:[v[N]];for(let b=0,P=M.length;b<P;b++){let it=M[b],at=Array.isArray(it.value)?it.value:[it.value];for(let B=0,q=at.length;B<q;B++){let et=at[B],ot=_(et),rt=I%z;rt!==0&&z-rt<ot.boundary&&(I+=z-rt),it.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=I,I+=ot.storage}}}let U=I%z;return U>0&&(I+=z-U),S.__size=I,S.__cache={},this}function _(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function p(S){let v=S.target;v.removeEventListener("dispose",p);let I=o.indexOf(v.__bindingPointIndex);o.splice(I,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function u(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var Qr=class{constructor(t={}){let{canvas:e=zf(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let g=new Uint32Array(4),x=new Int32Array(4),_=null,p=null,u=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gn,this._useLegacyLights=!1,this.toneMapping=Yi,this.toneMappingExposure=1;let v=this,I=!1,z=0,U=0,N=null,Q=-1,M=null,b=new sn,P=new sn,it=null,at=new we(0),B=0,q=e.width,et=e.height,ot=1,rt=null,st=null,dt=new sn(0,0,q,et),vt=new sn(0,0,q,et),Lt=!1,j=new yo,ct=!1,At=!1,Gt=null,Bt=new rn,he=new ee,ne=new k,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function xe(){return N===null?ot:1}let W=n;function Ne(w,V){for(let Z=0;Z<w.length;Z++){let G=w[Z],H=e.getContext(G,V);if(H!==null)return H}return null}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",O,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),W===null){let V=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&V.shift(),W=Ne(V,w),W===null)throw Ne(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&W instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),W.getShaderPrecisionFormat===void 0&&(W.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Zt,ce,kt,Ue,Ht,T,y,Y,mt,ht,pt,Vt,Ct,Ft,Jt,ue,ut,Re,de,ie,Wt,Ot,se,Ee;function Xe(){Zt=new Q0(W),ce=new q0(W,Zt,t),Zt.init(ce),Ot=new Rx(W,Zt,ce),kt=new Ax(W,Zt,ce),Ue=new tg(W),Ht=new mx,T=new Cx(W,Zt,kt,Ht,ce,Ot,Ue),y=new Y0(v),Y=new K0(v),mt=new cp(W,ce),se=new G0(W,Zt,mt,ce),ht=new $0(W,mt,Ue,se),pt=new sg(W,ht,mt,Ue),de=new ig(W,ce,T),ue=new X0(Ht),Vt=new px(v,y,Y,Zt,ce,se,ue),Ct=new Ix(v,Ht),Ft=new xx,Jt=new Sx(Zt,ce),Re=new H0(v,y,Y,kt,pt,f,c),ut=new Ex(v,pt,ce),Ee=new Lx(W,Ue,ce,kt),ie=new W0(W,Zt,Ue,ce),Wt=new j0(W,Zt,Ue,ce),Ue.programs=Vt.programs,v.capabilities=ce,v.extensions=Zt,v.properties=Ht,v.renderLists=Ft,v.shadowMap=ut,v.state=kt,v.info=Ue}Xe();let fe=new fl(v,W);this.xr=fe,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let w=Zt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Zt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(w){w!==void 0&&(ot=w,this.setSize(q,et,!1))},this.getSize=function(w){return w.set(q,et)},this.setSize=function(w,V,Z=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,et=V,e.width=Math.floor(w*ot),e.height=Math.floor(V*ot),Z===!0&&(e.style.width=w+"px",e.style.height=V+"px"),this.setViewport(0,0,w,V)},this.getDrawingBufferSize=function(w){return w.set(q*ot,et*ot).floor()},this.setDrawingBufferSize=function(w,V,Z){q=w,et=V,ot=Z,e.width=Math.floor(w*Z),e.height=Math.floor(V*Z),this.setViewport(0,0,w,V)},this.getCurrentViewport=function(w){return w.copy(b)},this.getViewport=function(w){return w.copy(dt)},this.setViewport=function(w,V,Z,G){w.isVector4?dt.set(w.x,w.y,w.z,w.w):dt.set(w,V,Z,G),kt.viewport(b.copy(dt).multiplyScalar(ot).floor())},this.getScissor=function(w){return w.copy(vt)},this.setScissor=function(w,V,Z,G){w.isVector4?vt.set(w.x,w.y,w.z,w.w):vt.set(w,V,Z,G),kt.scissor(P.copy(vt).multiplyScalar(ot).floor())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(w){kt.setScissorTest(Lt=w)},this.setOpaqueSort=function(w){rt=w},this.setTransparentSort=function(w){st=w},this.getClearColor=function(w){return w.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(w=!0,V=!0,Z=!0){let G=0;if(w){let H=!1;if(N!==null){let Rt=N.texture.format;H=Rt===$u||Rt===Qu||Rt===Ku}if(H){let Rt=N.texture.type,Nt=Rt===Zi||Rt===Wi||Rt===Il||Rt===ys||Rt===Zu||Rt===Ju,Kt=Re.getClearColor(),$t=Re.getClearAlpha(),re=Kt.r,le=Kt.g,jt=Kt.b;Nt?(g[0]=re,g[1]=le,g[2]=jt,g[3]=$t,W.clearBufferuiv(W.COLOR,0,g)):(x[0]=re,x[1]=le,x[2]=jt,x[3]=$t,W.clearBufferiv(W.COLOR,0,x))}else G|=W.COLOR_BUFFER_BIT}V&&(G|=W.DEPTH_BUFFER_BIT),Z&&(G|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",O,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Ft.dispose(),Jt.dispose(),Ht.dispose(),y.dispose(),Y.dispose(),pt.dispose(),se.dispose(),Ee.dispose(),Vt.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",cn),fe.removeEventListener("sessionend",De),Gt&&(Gt.dispose(),Gt=null),tn.stop()};function bt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=Ue.autoReset,V=ut.enabled,Z=ut.autoUpdate,G=ut.needsUpdate,H=ut.type;Xe(),Ue.autoReset=w,ut.enabled=V,ut.autoUpdate=Z,ut.needsUpdate=G,ut.type=H}function Tt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function wt(w){let V=w.target;V.removeEventListener("dispose",wt),qt(V)}function qt(w){Xt(w),Ht.remove(w)}function Xt(w){let V=Ht.get(w).programs;V!==void 0&&(V.forEach(function(Z){Vt.releaseProgram(Z)}),w.isShaderMaterial&&Vt.releaseShaderCache(w))}this.renderBufferDirect=function(w,V,Z,G,H,Rt){V===null&&(V=Qt);let Nt=H.isMesh&&H.matrixWorld.determinant()<0,Kt=Ui(w,V,Z,G,H);kt.setMaterial(G,Nt);let $t=Z.index,re=1;if(G.wireframe===!0){if($t=ht.getWireframeAttribute(Z),$t===void 0)return;re=2}let le=Z.drawRange,jt=Z.attributes.position,Je=le.start*re,Be=(le.start+le.count)*re;Rt!==null&&(Je=Math.max(Je,Rt.start*re),Be=Math.min(Be,(Rt.start+Rt.count)*re)),$t!==null?(Je=Math.max(Je,0),Be=Math.min(Be,$t.count)):jt!=null&&(Je=Math.max(Je,0),Be=Math.min(Be,jt.count));let Pe=Be-Je;if(Pe<0||Pe===1/0)return;se.setup(H,G,Kt,Z,$t);let Un,He=ie;if($t!==null&&(Un=mt.get($t),He=Wt,He.setIndex(Un)),H.isMesh)G.wireframe===!0?(kt.setLineWidth(G.wireframeLinewidth*xe()),He.setMode(W.LINES)):He.setMode(W.TRIANGLES);else if(H.isLine){let ae=G.linewidth;ae===void 0&&(ae=1),kt.setLineWidth(ae*xe()),H.isLineSegments?He.setMode(W.LINES):H.isLineLoop?He.setMode(W.LINE_LOOP):He.setMode(W.LINE_STRIP)}else H.isPoints?He.setMode(W.POINTS):H.isSprite&&He.setMode(W.TRIANGLES);if(H.isBatchedMesh)He.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else if(H.isInstancedMesh)He.renderInstances(Je,Pe,H.count);else if(Z.isInstancedBufferGeometry){let ae=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Cr=Math.min(Z.instanceCount,ae);He.renderInstances(Je,Pe,Cr)}else He.render(Je,Pe)};function be(w,V,Z){w.transparent===!0&&w.side===Ke&&w.forceSinglePass===!1?(w.side=yn,w.needsUpdate=!0,Ns(w,V,Z),w.side=hi,w.needsUpdate=!0,Ns(w,V,Z),w.side=Ke):Ns(w,V,Z)}this.compile=function(w,V,Z=null){Z===null&&(Z=w),p=Jt.get(Z),p.init(),S.push(p),Z.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),w!==Z&&w.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights(v._useLegacyLights);let G=new Set;return w.traverse(function(H){let Rt=H.material;if(Rt)if(Array.isArray(Rt))for(let Nt=0;Nt<Rt.length;Nt++){let Kt=Rt[Nt];be(Kt,Z,H),G.add(Kt)}else be(Rt,Z,H),G.add(Rt)}),S.pop(),p=null,G},this.compileAsync=function(w,V,Z=null){let G=this.compile(w,V,Z);return new Promise(H=>{function Rt(){if(G.forEach(function(Nt){Ht.get(Nt).currentProgram.isReady()&&G.delete(Nt)}),G.size===0){H(w);return}setTimeout(Rt,10)}Zt.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Se=null;function Le(w){Se&&Se(w)}function cn(){tn.stop()}function De(){tn.start()}let tn=new ad;tn.setAnimationLoop(Le),typeof self!="undefined"&&tn.setContext(self),this.setAnimationLoop=function(w){Se=w,fe.setAnimationLoop(w),w===null?tn.stop():tn.start()},fe.addEventListener("sessionstart",cn),fe.addEventListener("sessionend",De),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(V),V=fe.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,V,N),p=Jt.get(w,S.length),p.init(),S.push(p),Bt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),j.setFromProjectionMatrix(Bt),At=this.localClippingEnabled,ct=ue.init(this.clippingPlanes,At),_=Ft.get(w,u.length),_.init(),u.push(_),Mn(w,V,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(rt,st),this.info.render.frame++,ct===!0&&ue.beginShadows();let Z=p.state.shadowsArray;if(ut.render(Z,w,V),ct===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset(),Re.render(_,w),p.setupLights(v._useLegacyLights),V.isArrayCamera){let G=V.cameras;for(let H=0,Rt=G.length;H<Rt;H++){let Nt=G[H];Ni(_,w,Nt,Nt.viewport)}}else Ni(_,w,V);N!==null&&(T.updateMultisampleRenderTarget(N),T.updateRenderTargetMipmap(N)),w.isScene===!0&&w.onAfterRender(v,w,V),se.resetDefaultState(),Q=-1,M=null,S.pop(),S.length>0?p=S[S.length-1]:p=null,u.pop(),u.length>0?_=u[u.length-1]:_=null};function Mn(w,V,Z,G){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||j.intersectsSprite(w)){G&&ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Bt);let Nt=pt.update(w),Kt=w.material;Kt.visible&&_.push(w,Nt,Kt,Z,ne.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||j.intersectsObject(w))){let Nt=pt.update(w),Kt=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ne.copy(w.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),ne.copy(Nt.boundingSphere.center)),ne.applyMatrix4(w.matrixWorld).applyMatrix4(Bt)),Array.isArray(Kt)){let $t=Nt.groups;for(let re=0,le=$t.length;re<le;re++){let jt=$t[re],Je=Kt[jt.materialIndex];Je&&Je.visible&&_.push(w,Nt,Je,Z,ne.z,jt)}}else Kt.visible&&_.push(w,Nt,Kt,Z,ne.z,null)}}let Rt=w.children;for(let Nt=0,Kt=Rt.length;Nt<Kt;Nt++)Mn(Rt[Nt],V,Z,G)}function Ni(w,V,Z,G){let H=w.opaque,Rt=w.transmissive,Nt=w.transparent;p.setupLightsView(Z),ct===!0&&ue.setGlobalState(v.clippingPlanes,Z),Rt.length>0&&ia(H,Rt,V,Z),G&&kt.viewport(b.copy(G)),H.length>0&&Wn(H,V,Z),Rt.length>0&&Wn(Rt,V,Z),Nt.length>0&&Wn(Nt,V,Z),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function ia(w,V,Z,G){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;let Rt=ce.isWebGL2;Gt===null&&(Gt=new ni(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")?Ri:Zi,minFilter:Zr,samples:Rt?4:0})),v.getDrawingBufferSize(he),Rt?Gt.setSize(he.x,he.y):Gt.setSize(jc(he.x),jc(he.y));let Nt=v.getRenderTarget();v.setRenderTarget(Gt),v.getClearColor(at),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear();let Kt=v.toneMapping;v.toneMapping=Yi,Wn(w,Z,G),T.updateMultisampleRenderTarget(Gt),T.updateRenderTargetMipmap(Gt);let $t=!1;for(let re=0,le=V.length;re<le;re++){let jt=V[re],Je=jt.object,Be=jt.geometry,Pe=jt.material,Un=jt.group;if(Pe.side===Ke&&Je.layers.test(G.layers)){let He=Pe.side;Pe.side=yn,Pe.needsUpdate=!0,Ls(Je,Z,G,Be,Pe,Un),Pe.side=He,Pe.needsUpdate=!0,$t=!0}}$t===!0&&(T.updateMultisampleRenderTarget(Gt),T.updateRenderTargetMipmap(Gt)),v.setRenderTarget(Nt),v.setClearColor(at,B),v.toneMapping=Kt}function Wn(w,V,Z){let G=V.isScene===!0?V.overrideMaterial:null;for(let H=0,Rt=w.length;H<Rt;H++){let Nt=w[H],Kt=Nt.object,$t=Nt.geometry,re=G===null?Nt.material:G,le=Nt.group;Kt.layers.test(Z.layers)&&Ls(Kt,V,Z,$t,re,le)}}function Ls(w,V,Z,G,H,Rt){w.onBeforeRender(v,V,Z,G,H,Rt),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(v,V,Z,G,w,Rt),H.transparent===!0&&H.side===Ke&&H.forceSinglePass===!1?(H.side=yn,H.needsUpdate=!0,v.renderBufferDirect(Z,V,G,H,w,Rt),H.side=hi,H.needsUpdate=!0,v.renderBufferDirect(Z,V,G,H,w,Rt),H.side=Ke):v.renderBufferDirect(Z,V,G,H,w,Rt),w.onAfterRender(v,V,Z,G,H,Rt)}function Ns(w,V,Z){V.isScene!==!0&&(V=Qt);let G=Ht.get(w),H=p.state.lights,Rt=p.state.shadowsArray,Nt=H.state.version,Kt=Vt.getParameters(w,H.state,Rt,V,Z),$t=Vt.getProgramCacheKey(Kt),re=G.programs;G.environment=w.isMeshStandardMaterial?V.environment:null,G.fog=V.fog,G.envMap=(w.isMeshStandardMaterial?Y:y).get(w.envMap||G.environment),re===void 0&&(w.addEventListener("dispose",wt),re=new Map,G.programs=re);let le=re.get($t);if(le!==void 0){if(G.currentProgram===le&&G.lightsStateVersion===Nt)return es(w,Kt),le}else Kt.uniforms=Vt.getUniforms(w),w.onBuild(Z,Kt,v),w.onBeforeCompile(Kt,v),le=Vt.acquireProgram(Kt,$t),re.set($t,le),G.uniforms=Kt.uniforms;let jt=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(jt.clippingPlanes=ue.uniform),es(w,Kt),G.needsLights=ui(w),G.lightsStateVersion=Nt,G.needsLights&&(jt.ambientLightColor.value=H.state.ambient,jt.lightProbe.value=H.state.probe,jt.directionalLights.value=H.state.directional,jt.directionalLightShadows.value=H.state.directionalShadow,jt.spotLights.value=H.state.spot,jt.spotLightShadows.value=H.state.spotShadow,jt.rectAreaLights.value=H.state.rectArea,jt.ltc_1.value=H.state.rectAreaLTC1,jt.ltc_2.value=H.state.rectAreaLTC2,jt.pointLights.value=H.state.point,jt.pointLightShadows.value=H.state.pointShadow,jt.hemisphereLights.value=H.state.hemi,jt.directionalShadowMap.value=H.state.directionalShadowMap,jt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,jt.spotShadowMap.value=H.state.spotShadowMap,jt.spotLightMatrix.value=H.state.spotLightMatrix,jt.spotLightMap.value=H.state.spotLightMap,jt.pointShadowMap.value=H.state.pointShadowMap,jt.pointShadowMatrix.value=H.state.pointShadowMatrix),G.currentProgram=le,G.uniformsList=null,le}function ts(w){if(w.uniformsList===null){let V=w.currentProgram.getUniforms();w.uniformsList=gr.seqWithValue(V.seq,w.uniforms)}return w.uniformsList}function es(w,V){let Z=Ht.get(w);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function Ui(w,V,Z,G,H){V.isScene!==!0&&(V=Qt),T.resetTextureUnits();let Rt=V.fog,Nt=G.isMeshStandardMaterial?V.environment:null,Kt=N===null?v.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ei,$t=(G.isMeshStandardMaterial?Y:y).get(G.envMap||Nt),re=G.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,le=!!Z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),jt=!!Z.morphAttributes.position,Je=!!Z.morphAttributes.normal,Be=!!Z.morphAttributes.color,Pe=Yi;G.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Pe=v.toneMapping);let Un=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,He=Un!==void 0?Un.length:0,ae=Ht.get(G),Cr=p.state.lights;if(ct===!0&&(At===!0||w!==M)){let pn=w===M&&G.id===Q;ue.setState(G,w,pn)}let Ye=!1;G.version===ae.__version?(ae.needsLights&&ae.lightsStateVersion!==Cr.state.version||ae.outputColorSpace!==Kt||H.isBatchedMesh&&ae.batching===!1||!H.isBatchedMesh&&ae.batching===!0||H.isInstancedMesh&&ae.instancing===!1||!H.isInstancedMesh&&ae.instancing===!0||H.isSkinnedMesh&&ae.skinning===!1||!H.isSkinnedMesh&&ae.skinning===!0||H.isInstancedMesh&&ae.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ae.instancingColor===!1&&H.instanceColor!==null||ae.envMap!==$t||G.fog===!0&&ae.fog!==Rt||ae.numClippingPlanes!==void 0&&(ae.numClippingPlanes!==ue.numPlanes||ae.numIntersection!==ue.numIntersection)||ae.vertexAlphas!==re||ae.vertexTangents!==le||ae.morphTargets!==jt||ae.morphNormals!==Je||ae.morphColors!==Be||ae.toneMapping!==Pe||ce.isWebGL2===!0&&ae.morphTargetsCount!==He)&&(Ye=!0):(Ye=!0,ae.__version=G.version);let di=ae.currentProgram;Ye===!0&&(di=Ns(G,V,H));let ra=!1,Bn=!1,Us=!1,Qe=di.getUniforms(),fi=ae.uniforms;if(kt.useProgram(di.program)&&(ra=!0,Bn=!0,Us=!0),G.id!==Q&&(Q=G.id,Bn=!0),ra||M!==w){Qe.setValue(W,"projectionMatrix",w.projectionMatrix),Qe.setValue(W,"viewMatrix",w.matrixWorldInverse);let pn=Qe.map.cameraPosition;pn!==void 0&&pn.setValue(W,ne.setFromMatrixPosition(w.matrixWorld)),ce.logarithmicDepthBuffer&&Qe.setValue(W,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Qe.setValue(W,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Bn=!0,Us=!0)}if(H.isSkinnedMesh){Qe.setOptional(W,H,"bindMatrix"),Qe.setOptional(W,H,"bindMatrixInverse");let pn=H.skeleton;pn&&(ce.floatVertexTextures?(pn.boneTexture===null&&pn.computeBoneTexture(),Qe.setValue(W,"boneTexture",pn.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}H.isBatchedMesh&&(Qe.setOptional(W,H,"batchingTexture"),Qe.setValue(W,"batchingTexture",H._matricesTexture,T));let Rr=Z.morphAttributes;if((Rr.position!==void 0||Rr.normal!==void 0||Rr.color!==void 0&&ce.isWebGL2===!0)&&de.update(H,Z,di),(Bn||ae.receiveShadow!==H.receiveShadow)&&(ae.receiveShadow=H.receiveShadow,Qe.setValue(W,"receiveShadow",H.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(fi.envMap.value=$t,fi.flipEnvMap.value=$t.isCubeTexture&&$t.isRenderTargetTexture===!1?-1:1),Bn&&(Qe.setValue(W,"toneMappingExposure",v.toneMappingExposure),ae.needsLights&&sa(fi,Us),Rt&&G.fog===!0&&Ct.refreshFogUniforms(fi,Rt),Ct.refreshMaterialUniforms(fi,G,ot,et,Gt),gr.upload(W,ts(ae),fi,T)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(gr.upload(W,ts(ae),fi,T),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Qe.setValue(W,"center",H.center),Qe.setValue(W,"modelViewMatrix",H.modelViewMatrix),Qe.setValue(W,"normalMatrix",H.normalMatrix),Qe.setValue(W,"modelMatrix",H.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let pn=G.uniformsGroups;for(let ns=0,Ds=pn.length;ns<Ds;ns++)if(ce.isWebGL2){let aa=pn[ns];Ee.update(aa,di),Ee.bind(aa,di)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return di}function sa(w,V){w.ambientLightColor.needsUpdate=V,w.lightProbe.needsUpdate=V,w.directionalLights.needsUpdate=V,w.directionalLightShadows.needsUpdate=V,w.pointLights.needsUpdate=V,w.pointLightShadows.needsUpdate=V,w.spotLights.needsUpdate=V,w.spotLightShadows.needsUpdate=V,w.rectAreaLights.needsUpdate=V,w.hemisphereLights.needsUpdate=V}function ui(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(w,V,Z){Ht.get(w.texture).__webglTexture=V,Ht.get(w.depthTexture).__webglTexture=Z;let G=Ht.get(w);G.__hasExternalTextures=!0,G.__hasExternalTextures&&(G.__autoAllocateDepthBuffer=Z===void 0,G.__autoAllocateDepthBuffer||Zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,V){let Z=Ht.get(w);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(w,V=0,Z=0){N=w,z=V,U=Z;let G=!0,H=null,Rt=!1,Nt=!1;if(w){let $t=Ht.get(w);$t.__useDefaultFramebuffer!==void 0?(kt.bindFramebuffer(W.FRAMEBUFFER,null),G=!1):$t.__webglFramebuffer===void 0?T.setupRenderTarget(w):$t.__hasExternalTextures&&T.rebindTextures(w,Ht.get(w.texture).__webglTexture,Ht.get(w.depthTexture).__webglTexture);let re=w.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Nt=!0);let le=Ht.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(le[V])?H=le[V][Z]:H=le[V],Rt=!0):ce.isWebGL2&&w.samples>0&&T.useMultisampledRTT(w)===!1?H=Ht.get(w).__webglMultisampledFramebuffer:Array.isArray(le)?H=le[Z]:H=le,b.copy(w.viewport),P.copy(w.scissor),it=w.scissorTest}else b.copy(dt).multiplyScalar(ot).floor(),P.copy(vt).multiplyScalar(ot).floor(),it=Lt;if(kt.bindFramebuffer(W.FRAMEBUFFER,H)&&ce.drawBuffers&&G&&kt.drawBuffers(w,H),kt.viewport(b),kt.scissor(P),kt.setScissorTest(it),Rt){let $t=Ht.get(w.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+V,$t.__webglTexture,Z)}else if(Nt){let $t=Ht.get(w.texture),re=V||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,$t.__webglTexture,Z||0,re)}Q=-1},this.readRenderTargetPixels=function(w,V,Z,G,H,Rt,Nt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=Ht.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(Kt=Kt[Nt]),Kt){kt.bindFramebuffer(W.FRAMEBUFFER,Kt);try{let $t=w.texture,re=$t.format,le=$t.type;if(re!==ti&&Ot.convert(re)!==W.getParameter(W.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let jt=le===Ri&&(Zt.has("EXT_color_buffer_half_float")||ce.isWebGL2&&Zt.has("EXT_color_buffer_float"));if(le!==Zi&&Ot.convert(le)!==W.getParameter(W.IMPLEMENTATION_COLOR_READ_TYPE)&&!(le===qi&&(ce.isWebGL2||Zt.has("OES_texture_float")||Zt.has("WEBGL_color_buffer_float")))&&!jt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=w.width-G&&Z>=0&&Z<=w.height-H&&W.readPixels(V,Z,G,H,Ot.convert(re),Ot.convert(le),Rt)}finally{let $t=N!==null?Ht.get(N).__webglFramebuffer:null;kt.bindFramebuffer(W.FRAMEBUFFER,$t)}}},this.copyFramebufferToTexture=function(w,V,Z=0){let G=Math.pow(2,-Z),H=Math.floor(V.image.width*G),Rt=Math.floor(V.image.height*G);T.setTexture2D(V,0),W.copyTexSubImage2D(W.TEXTURE_2D,Z,0,0,w.x,w.y,H,Rt),kt.unbindTexture()},this.copyTextureToTexture=function(w,V,Z,G=0){let H=V.image.width,Rt=V.image.height,Nt=Ot.convert(Z.format),Kt=Ot.convert(Z.type);T.setTexture2D(Z,0),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Z.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,Z.unpackAlignment),V.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,G,w.x,w.y,H,Rt,Nt,Kt,V.image.data):V.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,G,w.x,w.y,V.mipmaps[0].width,V.mipmaps[0].height,Nt,V.mipmaps[0].data):W.texSubImage2D(W.TEXTURE_2D,G,w.x,w.y,Nt,Kt,V.image),G===0&&Z.generateMipmaps&&W.generateMipmap(W.TEXTURE_2D),kt.unbindTexture()},this.copyTextureToTexture3D=function(w,V,Z,G,H=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Rt=w.max.x-w.min.x+1,Nt=w.max.y-w.min.y+1,Kt=w.max.z-w.min.z+1,$t=Ot.convert(G.format),re=Ot.convert(G.type),le;if(G.isData3DTexture)T.setTexture3D(G,0),le=W.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)T.setTexture2DArray(G,0),le=W.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,G.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,G.unpackAlignment);let jt=W.getParameter(W.UNPACK_ROW_LENGTH),Je=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Be=W.getParameter(W.UNPACK_SKIP_PIXELS),Pe=W.getParameter(W.UNPACK_SKIP_ROWS),Un=W.getParameter(W.UNPACK_SKIP_IMAGES),He=Z.isCompressedTexture?Z.mipmaps[H]:Z.image;W.pixelStorei(W.UNPACK_ROW_LENGTH,He.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,He.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,w.min.x),W.pixelStorei(W.UNPACK_SKIP_ROWS,w.min.y),W.pixelStorei(W.UNPACK_SKIP_IMAGES,w.min.z),Z.isDataTexture||Z.isData3DTexture?W.texSubImage3D(le,H,V.x,V.y,V.z,Rt,Nt,Kt,$t,re,He.data):Z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),W.compressedTexSubImage3D(le,H,V.x,V.y,V.z,Rt,Nt,Kt,$t,He.data)):W.texSubImage3D(le,H,V.x,V.y,V.z,Rt,Nt,Kt,$t,re,He),W.pixelStorei(W.UNPACK_ROW_LENGTH,jt),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Je),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Be),W.pixelStorei(W.UNPACK_SKIP_ROWS,Pe),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Un),H===0&&G.generateMipmaps&&W.generateMipmap(le),kt.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),kt.unbindTexture()},this.resetState=function(){z=0,U=0,N=null,kt.reset(),se.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Ll?"display-p3":"srgb",e.unpackColorSpace=ze.workingColorSpace===Io?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===gn?bs:td}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===bs?gn:ei}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},pl=class extends Qr{};pl.prototype.isWebGL1Renderer=!0;var As=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},ml=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Kc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new k,So=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ei(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ei(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ei(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ei(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array),r=Ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Sr=class extends Pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},cr,Hr=new k,lr=new k,hr=new k,ur=new ee,Gr=new ee,dd=new rn,Ka=new k,Wr=new k,Qa=new k,Uu=new ee,Wc=new ee,Du=new ee,$r=class extends Nn{constructor(t=new Sr){if(super(),this.isSprite=!0,this.type="Sprite",cr===void 0){cr=new Te;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ml(e,5);cr.setIndex([0,1,2,0,2,3]),cr.setAttribute("position",new So(n,3,0,!1)),cr.setAttribute("uv",new So(n,2,3,!1))}this.geometry=cr,this.material=t,this.center=new ee(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),lr.setFromMatrixScale(this.matrixWorld),dd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&lr.multiplyScalar(-hr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;$a(Ka.set(-.5,-.5,0),hr,o,lr,s,r),$a(Wr.set(.5,-.5,0),hr,o,lr,s,r),$a(Qa.set(.5,.5,0),hr,o,lr,s,r),Uu.set(0,0),Wc.set(1,0),Du.set(1,1);let a=t.ray.intersectTriangle(Ka,Wr,Qa,!1,Hr);if(a===null&&($a(Wr.set(-.5,.5,0),hr,o,lr,s,r),Wc.set(0,1),a=t.ray.intersectTriangle(Ka,Qa,Wr,!1,Hr),a===null))return;let c=t.ray.origin.distanceTo(Hr);c<t.near||c>t.far||e.push({distance:c,point:Hr.clone(),uv:_s.getInterpolation(Hr,Ka,Wr,Qa,Uu,Wc,Du,new ee),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function $a(i,t,e,n,s,r){ur.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Gr.x=r*ur.x-s*ur.y,Gr.y=s*ur.x+r*ur.y):Gr.copy(ur),i.copy(t),i.x+=Gr.x,i.y+=Gr.y,i.applyMatrix4(dd)}var jr=class extends zn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=mn,h=mn,d,f){super(null,o,a,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ta=class extends Pi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fu=new k,Ou=new k,zu=new rn,qc=new Mr,ja=new ws,gl=class extends Nn{constructor(t=new Te,e=new ta){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Fu.fromBufferAttribute(e,s-1),Ou.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Fu.distanceTo(Ou);t.setAttribute("lineDistance",new me(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(s),ja.radius+=r,t.ray.intersectsSphere(ja)===!1)return;zu.copy(s).invert(),qc.copy(t.ray).applyMatrix4(zu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new k,h=new k,d=new k,f=new k,g=this.isLineSegments?2:1,x=n.index,p=n.attributes.position;if(x!==null){let u=Math.max(0,o.start),S=Math.min(x.count,o.start+o.count);for(let v=u,I=S-1;v<I;v+=g){let z=x.getX(v),U=x.getX(v+1);if(l.fromBufferAttribute(p,z),h.fromBufferAttribute(p,U),qc.distanceSqToSegment(l,h,f,d)>c)continue;f.applyMatrix4(this.matrixWorld);let Q=t.ray.origin.distanceTo(f);Q<t.near||Q>t.far||e.push({distance:Q,point:d.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let u=Math.max(0,o.start),S=Math.min(p.count,o.start+o.count);for(let v=u,I=S-1;v<I;v+=g){if(l.fromBufferAttribute(p,v),h.fromBufferAttribute(p,v+1),qc.distanceSqToSegment(l,h,f,d)>c)continue;f.applyMatrix4(this.matrixWorld);let U=t.ray.origin.distanceTo(f);U<t.near||U>t.far||e.push({distance:U,point:d.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Bu=new k,ku=new k,wo=class extends gl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Bu.fromBufferAttribute(e,s),ku.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Bu.distanceTo(ku);t.setAttribute("lineDistance",new me(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xl=class extends Pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vu=new rn,vl=new Mr,to=new ws,eo=new k,Cs=class extends Nn{constructor(t=new Te,e=new xl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(s),to.radius+=r,t.ray.intersectsSphere(to)===!1)return;Vu.copy(s).invert(),vl.copy(t.ray).applyMatrix4(Vu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let x=f,_=g;x<_;x++){let p=l.getX(x);eo.fromBufferAttribute(d,p),Hu(eo,p,c,s,t,e,this)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,_=g;x<_;x++)eo.fromBufferAttribute(d,x),Hu(eo,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hu(i,t,e,n,s,r,o){let a=vl.distanceSqToPoint(i);if(a<e){let c=new k;vl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var Ii=class extends zn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var To=class i extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new k,h=new ee;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let g=n+d/e*s;l.x=t*Math.cos(g),l.y=t*Math.sin(g),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Rs=class i extends Te{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],g=[],x=0,_=[],p=n/2,u=0;S(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new me(d,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(g,2));function S(){let I=new k,z=new k,U=0,N=(e-t)/n;for(let Q=0;Q<=r;Q++){let M=[],b=Q/r,P=b*(e-t)+t;for(let it=0;it<=s;it++){let at=it/s,B=at*c+a,q=Math.sin(B),et=Math.cos(B);z.x=P*q,z.y=-b*n+p,z.z=P*et,d.push(z.x,z.y,z.z),I.set(q,N,et).normalize(),f.push(I.x,I.y,I.z),g.push(at,1-b),M.push(x++)}_.push(M)}for(let Q=0;Q<s;Q++)for(let M=0;M<r;M++){let b=_[M][Q],P=_[M+1][Q],it=_[M+1][Q+1],at=_[M][Q+1];h.push(b,P,at),h.push(P,it,at),U+=6}l.addGroup(u,U,0),u+=U}function v(I){let z=x,U=new ee,N=new k,Q=0,M=I===!0?t:e,b=I===!0?1:-1;for(let it=1;it<=s;it++)d.push(0,p*b,0),f.push(0,b,0),g.push(.5,.5),x++;let P=x;for(let it=0;it<=s;it++){let B=it/s*c+a,q=Math.cos(B),et=Math.sin(B);N.x=M*et,N.y=p*b,N.z=M*q,d.push(N.x,N.y,N.z),f.push(0,b,0),U.x=q*.5+.5,U.y=et*.5*b+.5,g.push(U.x,U.y),x++}for(let it=0;it<s;it++){let at=z+it,B=P+it;I===!0?h.push(B,B+1,at):h.push(B+1,B,at),Q+=3}l.addGroup(u,Q,I===!0?1:2),u+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var _l=class i extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let v=new k,I=new k,z=new k;for(let U=0;U<e.length;U+=3)g(e[U+0],v),g(e[U+1],I),g(e[U+2],z),c(v,I,z,S)}function c(S,v,I,z){let U=z+1,N=[];for(let Q=0;Q<=U;Q++){N[Q]=[];let M=S.clone().lerp(I,Q/U),b=v.clone().lerp(I,Q/U),P=U-Q;for(let it=0;it<=P;it++)it===0&&Q===U?N[Q][it]=M:N[Q][it]=M.clone().lerp(b,it/P)}for(let Q=0;Q<U;Q++)for(let M=0;M<2*(U-Q)-1;M++){let b=Math.floor(M/2);M%2===0?(f(N[Q][b+1]),f(N[Q+1][b]),f(N[Q][b])):(f(N[Q][b+1]),f(N[Q+1][b+1]),f(N[Q+1][b]))}}function l(S){let v=new k;for(let I=0;I<r.length;I+=3)v.x=r[I+0],v.y=r[I+1],v.z=r[I+2],v.normalize().multiplyScalar(S),r[I+0]=v.x,r[I+1]=v.y,r[I+2]=v.z}function h(){let S=new k;for(let v=0;v<r.length;v+=3){S.x=r[v+0],S.y=r[v+1],S.z=r[v+2];let I=p(S)/2/Math.PI+.5,z=u(S)/Math.PI+.5;o.push(I,1-z)}x(),d()}function d(){for(let S=0;S<o.length;S+=6){let v=o[S+0],I=o[S+2],z=o[S+4],U=Math.max(v,I,z),N=Math.min(v,I,z);U>.9&&N<.1&&(v<.2&&(o[S+0]+=1),I<.2&&(o[S+2]+=1),z<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function g(S,v){let I=S*3;v.x=t[I+0],v.y=t[I+1],v.z=t[I+2]}function x(){let S=new k,v=new k,I=new k,z=new k,U=new ee,N=new ee,Q=new ee;for(let M=0,b=0;M<r.length;M+=9,b+=6){S.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),I.set(r[M+6],r[M+7],r[M+8]),U.set(o[b+0],o[b+1]),N.set(o[b+2],o[b+3]),Q.set(o[b+4],o[b+5]),z.copy(S).add(v).add(I).divideScalar(3);let P=p(z);_(U,b+0,S,P),_(N,b+2,v,P),_(Q,b+4,I,P)}}function _(S,v,I,z){z<0&&S.x===1&&(o[v]=S.x-1),I.x===0&&I.z===0&&(o[v]=z/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function u(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Eo=class i extends _l{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ao=class i extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new k,f=new k,g=[],x=[],_=[],p=[];for(let u=0;u<=n;u++){let S=[],v=u/n,I=0;u===0&&o===0?I=.5/e:u===n&&c===Math.PI&&(I=-.5/e);for(let z=0;z<=e;z++){let U=z/e;d.x=-t*Math.cos(s+U*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(s+U*r)*Math.sin(o+v*a),x.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),p.push(U+I,1-v),S.push(l++)}h.push(S)}for(let u=0;u<n;u++)for(let S=0;S<e;S++){let v=h[u][S+1],I=h[u][S],z=h[u+1][S],U=h[u+1][S+1];(u!==0||o>0)&&g.push(v,I,U),(u!==n-1||c<Math.PI)&&g.push(I,z,U)}this.setIndex(g),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(_,3)),this.setAttribute("uv",new me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Co=class i extends Te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new k,d=new k,f=new k;for(let g=0;g<=n;g++)for(let x=0;x<=s;x++){let _=x/s*r,p=g/n*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(x/s),l.push(g/n)}for(let g=1;g<=n;g++)for(let x=1;x<=s;x++){let _=(s+1)*g+x-1,p=(s+1)*(g-1)+x-1,u=(s+1)*(g-1)+x,S=(s+1)*g+x;o.push(_,p,S),o.push(p,u,S)}this.setIndex(o),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};function no(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Nx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var wr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends wr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xh:r=t,a=2*e-n;break;case Yh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xh:o=t,c=2*n-e;break;case Yh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,g=this._weightNext,x=(n-e)/(s-e),_=x*x,p=_*x,u=-f*p+2*f*_-f*x,S=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*x+1,v=(-1-g)*p+(1.5+g)*_+.5*x,I=g*p-g*_;for(let z=0;z!==a;++z)r[z]=u*o[h+z]+S*o[l+z]+v*o[c+z]+I*o[d+z];return r}},Ml=class extends wr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*h;return r}},bl=class extends wr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=no(e,this.TimeBufferType),this.values=no(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:no(t.times,Array),values:no(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case so:e=this.InterpolantFactoryMethodDiscrete;break;case ro:e=this.InterpolantFactoryMethodLinear;break;case _c:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return ro;case this.InterpolantFactoryMethodSmooth:return _c}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Nx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_c,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,f=d-n,g=d+n;for(let x=0;x!==n;++x){let _=e[d+x];if(_!==e[f+x]||_!==e[g+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let g=0;g!==n;++g)e[f+g]=e[d+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=ro;var Ps=class extends ii{};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=so;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends ii{};Sl.prototype.ValueTypeName="color";var wl=class extends ii{};wl.prototype.ValueTypeName="number";var Tl=class extends wr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)$i.slerpFlat(r,0,o,l-a,o,l,c);return r}},ea=class extends ii{InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.DefaultInterpolation=ro;ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends ii{};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=so;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends ii{};El.prototype.ValueTypeName="vector";var Al=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let g=l[d],x=l[d+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null}}},Ux=new Al,Cl=class{constructor(t){this.manager=t!==void 0?t:Ux,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ul="\\[\\]\\.:\\/",Dx=new RegExp("["+Ul+"]","g"),Dl="[^"+Ul+"]",Fx="[^"+Ul.replace("\\.","")+"]",Ox=/((?:WC+[\/:])*)/.source.replace("WC",Dl),zx=/(WCOD+)?/.source.replace("WCOD",Fx),Bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dl),kx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dl),Vx=new RegExp("^"+Ox+zx+Bx+kx+"$"),Hx=["material","materials","bones","map"],Rl=class{constructor(t,e,n){let s=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dx,"")}static parseTrackName(t){let e=Vx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Rl;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yx=new Float32Array(1);var Ro=class{constructor(t,e,n=0,s=1/0){this.ray=new Mr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Pl(t,this,n,e),n.sort(Gu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Pl(t[s],this,n,e);return n.sort(Gu),n}};function Gu(i,t){return i.distance-t.distance}function Pl(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)Pl(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var fd="Bkg66AYpQkQPtSM4HZhIGzikX5x8qTlvkMYoNzsoTThrQTx46zdW9EAlp1FuB0hTXxGZrkoYJD+JCkq+A5YkqlARsdOdDFU+uoRDplUQDTF7F1nCJY8g8F0R5K9p2mDiuVLcJ2OL6fTf1WQ3e4gdq2cQstxmQGcxXpx7qWqCJ2wFEWsfbErM1nAT0VBaLXIrioXGrnPITrs7y3QRzTkICXUSAjqvKHUbWGLanHYvxTtK/nYWIOw3vXghlDw9/XgUB1euvHkamomWT3kmUyTpRnpYS8QZz3ol/3XSV3uSKEx32ntrHpMiRnweVlleq32g97vZwn1R6j/sP34wUbPVnX65tEZTF38oR10ysn8s5NlQr38c/RrzfoFoCUR35oEQ52Sw84G4nBZeIYKbN244HIKZwAdr5oOO0sma2oMbhZZGzISNfgFfKYQkZgypMoTG0z1A8oQXWJ52aYS7QPJSvYTJi7vdEYQ4dCE/OoUoBxYzPIWxDn65FIcxFQpaVocjYYdfuokm+FUcx4kNCWOzq4k7Kqb+JYorbGE7worO644dToouSNlBOYprMwdoUIqdZb86SYrABjuT/4sXogEfVIxOwZH2s4wXuarU34wclbM7z4yayZybvIwZpZsLxI0YqXUwUI4rVJ2BJo6J2ucLDo/A4rx+yJAXrATVw5CU535dTJAsLbej6ZEuAPbwJ5HO805T1pIgTeMCWZJC7mPEsZMajN1QMJOOLfagFZMoaCDRBZXLRbH58JUsipS/vJUW13cwHZY1oavV45YiJzun5pY9fIHdt5Ybz4IN55YdIcuB1ZcuBaOo8pgh3qcjCZidYRSYHZk5YjyKz5kc8z/sNJkgHIa63pmBQg+qVZk4Y5QqGppivZ+owpoWzDQrL5q9+3K3uZqCnIatnZoWzbr1ypsWt00+y5vKu8OU1Zyy49IYD5y/N62/+pzG7q58V5yDTXJrpJwSaIfw/ZxNojuY950TU47Ky50vYJ4w6Z03D71/Bp2dujbE+J44CbCQHp6H77d3FJ6csYJzrJ4VvrpiSp6HP6Z0xZ4SWzp64p95AbLyLJ9plAQhkp9mC7Hf158T+MTZ25+OWgKYFZ8VrFZv3Z9WzanKpZ9InylYLaBD1LkHsaC8/roRuaAacShIIqAfDYuWD6CFXOgQ6aA6HRVwqKFFqdIvQKEoFUQFIKHKXKNTnqEp9O1NqqGzsR+uxqE1Zswa4qFOfk/KC6Ie9Yl/NqIddqrc2qIWSSrnOKIUbq6a26JGm+UU+KJ72iAYTKJwX2h1o6NDT/L7KqN94EgEuKOhT4WD6KMnseuM/6SJUSrK7KXHBjwSHqUZJmjQIaV5CMG71KWKB44M36WEyr3vxqVboMu3E6UpCBfCMaY2DXdJP6aar6MpZqYu47PkyaYUlencyqYgoSf2Q6YcnEM/1aYYNEsb3qYgzIHV36atrzVTPqdeOogjn6cWCZt7Nqc7INDEJ6eVEdn66qd3z0e+I6iyom4FO6jI5cw6YKiLIcO4y6nGLl91CKqKfXP46KqjsXtgpqokAty+vKqMZD4izaqb3F9TRKo+FrVfsKrDAbhTI6ow2Z8fxKoTvmPqMKvDjWXjrqvCAbhZNKu4tkaRwqwe12V/SaxY5LZ1XawcHcid2awdfjalOqwZ45yYo6xChzPmCaxYTjYv4Ky667RVDaycMr5Ry6yfTOL9Kq2LU/xobq2PzKMxxq4R7K1U+a6JycPh+66GF+VaZK4UkUjpp64+V9fV/q4h3U9rwq+/d5YO2q+VuaAL3K/Pesp+Lq8jZihrlq/H/gbkK6+nPrly3K8VYfSA6a8vojf06LAdG21lnLAhbqTcU7CdtjC3sbAgXHBGqLAfpUICILHI2LnSr7EZwAuPvbGA6yA9N7HBvoIcUbEwfreCwrFU078a8rGL5sum2LGdOy0np7GE3XfyFbEoblOl3LKiVhSNWrIZrzmX/LIQDUhXErJUtlpaVrJ+Ms9uBLNICKRywLMVpl0hCbNs1ZAn/7MzlDshDrQYtG3GqLTC4onVBLTFmOzGUrTEwy+SFrQ6tg9lwrTCySrDEbQed5O2xLQSLqLotbSEYt3yV7SDCfJnD7QfGhQRKrVZsKplybUTl71sJ7VzU93ZobU482EjrLUVom1OIbVHxssO+bUetG0IPbYruwg5UrZjMgyF8bacwlSmtLYWwaJhL7aICB2aBLcxfJOYw7cX+GvXF7clSrJbN7eEgBJW6bdx+UpG2LfVnngRL7e0WKBxObeIy8SgvrcWS/MFt7cw3EjE0bgcPk5DH7hNf/MmXriRHNW5G7jFjfP9IriFsCcd8riEUGcSDrhcG2plsrgh5shzL7goQ8r84bibeuzRCLgxwS9HG7mNRVgQDbm8M3ux0rmH0qgf+7kkA7wa6rlC2S3vz7kdrj3s6rkyyJh/vrkWvsNwZ7lZ4tbhoblzdANz87qhRRi+trocxXj76rqX+LPvyboTkVKzIrqFpWARQ7op/ZoyK7qq4KNuzLrB4k2GF7ozitgp7rqAbBEoRbundjhE9rsdPT0T4LtYWH6CArtczIMZqruz8A5d9LuSYklNMLsyf1y8tLsXdWVzxrtNlKb917uw3LqyqbseOB7FJrweaSTXDLyBjGxu7ryNEYs/mryfdr3zo7ycQxDTFbyJvSg1IrwhtlIAyrzTXrTBw7yzrPUyPLwecH0aobw4AdzCFL1SLy46Fr2KmmWvWb1MNajvFb0vLcHDuL0eyu/5/71R8qRlKb1I36an1b0WHZaOW74jE9/erL6lxTP5B74YFV3O0L4WF9NcGr6rAvfk4b6gkwanTL4UnRSatr58xjVrOr6bC2gap76NhX3zQ76eIOdO6L5IeCMO4b/Jmr+ZKb+GYvirBL+EUDR5A78WXD/a679K81NLxr+NCKleBr83TsGaDb84f9QdCb992yWM8sCA+idLIsAe6j80TcCN4OB5PsDJ1CTXDcAgjp2xAsAo2b7iUMCeX+fwkcCNBPQ49cDL0RNN8cCakK49G8BGoOIbNsBPvWAFvcGd2L3aA8EsTzshp8FodT5O4sGKH0X/9cEdf8sU4cGN8s+SScE3OvCDR8ErWB5+T8HRCSiOPMFSvi7zGMGKODxN/MEV6FnxocGZjlyovcFrhLMIrMHEYNyhFsEiveQh4MGM6esMJMFUOEy9m8KNPU+JJ8KOEGn3U8JFLXRNrMKGpZyGE8Iszt1/8sIosCHMP8KKJHSpMMKQkXjYLMJlJSLG1sJeklHh2cIYL6b9DsJDtM3mS8KHwdd5QsKn/DCJ1MOIn292rMNImadmJcMqAvwSQsOKshXuA8MqWWNXNMMv6nqaYsPJKbDSAsMqWbxuQcMWTm8O6MO6BpUgxMMS152Wj8O32yfVo8SZ4SfrLcQqvy+zFsSHHl/BqcQegHA8DcQZTHFqu8RGxYVqmcQYV8HoKMQmcsIN4sQ8OtPvY8SBKC3aw8SUvT1gt8Q57kNz0MR+SW0YxMQt84VAY8Qcs4b3usQtCapGFsRYNsT2HsSdQsZH9MSsFwrBNsU1dDGo68WU4jqOzcWZaa1tpcWWnLDLj8WEVb/6NMWvg+4H/sUiJSioIsUihF2FvsUqGZVIwMUT/Jz098VOHKp01sUU/tNuAcVnrAHwvsWNLxRwG8UjYWn9JMWiH6KwusUlLPenv8WMXR9Y88aVn0mb3cbWjWJLA8YiiYMN/8YrrNTlMcaOFWdg/sarEXmBssYYL5D1x8afOiuFCMYr5Vly+sYn/ISQuMYV6KAWvcYaUKb36saNLK7eQcYZYrX8K8cmhM6e5sc/z+J3B8dfqQThwcc5ORA2useJ+x4KS8d0HzE7+8cTGlK+mMeP3HYhrMei4Kub4scjHcArBMcrKAxuscccAFJr8seOdFLS1sc4R13SGceUft+MOscr8hX/ZsgohUad5MiQNSzbQ8gm2T8cw8ibHWBsO8hWAWJgp8gWsM7FwMgg6c49xsgeFdjcQ8i5avlq48iU8C6fz8m7fD6tN8mZqE1an8l0dlzJzcmGEoKGtckYD6kt0Mkkb9VPmMkl3u8kwsmO7/KEIcmTeyrnMskqCubXQMmAVRUG4snDpEIT98msAG+3lslNJo80Tsk5bvgurclRb2CToco3lnn6DspSzKxT5MowbhIXSMoewTJf+8oZZUtBHcqCTE3t2coZypxAysoYAKtKU8pdMa6ruMqUpsdrmsqZjtoxK8pQUV6X2MqnfoHV3MpJmcpuFcqU9srX98qUaRgjMMsq8TX2VcuEol3nKMuNtImvrssW+MCOA8t+PNsTEMsc4P/DCctSxyxH9stJfH1JCcu+z5m+Scta8/DV/8sgnSGPRstkoFibkstROl1Yw8t/F3mTCMsidpN4FsvA/JgfysslEZy1ucsZe/Or7MvFsDQ4E8ycDVFAJszCwXna5sw+H4NZn8zIR4P6pMwXGJ36zcywQrVltMy5Lph398xbkqGbv8wYHKNgrMwx2e8UU8x2agiDIsyWMxlbnswrWhx4AMwTbSBn3sw4oknh7sy2H2bEq8wnS3X65cyU1smAPsy0DuF+58wn7OMqHMyX5Ts3Dc2HqqjNGc3KNRHjOs1eMR0DRs1ba1MNvs0YH8U2us2McswNyM2ckBxSx86NVUvE6c4dBlzdws4zJmnj6s6E+HA1kM7Gmn3+qM6Ch6avoc6cWcwYys4sfPX5tM6IXxzqns4iUC3ZRM6GbEC4Dc457YBrDM6JfdR1xM6Si9632c7L9O/Iwc7Flznl9M6GJkW/HM4dkak16M6Mht0P3M5T2vJDjM49b/wACM5bfSVmEs+XPCgPIs8jB1wdCM8oOYEcpM9L2qWZLM8bPKo6Js+j7+d5JM9Sge2vNc+5xkxN/88oirnUNM8ng/wNP88hu0AWIc971080Lc9IcKvT789WBbqe3c9E3gWAWdA1yyiEzNCFqO3u9NCKoJdk8dCsPpiMQdAxIbHczdDCVu0gUdBE5PGK2dAedJMBz9DAHcg4HdBYzjp2CNEaxlR239Fwn280NNGDurBaPNEn9/JQEdFanPS50dGHKyU/VdFSLS+1H9E21rKsdNGCl9qXWdE8s+QKo9FZUx5/NtJKVCjv3tJTJFSXu9Ib1qupy9IWeK/A5dI+sMN1ZdIfYsg/+dKVSMmPp9IZsMl6NNLGc92wK9KRGOMHONIy4Pdm99LCkQO9o9JiXlIUKdKYxoymJ9JhyZIC0dJPoJUyAtI0OazoP9IkUrLCkdKSzstKy9Jcu+eYU9L/UeghRtIcOQysetKhIRoovNIaLR1K7NIcQoM0j9Ic/4XROtJjPrClztIXsbyw7dIxKPgT89KXeA0MntNY1iucR9MnATFzDtM6MDGwOtOd9TaN89MVZFlsPdPDf4ncxtM+OZqna9O3FOjtVtNXWwwwQ9MpvRIGDdOGiyO/wtNvAiY84dMdhC3HttNHRjRaXtMnu1/dENM21LsOydOURMC3HtNRVuvqW9NOMQs5C9OHUx1iDtNHbS2mDNMjczHLEdM0LTKmINMd5YsGudMWS6Pqu9Mfy85JwNNLoN3uFtOQTfoSCdOSWC9yINRCmGapc9S9fm/R09S3MrqG1dRQttdzUNQz9OMP6NSBcOwvL9RXjfYbwtRSjiaSANRi0DhD7dQRp3HssNSOvX7Hz9Qe1aejbtQsM7Bg6NSEz+tG7NQgRPAA0tQpHPyJPdQgawpA1tQZVxoIDNQjCSjMItQdpCh/ytQkMy9/GdQt/T9VQdTSBF3VBNQVjXQzI9Qq5nvU/tSKKn5IpdQZs4X36NRP8pjPr9QweNg27tSFjlwCq9UcHpoCidWqWqQoNdVH+6tS4tV7Jdxu/tWHfSaKRNUi2zEG5NXIDztyGtX2vEL0KdWOlF287NWCo2WqINXCiYD1pdVEcYzuGNVW4ZMU0dUZg54HwtUZCLm77dUsrE+yDNW3cYllutWu/Jl2v9VTD7gr2tV9hsF0pdU/h8NKM9Wcjgb0L9Yc2wawKdZ/pAxvTtY5Sz2DotY+qkWy3tYQAFnOkdac4WIqrtbIjGbPudY5o5Ulv9Zkw6Z2w9a1C7rjBda89cd7NdY7W8jbGdY36eetGNac6u/ZQ9bQESIOHNaPqjOoDNYpOEaptNYmLkoWU9Z9vlZqntYd8V1NCNYkyYQ0KNaZK6Mg1daWD7ske9YqIMSLqNa6k808Ntam/ecI0dYjnAV2ptcitQdHrtcqpReVDNeAbyVCRNexgCtoH9eSEjQ/+NdCrzeY7dcfkD/SzdcY+0m/59ci3FbC+9eJaJZvxdcUMdEs/tcgWQBy99fL8UIGzteK/k2D3NcbXHXyw9c0jsGaHdcYSdXVzdcZb4wf+Ncn6daFbtcj9vml4te6Mfs3ytcfNBQmvtjIzigxXdjjhjt/DdgYAD/WHNhjOUSIBtg+vFVSA9ilEmw4Dti5g6D5AtiPRLR1DtgfEbn54dhPy9GeGdh29tHbGNiQh+P8s9g7LApOIdiGN1Md29gh8Fah5NgYH8pioNhdS+rKsdhG3Ui9s9iCpUwEK9imbZnPx9gWzLoiJdi3u7/vKthOL+OhMdgevPY3a9h4g/jx8tgarfi80diXWEEBFdkYvEYQ5tmaE02EwNmtM02G2tkX1Feextmdv3WzHNktRZ482NmxQah1CtlkT8DbAdkt2u5HStmO1/lJIdlmNCjK7tnIYi0e9dl62jRyTNkmHM2sN9kZzdWX2NnMktnILdmtDt1wFdlG0d3a+NnMmgIT5dnMqAjKCtm+mS2pq9mU4DF2xNlKfUPtU9kruFBK4NlcWleox9nHoVjdy9k+IZs+uNkWxM8UI9m+CBLOB9qvDx7q0dqKhTcf79oeH0I1FNoWOVzBBNqiBGBUxdpp/nAlrtrIznJ1jdoVS3jP+to9YbB54do1bs1TaNqmudB+CtqegBrcX9o3pynM+9prsjcSBNqdk2FkSdpFZ3eK39orcIHzt9oYf69evNohAPQ/0dokWh2W5dtYniNQKdvEEzVwAtuxAkWq0dsX2UVuCtsqBVX3udsW6mC/mNtlYmQ8JduiMGYHStsrbH7Bv9uof5tOKttMf5/S+dtIkuI7DttdwOvDx9uv8werRNsh0yqZp9u+WS82FttCgkhuA9uWFGx5/9slJ6Sjq9s5866B49uMBfZvBdsdhPY83tuBrhXYZNs4oDCr1duJ0kfQEtud5kyAvdtIBlS7yNsV/GsgMts7kpxaF9soJNFsR9tQROFw3NvI2OfhKNtbzvyIAts87fxR69sl+/+9otsgTDzdBdweMT4fsNyUo11Dr9wXYm5MsNwe3X3BHNxfEZPUGNxbItiPJ9ymtOHU79yFGuX84NyBJ+wW0dwtIe17ONyy3vH4PtysQgNRNNwtvQzLKtyVEz65N9yHM2XfzNy1/mbIqNwhYqf6G9wu1dWHYNyrKd0pttxEl+ZR5NwWhu+bo9wl//7GUdyf2h2YKdyXsI5Dqdwa7444pNx6upj87Nw1yqBTJtyk/sGlvtyNh85P6dwwZN3jUdxeUuWeIdzKFfBUPdwfnAV0pt032whsOt0aAkCh+92gT1FFzt0gupeoSd0/EbrE+N1Oyb1r2N1kwt3lM90gkPdERt1GkDh2L92lO0ZX390kr2VR/t0zFWbEM92DIWZQY912eJ4qG91wLKLa490hHaSVy90ZytRc2d26k/ZiDd3Eg/omEt2GqgBY590jUSW8U91ZHjaJzd2erUp6bd2w9k8TEd2oQ2nkTN0sYaYQwN0XVa6g3d10b8GH192Gc+drZd2XZ+4vQt0eBu9dRt0xfh7cMd7DcSquqN7H0D5FJ94nKWGwNt6QCXjZIN7O+pmwv94ZrLvcvd4mmd6JJt57LOHEQ97FmCa5xt6OL6/1E94oNq+n3t4/ybycZt5Tu8k1IN52Jsxoxt6TK9Q/It4joDse+d4WL2nNvd6daHLdqd7S2ozIqt4hz5MMXN7F2qxJ2N4XD7x09N41APnDId46WQd1vt+HnSfvyt+f9ChzZd8uGjpnBN8Ue1x8W9+eLmUQ/N9RJ269sd/Iknc4qt9e0KgTJd93h6n7298h48dWON86MNGc3N8gB/7+198o6S2HR98sk2tr7d8fv3Qvy9+NYJ0gGN+JgKTqyN8oXalgPN9gVs51Xd8r8wDi9+CPCgMDN+AuMBSIBOCFAiJWOOCYak/9ReAoT1XV5eAxE6aw8eCMW9siMuDHEworVOCIpyrY3eAc4jW0HuA4Ajue9eAObmE52+DHOXZvCuBJf3Y5p+CLg3vUsuAgPoiqr+AZt4niq+AZm68Y9OA6FcDA+uBP9MXTw+CL/sn6BeA43B9aHuAtaFKY1+DLGVRxueARGV229eB8zGLLyuBXFocix+Ag6JHETeDLkZ/FXeDHD6lh2+AhS6vVreBBk8Vup+AcGcl2VOCemf/BI+DGjCn/3OEabTRwDuExskCkHOFA9ZLatuGI/6YaNOEeUqd8wOFRhrOq8OFYebgJNeEsTMFsDOGHYc97AOFim9vfFOE0T/FOSeFBE/YvR+GSDx1oJ+EcrzAdFeFCJTboFeEi8z5GpuGO7E3Cy+EeIFD30+GC9VCn1+Edim8HruFXJ4BoCeE0PKv9ueGCtAzqHeGOexPN8OFJSUcTDuER40ld4+FNnU1Z2OHHB12IHuEpAGGum+EZQ3RtPeEk+oah9OGkkoeUuuGUEacPz+GI5MDv1eF1NcOK2eHLNMRL8+GFh9V4J+E6HA32IuKROCVpRuIeUC2TOeKNpjGjFuI3GEHC6uItgVcZGeJd8GFUWuJOAsDTF+KlMMVJ6+Iw4cdrOOI5a9ASY+J3OuAg0uKBsxA9VOKLbxTLn+KFIhZW1uIYxx9oOOIuWF8FteId1madBuKrtGpxC+LHjHF6LeJ6WZAa9+LJypC2ReI1SK4VkOLQqtHiKuKJtebU9OI5afI45eKwZS/tFOKKvDgHOeJneVHt2+IeQlMMveKQjVUF/uK8jnHVq+LEHIhGqeKRe+fNSOIcQ+s9r+KSkftlw+Iw+DjL4eMj2nsP8uMhe3yWzuMhQ7TBw+NUg8cg8+NMl9SZ2uNz1uFpDuNCVvT1d+O2P/tB4uMq";var Li=()=>new Promise(i=>setTimeout(i)),Fl=.16;window.boot3=async()=>{let t=new Float32Array(65536),e=0,n=6e3,s=3/n,r=m=>(m-e)*s,o=Math.PI*2,a=[{d:1.5,c:16,s:14,q:0,p:.3,w:34,m:3,f:32},{d:2,c:24,s:22,q:1,p:.6,w:60,m:5,f:15},{d:2,c:36,s:30,q:1,p:1,w:80,m:5,f:15}],c=a[TIER],l=1,h=(m,A)=>{let E=Math.min(254.999,Math.max(0,(m+1)/2*255)),C=Math.min(256-1.001,Math.max(0,(A+1)/2*255)),F=E|0,L=C|0,R=E-F,D=C-L,X=L*256+F;return r((t[X]*(1-R)+t[X+1]*R)*(1-D)+(t[X+256]*(1-R)+t[X+256+1]*R)*D)},d=new Qr({canvas:$("sky"),antialias:!0,powerPreference:"high-performance"});d.outputColorSpace=ei,d.setClearColor(0,0);let f=0,g=!1,x=!1,_=performance.now(),p=new As,u=new En(24,1,.1,60),S=new _n;p.add(S);let v=new Uint16Array(256*256),I=new jr(v,256,256,na,Ri);I.minFilter=I.magFilter=fn;let z=TIER?64:32,U=work("noise",{Q:z});await Li();let N=new Jr(null,z,z,z);N.format=na,N.minFilter=N.magFilter=fn,N.wrapS=N.wrapT=N.wrapR=Yr,N.unpackAlignment=1;let Q=U.then(({nd:m})=>{N.image.data=m,N.needsUpdate=!0}),M=()=>({value:new we}),b=m=>({value:m}),P={ht:{value:I},nt:{value:N},sat:{value:null},vex:b(3),sun:{value:new k(0,1,0)},sc:M(),amb:M(),haze:M(),cov:b(0),base:b(.5),th:b(.2),wisp:b(0),csz:b(1),time:b(0),low:b(-.17),off:{value:new ee},wv:{value:new ee},glp:{value:new k(0,9,0)},gls:b(.1),cst:b(20),sst:b(16),cq:b(1),uL:b(1),night:b(0),lit:{value:null},lk:b(0),hp:{value:I},satp:{value:null},mx:b(1),shd:{value:null},skyt:M(),wet:{value:null},wk:b(0),deep:b(Fl),snow:b(0),dusk:b(0),seaT:{value:new k(1,1,1)},isl:b(VIEW.island?1:0),rip:{value:Array.from({length:12},()=>new sn(9,9,9,0))}},it=!!(d.extensions.get("EXT_color_buffer_float")||d.extensions.get("EXT_color_buffer_half_float")),at=(it?`#define PK(v) (v)
#define UNPK(v) (v)
`:`#define PK(v) ((v)*vec4(1.,.8,5.,5.)+vec4(0.,0.,.5,.5))
#define UNPK(v) (((v)-vec4(0.,0.,.5,.5))/vec4(1.,.8,5.,5.))
`)+`precision highp float;precision highp sampler3D;uniform sampler3D nt;uniform highp sampler2D ht;uniform sampler2D sat;uniform vec3 sun,sc,amb,haze,glp;uniform float cov,base,th,vex,wisp,csz,time,low,gls,uL,night,lk;uniform sampler2D lit;uniform highp sampler2D hp;uniform sampler2D satp,shd;uniform float mx,wk;uniform sampler2D wet;uniform vec3 skyt;uniform float deep,snow,dusk,isl;uniform vec3 seaT;uniform vec4 rip[12];
 float lum(sampler2D t){return clamp(.4/dot(textureLod(t,vec2(.5),9.).rgb,vec3(.3,.59,.11)),.62,1.8);}/* the smallest copy of a picture is its average colour */
 float Rw(vec2 p){return smoothstep(0.,.42,mx*1.43-length(p));}uniform int cst,sst,cq;uniform vec2 off,wv;
 float H(vec2 p){vec2 q=(p+1.)*.498046875+.001953125;float a=texture2D(ht,q).r;if(mx<1.){float w=Rw(p);a=mix(texture2D(hp,q).r,a,w)+w*(1.-w)*.13;}return a;}
 float Hs(vec2 p){vec2 t=(p+1.)*127.5,i=floor(t),f=t-i,o=1.-f,w0=o*o*o/6.,w1=(4.-6.*f*f+3.*f*f*f)/6.,w3=f*f*f/6.,g0=w0+w1,g1=1.-g0;vec2 a=(i+w1/g0-1.)/127.5-1.,b=(i+w3/g1+1.)/127.5-1.;return g0.y*(g0.x*H(a)+g1.x*H(vec2(b.x,a.y)))+g1.y*(g0.x*H(vec2(a.x,b.y))+g1.x*H(b));}
 float dens(vec3 p){float y=(p.y-base)/th;if(y<0.||y>1.)return 0.;vec2 q=(p.xz-off)*csz;if(wisp>.5)q=mat2(.8,.6,-.6,.8)*q*vec2(.45,1.5);vec2 qa=mat2(.921,.389,-.389,.921)*q,qb=mat2(.454,.891,-.891,.454)*q+vec2(.37,.71),qc=mat2(-.616,.788,-.788,-.616)*q+vec2(.13,.29);float n=texture(nt,vec3(qa*.237,.13+y*.05)).r*.42+texture(nt,vec3(qb*.613,.41+y*.12)).r*.34+texture(nt,vec3(qc*1.483,y*.35)).r*.24;n=.5+(n-.5)*1.24;float c=mix(.67,.3,cov);float top=.32+.72*smoothstep(.32,.66,texture(nt,vec3(qb*.341+.2,.7)).r*.6+texture(nt,vec3(qa*.887,.23)).r*.4);float e=smoothstep(c,c+mix(.17,.34,wisp),n-y*y*.16*(1.2-cov));float ed=smoothstep(mix(1.06,1.28,wisp),mix(.72,.44,wisp),length(p.xz));return e*ed*smoothstep(0.,.09,y)*smoothstep(top,top*.52,y)*mix(1.,.24,wisp);}
 float veil(vec3 w){vec3 d=w-cameraPosition;float L=length(d),iy=1./(abs(d.y)<1e-4?1e-4:d.y),a=(base+th-cameraPosition.y)*iy,b=(base-cameraPosition.y)*iy,s=clamp(min(a,b),0.,1.),e=clamp(max(a,b),0.,1.),k=0.;if(e<=s||cov<.02)return 1.;for(int i=0;i<12;i++)k+=dens(cameraPosition+d*mix(s,e,(float(i)+.5)/12.));return exp(-k/12.*(e-s)*L*16.);}`,B={...P,top:P.skyt,bot:M(),sp:{value:new k},asp:b(1),hi:b(0),bow:b(0),tw:b(0)},q=new ye(new Es(2,2),new Ce({uniforms:B,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=position.xy;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:at+`varying vec2 u;uniform vec3 top,bot,sp;uniform float asp,hi,bow,tw;void main(){float y=u.y*.5+.5;vec3 c=mix(bot,top,smoothstep(.12,1.05,y));vec2 q=vec2(u.x*asp,u.y),d=q-sp.xy;float r=length(d)/min(1.,max(.42,asp*.8)),a=atan(d.y,d.x);
 float ray=0.;if(cq>0)ray=texture(nt,vec3(cos(a)*.55,sin(a)*.55,time*.006)).r*texture(nt,vec3(cos(a)*1.7,sin(a)*1.7,.5-time*.004)).r;float fog=1.-cov*.75;
 float cl=texture(nt,vec3(q.x*.16+time*.0025,y*.75,.3)).r*.6+texture(nt,vec3(q.x*.5+time*.004,y*2.3,.62)).r*.4;c=mix(c,mix(vec3(1.),haze*1.12,night),smoothstep(.47,.74,cl)*smoothstep(.3,.8,y)*(.16+.5*hi)*(1.-.45*night));c+=vec3(.95,.4,.16)*tw*fog*exp(-abs(q.x-sp.x)*.75)*exp(-pow((y-.42)*3.4,2.))*.5;
 vec3 g=sc/max(sc.r,.01);float k=(exp(-r*2.)*.5+exp(-r*6.)*.5+exp(-pow(r*13.,2.))*.8+smoothstep(.16,.5,ray)*exp(-r*1.2)*.55)*sp.z*fog*mix(.62,1.,step(1.,asp));c=1.-(1.-min(c,vec3(1.)))*(1.-min(g*k,vec3(1.)));
 float ice=smoothstep(.06,.32,hi)*(1.-smoothstep(.45,.8,cov)),thin=max(ice,.5*smoothstep(.02,.1,cov)*(1.-smoothstep(.3,.6,cov)));float ph=mix(.5,1.,step(1.,asp));ice*=ph;thin*=ph;if(thin*sp.z>.01){vec2 e=d/min(1.,max(.5,asp*.8));float R=length(e),t=(R-.6)/.075;vec3 sp3=exp(-pow((vec3(t)-vec3(.22,.5,.8))*3.1,vec3(2.)));float w=.45+.9*cl;c+=(sp3*.75+.25*exp(-pow(t-.6,2.)*3.))*.062*ice*sp.z*w*smoothstep(-.7,.1,e.y+.5);
  for(int i=0;i<2;i++){vec2 g=e-vec2(i==0?.645:-.645,0.);float o=(i==0?g.x:-g.x)*11.;c+=exp(-pow((vec3(o)-vec3(-.55,0.,.6))*1.5,vec3(2.)))*exp(-pow(g.y*13.,2.))*.13*ice*sp.z*w;}
  vec3 ir=.5+.5*cos(6.283*(R*3.4+cl*1.7+vec3(0.,.34,.67)));c=mix(c,c*(.9+.2*ir),smoothstep(.44,.66,cl)*smoothstep(.62,.2,R)*smoothstep(.07,.17,R)*.5*thin*sp.z);}
 if(bow>.01){float w=(length(q-vec2(.34*step(1.,asp),-1.15))-1.5)/.085;vec3 rb=clamp(vec3(abs(w*1.6-2.4)-.7,1.5-abs(w*3.2-1.6),1.4-abs(w*3.-.35)),0.,1.);rb.r=clamp(1.6-abs(w*2.6-2.5),0.,1.);c+=rb*smoothstep(0.,.15,w)*smoothstep(1.15,.9,w)*bow*.42*mix(1.,smoothstep(-.3,.02,u.x),step(1.,asp))*smoothstep(-.6,.4,q.y)*.3;}
 c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)/170.;gl_FragColor=vec4(c,1.);}`}));q.frustumCulled=!1,q.renderOrder=-9;let et=new As;et.add(q),await Li();let ot=Uint8Array.from(atob(fd),m=>m.charCodeAt(0)),rt=ot.length/6|0,st=new DataView(ot.buffer),dt=new Float32Array(rt*3),vt=new Float32Array(rt*4),Lt=new Te;for(let m=0;m<rt;m++){let A=st.getUint8(m*6+4)/36-1.6,E=st.getUint8(m*6+5)/100-.4,C=Math.max(0,Math.min(1,(E+.1)/1.5));vt.set([1-.12*(1-C),1-.1*C,1-.32*C,Math.pow(10,-.13*(A-1.2))],m*4)}Lt.setAttribute("position",new Ie(dt,3)),Lt.setAttribute("c",new Ie(vt,4));let j={asp:B.asp,time:P.time,vz:b(0),vy:b(0),al:b(0),dp:b(1),wide:b(0)},ct=new Cs(Lt,new Ce({uniforms:j,transparent:!0,depthWrite:!1,blending:xr,vertexShader:"attribute vec4 c;uniform float asp,time,vz,vy,al,dp,wide;varying vec4 k;void main(){float d=mod(position.x-vz+3.14159265,6.2831853)-3.14159265,x=-d*cos(position.y)*.95/asp,y=.2+position.y*.84+vy;float tw=.82+.18*sin(time*(1.3+fract(position.x*91.)*2.)+position.x*57.);k=vec4(c.rgb,min(1.,c.a*1.05)*tw*al*smoothstep(.18,.5,y)*mix(1.,mix(.4,1.,smoothstep(-.5,-.05,x)),wide));gl_Position=position.y<.02||al<.01?vec4(2.,2.,2.,1.):vec4(x,y,.999,1.);gl_PointSize=(1.7+2.6*min(1.4,c.a))*dp;}",fragmentShader:"varying vec4 k;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(k.rgb,k.a*smoothstep(1.,.15,r));}"}));ct.frustumCulled=!1,ct.renderOrder=-8,p.add(ct);let At={...j,mp:{value:new ee(0,-1)},ld:{value:new k(0,0,1)},ml:b(0),nt:P.nt},Gt=new Te;Gt.setAttribute("position",new Ie(new Float32Array(3),3));let Bt=new Cs(Gt,new Ce({uniforms:At,transparent:!0,depthWrite:!1,blending:Tr,blendSrc:Er,blendDst:Ki,vertexShader:"uniform vec2 mp;uniform float asp,vz,vy,dp;varying float hide;void main(){float d=mod(mp.x-vz+3.14159265,6.2831853)-3.14159265;hide=smoothstep(-.02,.1,mp.y);gl_Position=vec4(-d*cos(mp.y)*.95/asp,.2+mp.y*.84+vy,.9985,1.);gl_PointSize=190.*dp;}",fragmentShader:"precision highp float;precision highp sampler3D;uniform sampler3D nt;uniform vec3 ld;uniform float al,ml;varying float hide;void main(){vec2 q=(gl_PointCoord-.5)*vec2(2.,-2.);float r=length(q),R=.135;vec2 p=q/R;float z=sqrt(max(0.,1.-dot(p,p))),disc=smoothstep(R*1.03,R*.95,r);float lt=smoothstep(-.06,.22,dot(vec3(p,z),ld));float mr=smoothstep(.42,.62,texture(nt,vec3(p*.21+.3,.4)).r);vec3 c=vec3(1.,.97,.9)*(lt*(1.-.3*mr)+.035)*disc;float g=(exp(-r*r*16.)*.2+exp(-r*4.2)*.16)*smoothstep(1.,.5,r)*ml;c+=vec3(.75,.85,1.)*g*(1.-disc);float a=al*hide;gl_FragColor=vec4(c*a,disc*a);}"}));Bt.frustumCulled=!1,Bt.renderOrder=-7,p.add(Bt);let he=(m,A,E)=>{let C=Math.PI/180,F=It=>Math.sin(It*C),L=(218.316+13.176396*m+6.289*F(134.963+13.064993*m))*C,R=5.128*F(93.272+13.22935*m)*C,D=(280.459+.98564736*m+1.915*F(357.529+.98560028*m))*C,X=23.44*C,nt=(It,xt)=>[Math.atan2(Math.sin(It)*Math.cos(X)-Math.tan(xt)*Math.sin(X),Math.cos(It)),Math.asin(Math.sin(xt)*Math.cos(X)+Math.cos(xt)*Math.sin(X)*Math.sin(It))],tt=([It,xt])=>{let Ut=E-It;return[Math.atan2(-Math.cos(xt)*Math.sin(Ut),-(Math.sin(xt)*Math.cos(A)-Math.cos(xt)*Math.cos(Ut)*Math.sin(A))),Math.asin(Math.sin(xt)*Math.sin(A)+Math.cos(xt)*Math.cos(A)*Math.cos(Ut))]},K=tt(nt(L,R)),lt=tt(nt(D,0)),ft=Math.acos(Math.max(-1,Math.min(1,Math.cos(R)*Math.cos(L-D)))),yt=lt[0]-K[0],Mt=-Math.cos(lt[1])*Math.sin(yt),gt=Math.cos(K[1])*Math.sin(lt[1])-Math.sin(K[1])*Math.cos(lt[1])*Math.cos(yt),_t=Math.hypot(Mt,gt)||1;At.mp.value.set(K[0],K[1]),At.ld.value.set(Mt/_t*Math.sin(ft),gt/_t*Math.sin(ft),-Math.cos(ft)),At.ml.value=(1-Math.cos(ft))/2,window.moon3=()=>[K[0],K[1],(1-Math.cos(ft))/2]},ne={h:{value:new ee},d:{value:new ee},a:b(0),asp:B.asp},Qt=new Te;Qt.setAttribute("position",new Ie(new Float32Array([0,-1,0,0,1,0,1,-1,0,1,1,0]),3)),Qt.setIndex([0,1,2,1,3,2]);let xe=new ye(Qt,new Ce({uniforms:ne,transparent:!0,depthWrite:!1,side:Ke,blending:xr,vertexShader:"uniform vec2 h,d;uniform float asp;varying vec2 u;void main(){u=position.xy;vec2 n=normalize(vec2(-d.y,d.x));vec2 p=h-d*(1.-position.x)+n*position.y*.0026*position.x;gl_Position=vec4(p.x/asp,p.y,.9988,1.);}",fragmentShader:"uniform float a;varying vec2 u;void main(){gl_FragColor=vec4(mix(vec3(.7,.85,1.),vec3(1.),u.x),a*pow(u.x,2.4)*smoothstep(1.,.94,u.x)*(1.-u.y*u.y)*1.3);}"}));xe.frustumCulled=!1,xe.renderOrder=-7,p.add(xe);let W=5,Ne=null,Zt=(m,A)=>{if(xe.visible=!1,A<.25||ke)return;if(W-=m,!Ne&&W<0){let F=Math.random()<.5?-1:1,L=B.asp.value;Ne={x:(Math.random()*1.5-.45)*L*.8,y:.45+Math.random()*.5,dx:F*(.55+Math.random()*.5),dy:-(.25+Math.random()*.35),t:0,l:.55+Math.random()*.4}}if(!Ne)return;Ne.t+=m;let E=Ne.t/Ne.l;if(E>=1){Ne=null,W=7+Math.random()*13;return}let C=Math.min(.34,E*.7);ne.h.value.set(Ne.x+Ne.dx*E,Ne.y+Ne.dy*E),ne.d.value.set(Ne.dx*C,Ne.dy*C),ne.a.value=Math.sin(E*Math.PI)**.8*A,xe.visible=!0};window.meteor3=()=>{W=0};let ce=(m,A)=>{for(let E=0;E<rt;E++){let C=st.getUint16(E*6,!0)/65535*o,F=st.getInt16(E*6+2,!0)/32767*Math.PI/2,L=A-C,R=Math.sin(F),D=Math.cos(F),X=Math.sin(m),nt=Math.cos(m);dt[E*3]=Math.atan2(-D*Math.sin(L),-(R*nt-D*Math.cos(L)*X)),dt[E*3+1]=Math.asin(R*X+D*nt*Math.cos(L))}Lt.attributes.position.needsUpdate=!0},kt="vec3 sea(vec2 p,float px){vec2 wd=wv/max(length(wv),.01);if(length(wv)<.3)wd=vec2(.8,.6);float fr=19.,k=.052,h=0.,t=time*.17;vec2 g=vec2(0.);for(int i=0;i<WN;i++){float an=sin(float(i)*2.39996+.6)*(.95+.04*float(i));vec2 d=vec2(wd.x*cos(an)-wd.y*sin(an),wd.x*sin(an)+wd.y*cos(an));float ph=dot(d,p)*fr-t*sqrt(fr)*.95+float(i)*4.13,w=exp(sin(ph)-1.),dw=w*cos(ph),v=smoothstep(2.4,.5,px*fr);g+=d*dw*k*v;h+=w*k*v;p-=d*dw*.38/fr;fr*=1.26;k*=.93;}return vec3(g,h);}".replace("WN",String([10,15,20][TIER]));await Li();let Ue=[80,130,190][TIER],Ht=[240,360,540][TIER],T=new Te,y=new Float32Array((Ue+1)*(Ht+1)*3),Y=new Uint32Array(Ue*Ht*6);for(let m=0,A=0,E=0;m<=Ue;m++)for(let C=0;C<=Ht;C++,A+=3){let F=C/Ht*Math.PI*2,L=m/Ue*.998;if(y[A]=Math.sin(F)*L,y[A+2]=Math.cos(F)*L,m<Ue&&C<Ht){let R=m*(Ht+1)+C;Y.set([R,R+Ht+1,R+1,R+1,R+Ht+1,R+Ht+2],E),E+=6}}T.setAttribute("position",new Ie(y,3)),T.setIndex(new Ie(Y,1));let mt=new Ce({uniforms:P,vertexShader:at+"varying vec3 P;void main(){vec3 q=position;q.y=Hs(q.xz)-.014*isl*pow(smoothstep(.945,1.,length(q.xz)),2.2)*smoothstep(.3,.65,textureLod(wet,vec2(q.x*.985+1.,1.-q.z*.985)*.5,1.).r)*wk*step(1.,mx);P=q;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}",fragmentShader:at+kt+`varying vec3 P;void main(){vec2 uv=(P.xz+1.)*.5;vec4 bk=UNPK(texture2D(shd,uv));float ao=bk.g;vec3 n=normalize(vec3(bk.b,.017,bk.a)),V=normalize(cameraPosition-P);vec2 su=vec2(uv.x,1.-uv.y);vec3 raw=texture2D(sat,su).rgb;raw=clamp(raw+(raw-texture2D(sat,su,1.8).rgb)*.72,0.,1.);vec3 c=min(raw*lum(sat),vec3(1.));float rp=0.;if(mx<1.){float w=Rw(P.xz);c=mix(min(texture2D(satp,vec2(uv.x,1.-uv.y)).rgb*lum(satp),vec3(1.)),c,w);rp=w*(1.-w)*4.;}
 float sh=bk.r;
 float cs=0.;if(cov>.02){float k=(base+th*.38-P.y)/max(sun.y,.18);cs=dens(P+sun*max(k,0.))*.78;}
 float str=mix(1.,.25,smoothstep(.55,1.,cov)),dl=max(dot(n,sun),0.);
 float gy=dot(c,vec3(.3,.59,.11));c=mix(vec3(gy),c,.88);c=pow(c,vec3(.79));c.g-=.09*max(0.,c.g-max(c.r,c.b));c*=seaT*(amb*mix(vec3(.9,.96,1.08),vec3(1.),sh)*(.62+.3*n.y)*ao+sc*dl*sh*(1.-cs)*str*1.12)+sc*pow(1.-n.y,2.2)*dusk*(1.-cs)*.18;
 float wat=(mx<1.||wk<.01)?0.:smoothstep(.3,.7,texture2D(wet,su).r)*wk,wsh=sh*(1.-cs);if(snow>.02&&wat<.5){float snz=texture(nt,vec3(P.xz*3.2,.4)).r*.6+texture(nt,vec3(P.xz*9.1,.7)).r*.4;float sn=smoothstep(.45,.95,n.y)*smoothstep(.25,.75,snz+snow*.45+max(0.,P.y)*1.2)*snow*(1.-wat);vec3 sc9=vec3(.92,.95,.99)*(amb*.95+sc*dl*.45);c=mix(c,sc9,clamp(sn,0.,.88));}
 if(wat>.01){float wv0=length(wv),px=length(fwidth(P.xz)),gust=texture(nt,vec3(P.xz*.31-wv*time*.0004,time*.002)).r*.6+texture(nt,vec3(mat2(.6,.8,-.8,.6)*P.xz*.83-wv*time*.0007,.4+time*.003)).r*.4;vec3 se=sea(P.xz,px);vec2 rg2=vec2(0.);float rf2=0.;for(int i=0;i<12;i++){if(rip[i].w>.01){vec2 dv=P.xz-rip[i].xy;float dd=length(dv),age=rip[i].z,rad=age*.135;float fade=pow(max(0.,1.-age/4.8),1.6);float env=exp(-pow((dd-rad)/.034,2.))*fade*rip[i].w;float wv9=cos((dd-rad)*150.);rg2+=dv/max(dd,.001)*wv9*env*.24;rf2+=max(0.,wv9)*env;}}float r0=length(P.xz),rough=(.56+.055*min(wv0,12.))*mix(.55,1.3,smoothstep(.36,.64,gust));vec3 m=normalize(vec3(-se.x*rough-rg2.x,1.,-se.y*rough-rg2.y)),Rf=reflect(-V,m);Rf.y=abs(Rf.y);
  float fr=.42+.58*pow(1.-max(dot(m,V),0.),3.);vec3 rc=mix(haze*1.12,skyt*1.08,smoothstep(.04,.9,Rf.y));
  if(cov>.02&&cq>0){vec3 Rs=reflect(-V,normalize(mix(vec3(0.,1.,0.),m,.22)));Rs.y=abs(Rs.y);vec3 q0=P+Rs*((base+th*.4-P.y)/max(Rs.y,.12));float cd9=length(q0.xz)<1.15?(dens(q0+vec3(.016,.02,.012))+dens(q0-vec3(.016,-.02,.012)))*.45:0.;rc=mix(rc,amb*.88+sc*.4,smoothstep(0.,.8,cd9)*.8);}
  vec3 gl=vec3(0.);float nr=smoothstep(.995,.72,textureLod(wet,su,5.7).r);if(cq>0&&nr>.004){/* only near a shore, fading out to sea */vec3 hd=normalize(vec3(Rf.x,max(Rf.y*.8,.05),Rf.z));for(int i=1;i<=9;i++){vec3 q=P+hd*float(i)*float(i)*.0038;if(length(q.xz)>.99)break;if(night*lk>.01)gl+=textureLod(lit,vec2(q.x+1.,1.-q.z)*.5,3.5).rgb*(1.-float(i)/10.);float hw=smoothstep(.0,.02,H(q.xz)-q.y)*(1.-float(i)/10.);if(hw>.02){vec3 hc=textureLod(sat,vec2(q.x+1.,1.-q.z)*.5,3.).rgb*lum(sat);rc=mix(rc,pow(hc,vec3(.8))*(amb*.8+sc*.4),hw*.55*nr);}}gl*=nr;}
  vec2 jt=vec2(gust-.5,se.z-.4)*.012;float w3=textureLod(wet,su+jt,3.4).r,w5=textureLod(wet,su+jt,5.2).r,shal=1.-smoothstep(.62,.99,w5);vec3 deepc=mix(mix(vec3(.03,.13,.22),vec3(.05,.21,.29),smoothstep(.36,.64,gust)),vec3(.11,.42,.45),shal*.85)*(amb+sc*.42*wsh);deepc*=.72+.62*smoothstep(.15,1.,se.z);deepc+=vec3(.05,.2,.2)*sc*wsh*smoothstep(.55,1.1,se.z)*.6;/* light through the crests */
  fr=clamp(.20+.80*pow(1.-max(dot(m,V),0.),3.2),0.,.92);c=mix(c,mix(mix(c*.75,deepc,.68-.22*shal),rc,fr),wat);
  float lace=texture(nt,vec3(P.xz*2.9,time*.04)).r*.5+texture(nt,vec3(mat2(.7,.71,-.71,.7)*P.xz*7.1+.3,time*.07)).r*.3+texture(nt,vec3(mat2(.9,-.43,.43,.9)*P.xz*17.3+.6,time*.1)).r*.2;float w4=textureLod(wet,su+jt*1.6,4.4).r,surf=smoothstep(.97,.6,w4),run=.5+.5*sin(w4*19.+time*.9+gust*9.);float fm=smoothstep(.1,.3,textureLod(wet,su,5.6).r)*surf*smoothstep(.44,.62,lace+run*.13*surf+surf*surf*.16-.07)*.95;
  fm=max(fm,smoothstep(5.,12.,wv0)*smoothstep(.82,1.15,se.z*(.7+.6*gust))*smoothstep(.45,.62,lace)*.55);/* white horses, only in a real breeze */
  float an9=atan(P.x,P.z)/6.2831853,lip=smoothstep(.945,1.,r0)*isl;float pull=texture(nt,vec3(an9*17.,r0*.9-time*.045,.2)).r*.6+texture(nt,vec3(an9*53.,r0*1.6-time*.08,.6)).r*.4;c=mix(c,mix(deepc,vec3(.18,.44,.50)*(amb*.95+sc*.38*wsh),.45),wat*lip*.36);fm=max(fm,lip*smoothstep(.52,.78,pull+lip*.08)*.34);
  vec3 foam=vec3(.93,.97,1.)*(amb*.92+sc*.42*wsh);c=mix(c,foam,clamp(fm+rf2*.38,0.,1.)*wat*.9);c+=gl*vec3(1.,.86,.64)*wat*night*lk*.48;
  float al=max(dot(Rf,sun),0.);c+=sc*wat*wsh*(1.-night)*(1.-.7*fm)*(pow(al,640.)*3.8+pow(al,110.)*.45+pow(al,26.)*.18+pow(al,9.)*.08);}
 /* bright roofs catch the sun now and then */
 if(cq>0&&night<.5){float rf=smoothstep(.5,.72,min(raw.r,min(raw.g,raw.b)))*(1.-wat);if(rf>.01){vec2 sg=P.xz*260.,a2=floor(sg);float h=fract(sin(dot(a2,vec2(12.99,78.23)))*4375.5);c+=sc*rf*sh*(1.-cs)*step(.8,h)*pow(.5+.5*sin(time*(.7+h)+h*200.+dot(V.xz,vec2(9.,7.))),26.)*smoothstep(.45,.0,length(fract(sg)-.5))*1.3;}}
 float lift=dot(wv,-n.xz/max(n.y,.05)/vex),lk0=smoothstep(1.55,2.7,lift);float f=fract(P.y*34.-time*.28),ln=smoothstep(0.,.2,f)*smoothstep(.62,.2,f);c=mix(c,vec3(1.,.55,.17),uL*(1.-night)*lk0*(1.-wat)*(.26+.5*ln));if(night*lk>.01){vec2 cl=floor(P.xz*230.);float h=fract(sin(dot(cl,vec2(12.98,78.23)))*4375.5);vec3 L=texture2D(lit,su).rgb,g1=textureLod(lit,su,2.6).rgb,g2=textureLod(lit,su,4.6).rgb;float tk=.78+.22*sin(time*(1.4+2.6*h)+h*60.)+.35*pow(.5+.5*sin(time*(.6+h*.7)+h*300.),18.);c+=(L*(1.+L)*1.25*tk+g1*.42+g2*vec3(1.,.78,.5)*.5)*night*lk*(1.-wat*.85);}
 c*=1.-.45*smoothstep(gls*.12,gls*.02,length(cross(P-glp,sun)));
 c+=(sc*.2+haze*.12)*rp*rp;
 float r=length(P.xz),D=distance(cameraPosition,P),cd=length(cameraPosition);c=mix(c,haze+sc*.16*pow(max(dot(-V,sun),0.),6.)*(1.-night),smoothstep(cd-.5,cd+1.2,D)*.3);
 c=c/(1.+max(c-.72,0.)*.75);gl_FragColor=vec4(c,1.);}`}),ht=(m,A,E={})=>{let C=new ye(new Es(2,2),new Ce({uniforms:m,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:A,...E}));return C.frustumCulled=!1,C},pt=(m,A,E)=>new ni(m,A,{...E,depthBuffer:!1,minFilter:fn,magFilter:fn}),Vt=TIER>1?1024:TIER?640:384,Ct=pt(Vt,Vt,it?{type:Ri}:{}),Ft=new As;{let m={...P};delete m.shd,Ft.add(ht(m,at.replace("satp,shd","satp")+"varying vec2 u;void main(){vec2 p=u*2.-1.;float h=Hs(p),sh=1.,sd=.4/float(sst);for(int i=1;i<=sst;i++){vec3 q=vec3(p.x,h,p.y)+sun*float(i)*sd;if(length(q.xz)>1.)break;sh=min(sh,smoothstep(-.012,.004,q.y-H(q.xz)));}float m4=(Hs(p+vec2(.032,0.))+Hs(p-vec2(.032,0.))+Hs(p+vec2(0.,.032))+Hs(p-vec2(0.,.032)))*.25,e=.0085;gl_FragColor=PK(vec4(sh,1.-clamp((m4-h)*13.,-.08,.36),Hs(p-vec2(e,0.))-Hs(p+vec2(e,0.)),Hs(p-vec2(0.,e))-Hs(p+vec2(0.,e))));}"))}P.shd.value=Ct.texture;let Jt="",ue=pt(4,4),ut=ht({t:{value:ue.texture}},"varying vec2 u;uniform sampler2D t;void main(){vec3 c=texture2D(t,u).rgb;c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)/170.;gl_FragColor=vec4(c,1.);}");ut.renderOrder=-9,p.add(ut);let Re=new ye(T,mt);Re.frustumCulled=!1,S.add(Re);let de=new ye(new Rs(.998,.998,1,Ht,4,!0),new Ce({uniforms:P,transparent:!0,depthWrite:!0,vertexShader:at+"varying vec3 P;varying float k;void main(){k=position.y+.5;float t=Hs(position.xz);P=vec3(position.x,mix(low+.032,t,k),position.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}",fragmentShader:at+"varying vec3 P;varying float k;void main(){float t=Hs(P.xz),d=t-P.y,b=P.y-(low+.032);vec3 n=normalize(vec3(P.x,0.,P.z)),V=normalize(cameraPosition-P);float gr=texture(nt,vec3(P.xz*2.8,P.y*9.)).r*.6+texture(nt,vec3(P.xz*8.,P.y*22.)).r*.4;vec3 base9=mix(vec3(.80,.76,.70),vec3(.92,.88,.82),smoothstep(0.,.14,b));base9=mix(vec3(.44,.38,.31),base9,smoothstep(.003,.024,d));vec3 c=base9*(.94+.10*(gr-.5))*(amb*.96+sc*max(dot(n,sun),0.)*.46);c*=mix(.76,1.,smoothstep(0.,.028,d))*mix(.78,1.,smoothstep(0.,.045,b));c+=haze*.16*pow(1.-max(dot(n,V),0.),2.8)+sc*.08*pow(max(dot(n,sun),0.),3.);c=mix(c,haze,.10+.34*smoothstep(.12,0.,b));c=c/(1.+max(c-.80,0.)*.85);gl_FragColor=vec4(c,(1.-isl)*smoothstep(0.,.012,b+.002));}"}));de.frustumCulled=!1,de.renderOrder=1,S.add(de);let ie=[36,58,88][TIER],Wt=(m,A)=>{let E=[],C=[];for(let L=0;L<A;L++){let R=E.length/3;for(let D=0;D<=m;D++)for(let X=0;X<=Ht;X++)E.push(X/Ht*Math.PI*2,D/m,L);for(let D=0;D<m;D++)for(let X=0;X<Ht;X++){let nt=R+D*(Ht+1)+X;C.push(nt,nt+Ht+1,nt+1,nt+1,nt+Ht+1,nt+Ht+2)}}let F=new Te;return F.setAttribute("position",new me(E,3)),F.setIndex(C),F},Ot=`varying vec3 P;varying float k,top;
 float nz(vec3 p){return texture(nt,p).r;}
 float grain(vec3 p){return nz(p*vec3(1.1,1.7,1.1))*.52+nz(p*vec3(2.9,4.3,2.9)+.3)*.3+nz(p*vec3(6.7,9.1,6.7)+.7)*.18;}
 vec3 bed(float i){float h=fract(sin(i*91.7)*437.5),g=fract(sin(i*37.1)*913.3);vec3 c=h<.25?vec3(.62,.56,.49):h<.5?vec3(.70,.66,.59):h<.72?vec3(.55,.52,.49):vec3(.76,.72,.66);return c*(.93+.12*g);}
 void main(){vec3 V=normalize(cameraPosition-P),n=normalize(cross(dFdx(P),dFdy(P)));if(dot(n,V)<0.)n=-n;float e=.006,g0=grain(P);vec3 gr=vec3(grain(P+vec3(e,0.,0.)),grain(P+vec3(0.,e,0.)),grain(P+vec3(0.,0.,e)))-g0;n=normalize(n-gr*(LOW==1?5.:8.));
 vec2 d2=normalize(P.xz+1e-4),eu=vec2(d2.x*.985+1.,1.-d2.y*.985)*.5;float sea9=smoothstep(.35,.65,texture2D(wet,eu).r)*wk,d=top-P.y;
 float s=(P.y+.045*(nz(vec3(P.xz*.4,.2))-.5)*2.-.02*P.x)*13.+(nz(vec3(P.xz*1.1,P.y*1.6)+.5)-.5)*.9,i=floor(s),f=fract(s);vec3 c=mix(bed(i),bed(i+1.),smoothstep(.65,1.,f));c*=mix(.88,1.,smoothstep(0.,.18,f))*(1.-.06*smoothstep(.4,.6,fract(f*3.+g0)));
 c=mix(c,vec3(.52,.53,.55),smoothstep(.25,1.,k)*.45);c*=.84+.3*smoothstep(.28,.72,g0);
 float jag=(nz(vec3(P.xz*3.7,.3))-.5)*.022+(nz(vec3(P.xz*11.,.6))-.5)*.01;vec3 soil=mix(vec3(.38,.31,.25),vec3(.54,.44,.35),smoothstep(.008,.032,d+jag));c=mix(c,soil*(.88+.24*g0),(1.-smoothstep(.022,.05,d+jag))*(1.-sea9));
 vec3 turf=textureLod(sat,vec2(d2.x*.97+1.,1.-d2.y*.97)*.5,3.).rgb*lum(sat);c=mix(c,turf*vec3(.78,.86,.68),(1.-smoothstep(.005,.014,d+jag*.5))*(1.-sea9));
 c=mix(c,c*vec3(.68,.74,.78),sea9*(1.-smoothstep(.15,.7,k)));
 float sunl=max(dot(n,sun),0.),und=smoothstep(.01,.16,d),spec=pow(max(dot(reflect(-sun,n),V),0.),18.)*sea9;c=pow(c,vec3(1.04))*(amb*(.84+.16*n.y)*mix(1.,.88,und)+sc*sunl*mix(.52,.4,und)+haze*max(-n.y,0.)*.28)+sc*spec*.16;
 c+=haze*.12*pow(1.-max(dot(n,V),0.),3.);float mst=nz(vec3(P.xz*.8+time*.012,P.y*1.2-time*.008));c=mix(c,haze+sc*.04,clamp(.06+.48*smoothstep(.35,1.,k+(mst-.5)*.45),0.,1.));c=c/(1.+max(c-.82,0.)*.85);
 gl_FragColor=vec4(c,(1.-smoothstep(.64,1.02,k+(mst-.5)*.42))*isl);}`.replace("LOW",TIER?"0":"1"),se=new ye(Wt(ie,1),new Ce({uniforms:P,side:Ke,transparent:!0,vertexShader:at+`varying vec3 P;varying float k,top;float nz(vec3 p){return texture(nt,p).r;}void main(){vec2 d=vec2(sin(position.x),cos(position.x));k=position.y;top=Hs(d*.998)-.014*smoothstep(.3,.65,textureLod(wet,vec2(d.x*.985+1.,1.-d.y*.985)*.5,1.).r)*wk*step(1.,mx);float v=k,b=pow(max(0.,1.-v*(.22+.36*v)),.68),on=smoothstep(0.,.14,v);float y=mix(top,low-deep,v);
  float big=nz(vec3(d*.45*(.5+.5*b),v*.4+.1))-.5,mid=nz(vec3(d*1.1*b,y*1.4+.4))-.5,sm=nz(vec3(d*2.7*b,y*3.2))-.5;float seaTop=smoothstep(.3,.65,textureLod(wet,vec2(d.x*.985+1.,1.-d.y*.985)*.5,1.).r)*wk*step(1.,mx);float R=.998*b+on*(-.014-seaTop*.006+b*(big*.22+mid*.14+sm*.06));R=v<.001?.998-seaTop*.003:clamp(R,0.,mix(.998,.984,on));
  float sp=max(0.,nz(vec3(d*b*1.1,.63))-.42);y-=sp*.14*smoothstep(.3,.85,v)*smoothstep(0.,.35,b);P=vec3(d.x*R,y,d.y*R);gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}`,fragmentShader:at+Ot}));se.frustumCulled=!1,se.renderOrder=1.15,S.add(se);let Ee=(()=>{if(!TIER)return null;let m=[],A=[];for(let F=0;F<7;F++){let L=new Eo(1,TIER>1?6:4).attributes.position,R=F*2.39996+.5,D=.55+.42*(F*.618%1),X=.1+.13*((F*.414+.2)%1),nt=.012+.018*(F*.733%1)**2;for(let tt=0;tt<L.count;tt++)m.push(L.getX(tt),L.getY(tt),L.getZ(tt)),A.push(Math.sin(R)*D,-X,Math.cos(R)*D,nt)}let E=new Te;E.setAttribute("position",new me(m,3)),E.setAttribute("m",new me(A,4));let C=new ye(E,new Ce({uniforms:P,transparent:!0,vertexShader:at+"attribute vec4 m;varying vec3 P;varying float k,top;void main(){vec3 q=position;float a=time*.04*sign(m.x)+m.w*90.;q.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*q.xz;vec3 o=position*.24+m.xyz;float n=texture(nt,o).r*.65+texture(nt,o*2.7).r*.35;q*=(.4+1.1*n)*m.w;q.y*=q.y<0.?1.4:.8;P=vec3(m.x,low-deep*.55+m.y+.008*sin(time*.35+m.w*300.),m.z)+q;k=.42;top=P.y+1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}",fragmentShader:at+Ot}));return C.frustumCulled=!1,C.renderOrder=1,S.add(C),C})(),Xe=(TIER>1,2),fe=new ye(Wt([16,24,32][TIER],Xe),new Ce({uniforms:P,side:Ke,transparent:!0,depthWrite:!1,vertexShader:at+"varying vec3 P;varying float k,ly,an;void main(){vec2 d=vec2(sin(position.x),cos(position.x));k=position.y;ly=position.z;an=position.x/6.2831853;float t=k,L=mix(.40,.32,step(.5,ly)),wob=texture(nt,vec3(an*9.,t*.35-time*.10,ly*.3)).r-.5;float lip=smoothstep(0.,.18,t);float o=mix(.0004,.022+.012*ly,pow(t,.92))+wob*.018*lip*(1.+ly*.5);P=vec3(d.x*(.998+o),Hs(d*.998)-.014*smoothstep(.3,.65,textureLod(wet,vec2(d.x*.985+1.,1.-d.y*.985)*.5,1.).r)-L*pow(t,1.72),d.y*(.998+o));gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}",fragmentShader:at+`varying vec3 P;varying float k,ly,an;void main(){vec2 d=normalize(P.xz);float t=k,s=ly*.37;
  float n1=texture(nt,vec3(an*11.+s,t*.45-time*.18,s)).r,n2=texture(nt,vec3(an*37.+s,t*.85-time*.32,.3+s)).r,n3=texture(nt,vec3(an*97.+s,t*1.3-time*.48,.7+s)).r;
  float n=n1*.42+n2*.36+n3*.22,soft=texture(nt,vec3(an*5.3,.2,time*.01)).r;
  vec2 we=vec2(d.x*.985+1.,1.-d.y*.985)*.5;
  float w=smoothstep(.34,.68,mix(texture2D(wet,we).r,textureLod(wet,we,4.5).r,smoothstep(0.,.3,t))-t*.16+(n2-.5)*.35*smoothstep(0.,.25,t))*wk*step(1.,mx);
  if(w<.01)discard;
  float edgeIn=ly>.5?smoothstep(0.,.12,t):1.,edgeOut=1.-smoothstep(.36,.99,t+(n1-.5)*.42);
  float strand=smoothstep(mix(.22,.44,t),mix(.68,.78,t),n+(soft-.5)*.32);
  float a=ly>.5?smoothstep(.38,.74,n1*.65+soft*.35)*edgeIn*edgeOut*.24:mix(.86,strand*.68,smoothstep(.0,.28,t))*edgeIn*edgeOut;
  vec3 V=normalize(cameraPosition-P),N=normalize(vec3(d.x,.3,d.y)+(vec3(n2,n3,n1)-.5)*.6);
  float lit9=max(dot(N,sun),0.);
  vec3 tint=mix(mix(vec3(.07,.20,.28),vec3(.13,.32,.38),smoothstep(.0,.2,t))*(amb+sc*.38),vec3(.88,.94,.98)*(amb*.92+sc*(.18+.32*lit9)),smoothstep(.05,.62,t)*.72+n3*.2);
  tint=mix(tint,haze+sc*.04,smoothstep(.35,1.,t)*.6);
  tint=tint/(1.+max(tint-.82,0.)*.85);
  gl_FragColor=vec4(tint,a*w*isl);}`}));fe.frustumCulled=!1,fe.renderOrder=2,S.add(fe),await Li();let bt=[];for(let m=0;m<5;m++){let A=new ye(new Es(6,6),new Ce({uniforms:{...P,lay:b(m)},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv*6.-3.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:at+"varying vec2 u;uniform float lay;void main(){float r=length(u),a=time*(.012+lay*.004);vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*u;float n=texture(nt,vec3(q*.33,lay*.17+time*.004)).r*.6+texture(nt,vec3(q*1.05,lay*.23)).r*.4;float m=smoothstep(.4+lay*.025,.68,n)*smoothstep(2.3,.9,r)*smoothstep(.0,.35,r)*.5;vec3 c=mix(haze,vec3(1.),.62*(1.-.93*night));if(lay<.5){float s=.2*pow(max(0.,1.-r/1.1),1.6);float t=m+s*(1.-m);gl_FragColor=vec4(mix(vec3(.1,.17,.25),c,m/max(t,.001)),t);}else gl_FragColor=vec4(c,m);}"}));A.rotation.x=-Math.PI/2,A.renderOrder=m,A.material.depthTest=!1,bt.push(A),et.add(A)}let O=(m,A)=>{let E=new ye(new Ts(2.4,1,2.4),new Ce({uniforms:m,transparent:!0,depthWrite:!1,depthTest:!1,side:yn,vertexShader:"varying vec3 W;void main(){vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:at+"varying vec3 W;void main(){vec3 cam=cameraPosition,d=normalize(W-cam),a=vec3(-1.2,base,-1.2),b=vec3(1.2,base+th,1.2),t0=(a-cam)/d,t1=(b-cam)/d,lo=min(t0,t1),hi=max(t0,t1);float s=max(max(lo.x,lo.y),max(lo.z,0.)),e=min(hi.x,min(hi.y,hi.z));if(e<=s)discard;float st=(e-s)/float(cst);float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));float T=1.,mu=max(dot(d,sun),0.),ph=.32+.48*pow(mu,4.)+1.05*pow(mu,14.);vec3 c=vec3(0.);for(int i=0;i<cst;i++){vec3 p=cam+d*(s+st*(float(i)+j));float k=dens(p);if(k>.008){if(wisp<.5&&length(p.xz)<1.&&p.y<H(p.xz))break;float sh=cq>0?dens(p+sun*.03)+dens(p+sun*.07)+dens(p+sun*.13):dens(p+sun*.06)*2.4;float y=(p.y-base)/th;float pwd=mix(1.,1.-exp(-k*7.5),.5+.5*mu);vec3 l=amb*mix(vec3(.50,.58,.72),vec3(1.06,1.03,.99),y)+sc*(exp(-sh*1.85)+.34*exp(-sh*.42))*ph*pwd+haze*mix(.14,.05,y);/* at night cloud thins to a veil, and glows where there are towns beneath it */if(night>.01)l=mix(l,l*.8+vec3(1.,.66,.36)*lk*dot(textureLod(lit,vec2(p.x+1.,1.-p.z)*.5,6.).rgb,vec3(1.6))*(1.-.6*y),night);l=l/(1.+max(l-vec3(1.),vec3(0.))*.45);float A=1.-exp(-k*st*24.*(1.-.74*night));c+=T*A*l;T*=1.-A;if(T<.02)break;}}gl_FragColor=vec4(c,1.-T);}",premultipliedAlpha:!0,blending:Tr,blendSrc:Er,blendDst:Ki}));E.frustumCulled=!1;let C=new As,F=pt(4,4),L=ht({t:{value:F.texture}},"varying vec2 u;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,u);}",{transparent:!0,premultipliedAlpha:!0,blending:Tr,blendSrc:Er,blendDst:Ki});return C.add(E),L.renderOrder=A,p.add(L),E.userData={cs:C,t:F,q:L},E},Tt={...P,cov:b(0),base:b(.62),th:b(.09),wisp:b(1),cst:b(12)},wt=O(P,3),qt=O(Tt,6);await Li();let Xt=80,be=26,Se=new Float32Array(Xt*be*6),Le=new Float32Array(Xt*be*8),cn=[];for(let m=0;m<Xt;m++)for(let A=0;A<be-1;A++){let E=(m*be+A)*2;cn.push(E,E+1,E+2,E+1,E+3,E+2)}let De="attribute vec4 c;varying vec4 k;varying vec3 W;void main(){k=c;W=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",tn=(m,A,E)=>{let C=new Te;return C.setAttribute("position",new Ie(m,3)),C.setAttribute("c",new Ie(A,4)),C.setIndex(E),C},Mn=tn(Se,Le,cn),Ni=new ye(Mn,new Ce({uniforms:P,transparent:!0,depthWrite:!1,side:Ke,vertexShader:De,fragmentShader:at+"varying vec4 k;varying vec3 W;void main(){gl_FragColor=vec4(k.rgb,k.a*veil(W));}"}));Ni.frustumCulled=!1,Ni.renderOrder=2,S.add(Ni);let ia=Array.from({length:Xt},()=>({x:0,z:0,a:Math.random()**1.6*.17+.014,l:1+Math.random()})),Wn=210,Ls=460,Ns=0,ts=Wn+Ls+Ns,es=new Float32Array(ts*3),Ui=new Float32Array(ts*4),sa=new Float32Array(ts),ui=new Te;ui.setAttribute("position",new Ie(es,3)),ui.setAttribute("c",new Ie(Ui,4)),ui.setAttribute("s",new Ie(sa,1));let w=b(1),V=new Cs(ui,new Ce({uniforms:{px:w},transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 c;attribute float s;uniform float px;varying vec4 k;void main(){k=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=s*px/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec4 k;void main(){float r=length(gl_PointCoord-.5)*2.;float a=(exp(-r*r*5.)*.55+smoothstep(.34,.12,r))*smoothstep(1.,.7,r)*k.a;gl_FragColor=vec4(k.rgb*a,a*.62);}",blending:Tr,blendSrc:Er,blendDst:Ki}));V.frustumCulled=!1,V.renderOrder=4,p.add(V);let Z=Array.from({length:ts},()=>({x:0,y:0,z:0,l:1+Math.random(),v:.6+Math.random()*.8,p:Math.random()*6.28,o:null})),G=[],H=[],Rt=null;await Li();let Nt=new _n,Kt=new Ce({uniforms:P,side:Ke,transparent:!0,vertexShader:"attribute vec3 c;varying vec3 W,n,k;void main(){k=c;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:at+"varying vec3 W,n,k;void main(){vec3 V=normalize(cameraPosition-W),m=normalize(n),Hv=normalize(sun+V);if(dot(m,V)<0.)m=-m;float NdV=max(dot(m,V),0.),gls2=step(k.r+k.g+k.b,.6),rim=pow(1.-NdV,mix(3.2,2.2,gls2)),diff=max(dot(m,sun),0.),coat=pow(max(dot(m,Hv),0.),96.)*.28,sp=pow(max(dot(reflect(-sun,m),V),0.),mix(28.,72.,gls2))*(.42+gls2*1.15);vec3 refCol=mix(haze,skyt,clamp(reflect(-V,m).y*.85+.35,0.,1.));vec3 l=amb*mix(.64,.96,m.y*.5+.5)+sc*diff*mix(.64,.36,gls2)+sc*(sp+coat*(1.-gls2));vec3 col=k*l+mix(haze,amb,.4)*rim*.18*(1.-gls2);col=mix(col,col*1.02+refCol*rim*.78+sc*sp*.28,gls2);gl_FragColor=vec4(col/(1.+max(col-vec3(1.),vec3(0.))*.35),veil(W));}"}),$t=.01533,re=28,le=(m,A)=>{let E=[];for(let C=0;C<m.length-1;C++)for(let F=0;F<A;F++){let L=F/A,R=m[Math.max(0,C-1)],D=m[C],X=m[C+1],nt=m[Math.min(m.length-1,C+2)];E.push(D.map((tt,K)=>{let lt=X[K]-D[K],ft=C?(X[K]-R[K])/2:lt,yt=C<m.length-2?(nt[K]-D[K])/2:lt,Mt=lt===0?0:1;return D[K]+L*(Mt*ft)+L*L*(3*lt-Mt*(2*ft+yt))+L*L*L*(Mt*(ft+yt)-2*lt)}))}return E.push(m[m.length-1]),E},jt=[[0,0],[.02,.32],[.07,.62],[.16,.88],[.3,1],[.48,.9],[.68,.6],[.86,.26],[1,0]];function Je(m,A){let E=[],C=[],F=(_t,It,xt,Ut)=>{for(let St of[_t,It,xt])E.push(...St.map(pe=>pe*$t)),C.push(...Ut)},L=(_t,It,xt,Ut,St)=>{F(_t,It,xt,St),F(_t,xt,Ut,St)},R=m.paint,D=R.wing||[1,1,1],X=R.body||[1,1,1],nt=m.span/2,tt=[.1,.16,.21];for(let _t of[1,-1]){let It=[];for(let St=0;St<m.wing.length;St++){It.push(m.wing[St]);let pe=m.wing[St+1];if(pe&&m.wing[St][0]<R.from&&pe[0]>R.from){let te=(R.from-m.wing[St][0])/(pe[0]-m.wing[St][0]);It.push(m.wing[St].map((Yt,Me)=>Yt+(pe[Me]-Yt)*te))}}for(let St=0;St<It.length-1;St++){let[pe,te]=[It[St],It[St+1]],Yt=pe[0]>=R.from-.001?A||R.tip:D,Me=(oe,We,bn)=>[_t*oe[0]*nt,oe[3]+bn*oe[2]*.085,oe[1]+oe[2]*We];for(let oe=0;oe<jt.length-1;oe++){let[We,bn]=[jt[oe],jt[oe+1]];L(Me(pe,...We),Me(te,...We),Me(te,...bn),Me(pe,...bn),Yt)}L(Me(pe,0,0),Me(te,0,0),Me(te,1,0),Me(pe,1,0),Yt)}{let St=It.at(-1),pe=A||R.tip,te=(Yt,Me)=>[_t*St[0]*nt,St[3]+Me*St[2]*.085,St[1]+St[2]*Yt];for(let Yt=1;Yt<jt.length-1;Yt++)F(te(...jt[0]),te(...jt[Yt]),te(...jt[Yt+1]),pe)}let xt=m.tail,Ut=R.tail||[1,1,1];L([0,xt.y,xt.z],[_t*xt.s,xt.y+.02,xt.z+.12],[_t*xt.s,xt.y+.02,xt.z+.12+xt.t],[0,xt.y,xt.z+xt.c],Ut)}let K=m.fin;for(let _t=1;_t<K.length-1;_t++)F([0,K[0][1],K[0][0]],[0,K[_t][1],K[_t][0]],[0,K[_t+1][1],K[_t+1][0]],R.rudder||X);let lt=(_t,It,xt,Ut)=>Array.from({length:re},(St,pe)=>{let te=pe/re*o,Yt=Math.cos(te);return[Math.sin(te)*It,(xt+Ut)/2+Yt*(xt-Ut)/2,_t]}),ft=le(m.body,6);for(let _t=0;_t<ft.length-1;_t++){let It=lt(...ft[_t]),xt=lt(...ft[_t+1]),Ut=R.nose&&ft[_t+1][0]<R.noseTo+.2?R.nose:X;for(let St=0;St<re;St++)L(It[St],xt[St],xt[(St+1)%re],It[(St+1)%re],Ut)}for(let[_t,It,xt,Ut,St]of m.can)for(let pe=0;pe<14;pe++){let te=oe=>{let We=Math.sin(Math.PI*Math.min(.97,Math.max(.03,oe)))**.6;return Array.from({length:15},(bn,ci)=>{let Ln=(ci/14-.5)*Math.PI;return[Math.sin(Ln)*xt*We,St+Math.cos(Ln)*(Ut-St)*We,_t+(It-_t)*oe]})},Yt=te(pe/14),Me=te((pe+1)/14);for(let oe=0;oe<14;oe++)L(Yt[oe],Me[oe],Me[oe+1],Yt[oe+1],tt)}let yt=new Te;yt.setAttribute("position",new me(E,3)),yt.setAttribute("c",new me(C,3)),yt.computeVertexNormals();let Mt=new ye(yt,Kt);Mt.renderOrder=5,Mt.frustumCulled=!1;let gt=m.wing.at(-1);return Mt.userData.tip=[nt*$t,gt[3]*$t,(gt[1]+gt[2]*.6)*$t],Mt}let Be={},Pe=null,Un=VIEW.glider,He=()=>{let m=VIEW.glider;Be[m]&&Be[m].userData.tc!==VIEW.tips&&(Nt.remove(Be[m]),Be[m].geometry.dispose(),Be[m]=null),Be[m]||(Be[m]=Je(GLIDERS[m],hexRGB(tipOf(m))),Be[m].userData.tc=VIEW.tips,Nt.add(Be[m]));for(let A in Be)Be[A]&&(Be[A].visible=A===m);Pe=Be[m]},ae=new _n;S.add(ae);let Cr=(()=>{let m=[],A=[],E=(nt,tt,K,lt)=>{for(let ft of[nt,tt,K])m.push(...ft),A.push(...lt)},C=(nt,tt,K,lt,ft)=>{E(nt,tt,K,ft),E(nt,K,lt,ft)},F=[.96,.95,.92],L=[.26,.22,.19],R=[1,.99,.96],D=[.78,.28,.2];C([-.004,.001,-.011],[.004,.001,-.011],[.003,.001,.008],[-.003,.001,.008],L),E([0,.001,.015],[.003,.001,.008],[-.003,.001,.008],L),C([-.004,.001,-.011],[-.0035,.003,-.011],[.0035,.003,-.011],[.004,.001,-.011],F),C([-.004,.001,-.011],[-.003,.001,.008],[-.003,.003,.008],[-.0035,.003,-.011],F),C([.004,.001,-.011],[.0035,.003,-.011],[.003,.003,.008],[.003,.001,.008],F),E([0,.003,.015],[0,.001,.015],[.003,.001,.008],F),E([0,.003,.015],[-.003,.001,.008],[0,.001,.015],F),E([0,.003,.015],[.003,.001,.008],[.003,.003,.008],F),E([0,.003,.015],[-.003,.003,.008],[-.003,.001,.008],F),C([-.002,.003,-.004],[.002,.003,-.004],[.0018,.0048,.002],[-.0018,.0048,.002],D),C([-5e-4,.004,.0012],[5e-4,.004,.0012],[4e-4,.029,.0012],[-4e-4,.029,.0012],L),C([0,.006,.001],[0,.0068,.001],[.0012,.0068,-.0095],[.0012,.006,-.0095],L),C([0,.0068,.001],[.0018,.013,-.003],[.0012,.006,-.0095],[.0014,.017,-.002],R),E([0,.0068,.001],[0,.0285,.001],[.0014,.017,-.002],R),E([.0014,.017,-.002],[0,.0285,.001],[.0012,.006,-.0095],R),E([0,.0052,.0028],[0,.023,.0018],[.0012,.011,.0085],R),E([.0012,.011,.0085],[0,.023,.0018],[6e-4,.005,.0138],R);let X=new Te;return X.setAttribute("position",new me(m,3)),X.setAttribute("c",new me(A,3)),X.computeVertexNormals(),X})(),Ye=new Ce({uniforms:P,side:Ke,vertexShader:"attribute vec3 c;varying vec3 k,n,W;void main(){k=c;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:at+"varying vec3 k,n,W;void main(){vec3 m=normalize(n),V=normalize(cameraPosition-W);if(dot(m,V)<0.)m=-m;vec3 l=amb*(.78+.22*m.y)+sc*max(dot(m,sun),0.)*.65;gl_FragColor=vec4(min(k*l,vec3(1.05)),1.);}"}),di=new Ce({transparent:!0,depthWrite:!1,side:Ke,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){float edge=smoothstep(0.,.18,u.x)*smoothstep(1.,.82,u.x);float side=smoothstep(.15,.48,abs(u.x-.5)*2.);float fade=(1.-u.y)*(1.-u.y)*smoothstep(0.,.15,u.y);gl_FragColor=vec4(1.,1.,1.,fade*(.24+.32*side)*edge);}"}),ra=(()=>{let m=new Te;return m.setAttribute("position",new me([0,.0015,-.009,-.009,.0015,-.062,0,.0015,-.058,0,.0015,-.009,0,.0015,-.058,.009,.0015,-.062],3)),m.setAttribute("uv",new me([.5,0,0,1,.5,1,.5,0,.5,1,1,1],2)),m})(),Bn=[],Us=()=>{for(let A of Bn)ae.remove(A.m);if(Bn.length=0,!Oe||!wetAt)return;let m=[];for(let A=0;A<140&&m.length<5;A++){let E=A*2.39996+.2,C=.24+.62*(A*.618%1),F=Math.cos(E)*C,L=Math.sin(E)*C;if(wetAt(F,L)!==!0)continue;let R=!0;for(let D=0;D<6;D++)if(wetAt(F+Math.cos(D*1.05)*.035,L+Math.sin(D*1.05)*.035)!==!0){R=!1;break}!R||m.some(D=>Math.hypot(D[0]-F,D[1]-L)<.22)||m.push([F,L])}for(let A=0;A<m.length;A++){let E=new _n,C=new ye(Cr,Ye),F=new ye(ra,di);E.add(C),E.add(F),ae.add(E);let[L,R]=m[A];Bn.push({m:E,cx:L,cz:R,r:.035+.025*(A%3),sp:.045+.02*(A%2),ph:A*1.9,dir:A%2?1:-1,sz:.65+.28*(A%3)})}},Qe=new _n;S.add(Qe);let fi=(()=>{let m=[],A=[],E=(K,lt,ft,yt)=>{for(let Mt of[K,lt,ft])m.push(...Mt),A.push(...yt)},C=(K,lt,ft,yt,Mt)=>{E(K,lt,ft,Mt),E(K,ft,yt,Mt)},F=[.1,.16,.21],L=[.24,.3,.34],R=[[.042,0,.001,.001],[-.036,.002,.008,.006]],D=[[.04,0,.002,.002],[.034,.001,.007,.005],[.022,.003,.012,.009],[.006,.004,.014,.011],[-.012,.003,.011,.009],[-.028,.001,.006,.005],[-.04,0,.0025,.0025]],X=12,nt=([K,lt,ft,yt])=>Array.from({length:X},(Mt,gt)=>{let _t=gt/X*o;return[Math.cos(_t)*ft,lt+Math.sin(_t)*yt,K]});for(let K=0;K<D.length-1;K++){let lt=nt(D[K]),ft=nt(D[K+1]);for(let yt=0;yt<X;yt++){let Mt=Math.sin(yt/X*o)<0?L:F;C(lt[yt],ft[yt],ft[(yt+1)%X],lt[(yt+1)%X],Mt)}}for(let K of[-1,1])C([K*.01,-.001,.014],[K*.011,-.001,.004],[K*.034,-.005,-.006],[K*.028,-.003,.002],F);E([0,.011,-.004],[0,.02,-.012],[0,.008,-.018],F),E([0,0,-.038],[-.025,.002,-.054],[-.004,0,-.048],F),E([0,0,-.038],[-.004,0,-.048],[0,.001,-.044],F),E([0,0,-.038],[0,.001,-.044],[.004,0,-.048],F),E([0,0,-.038],[.004,0,-.048],[.025,.002,-.054],F);let tt=new Te;return tt.setAttribute("position",new me(m,3)),tt.setAttribute("c",new me(A,3)),tt.computeVertexNormals(),tt})(),Rr=()=>new Ce({uniforms:{sun:P.sun,amb:P.amb,sc:P.sc,wAl:{value:0}},side:Ke,transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 c;varying vec3 k,n,W;void main(){k=c;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"uniform vec3 sun,amb,sc;uniform float wAl;varying vec3 k,n,W;void main(){vec3 m=normalize(n),V=normalize(cameraPosition-W);if(dot(m,V)<0.)m=-m;float dl=max(dot(m,sun),0.),sp=pow(max(dot(reflect(-sun,m),V),0.),36.)*.65;vec3 l=k*(amb*.85+sc*dl*.55)+sc*sp*vec3(.92,.96,1.);gl_FragColor=vec4(min(l,vec3(1.05)),wAl);}"}),pn=document.createElement("canvas");pn.width=pn.height=32;let ns=pn.getContext("2d"),Ds=ns.createRadialGradient(16,16,0,16,16,16);Ds.addColorStop(0,"rgba(242,249,255,0.88)"),Ds.addColorStop(.5,"rgba(220,238,250,0.38)"),Ds.addColorStop(1,"rgba(220,238,250,0)"),ns.fillStyle=Ds,ns.fillRect(0,0,32,32);let aa=new Sr({map:new Ii(pn),transparent:!0,opacity:0,depthWrite:!1}),Di=[],Ol=()=>{for(let m of Di)Qe.remove(m.m,m.sp);if(Di.length=0,!(!Oe||!wetAt))for(let m=0;m<160&&Di.length<2;m++){let A=m*2.39996+1.1,E=.38+.42*(m*.618%1),C=Math.cos(A)*E,F=Math.sin(A)*E;if(wetAt(C,F)!==!0)continue;let L=!0;for(let nt=0;nt<6;nt++)if(wetAt(C+Math.cos(nt*1.05)*.08,F+Math.sin(nt*1.05)*.08)!==!0){L=!1;break}if(!L||Di.some(nt=>Math.hypot(nt.x-C,nt.z-F)<.36))continue;let R=Rr(),D=new ye(fi,R),X=new $r(aa.clone());X.scale.set(.024,.044,1),Qe.add(D,X),Di.push({m:D,wm:R,sp:X,x:C,z:F,ang:m*2.1+.4,t:m*9.5+3,cyc:20+m*7,rip:!1})}},pd=m=>{let A=Oe&&Vn&&state==="ok"&&P.mx.value>=.99&&Pt.wk>.25&&n<=12e3&&Di.length>0;if(Qe.visible=A,!A){for(let C of Di)C.wm.uniforms.wAl.value=0,C.sp.material.opacity=0,C.m.visible=C.sp.visible=!1;return}let E=Math.max(.38,Math.min(.78,Ge*.62));for(let C of Di){C.t=(C.t+m)%C.cyc;let F=C.t/6.2;if(F<1){let L=Math.sin(F*Math.PI),R=Math.sin(F*Math.PI),D=h(C.x,C.z);C.m.visible=!0,C.m.position.set(C.x,D-.009+L*.011,C.z),C.m.rotation.set(-Math.cos(F*Math.PI)*.32,C.ang,0,"YXZ"),C.m.scale.setScalar(E),C.wm.uniforms.wAl.value=Math.min(.92,R*R*1.6)*Pt.wk;let X=F>.26&&F<.7?Math.sin((F-.26)/.44*Math.PI):0;C.sp.visible=X>.02,C.sp.position.set(C.x+Math.sin(C.ang)*.012*E,D+.008+X*.018*E,C.z+Math.cos(C.ang)*.012*E),C.sp.scale.set(.02+X*.018,.032+X*.028,1),C.sp.material.opacity=X*.48*Pt.wk,F>.24&&!C.rip&&(C.rip=!0,cc(C.x,C.z,.65))}else C.m.visible=C.sp.visible=!1,C.wm.uniforms.wAl.value=0,C.sp.material.opacity=0,C.rip=!1}},pi=new _n;S.add(pi);let No=(m,A)=>new Ce({uniforms:{sun:P.sun,amb:P.amb,sc:P.sc,bc:{value:new we(m)},map:{value:A||null},hasM:{value:A?1:0}},side:A?Ke:hi,vertexShader:"varying vec3 vN,vV;varying vec2 vU;void main(){vU=uv;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"uniform vec3 sun,amb,sc,bc;uniform sampler2D map;uniform float hasM;varying vec3 vN,vV;varying vec2 vU;void main(){vec3 n=normalize(vN);if(dot(n,vV)<0.)n=-n;vec3 base=hasM>.5?texture2D(map,vU).rgb:bc;float d=max(dot(n,sun),0.);vec3 l=amb*(.68+.28*n.y)+sc*d*.62;gl_FragColor=vec4(min(base*l,vec3(1.08)),1.);}"}),Uo=No(8161426),md=No(5661292),Do=new ye(new To(.0075,16),new ji({color:1779762,transparent:!0,opacity:.26,depthWrite:!1}));Do.rotation.x=-Math.PI/2,Do.position.y=6e-4,pi.add(Do);let zl=new ye(new Rs(8e-4,.0013,.044,8),md);zl.position.y=.022,pi.add(zl);let Bl=new ye(new Ao(.0014,8,8),Uo);Bl.position.y=.044,pi.add(Bl);let is=new _n;is.position.y=.041,pi.add(is);let Fo=new ye(new Rs(45e-5,45e-5,.007,6),Uo);Fo.rotation.x=Math.PI/2,Fo.position.z=.0035,is.add(Fo);let kl=new ye(new Co(.0046,45e-5,6,16),Uo);kl.position.z=.0068,is.add(kl);let oa=document.createElement("canvas");oa.width=32,oa.height=64;let ca=oa.getContext("2d");["#d84a1e","#f4f1ea","#d84a1e","#f4f1ea","#d84a1e"].forEach((m,A)=>{let E=A*12.8;ca.fillStyle=m,ca.fillRect(0,E,32,13),ca.fillStyle="rgba(20,30,40,.16)",ca.fillRect(0,E+12.2,32,.8)});let Pr=new Rs(.0047,.0019,.031,14,7,!0);Pr.rotateX(-Math.PI/2),Pr.translate(0,0,.0223);let Oo=new Float32Array(Pr.attributes.position.array),gd=new ye(Pr,No(16777215,new Ii(oa)));is.add(gd);let xd=(m,A)=>{let E=Pr.attributes.position,C=.0011+.0014*Math.min(1,A/8),F=4.2+A*.55;for(let L=0;L<E.count;L++){let R=Oo[L*3+2],D=Math.max(0,(R-.0068)/.031),X=-D*D*.0032*Math.exp(-A/7);E.setY(L,Oo[L*3+1]+X+Math.sin(m*F-D*4.6)*C*D),E.setX(L,Oo[L*3]+Math.cos(m*F*.7-D*3.8)*C*.35*D)}E.needsUpdate=!0},Vl=4,Hl=new Float32Array(Vl*18),zo=new Te;zo.setAttribute("position",new Ie(Hl,3));let Ir=new ye(zo,new ji({color:16448767,side:Ke}));Ir.frustumCulled=!1,Ir.renderOrder=2,p.add(Ir);let Ae=null,qn=null,Fs=null,ss=null,la=null,Os=null,ha=null,Gl=0,Bo=6,ko=!1,Wl=(m,A,E)=>{let C=Math.floor(m.sampleRate*A),F=m.createBuffer(1,C,m.sampleRate),L=F.getChannelData(0),R=0,D=0,X=0;for(let tt=0;tt<C;tt++){let K=Math.random()*2-1;E?(R=.99765*R+K*.099046,D=.963*D+K*.2965164,X=.57*X+K*1.0526913,L[tt]=(R+D+X+K*.1848)*.16):L[tt]=K*.25}let nt=Math.floor(m.sampleRate*.15);for(let tt=0;tt<nt;tt++){let K=tt/nt;L[tt]*=K,L[C-1-tt]*=K}return F},vd=()=>{if(!Ae||!qn||Ae.state!=="running")return;let m=Ae.currentTime,A=1+(Math.random()>.45?1:0),E=2300+Math.random()*1100;for(let C=0;C<A;C++){let F=m+C*(.11+Math.random()*.07),L=Ae.createOscillator(),R=Ae.createGain();L.type="sine",L.frequency.setValueAtTime(E,F),L.frequency.exponentialRampToValueAtTime(E*(1.12+Math.random()*.15),F+.035),L.frequency.exponentialRampToValueAtTime(E*.88,F+.095),R.gain.setValueAtTime(0,F),R.gain.linearRampToValueAtTime(.011+Math.random()*.005,F+.015),R.gain.exponentialRampToValueAtTime(1e-4,F+.11),L.connect(R).connect(qn),L.onended=()=>{L.disconnect(),R.disconnect()},L.start(F),L.stop(F+.12)}},_d=(m,A=.016)=>{if(!(VIEW.sound&&!document.hidden&&Oe&&Vn&&state==="ok"&&!An)){qn&&Ae&&qn.gain.setTargetAtTime(0,Ae.currentTime,.35),ko=!1;return}if(!Ae)try{Ae=new(window.AudioContext||window.webkitAudioContext);let nt=Wl(Ae,6,!0),tt=Wl(Ae,4,!1),K=Ae.createBiquadFilter();K.type="lowpass",K.frequency.value=3200,qn=Ae.createGain(),qn.gain.value=0,qn.connect(K).connect(Ae.destination);let lt=Ae.createBufferSource();lt.buffer=nt,lt.loop=!0,ss=Ae.createBiquadFilter(),ss.type="bandpass",ss.frequency.value=300,ss.Q.value=.7,Fs=Ae.createGain(),Fs.gain.value=0,lt.connect(ss).connect(Fs).connect(qn);let ft=Ae.createOscillator(),yt=Ae.createGain(),Mt=Ae.createGain();ft.frequency.value=.09,yt.gain.value=120,Mt.gain.value=.012,ft.connect(yt).connect(ss.frequency),ft.connect(Mt).connect(Fs.gain);let gt=Ae.createOscillator(),_t=Ae.createGain();gt.frequency.value=.21,_t.gain.value=.005,gt.connect(_t).connect(Fs.gain);let It=Ae.createBufferSource();It.buffer=nt,It.loop=!0,Os=Ae.createBiquadFilter(),Os.type="bandpass",Os.frequency.value=260,Os.Q.value=.55,la=Ae.createGain(),la.gain.value=0,It.connect(Os).connect(la).connect(qn);let xt=Ae.createBufferSource();xt.buffer=tt,xt.loop=!0;let Ut=Ae.createBiquadFilter(),St=Ae.createBiquadFilter();Ut.type="highpass",Ut.frequency.value=900,St.type="lowpass",St.frequency.value=3600,ha=Ae.createGain(),ha.gain.value=0,xt.connect(Ut).connect(St).connect(ha).connect(qn),lt.start(),ft.start(),gt.start(),It.start(0,1.7),xt.start()}catch{return}if(Ae.state==="suspended"){ko||(ko=!0,Ae.resume().catch(()=>{}));return}let C=Ae.currentTime;qn.gain.setTargetAtTime(1,C,.45);let F=m<.4?.004:Math.min(.095,.01+m*.0068);Fs.gain.setTargetAtTime(F,C,.4),ss.frequency.setTargetAtTime(220+m*24,C,.4);let L=zt.wk>.1||!!place.sea;Gl+=A*(.9+.2*Math.sin(C*.11));let R=Gl/7.5%1,D=R<.38?Math.sin(R/.38*Math.PI*.5)**1.6:Math.cos((R-.38)/.62*Math.PI*.5)**2.4;la.gain.setTargetAtTime(L?.015+.062*D:0,C,L?.18:.6),Os.frequency.setTargetAtTime(190+480*D,C,.2);let X=zt.rain>=.1&&Pt.snow<=.3;ha.gain.setTargetAtTime(X?Math.min(.055,.018+zt.rain*.012):0,C,.8),!place.sea&&zt.night<.25&&zt.rain<.1&&zt.sun>280&&zt.fly>.5&&(Bo-=A,Bo<=0&&(vd(),Bo=7+Math.random()*12))},yd=m=>{if(!Bn.length){ae.visible=!1;return}if(ae.visible=Oe&&Vn&&state==="ok"&&P.mx.value>=.99&&Pt.wk>.25,!ae.visible)return;let A=Math.max(.82,Math.min(1.75,Ge*1.4))*Math.min(1,(Pt.wk-.25)*2.5);for(let E of Bn){let C=m*E.sp*E.dir+E.ph,F=E.cx+Math.cos(C)*E.r,L=E.cz+Math.sin(C)*E.r,R=-Math.sin(C)*E.dir,D=Math.cos(C)*E.dir,X=h(F,L)+.001;E.m.position.set(F,X+.001*Math.sin(m*1.1+E.ph),L),E.m.rotation.set(Math.sin(m*.9+E.ph)*.05,Math.atan2(R,D),Math.cos(m*.7+E.ph)*.07,"YXZ"),E.m.scale.setScalar(E.sz*A)}},kn=new _n;p.add(kn);let Md=(()=>{let m=[],A=[],E=[],C=(xt,Ut,St,pe,te=[0,0],Yt=[0,0],Me=[0,0])=>{for(let[oe,We]of[[xt,te],[Ut,Yt],[St,Me]])m.push(...oe),A.push(...pe),E.push(...We)},F=(xt,Ut,St,pe,te,Yt=0,Me=0,oe=1,We=1)=>{C(xt,Ut,St,te,[Yt,Me],[oe,Me],[oe,We]),C(xt,St,pe,te,[Yt,Me],[oe,We],[Yt,We])},L=[[.98,.95,.89],[.85,.36,.2],[.98,.95,.89],[.3,.45,.58]],R=28,D=[[.011,.002],[.015,.01],[.022,.022],[.03,.036],[.037,.05],[.041,.064],[.042,.076],[.04,.086],[.035,.095],[.027,.102],[.016,.107],[.006,.109],[0,.11]],X=(xt,Ut)=>{let[St,pe]=D[Math.min(D.length-1,xt)],te=Ut/R*o,Yt=1+.028*Math.abs(Math.sin(Ut/R*Math.PI*14));return[Math.cos(te)*St*Yt,pe-.022,Math.sin(te)*St*Yt]};for(let xt=0;xt<D.length-1;xt++)for(let Ut=0;Ut<R;Ut++){let St=L[Math.floor(Ut/2)%4];F(X(xt,Ut),X(xt,Ut+1),X(xt+1,Ut+1),X(xt+1,Ut),St,Ut/R,xt/(D.length-1),(Ut+1)/R,(xt+1)/(D.length-1))}let nt=[.22,.2,.19];for(let xt=0;xt<R;xt++){let Ut=xt/R*o,St=(xt+1)/R*o;F([Math.cos(Ut)*.011,-.02,Math.sin(Ut)*.011],[Math.cos(St)*.011,-.02,Math.sin(St)*.011],[Math.cos(St)*.012,-.014,Math.sin(St)*.012],[Math.cos(Ut)*.012,-.014,Math.sin(Ut)*.012],nt)}let tt=.0085,K=.0085,lt=-.048,ft=-.034,yt=[.48,.33,.19],Mt=[.3,.2,.11];F([-tt,lt,-K],[tt,lt,-K],[tt,ft,-K],[-tt,ft,-K],yt),F([tt,lt,-K],[tt,lt,K],[tt,ft,K],[tt,ft,-K],yt),F([tt,lt,K],[-tt,lt,K],[-tt,ft,K],[tt,ft,K],yt),F([-tt,lt,K],[-tt,lt,-K],[-tt,ft,-K],[-tt,ft,K],yt),F([-tt,lt,-K],[-tt,lt,K],[tt,lt,K],[tt,lt,-K],Mt),F([-tt-.001,ft-.002,-K-.001],[tt+.001,ft-.002,-K-.001],[tt+.001,ft+.001,-K-.001],[-tt-.001,ft+.001,-K-.001],Mt),F([tt+.001,ft-.002,-K-.001],[tt+.001,ft-.002,K+.001],[tt+.001,ft+.001,K+.001],[tt+.001,ft+.001,-K-.001],Mt),F([tt+.001,ft-.002,K+.001],[-tt-.001,ft-.002,K+.001],[-tt-.001,ft+.001,K+.001],[tt+.001,ft+.001,K+.001],Mt),F([-tt-.001,ft-.002,K+.001],[-tt-.001,ft-.002,-K-.001],[-tt-.001,ft+.001,-K-.001],[-tt-.001,ft+.001,K+.001],Mt);let gt=[.22,.21,.2];for(let[xt,Ut]of[[-1,-1],[1,-1],[1,1],[-1,1]])F([xt*tt,ft,Ut*K],[xt*tt+7e-4,ft,Ut*K],[xt*.0105,-.02,Ut*.0105+7e-4],[xt*.0105,-.02,Ut*.0105],gt);let _t=new Te;_t.setAttribute("position",new me(m,3)),_t.setAttribute("c",new me(A,3)),_t.setAttribute("uv",new me(E,2)),_t.computeVertexNormals();let It=new ye(_t,new Ce({uniforms:P,side:Ke,transparent:!0,vertexShader:"attribute vec3 c;varying vec3 k,n,W;varying vec2 u9;void main(){k=c;u9=uv;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:at+"varying vec3 k,n,W;varying vec2 u9;void main(){vec3 m=normalize(n),V=normalize(cameraPosition-W);if(dot(m,V)<0.)m=-m;float dl=max(dot(m,sun),0.),bk=pow(max(dot(-V,sun),0.),2.5)*(1.-abs(dot(m,V)))*.35;float seam=1.-.08*smoothstep(.92,1.,abs(sin(u9.y*3.14159*6.)));vec3 l=amb*(.78+.22*m.y)+sc*(dl*.62+bk)+haze*.12*pow(1.-max(dot(m,V),0.),2.5);gl_FragColor=vec4(min(k*l*seam,vec3(1.06)),veil(W));}"}));return It.renderOrder=4.8,It.frustumCulled=!1,It})();kn.add(Md);let ua=document.createElement("canvas");ua.width=ua.height=64;let Vo=ua.getContext("2d"),da=Vo.createRadialGradient(32,32,0,32,32,32);da.addColorStop(0,"rgba(255,214,140,1)"),da.addColorStop(.4,"rgba(255,148,68,.55)"),da.addColorStop(1,"rgba(255,120,40,0)"),Vo.fillStyle=da,Vo.fillRect(0,0,64,64);let ql=new Sr({map:new Ii(ua),transparent:!0,opacity:0,depthWrite:!1,blending:xr}),Ho=new $r(ql);Ho.position.set(0,.018,0),Ho.scale.set(.056,.056,1),kn.add(Ho);let Fi=0,bd=(m,A,E)=>{let C=Oe&&Vn&&state==="ok"&&VIEW.balloon&&zt.bal>.5;if(Fi+=((C?1:0)-Fi)*(ke?1:1-Math.exp(-m*1.8)),kn.visible=Fi>.02,!kn.visible)return;let F=A*.022+1.2,L=.88+.03*Math.sin(A*.04),R=Math.cos(F)*L,D=Math.sin(F)*L,X=Pt.cov>.12?Math.max(.26,P.base.value-.08):.46,nt=Math.max(h(R,D)+.16,Math.min(X,.28+.05*Math.sin(A*.12+.5)));kn.position.set(R,nt*E,D),kn.rotation.set(Math.sin(A*.25)*.025,A*.035,Math.cos(A*.21)*.025),kn.scale.setScalar(1.22*Ge*Fi);let tt=.5+.5*Math.sin(A*1.1)**6;ql.opacity=(Pt.tw*.45+Pt.night*.65)*(.35+.65*tt)*Fi};He(),p.add(Nt);let mi=90,Xl=(m,A,E,C,F,L,R)=>{let D=new _n,X=new Float32Array(mi*12),nt=new Float32Array(mi*16),tt=[];for(let ft=0;ft<2;ft++)for(let yt=0;yt<mi-1;yt++){let Mt=(ft*mi+yt)*2;tt.push(Mt,Mt+1,Mt+2,Mt+1,Mt+3,Mt+2)}let K=tn(X,nt,tt),lt=new ye(K,Yl);return lt.frustumCulled=!1,lt.renderOrder=4.5,D.visible=lt.visible=!1,p.add(D,lt),{g:D,mesh:null,tp:X,tc:nt,tg:K,tr:lt,hist:[],hacc:0,cpAcc:0,mode:m,ph:A,rm:E,vm:C,lo:F,hi:L,sm:R,F:{r:0,v:0,p:0,x:Math.cos(A)*.3,y:(F+L)*.5,z:Math.sin(A)*.3,a:A+1.5,b:0,vy:0,up:m==="high",c:[Math.cos(A)*.24,Math.sin(A)*.24],top:L,s:0,t:A,ang:A+.7,sm:R}}},Yl=new Ce({uniforms:P,transparent:!0,depthWrite:!1,side:Ke,vertexShader:De,fragmentShader:at+"varying vec4 k;varying vec3 W;void main(){gl_FragColor=vec4(k.rgb,k.a*veil(W));}"}),zs=[Xl("high",2.1,1.55,.88,.6,.86,.88),Xl("fig8",4.2,.78,1.08,.09,.24,.82)],Zl=()=>{for(let m of zs)m.mesh&&m.mesh.geometry!==Pe.geometry&&(m.g.remove(m.mesh),m.mesh=null),!m.mesh&&Pe&&(m.mesh=new ye(Pe.geometry,Kt),m.mesh.renderOrder=5,m.mesh.frustumCulled=!1,m.g.add(m.mesh))},Oi=96,rs=new Float32Array(Oi*3),fa=new Float32Array(Oi),Go=new Float32Array(Oi),Bs=Array.from({length:Oi},()=>[0,0,0]),Lr=new Float32Array(Oi),pa=new Float32Array(Oi);Lr.fill(99),pa.fill(1);let Sd=0,Wo=0,as=new Te;as.setAttribute("position",new Ie(rs,3)),as.setAttribute("al",new Ie(fa,1)),as.setAttribute("sz",new Ie(Go,1));let wd=new Ce({uniforms:{px:w},transparent:!0,depthWrite:!1,vertexShader:"attribute float al,sz;uniform float px;varying float vA;void main(){vA=al;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=max(0.,sz*px/max(-mv.z,.2));gl_Position=projectionMatrix*mv;}",fragmentShader:"varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,d);a=a*a*vA;if(a<.005)discard;gl_FragColor=vec4(.98,.99,1.,a);}"}),ma=new Cs(as,wd);ma.frustumCulled=!1,ma.renderOrder=4.6,p.add(ma);let qo=(m,A,E,C,F)=>{let L=Sd++%Oi;rs[L*3]=m.x,rs[L*3+1]=m.y,rs[L*3+2]=m.z,Bs[L][0]=A+(Math.random()-.5)*.012,Bs[L][1]=E+.006+Math.random()*.008,Bs[L][2]=C+(Math.random()-.5)*.012,Lr[L]=0,pa[L]=1.2+Math.random()*.8,Go[L]=F,fa[L]=0};Zl(),window.view3=()=>{let m=Un;if(Un=VIEW.glider,m!==Un){ln=[];for(let A of zs)A.hist=[]}He(),Zl(),ec=VIEW.spin,Cn=!0};let Jl=7,Kl=new Float32Array(Jl*18),Xo=new Te;Xo.setAttribute("position",new Ie(Kl,3));let Nr=new ye(Xo,new ji({color:8016436,side:Ke}));Nr.frustumCulled=!1,Nr.renderOrder=2,p.add(Nr);function Td(m,A){if(Nr.visible=Oe&&Vn&&state==="ok"&&zt.night<.3&&(G.length>8||H.length>0)&&zt.rain<.1,!!Nr.visible){if(!Rt){Rt=[];for(let E=0;E<3;E++)Rt.push(H.length?H[E%H.length]:G[(E*.31+.2)*G.length|0])}for(let E=0;E<Jl;E++){let C=Rt[E%3],F=(.028+.01*(E%4))*Ge,L=m*(.55+.07*(E%5))*(E%2?1:-1)+E*2.4,R=E%2?1:-1,D=C[0]+Math.cos(L)*F,X=C[1]+Math.sin(L)*F,nt=(h(C[0],C[1])+.085+.03*(E%3)+.014*Math.sin(m*.3+E))*A,tt=.0105*Ge*(An?.45:1),K=-Math.sin(L)*R,lt=Math.cos(L)*R,ft=-lt,yt=K,Mt=.25+.35*Math.max(0,Math.sin(m*.7+E*1.7))*Math.sin(m*9+E);for(let gt=0;gt<2;gt++){let _t=gt?1:-1;Kl.set([D+K*tt*.32,nt,X+lt*tt*.32,D-K*tt*.4,nt,X-lt*tt*.4,D+ft*_t*tt-K*tt*.12,nt+tt*Mt,X+yt*_t*tt-lt*tt*.12],E*18+gt*9)}}Xo.attributes.position.needsUpdate=!0}}let gi=150,os=new Float32Array(gi*12),si=new Float32Array(gi*16),Ql=[];for(let m=0;m<2;m++)for(let A=0;A<gi-1;A++){let E=(m*gi+A)*2;Ql.push(E,E+1,E+2,E+1,E+3,E+2)}let Yo=tn(os,si,Ql),Ur=new ye(Yo,Yl);Ur.frustumCulled=!1,Ur.renderOrder=4.5,p.add(Ur);let ln=[],Zo=0,An=!1,Fe={st:0,s:0,sp:1,v:0,t:0,ca:0,done:!1,k:0},J={r:0,v:0,p:0,x:.25,y:.16,z:.15,a:0,b:0,vy:0,up:!0,c:[.12,-.05],top:.5,s:0},Jo=TIER>1?320:140,ga=new Te,Ko=new Float32Array(Jo*6);ga.setAttribute("position",new Ie(Ko,3));let cs=new wo(ga,new ta({color:15003381,transparent:!0,opacity:.42}));cs.frustumCulled=!1,cs.renderOrder=2,p.add(cs);let Qo=()=>{let m=Math.random()*6.28,A=Math.sqrt(Math.random())*.96;return[Math.cos(m)*A,Math.sin(m)*A]},Ed=Array.from({length:Jo},()=>{let[m,A]=Qo();return[m,Math.random(),A]}),$o=!0,zt={cov:0,hi:0,bm:300,wx:0,wz:0,rain:0,snow:0,fly:0,sun:0,night:0,bow:0,tw:0,lk:0,wk:0,up:1,st:0,s:new k(.4,.6,.4),sc:[1.4,1.3,1.1],am:[.7,.76,.84],hz:[.8,.88,.92],top:[.45,.7,.88],bot:[.94,.95,.92]},Pt={cov:0,hi:0,bm:300,wx:0,wz:0,snow:0,night:0,bow:0,tw:0,lk:0,wk:0,up:1,st:0},jo=!0,ks=.24,Wx=0,xi=-.17,ri=-1.98,Xn=.44,Cn=!0,tc=!0,Yn=0,Oe=!1,$l=1,Ge=1,jl=1,en={lift:1,clouds:1,wind:1,dust:1,on:0},ke=matchMedia("(prefers-reduced-motion:reduce)").matches,ec=VIEW.spin,ai=[0,1].map(m=>{let A=document.createElement("canvas");A.width=A.height=TIER>1?2048:1024;let E=A.getContext("2d");E.scale(A.width/1024,A.width/1024),E.fillStyle="#8d9a96",E.fillRect(0,0,1024,1024);let C=new Ii(A);C.anisotropy=16;let F=m?new Uint16Array(256*256):v,L=m?new jr(F,256,256,na,Ri):I;return L.minFilter=L.magFilter=fn,{c:A,x:E,t:C,a:F,h:L}}),zi=0;P.sat.value=ai[0].t,P.satp.value=ai[1].t,P.hp.value=ai[1].h;let th=()=>{if(G=[],Rt=null,!Oe)return;let m=2*n/255;for(let A=8;A<248;A+=3)for(let E=8;E<248;E+=3){let C=E/127.5-1,F=A/127.5-1;if(C*C+F*F>.85)continue;let L=A*256+E;t[L]<=1||(zt.wx*(t[L+2]-t[L-2])+zt.wz*(t[L+2*256]-t[L-2*256]))/(4*m)>1.6&&G.push([C,F])}},nc=.016,Vn=!1,ic=0,sc=0,xa=0,rc=0,Rn=VIEW.island?1:0;window.land3=(m,A,E,C)=>{if(!m){Vn=!1,zt.lk=zt.wk=0,zt.cov=zt.hi=0,zt.rain=0,zt.bow=0,m==="gone"&&(Oe=!1,P.mx.value=1),Cn=!0;return}if(C){if(rc&&Oe&&!ke&&g){let L=ai[zi];zi^=1;let R=ai[zi];P.sat.value=R.t,P.satp.value=L.t,P.ht.value=R.h,P.hp.value=L.h,P.mx.value=0}else P.mx.value=1,Yn=0;Pt.lk=zt.lk=0,Pt.wk=zt.wk=0,jo=!0,Us(),Ol(),zt.cov=0,ln=[],J.s=0,J.x=.25,J.z=.15,J.y=.14,J.up=!0,ia.forEach(L=>L.l=1+Math.random()),Z.forEach(L=>L.l=1+Math.random())}Oe=Vn=!0,rc=1,f++,n=A,Ge=Math.max(.28,Math.min(1.32,Math.pow(6e3/A,.82))),P.csz.value=$l=Math.pow(A/6e3,.45);{t.set(m),e=(m[127*256+127]+m[128*256+128])/2;let F=1e9,L=-1e9;for(let X=0;X<256;X+=3)for(let nt=0;nt<256;nt+=3)if((nt-127)**2+(X-127)**2<16e3){let tt=m[X*256+nt];F=Math.min(F,tt),L=Math.max(L,tt)}let R=Math.max(1,Math.min(3*Math.max(1,Math.pow(A/6e3,.7)),.4*n/Math.max(1,L-F)));s=R/n,P.vex.value=R,window.VEX=R<1.8?Math.round(R*10)/10:Math.round(R),xi=r(F)-.13,ks=Math.max(.24,r(L));let D=ai[zi];E(D.x),D.t.needsUpdate=!0}for(let F=0;F<256*256;F++)ai[zi].a[F]=sd.toHalfFloat(r(t[F]));if(ai[zi].h.needsUpdate=!0,P.mx.value>=1&&(P.low.value=xi),th(),nh(),sh(),Cn=!0,!xa){xa=1;let F=ai[zi];setTimeout(()=>{d.initTexture(F.t),d.initTexture(F.h),setTimeout(()=>{d.initTexture(Dr),xa=2})})}};let eh=()=>{let m=[];for(let A=0;A<60&&m.length<4;A++){let E=A*2.39996+.45,C=.3+.32*(A*.618%1),F=Math.cos(E)*C,L=Math.sin(E)*C,R=0;for(let nt=0;nt<9;nt++)wetAt(F+Math.cos(nt)*.05,L+Math.sin(nt*1.7)*.05)&&R++;let D=wetAt(F,L)!==null,X=Math.abs(h(F+.02,L)-h(F-.02,L))+Math.abs(h(F,L+.02)-h(F,L-.02));R||!D&&X<1e-5||m.some(nt=>Math.hypot(nt[0]-F,nt[1]-L)<.38)||m.push([F,L])}return m},nh=()=>{An||(H=zt.sun>350&&zt.fly?eh():[])};window.scene3=(m,A,E)=>{let C=Math.floor((Date.parse(A)-Date.parse(A.slice(0,4)+"-01-01"))/864e5),F=-.4093*Math.cos(2*Math.PI*(C+10)/365),L=(m.h-raw.utc_offset_seconds/3600+place.lo/15-12)*Math.PI/12,R=place.la*Math.PI/180,D=Math.sin(R)*Math.sin(F)+Math.cos(R)*Math.cos(F)*Math.cos(L),X=-Math.cos(F)*Math.sin(L),nt=Math.cos(R)*Math.sin(F)-Math.sin(R)*Math.cos(F)*Math.cos(L);if(zt.s.set(X,Math.max(D,.025),-nt).normalize(),jo){jo=!1;let te=Math.atan2(X,-nt)-Math.PI+.62;tc?ri=te:(_i=Math.atan2(Math.sin(te-ri),Math.cos(te-ri)),oi=0)}zt.cov=m.lc<4?0:m.lc/100,zt.hi=(m.hi||0)/100,zt.bm=m.base*.3048;let tt=(m.dir+180)*Math.PI/180;zt.wx=Math.sin(tt)*m.wind*.514,zt.wz=-Math.cos(tt)*m.wind*.514,zt.rain=m.rain,zt.snow=m.snow&&m.rain>=.05?.85:m.snow?.22:0,zt.fly=E?1:0,zt.sun=m.sun,jl=D,zt.night=Math.max(0,Math.min(1,-D/.1)),zt.tw=Math.max(0,Math.min(1,(D+.2)/.17))*(1-Math.max(0,Math.min(1,D/.08))),zt.bow=m.rain>=.1&&m.lc<80&&m.sun>90&&D>.02&&D<.67?1:0,zt.bal=!place.sea&&m.wind<=14&&m.gust<=22&&m.rain<.1&&D>-.05?1:0,Rt=null,H=m.sun>350&&E?eh():[];let K=zt.cov,lt=(te,Yt,Me)=>te.map((oe,We)=>oe+(Yt[We]-oe)*Me),ft=Math.max(0,D),yt=Math.max(0,1-ft/.54)**1.15,Mt=Math.max(0,1-Math.abs(D-.03)/.18)**1.1,gt=te=>te.map(Yt=>Yt/255),_t=D<-.1,It=Math.max(0,Math.min(1,(D+.02)/.05)),xt=_t?lt([14,24,48],[24,30,42],K):lt(lt(lt([104,174,226],[118,162,212],yt),[126,112,172],Mt),[164,180,192],K*.82),Ut=_t?lt([38,52,84],[44,52,66],K):lt(lt(lt([238,244,240],[255,218,178],yt),[255,172,126],Mt),[226,229,228],K*.82);P.dusk.value=Mt;let St=new Date(A+"T12:00Z").getUTCMonth();P.seaT.value.set(...St>=8&&St<=10?[1.04,.99,.92]:St<=1||St===11?[.95,.98,1.04]:St>=2&&St<=4?[.98,1.02,.98]:[1.02,1.01,.97]),zt.top=gt(xt),zt.bot=gt(Ut),zt.hz=gt(_t?[46,62,96]:lt(lt(Ut,xt,.42),[255,255,255],.25)),$("app").classList.toggle("night",_t),$("app").style.background=`rgb(${lt(Ut,xt,.3).map(Math.round)})`;let pe=document.querySelector('meta[name="theme-color"]');if(pe&&(pe.content=`rgb(${xt.map(Math.round)})`),zt.sc=lt(lt([1.42,1.34,1.18],[1.85,1.26,.76],yt),[1.85,.78,.42],Mt).map((te,Yt)=>te*(1-K*.32)*It+[.1,.12,.18][Yt]*(1-It)),zt.am=lt(lt(lt([.62,.72,.86],[.72,.76,.88],yt),[.8,.84,.88],K),[.27,.33,.5],Math.min(1,zt.night*1+(1-It)*.35)),zt.up=It,zt.st=Math.max(0,Math.min(1,(-D-.07)/.13)),zt.st>0){let te=Date.parse(A+"T00:00Z")/864e5+(m.h-raw.utc_offset_seconds/3600)/24-10957.5,Yt=(280.46062+360.98564737*te+place.lo)%360*Math.PI/180;ce(R,Yt),he(te,R,Yt)}th(),Cn=!0};let Vs=document.createElement("canvas");Vs.width=Vs.height=TIER?1024:512;let va=Vs.getContext("2d");va.fillStyle="#000",va.fillRect(0,0,Vs.width,Vs.height),TIER||va.scale(.5,.5);let Dr=new Ii(Vs);Dr.anisotropy=4,P.lit.value=Dr;let _a=document.createElement("canvas");_a.width=_a.height=1024;let ih=_a.getContext("2d");ih.fillRect(0,0,1024,1024);let ya=new Ii(_a);ya.anisotropy=8,P.wet.value=ya,window.wet3=(m,A)=>{m(ih),ya.needsUpdate=!0,zt.wk=A?1:0,nh(),Us(),Ol(),Cn=!0},window.night3=(m,A)=>{m(va),Dr.needsUpdate=!0,zt.lk=A?1:0,Cn=!0};let ac=m=>{let A=Math.sin(m),E=Math.cos(m),C=Rn*(Fl+.06),F=A+E*Math.min(ks,.4),L=Math.max(A-E*xi,E*(C-xi));return[(F+L)/2,(F-L)/2/E]},hn,Pn;function sh(){if(!hn)return;u.fov=24;let m=$("app").getBoundingClientRect(),A=$("stage").getBoundingClientRect(),E=Pn/2/Math.tan(u.fov*Math.PI/360),C=Math.max(105,Math.min(A.width*.445,A.height*.485/ac(.44)[0]));if(u.userData.r=Math.max(2.6,Math.sqrt((E/C)**2+1)),u.userData.v=C/(A.height*.47),An){u.fov=innerWidth<innerHeight?68:52,u.clearViewOffset(),u.updateProjectionMatrix(),w.value=Pn*u.fov/60;return}u.setViewOffset(hn,Pn,-(A.left+A.width/2-m.left-hn/2),-(A.top+A.height*.5-m.top-Pn/2),hn,Pn),Cn=!0}let oc="";function Hs(){let m=$("app").getBoundingClientRect(),A=Math.min(devicePixelRatio,c.d,Math.sqrt(8e6/Math.max(1,m.width*m.height)))*l;if(!m.width||!m.height)return;if(m.width!==hn||m.height!==Pn){hn=m.width,Pn=m.height,oc="",d.setPixelRatio(A),d.setSize(hn,Pn,!1),j.dp.value=Math.max(1,A),j.wide.value=hn>860?1:0;let C=A>1.3?TIER>1?.55:.45:.8,F=A>1.3?.6:.9;ue.setSize(Math.max(2,hn*A*F|0),Math.max(2,Pn*A*F|0));for(let L of[wt,qt])L.userData.t.setSize(Math.max(2,hn*A*C|0),Math.max(2,Pn*A*C|0));u.aspect=B.asp.value=hn/Pn}w.value=Pn*A/2/Math.tan(.2094),sh();let E=u.view?[hn,Pn,A,u.view.offsetX|0,u.view.offsetY|0].join():"";E!==oc&&(oc=E,$o=!0,g&&(Sa=performance.now()-16,Ta(performance.now(),1)))}window.resize3=Hs,window.fly9=()=>[J.x,J.y,J.z,J.a,J.b],window.turn3=()=>[ri,oi,Xn],window.rip3=(m,A)=>{cc(m,A,1),Cn=!0},window.bal3=()=>({vis:Fi,ok:zt.bal,on:VIEW.balloon}),window.boats3=()=>Bn.length,window.refreshTex3=()=>{if(dc){location.reload();return}let m=ai[zi];m.t.needsUpdate=!0,m.h.needsUpdate=!0,Dr.needsUpdate=!0,ya.needsUpdate=!0,Jt="",Cn=!0,resize3()},window.step3=()=>{Sa=0,Ta(performance.now(),1)};let rh=new ResizeObserver(Hs);rh.observe($("app")),rh.observe($("stage"));let Dn=null,oi=0,ah=1,vi=[],_i=0,ls=$("drag"),oh=m=>Math.min(1.15,Math.max(.2,m)),ch=new Ro,lh=new $n(new k(0,1,0),0),hs=new k,Gs=null,qx=0,cc=(m,A,E=1)=>{let C=P.rip.value,F=C.findIndex(L=>L.w<.01);if(F<0){F=0;for(let L=1;L<C.length;L++)C[L].z>C[F].z&&(F=L)}C[F].set(m,A,0,E)},Ad=(m,A)=>{if(!Oe||!wetAt)return;let E=d.domElement.getBoundingClientRect(),C=(m-E.left)/E.width*2-1,F=-((A-E.top)/E.height)*2+1;ch.setFromCamera({x:C,y:F},u),lh.constant=-h(0,0),ch.ray.intersectPlane(lh,hs)&&Math.hypot(hs.x,hs.z)<.98&&wetAt(hs.x,hs.z)===!0&&(cc(hs.x,hs.z,1),Cn=!0)};ls.ondragstart=m=>m.preventDefault(),ls.onpointerdown=m=>{if(!(Dn||m.button)){m.preventDefault(),oi=_i=0,Dn={id:m.pointerId,x:m.clientX,y:m.clientY},Gs={x:m.clientX,y:m.clientY,t:m.timeStamp},vi=[[m.timeStamp,m.clientX]];try{ls.setPointerCapture(m.pointerId)}catch{}}},ls.onpointermove=m=>{if(!Dn||m.pointerId!==Dn.id)return;ri-=(m.clientX-Dn.x)*.006;let A=(m.clientY-Dn.y)*.004,E=Xn>1.15&&A>0||Xn<.2&&A<0;for(Xn=Math.min(1.25,Math.max(.12,Xn+A*(E?.25:1))),Dn.x=m.clientX,Dn.y=m.clientY,vi.push([m.timeStamp,m.clientX]);vi.length>2&&m.timeStamp-vi[0][0]>90;)vi.shift();Cn=!0},ls.onpointerup=ls.onpointercancel=ls.onlostpointercapture=m=>{if(!Dn||m.pointerId!==Dn.id)return;Dn=null,m.type==="pointerup"&&Gs&&Math.hypot(m.clientX-Gs.x,m.clientY-Gs.y)<6&&m.timeStamp-Gs.t<380&&Ad(m.clientX,m.clientY),Gs=null;let A=vi[0],E=vi[vi.length-1];oi=ke||m.type==="pointercancel"||vi.length<2||m.timeStamp-E[0]>60?0:Math.max(-2.4,Math.min(2.4,-(E[1]-A[1])*.006/Math.max(.016,(E[0]-A[0])/1e3))),Math.abs(oi)>.15&&(ah=Math.sign(oi)),ke&&(Xn=oh(Xn)),Cn=!0};let Ma=new k,ba=new k,In=new k,hh=(m,A,E,C,F=0,L=0)=>{Ma.set(A,E,C).project(u),$(m).style.transform=`translate(${(Ma.x+1)/2*hn+F}px,${(1-Ma.y)/2*Pn+L}px)`},Sa=0,Fr=0;function Cd(m){let A=Math.hypot(Pt.wx,Pt.wz),E=Pt.wx/(A||1),C=Pt.wz/(A||1),F=.013+A*.0012;ia.forEach((L,R)=>{if(R>=c.w)return;if(L.x+=Pt.wx*m*.026,L.z+=Pt.wz*m*.026,L.l+=m*.2,L.l>1||L.x*L.x+L.z*L.z>1){let X=L.x===0;[L.x,L.z]=Qo(),L.l=ke||X?Math.random():0}let D=Math.sin(L.l*Math.PI)*.75*en.wind*en.on*(1-.6*Pt.night);for(let X=0;X<be;X++){let nt=L.x-E*F*X,tt=L.z-C*F*X,K=Math.sqrt(nt*nt+tt*tt),lt=R*be+X,ft=lt*6,yt=lt*8;if(K>=1){if(Le[yt+3]=Le[yt+7]=0,X)for(let oe=0;oe<6;oe++)Se[ft+oe]=Se[ft-6+oe];continue}let Mt=h(nt,tt),gt=h(nt+E*.055,tt+C*.055),_t=h(nt-E*.055,tt-C*.055),It=(Mt*2+gt+_t+h(nt-C*.05,tt+E*.05)+h(nt+C*.05,tt-E*.05))/6,xt=Math.max(Mt+.024,It)+L.a,Ut=.0022*(1-X/be*.65),St=Math.max(0,Math.min(1,(A*(gt-_t)/.11/P.vex.value-1.45)/1.2)),pe=Math.min(1,X/4),te=1-X/be,Yt=Math.max(0,Math.min(1,(1-K)*3.8)),Me=pe*pe*te*D*Yt*Yt;Se[ft]=nt-C*Ut,Se[ft+1]=Se[ft+4]=xt,Se[ft+2]=tt+E*Ut,Se[ft+3]=nt+C*Ut,Se[ft+5]=tt-E*Ut,Le[yt]=Le[yt+4]=1,Le[yt+1]=Le[yt+5]=1-.38*St,Le[yt+2]=Le[yt+6]=1-.72*St,Le[yt+3]=Le[yt+7]=Me}}),Mn.attributes.position.needsUpdate=Mn.attributes.c.needsUpdate=!0}let Rd=[1,.97,.88],Pd=[1,.62,.2],Id=[1,.95,.84];function Ld(m,A,E){let C=Oe?en.on*Math.min(1,Yn*1.5):0,F=C*en.dust*(.25+.75*Pt.up),L=C*en.lift*Pt.up,R=state==="ok";Z.forEach((D,X)=>{if(X*.618%1>c.p){Ui[X*4+3]=0;return}let nt=0,tt=Rd,K=.007;D.l+=m*(X<Wn?.13:X<Wn+Ls?.24:.2)*D.v;let lt=D.l>1;if(X<Wn){if(lt){let Mt=D.l>=1&&D.x===0&&D.z===0;[D.x,D.z]=Qo(),D.y=h(D.x,D.z)+.03+Math.random()**1.5*.5,D.l=Mt?Math.random():0}D.x+=Pt.wx*m*.012+Math.sin(A*.6+D.p)*m*.012,D.z+=Pt.wz*m*.012+Math.cos(A*.5+D.p)*m*.012,D.y+=Math.sin(A*.4+D.p)*m*.01,nt=Math.sin(D.l*Math.PI)*(.45+.45*Math.sin(A*2.2*D.v+D.p))*wa(1.05,.85,Math.hypot(D.x,D.z)),K=.01+.009*D.v}else if(X<Wn+Ls){if(lt){if(D.l=Math.random()*.15,D.o=null,G.length&&(!H.length||X%2)){let Mt=G[Math.random()*G.length|0];D.o="h",D.x=Mt[0]+(Math.random()-.5)*.03,D.z=Mt[1]+(Math.random()-.5)*.03,D.y=h(D.x,D.z)+.005}else if(H.length){let Mt=H[Math.random()*H.length|0];D.o=Mt,D.y=0}}if(D.o==="h")D.x+=Pt.wx*m*.009,D.z+=Pt.wz*m*.009,D.y+=m*.085*D.v,nt=Math.sin(D.l*Math.PI)*.95;else if(D.o){let Mt=D.p+D.l*9,gt=(.035+.05*D.l)*Ge;D.x=D.o[0]+Math.cos(Mt)*gt+Pt.wx*D.l*.006,D.z=D.o[1]+Math.sin(Mt)*gt+Pt.wz*D.l*.006,D.y=h(D.o[0],D.o[1])+D.l*Math.min(.6,Math.max(.25,P.base.value)),nt=Math.sin(D.l*Math.PI)*.8}tt=Pd,K=.0155}else{if(lt){let Mt=Math.random()*6.28,gt=D.x===0&&D.z===0;D.x=Math.cos(Mt)*.998,D.z=Math.sin(Mt)*.998,D.y=h(D.x,D.z)-Math.random()*.05,D.l=gt?Math.random():0}D.y-=m*.035*D.v,D.x*=1+m*.012,D.z*=1+m*.012,nt=Math.sin(D.l*Math.PI)*.75,tt=Id,K=.009+.006*D.v}let ft=X*3,yt=X*4;es[ft]=D.x,es[ft+1]=D.y*E,es[ft+2]=D.z,Ui[yt]=tt[0],Ui[yt+1]=tt[1],Ui[yt+2]=tt[2],Ui[yt+3]=nt*(X<Wn?F:L),sa[X]=An?K*.3:K}),ui.attributes.position.needsUpdate=ui.attributes.c.needsUpdate=ui.attributes.s.needsUpdate=!0}let wa=(m,A,E)=>{let C=Math.max(0,Math.min(1,(E-m)/(A-m)));return C*C*(3-2*C)};function uh(m,A,E,C){let F=0,L=(Pe?Pe.userData.tip[0]:.12)*1.35*Ge,R=L*(m.sm||1);for(let D of A){if(D===m)continue;let X=L*(D.sm||1),nt=Math.max(.22,1.1*(R+X)),tt=m.x-D.x,K=m.z-D.z,lt=Math.hypot(tt,K),ft=m.y-D.y,yt=Math.abs(ft);if(lt<nt&&yt<.13){let Mt=(nt-lt)/nt*2.6;E+=tt/(lt||.001)*Mt,C+=K/(lt||.001)*Mt,F+=(ft>=0?1:-1)*(.13-yt)/.13*.09}}if(Fi>.05&&kn.visible){let D=m.x-kn.position.x,X=m.z-kn.position.z,nt=Math.hypot(D,X),tt=.09*Ge+R;if(nt<tt&&Math.abs(m.y-kn.position.y)<.16){let K=(tt-nt)/tt*2.8;E+=D/(nt||.001)*K,C+=X/(nt||.001)*K}}return[E,C,F]}function Nd(m,A,E,C,F,L){let R=m.F;if(R.s+=((C?1:0)-R.s)*(ke?1:1-Math.exp(-A*2.2)),m.g.visible=m.tr.visible=R.s>.03,!m.g.visible){m.hist=[];return}let D=m.mode==="high",X=G.length>8||H.length,nt=.135*Math.sqrt(Ge)*m.vm,tt=(.055+.055*Ge)*m.rm,K=(Pe?Pe.userData.tip[0]:.12)*1.35*m.sm*Ge,lt=nt/(tt*.85),ft=.68,yt,Mt,gt=0;if(D){lt*=.62,ft=.42;let Dt=Pt.cov>.1?Math.max(.68,P.base.value+P.th.value*.65):.78;if(R.up){let ve=R.x-R.c[0],nn=R.z-R.c[1],un=Math.hypot(ve,nn)||.001,us=Math.max(-1,Math.min(1,(un-tt)/tt*1.1));yt=nn/un-ve/un*us,Mt=-ve/un-nn/un*us,gt=X?.032:.024,R.y>=Math.min(m.hi,Dt)&&(R.up=!1,R.c=Ws(L,m.ph))}else yt=R.c[0]-R.x,Mt=R.c[1]-R.z,gt=-.012,Math.hypot(yt,Mt)<tt*1.15&&(R.y<=m.lo+.045?(R.up=!0,R.top=Math.min(m.hi,Dt)):R.c=Ws(L,Math.atan2(R.c[1],R.c[0])+2.1))}else{ft=.7,R.t+=A*(.48+.12*Math.min(1.5,Ge));let Dt=Math.atan2(-J.c[1],-J.c[0]),ve=[Math.cos(Dt)*.24,Math.sin(Dt)*.24];Math.hypot(R.c[0]-ve[0],R.c[1]-ve[1])>.22&&L.every($e=>Math.hypot($e[0]-ve[0],$e[1]-ve[1])>=.26)?R.c=ve:L.some($e=>Math.hypot($e[0]-R.c[0],$e[1]-R.c[1])<.26)&&(R.c=Ws(L,Dt)),R.ang=Dt+Math.PI*.5;let nn=Math.max(.11,tt*1.9),un=Math.cos(R.ang),us=Math.sin(R.ang),Zn=Math.sin(R.t)*nn,Aa=Math.sin(2*R.t)*nn*.52;yt=R.c[0]+Zn*un-Aa*us-R.x,Mt=R.c[1]+Zn*us+Aa*un-R.z,gt=(m.lo+(m.hi-m.lo)*.5+.03*Math.sin(R.t*2)-R.y)*1.2}R.vy+=(gt-R.vy)*(1-Math.exp(-A*1.5));let _t=Math.hypot(R.x,R.z);if(_t>.36){let Dt=wa(.36,.48,_t)*2.6,ve=Math.hypot(yt,Mt)||1;yt=yt/ve-R.x/_t*Dt,Mt=Mt/ve-R.z/_t*Dt}let It;[yt,Mt,It]=uh(R,F,yt,Mt);let Ut=Math.atan2(-yt,-Mt)-R.a;Ut=Math.atan2(Math.sin(Ut),Math.cos(Ut));let St=lt*Math.tanh(Ut*2.2/lt*.9);R.r+=(St-R.r)*(1-Math.exp(-A*(D?2.2:3.8))),R.a+=R.r*A,R.b+=(Math.max(-ft,Math.min(ft,R.r/lt*.62))-R.b)*(1-Math.exp(-A*2.4)),R.x-=Math.sin(R.a)*nt*A,R.z-=Math.cos(R.a)*nt*A;let pe=-Math.sin(R.a),te=-Math.cos(R.a),Yt=h(R.x,R.z);for(let Dt of[.03,.08,.14])Yt=Math.max(Yt,h(R.x+pe*Dt,R.z+te*Dt));let Me=K*Math.sin(Math.abs(R.b))+.045,oe=Math.max(Yt+.035,m.lo),We=Math.max(oe,m.hi),bn=R.y<oe+.025?(oe+.025-R.y)*4.5:R.y>We-.025?(We-.025-R.y)*4.5:0,ci=R.vy+It+bn+Math.max(0,Yt+Math.max(D?.12:.09,Me)-R.y)*2.8;R.v+=(ci-R.v)*(1-Math.exp(-A*3)),R.y=Math.max(Math.max(h(R.x,R.z)+.04+K*.45,m.lo),Math.min(Math.max(h(R.x,R.z)+.04+K*.45,m.hi),R.y+R.v*A)),R.p+=(R.v*2.1-R.p)*(1-Math.exp(-A*2.4));let Ln=1.35*m.sm*Ge*R.s;if(m.g.position.set(R.x,R.y*E,R.z),m.g.rotation.set(R.p,R.a,R.b,"YXZ"),m.g.scale.setScalar(Ln),m.g.updateMatrixWorld(),R.s<.97)m.hist=[];else if(!ke){m.hacc+=A;let Dt=Pe.userData.tip,ve=[1,-1].map(nn=>new k(nn*Dt[0],Dt[1],Dt[2]).applyMatrix4(m.g.matrixWorld));!m.hist.length||m.hacc>.036?(m.hacc=0,m.hist.unshift(ve),m.hist.length>mi&&m.hist.pop()):m.hist[0]=ve}for(let Dt=0;Dt<2;Dt++)for(let ve=0;ve<mi;ve++){let nn=Dt*mi+ve,un=m.hist[Math.min(ve,m.hist.length-1)],us=m.hist[Math.min(ve+1,m.hist.length-1)];if(!un){m.tc.fill(0);break}let Zn=un[Dt];ba.subVectors(Zn,us[Dt]),In.subVectors(u.position,Zn).cross(ba).normalize().multiplyScalar(.0011+.0028*ve/mi*Math.sqrt(Ge));{let $e=nn*6;m.tp[$e]=Zn.x+In.x,m.tp[$e+1]=Zn.y+In.y,m.tp[$e+2]=Zn.z+In.z,m.tp[$e+3]=Zn.x-In.x,m.tp[$e+4]=Zn.y-In.y,m.tp[$e+5]=Zn.z-In.z}let Aa=ve<m.hist.length-1?(1-ve/mi)**1.5*.72*R.s:0;{let $e=nn*8;m.tc[$e]=m.tc[$e+1]=m.tc[$e+2]=m.tc[$e+4]=m.tc[$e+5]=m.tc[$e+6]=1,m.tc[$e+3]=m.tc[$e+7]=Aa}}m.tg.attributes.position.needsUpdate=m.tg.attributes.c.needsUpdate=!0,m.cpAcc+=A,Pt.cov*en.clouds>.12&&R.y>P.base.value-.035&&R.y<P.base.value+P.th.value*.9&&m.hist.length&&m.cpAcc>.16&&(m.cpAcc=0,qo(m.hist[0][Math.random()<.5?0:1],Pt.wx*.004,0,Pt.wz*.004,.022+.028*Ge))}function lc(m){let A=!1;for(let E=0;E<Oi;E++){if(Lr[E]>=pa[E]){fa[E]=0;continue}A=!0,Lr[E]+=m;let C=Lr[E]/pa[E];rs[E*3]+=Bs[E][0]*m,rs[E*3+1]+=Bs[E][1]*m,rs[E*3+2]+=Bs[E][2]*m,Go[E]+=.035*m,fa[E]=Math.sin(C*Math.PI)*.24}ma.visible=A,A&&(as.attributes.position.needsUpdate=as.attributes.al.needsUpdate=as.attributes.sz.needsUpdate=!0)}function Ud(m,A){if(An){for(let Dt of zs)Dt.g.visible=Dt.tr.visible=!1,Dt.hist=[];return lc(m),Fd(m)}let E=Oe&&Vn&&state==="ok"&&zt.fly>.5;if(J.s+=((E?1:0)-J.s)*(ke?1:1-Math.exp(-m*2.5)),Nt.visible=Ur.visible=J.s>.03,!Nt.visible){ln=[],P.glp.value.set(0,9,0);for(let Dt of zs)Dt.g.visible=Dt.tr.visible=!1,Dt.hist=[];lc(m);return}let C=Math.max(1,Math.min(3,VIEW.gliders||1)),F=zs.filter((Dt,ve)=>ve<C-1),L=[J,...F.map(Dt=>Dt.F)],R=F.map(Dt=>Dt.F.c),D=C>1?.33:0,X=C>1?.5:.86,nt=G.length>8||H.length,tt=.135*Math.sqrt(Ge),K=.055+.055*Ge,lt=tt/(K*.85),ft=(Pe?Pe.userData.tip[0]:.12)*1.35*Ge,yt,Mt;if(J.up){let Dt=J.x-J.c[0],ve=J.z-J.c[1],nn=Math.hypot(Dt,ve)||.001,un=Math.max(-1,Math.min(1,(nn-K)/K*1.3));yt=-ve/nn-Dt/nn*un,Mt=Dt/nn-ve/nn*un,J.vy+=((nt?.052:.038)-J.vy)*(1-Math.exp(-m*1.5)),J.y>Math.min(X,J.top)&&(J.up=!1,J.c=Ws(R))}else if(yt=J.c[0]-J.x,Mt=J.c[1]-J.z,J.vy+=(-.02-J.vy)*(1-Math.exp(-m*1.5)),Math.hypot(yt,Mt)<K*1.4)if(J.y<(C>1?D+.04:.34+ks*.3)){J.up=!0;let Dt=Pt.cov>.1?P.base.value+P.th.value*(.35+Math.random()*.5):.5+Math.random()*.22;J.top=Math.min(X,Math.max(h(J.x,J.z)+.22,Dt))}else J.c=Ws(R);let gt=Math.hypot(J.x,J.z);if(gt>.36){let Dt=wa(.36,.48,gt)*2.6,ve=Math.hypot(yt,Mt)||1;yt=yt/ve-J.x/gt*Dt,Mt=Mt/ve-J.z/gt*Dt}let _t=0;(C>1||Fi>.05)&&([yt,Mt,_t]=uh(J,L,yt,Mt));let xt=Math.atan2(-yt,-Mt)-J.a;xt=Math.atan2(Math.sin(xt),Math.cos(xt));let Ut=lt*Math.tanh(xt*2.2/lt*.9);J.r+=(Ut-J.r)*(1-Math.exp(-m*3.2)),J.a+=J.r*m,J.b+=(Math.max(-.68,Math.min(.68,J.r/lt*.62))-J.b)*(1-Math.exp(-m*2.4)),J.x-=Math.sin(J.a)*tt*m,J.z-=Math.cos(J.a)*tt*m;let St=-Math.sin(J.a),pe=-Math.cos(J.a),te=h(J.x,J.z);for(let Dt of[.03,.08,.14])te=Math.max(te,h(J.x+St*Dt,J.z+pe*Dt));let Yt=ft*Math.sin(Math.abs(J.b))+.045,Me=Math.max(te+Math.max(.09,Yt),D),oe=C>1?J.y<D+.025?(D+.025-J.y)*4:J.y>X-.025?(X-.025-J.y)*4:0:0,We=J.vy+_t+oe+Math.max(0,Me-J.y)*2.8;J.v+=(We-J.v)*(1-Math.exp(-m*3));let bn=Math.max(h(J.x,J.z)+.025,D),ci=Math.max(bn,X);J.y=Math.max(bn,Math.min(ci,J.y+J.v*m)),J.p+=(J.v*2.1-J.p)*(1-Math.exp(-m*2.4));let Ln=1.35*Ge*J.s;Nt.position.set(J.x,J.y*A,J.z),Nt.rotation.set(J.p,J.a,J.b,"YXZ"),Nt.scale.setScalar(Ln),dh(m,Ln),Wo+=m,Pt.cov*en.clouds>.12&&J.y>P.base.value-.035&&J.y<P.base.value+P.th.value*.9&&ln.length&&Wo>.12&&(Wo=0,qo(ln[0][0],Pt.wx*.004,0,Pt.wz*.004,.026+.032*Ge),qo(ln[0][1],Pt.wx*.004,0,Pt.wz*.004,.026+.032*Ge)),zs.forEach((Dt,ve)=>{let nn=L.filter(un=>un!==Dt.F).map(un=>un.c);Nd(Dt,m,A,E&&ve<C-1,L,nn)}),lc(m)}function dh(m,A){if(Nt.updateMatrixWorld(),P.glp.value.copy(Nt.position),P.gls.value=A,J.s<.97&&!An)ln=[];else if(!ke){Zo+=m;let E=Pe.userData.tip,C=[1,-1].map(F=>new k(F*E[0],E[1],E[2]).applyMatrix4(Nt.matrixWorld));!ln.length||Zo>.03?(Zo=0,ln.unshift(C),ln.length>gi&&ln.pop()):ln[0]=C}for(let E=0;E<2;E++)for(let C=0;C<gi;C++){let F=E*gi+C,L=ln[Math.min(C,ln.length-1)],R=ln[Math.min(C+1,ln.length-1)];if(!L){si.fill(0);break}let D=L[E];ba.subVectors(D,R[E]),In.subVectors(u.position,D).cross(ba).normalize().multiplyScalar((.0012+.0032*C/gi*Math.sqrt(Ge))*(An?.16:1));{let nt=F*6;os[nt]=D.x+In.x,os[nt+1]=D.y+In.y,os[nt+2]=D.z+In.z,os[nt+3]=D.x-In.x,os[nt+4]=D.y-In.y,os[nt+5]=D.z-In.z}let X=C<ln.length-1?(1-C/gi)**1.5*.8*J.s:0;{let nt=F*8;si[nt]=si[nt+1]=si[nt+2]=si[nt+4]=si[nt+5]=si[nt+6]=1,si[nt+3]=si[nt+7]=X}}Yo.attributes.position.needsUpdate=Yo.attributes.c.needsUpdate=!0}let Dd=(m,A,E)=>{let F=P.vex.value,L=(Pt.wx*(h(m+.02,A)-h(m-.02,A))+Pt.wz*(h(m,A+.02)-h(m,A-.02)))/(2*.02*F),R=E-h(m,A),D=Math.max(-2.2,Math.min(4.5,L*1.7))*Math.exp(-R/.17);for(let X of H)D+=3.4*Math.exp(-(((m-X[0])**2+(A-X[1])**2)/.0052))*Math.max(0,Math.min(1,(P.base.value+.03-E)/.05));return D};window.fly3=m=>{if(m&&!Oe)return!1;if(An=m,ln=[],$("app").classList.toggle("flying",m),m){Object.assign(Fe,{st:0,s:0,sp:1,v:0,t:0,done:!1}),J.x=J.z=0;let E=null,C=9;for(let F of H.length?H:G){let L=Math.hypot(...F);L>.07&&L<C&&(C=L,E=F)}J.y=(E&&!H.length?400:610)*s,J.a=Fe.ca=E?Math.atan2(-E[0],-E[1]):Math.atan2(Pt.wx,Pt.wz),J.b=0,u.near=.006,u.far=14}else J.s=0,J.y=Math.max(J.y,.2),J.up=!0,J.c=Ws(),u.near=.1,u.far=60,u.up.set(0,1,0);return hn=0,Hs(),!0},window.stick3=(m,A)=>{m!==null&&(Fe.st=Math.max(-1,Math.min(1,m))),A&&(Fe.sp=A)};function Fd(m){Nt.visible=Ur.visible=!0,J.s=1;let A=.05*Math.min(1,Math.sqrt(6e3/n))*Fe.sp,E=Math.hypot(J.x,J.z),C=Fe.st,F=E>.88;if(F){let R=Math.atan2(J.x,J.z)-J.a;R=Math.atan2(Math.sin(R),Math.cos(R)),C=-Math.max(-1,Math.min(1,R*1.6))}if(!Fe.done){Fe.t+=m,Fe.s+=(C-Fe.s)*Math.min(1,m*3.4);let R=-Fe.s*.95;J.a+=R*m,J.b+=(R*.85-J.b)*Math.min(1,m*3.6),J.x-=Math.sin(J.a)*A*m,J.z-=Math.cos(J.a)*A*m;let D=Dd(J.x,J.z,J.y)-.6-(Fe.sp-1)*(Fe.sp-1)*1.6-Math.abs(J.b)*.35;Fe.v+=(D-Fe.v)*Math.min(1,m*2.2),J.y+=Fe.v*A/38/.6*P.vex.value*m;let X=h(J.x,J.z);J.y<X+.0045&&(J.y=X+.0045,Fe.done=!0,J.b=0)}let L=.3;Nt.position.set(J.x,J.y,J.z),Nt.rotation.set((1-Fe.sp)*.25+Fe.v*.02,J.a,J.b,"YXZ"),Nt.scale.setScalar(L),dh(Fe.done?0:m,L),(++Fe.k%5===0||Fe.done)&&hud3({ft:(J.y-h(0,0))/s*3.281,agl:(J.y-h(J.x,J.z))/s*3.281,kt:Fe.done?0:Fe.v*1.944,t:Fe.t,done:Fe.done,home:E<.09,out:F,lift:(G.length>8||H.length>0)&&VIEW.lift})}let Ws=(m=[],A=null)=>{let E=L=>m.every(R=>Math.hypot(L[0]-R[0],L[1]-R[1])>=.26);if(H.length&&Math.random()<.6){let L=H.filter(R=>Math.hypot(...R)<.44&&E(R));if(L.length)return L[Math.random()*L.length|0]}for(let L=0;L<12&&G.length>8;L++){let R=G[Math.random()*G.length|0];if(Math.hypot(...R)<.42&&E(R))return R}for(let L=0;L<16;L++){let R=A===null?Math.random()*6.28:A+(Math.random()-.5)*1.4,D=.16+Math.random()*.24,X=[Math.cos(R)*D,Math.sin(R)*D];if(E(X))return X}let C=[.3,0],F=-1;for(let L=0;L<12;L++){let R=L*6.28318/12+(A||0),D=[Math.cos(R)*.3,Math.sin(R)*.3],X=m.length?Math.min(...m.map(nt=>Math.hypot(D[0]-nt[0],D[1]-nt[1]))):1;X>F&&(F=X,C=D)}return C};(()=>{c=a[TIER],P.cst.value=c.c,P.sst.value=c.s,P.cq.value=c.q})();let Od=coarse?.6:.8,qs=[],hc=0,Or=0,uc=!1,fh=2;function zd(m){if(uc||m>250||Yn<1&&Oe||P.mx.value<1||!document.hasFocus()){qs=[];return}if(qs.push(m),qs.length<80)return;qs.sort((C,F)=>C-F);let A=qs[40];if(qs=[],fh-- >0)return;let E=c.f>20?46:25;if(Or){if(A>Or*.88){l=Math.min(1,l/.88),uc=!0,hn=0,Hs(),Or=0;return}Or=0}if(A<=E){hc=0;return}if(!(++hc<2)){if(hc=0,l*.88<Od){uc=!0;return}Or=A,l*=.88,fh=1,hn=0,Hs()}}let dc=!1;d.domElement.addEventListener("webglcontextlost",()=>{dc=!0,$("app").classList.remove("night"),window.scene3=window.view3=window.night3=window.wet3=null,setTimeout(()=>flat3(),50)},{once:!0}),d.getContext().isContextLost()&&d.domElement.dispatchEvent(new Event("webglcontextlost"));function Ta(m,A){if(dc)return;A||requestAnimationFrame(Ta);let E=m-Sa;if(!A&&E<(TIER>1&&(Dn||Math.abs(oi)>.12||_i||P.mx.value<1||Yn<1)?5:c.f-2.5))return;nc+=(Math.min(.05,E/1e3||.016)-nc)*(A?0:.18);let C=nc;if(Sa=m,!x||!g&&!(Oe&&xa===2&&state==="ok")&&m-_<5e3||document.hidden||ke&&!ec&&!Cn&&!An&&Yn>=1||$("dlg").open||$("pick").open||!hn)return;let F=tc||ke?1:1-Math.exp(-C*4),L=(gt,_t)=>{let It=gt.value;It.r+=(_t[0]-It.r)*F,It.g+=(_t[1]-It.g)*F,It.b+=(_t[2]-It.b)*F};for(let gt of["cov","hi","bm","wx","wz","snow","night","bow","tw","lk","wk","up","st"])Pt[gt]+=(zt[gt]-Pt[gt])*F;P.snow.value=Pt.snow;for(let gt in en)en[gt]+=((gt==="on"?Oe&&Vn&&state==="ok":VIEW[gt])?1:0)*F-en[gt]*F;P.uL.value=en.lift*Pt.up*en.on,P.night.value=Pt.night,B.bow.value=Pt.bow,B.tw.value=Pt.tw,P.lk.value=Pt.lk,P.mx.value<1&&(Pt.wk=0),P.wk.value=Pt.wk,P.sun.value.lerp(zt.s,F).normalize(),L(P.sc,zt.sc),L(P.amb,zt.am),L(P.haze,zt.hz),L(B.top,zt.top),L(B.bot,zt.bot),B.hi.value=Pt.hi,tc=!1,P.mx.value<1&&(P.mx.value=Math.min(1,P.mx.value+C/1.5),P.low.value+=(xi-P.low.value)*(1-Math.exp(-C*4)),P.mx.value>=1&&(P.low.value=xi)),Yn=Oe?ke?1:Math.min(1,Yn+C/2.4):Math.max(0,Yn-(ke?1:C/.5));let R=1-(1-Yn)**4,D=ke?20:m/1e3;if(P.time.value=D,S.scale.y=Math.max(.02,R),S.visible=Oe||Yn>.01||!rc,zd(E),!Dn){let gt=ec?ah*(.055+(Oe?.5*(1-R):0)):0,_t=Math.exp(-C/.42);ri+=gt*C+(oi-gt)*.42*(1-_t),oi=gt+(oi-gt)*_t,ke||(Xn+=(oh(Xn)-Xn)*(1-Math.exp(-C*12)))}if(_i){let gt=ke?_i:_i*(1-Math.exp(-C*3.2));ri+=gt,_i-=gt,Math.abs(_i)<.001&&(_i=0)}Rn+=((VIEW.island?1:0)-Rn)*(ke?1:1-Math.exp(-C*4.2)),P.isl.value=Rn,de.material.depthWrite=Rn<.02,de.visible=Rn<.985,se.visible=fe.visible=Rn>.015,Ee&&(Ee.visible=Rn>.005),P.cov.value=Pt.cov*en.clouds,P.base.value=Math.min(.8,Math.max(.09,Pt.bm*s)),P.th.value=(.15+.13*(1-Math.abs(Pt.cov-.5)))/Math.sqrt($l),wt.visible=Oe&&P.cov.value>.03,wt.scale.y=P.th.value,wt.position.y=P.base.value+P.th.value/2,P.wv.value.set(Pt.wx,Pt.wz),ke||(P.off.value.x+=Pt.wx*C*.0035,P.off.value.y+=Pt.wz*C*.0035),Tt.cov.value=Pt.hi*.8*en.clouds,Tt.base.value=Math.max(.56,ks+.14,P.base.value+P.th.value*(Pt.cov>.08?1.22:0)),qt.visible=Oe&&c.q>0&&Pt.hi*en.clouds>.04,qt.scale.y=Tt.th.value,qt.position.y=Tt.base.value+Tt.th.value/2,bt.forEach((gt,_t)=>{gt.visible=_t<c.m&&(_t>0||Oe||Yn>.01),gt.position.y=(xi-(.05+(Fl-.02)*Rn))*R+_t*(.021+.015*Rn)});let X=Xn+.3*(1-R),nt=u.userData.r*Math.max(1,u.userData.v*((Math.sin(X)+Math.cos(X)*(ks-xi)/2)*(1-Rn)+ac(X)[0]*Rn)),tt=$o||ke?1:1-Math.exp(-C*4.5);$o=!1,ic+=(nt-ic)*tt,sc+=((ks+xi)/2*(1-Rn)+ac(X)[1]*Rn-sc)*tt;let K=ic*(1+.45*(1-R));u.position.set(Math.sin(ri)*Math.cos(X)*K,Math.sin(X)*K,Math.cos(ri)*Math.cos(X)*K),u.lookAt(0,sc,0);let lt=ri;if(An){let gt=J.a-Fe.ca;gt=Math.atan2(Math.sin(gt),Math.cos(gt)),Fe.ca+=gt*Math.min(1,C*3),lt=Fe.ca;let _t=Math.sin(lt),It=Math.cos(lt),xt=.105*Math.max(1,Math.min(1.75,1.05/B.asp.value));u.position.set(J.x+_t*xt,0,J.z+It*xt),u.position.y=Math.max(J.y+xt*.42,h(u.position.x,u.position.z)+.012),u.lookAt(J.x-_t*.2,J.y-.034,J.z-It*.2),u.rotateZ(J.b*.28)}u.updateMatrixWorld();let ft=Math.atan2(P.sun.value.x,P.sun.value.z)-(lt+Math.PI),yt=Math.cos(ft);B.sp.value.set(-Math.sin(ft)*B.asp.value*.92+(hn>860&&!An?.22:0),Math.max(-.12,Math.min(.94,jl*1.15+.28+(X-.44)*.9)),wa(-.35,.35,yt)*(zt.rain>=.1?.3:1)*Math.max(.45*Pt.tw,Pt.up)),Ni.visible=Oe&&en.wind*en.on>.02,Mn.setDrawRange(0,c.w*(be-1)*6),Fr=Math.min(.1,Fr+C),Ni.visible&&(Fr>.03||ke)&&(Cd(ke?0:Fr),Fr=0),Ld(ke?0:C,D,R),Td(D,R);{let gt=Math.hypot(Pt.wx,Pt.wz),_t=P.mx.value>=.99,It=Math.max(-.45,Math.min(.45,180/n)),xt=Math.max(-.45,Math.min(.45,-140/n)),Ut=!wetAt||wetAt(It,xt)!==!0;if(pi.visible=VIEW.sock&&Oe&&Vn&&state==="ok"&&_t&&!place.sea&&Ut,pi.visible){let St=h(It,xt);pi.position.set(It,St,xt),is.rotation.y=Math.atan2(Pt.wx,Pt.wz),is.rotation.x=.42*Math.exp(-gt/6)+Math.sin(D*(3.8+gt*.45))*.038*Math.min(1,gt/3),xd(D,gt),pi.scale.setScalar(Math.max(.52,Math.min(1.22,Ge)))}if(Ir.visible=Oe&&Vn&&state==="ok"&&_t&&Pt.wk>.25&&zt.rain<.1&&zt.night<.4,Ir.visible){for(let St=0;St<Vl;St++){let pe=D*(.16+St*.03)+St*1.6,te=.48+St*.08,Yt=Math.cos(pe)*te,Me=Math.sin(pe)*te,oe=-Math.sin(pe),We=Math.cos(pe),bn=-We,ci=oe,Ln=(h(Yt,Me)+.11+.025*St)*R,Dt=.0085*Ge,ve=Math.sin(D*4.2+St*2)*.35;Hl.set([Yt+oe*Dt*.35,Ln,Me+We*Dt*.35,Yt+bn*Dt,Ln+ve*Dt,Me+ci*Dt,Yt-bn*Dt,Ln+ve*Dt,Me-ci*Dt,Yt,Ln,Me,Yt-oe*Dt*.8+bn*Dt*.35,Ln,Me-We*Dt*.8+ci*Dt*.35,Yt-oe*Dt*.8-bn*Dt*.35,Ln,Me-We*Dt*.8-ci*Dt*.35],St*18)}zo.attributes.position.needsUpdate=!0}_d(gt,ke?0:C)}yd(D),pd(ke?0:C),bd(ke?0:C,D,R);for(let gt of P.rip.value)gt.w>.01&&(gt.z+=C,gt.z>4.9&&(gt.w=0));if(Ud(ke&&!An?0:C,R),cs.visible=Oe&&Vn&&state==="ok"&&zt.rain>=.1,cs.visible){let gt=Pt.snow>.3,_t=1-.55*Pt.night;cs.material.color.setRGB((gt?1:.89)*_t,(gt?1:.93)*_t,(gt?1:.96)*_t),cs.material.opacity=(gt?.68:.38)*en.on,ga.setDrawRange(0,2*Math.round(Jo*Math.min(1,.35+zt.rain*.5))),Ed.forEach((It,xt)=>{It[1]-=C*(gt?.28:1.4),It[1]<0&&(It[1]=1);let Ut=h(It[0],It[2])+It[1]*Math.max(.1,P.base.value),St=gt?Math.sin(D*1.2+xt)*.012:0;gt?Ko.set([It[0]+St,Ut,It[2],It[0]+St+.006,Ut+.012,It[2]+.004],xt*6):Ko.set([It[0],Ut,It[2],It[0]-Pt.wx*.004,Ut+.06,It[2]-Pt.wz*.004],xt*6)}),ga.attributes.position.needsUpdate=!0}let Mt=[P.sun.value.x.toFixed(3),P.sun.value.y.toFixed(3),P.sun.value.z.toFixed(3),n,P.mx.value,f,P.sst.value].join();Mt!==Jt&&(Jt=Mt,d.setRenderTarget(Ct),d.render(Ft,u)),d.setRenderTarget(ue),d.render(et,u);for(let gt of[wt,qt]){let _t=gt.userData;_t.q.visible=gt.visible,gt.visible&&(d.setRenderTarget(_t.t),d.clear(),d.render(_t.cs,u))}d.setRenderTarget(null),j.vz.value=lt+Math.PI,j.vy.value=(X-.44)*.95,j.al.value=Pt.st*(1-.97*P.cov.value)*(1-.6*Pt.hi*en.clouds),ct.visible=j.al.value>.01,Bt.visible=ct.visible&&At.mp.value.y>0,Zt(C,j.al.value),d.render(p,u),!g&&(Oe||m-_>4e3)&&(g=!0,d.domElement.classList.add("on")),hh("pin",0,0,0,0,-44),$("pin").style.visibility=!VIEW.pin||Ma.z>1?"hidden":"",An||hh("north",0,h(0,-.99)*R,-1.05),Cn=!1}await Li(),Hs(),wt.visible=qt.visible=!0;let Ea=()=>{x=!0};try{let m=[p,et,Ft,wt.userData.cs,qt.userData.cs];Q.then(async()=>{let A=[];for(let E of m)for(let C of E===p?[...p.children]:[E])A.push(d.compileAsync(C,u,E===p?p:null)),await Li();await Promise.all(A),d.initTexture(N),await Li()}).then(Ea,Ea),setTimeout(Ea,6e3)}catch{Ea()}requestAnimationFrame(Ta)};})();
