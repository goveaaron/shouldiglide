/* Includes three.js, (c) 2010-2023 three.js authors, MIT licence: threejs.org/license. Star data: d3-celestial, (c) 2015 Olaf Frohn, BSD-3-Clause */
(()=>{var Md=0,Ql=1,bd=2;var Au=1,Sd=2,mi=3,ti=0,mn=1,qe=2;var Di=0,ir=1,ar=2,$l=3,jl=4,pr=5,os=100,wd=101,Td=102,th=103,eh=104,Ed=200,mr=201,Ad=202,Cd=203,Ic=204,Bi=205,Rd=206,Pd=207,Id=208,Ld=209,Nd=210,Ud=211,Dd=212,Fd=213,Od=214,zd=0,Bd=1,kd=2,Wa=3,Vd=4,Hd=5,Gd=6,Wd=7,Cu=0,Xd=1,qd=2,Fi=0,Yd=1,Zd=2,Jd=3,Kd=4,Qd=5,$d=6;var Ru=300,or=301,cr=302,Lc=303,Nc=304,xo=306,Or=1e3,Wn=1001,Uc=1002,hn=1003,nh=1004;var $o=1005;var on=1006,jd=1007;var zr=1008;var Oi=1009,tf=1010,ef=1011,gl=1012,Pu=1013,Ni=1014,Ui=1015,_i=1016,Iu=1017,Lu=1018,hs=1020,nf=1021,Xn=1023,sf=1024,rf=1025,us=1026,lr=1027,qr=1028,Nu=1029,af=1030,Uu=1031,Du=1033,jo=33776,tc=33777,ec=33778,nc=33779,ih=35840,sh=35841,rh=35842,ah=35843,Fu=36196,oh=37492,ch=37496,lh=37808,hh=37809,uh=37810,dh=37811,fh=37812,ph=37813,mh=37814,gh=37815,xh=37816,vh=37817,_h=37818,yh=37819,Mh=37820,bh=37821,ic=36492,Sh=36494,wh=36495,of=36283,Th=36284,Eh=36285,Ah=36286;var Xa=2300,qa=2301,sc=2302,Ch=2400,Rh=2401,Ph=2402;var Ou=3e3,ds=3001,cf=3200,lf=3201,hf=0,uf=1,Dn="",un="srgb",qn="srgb-linear",xl="display-p3",vo="display-p3-linear",Ya="linear",ke="srgb",Za="rec709",Ja="p3";var Ds=7680;var Ih=519,df=512,ff=513,pf=514,zu=515,mf=516,gf=517,xf=518,vf=519,Dc=35044;var Lh="300 es",Fc=1035,vi=2e3,Ka=2001,ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rc=Math.PI/180,Oc=180/Math.PI;function zi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function yn(i,t,e){return Math.max(t,Math.min(e,i))}function _f(i,t){return(i%t+t)%t}function ac(i,t,e){return(1-e)*i+e*t}function Nh(i){return(i&i-1)===0&&i!==0}function zc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ne=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(yn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xe=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],g=n[5],x=n[8],_=s[0],p=s[3],u=s[6],S=s[1],v=s[4],P=s[7],O=s[2],L=s[5],I=s[8];return r[0]=o*_+a*S+c*O,r[3]=o*p+a*v+c*L,r[6]=o*u+a*P+c*I,r[1]=l*_+h*S+d*O,r[4]=l*p+h*v+d*L,r[7]=l*u+h*P+d*I,r[2]=f*_+g*S+x*O,r[5]=f*p+g*v+x*L,r[8]=f*u+g*P+x*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,f=a*c-h*r,g=l*r-o*c,x=e*d+n*f+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=d*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=g*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(oc.makeScale(t,e)),this}rotate(t){return this.premultiply(oc.makeRotation(-t)),this}translate(t,e){return this.premultiply(oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oc=new xe;function Bu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yf(){let i=Qa("canvas");return i.style.display="block",i}var Uh={};function Dr(i){i in Uh||(Uh[i]=!0,console.warn(i))}var Dh=new xe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Fh=new xe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ma={[qn]:{transfer:Ya,primaries:Za,toReference:i=>i,fromReference:i=>i},[un]:{transfer:ke,primaries:Za,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[vo]:{transfer:Ya,primaries:Ja,toReference:i=>i.applyMatrix3(Fh),fromReference:i=>i.applyMatrix3(Dh)},[xl]:{transfer:ke,primaries:Ja,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Fh),fromReference:i=>i.applyMatrix3(Dh).convertLinearToSRGB()}},Mf=new Set([qn,vo]),Ue={enabled:!0,_workingColorSpace:qn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Mf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=ma[t].toReference,s=ma[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return ma[i].primaries},getTransfer:function(i){return i===Dn?Ya:ma[i].transfer}};function sr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fs,$a=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fs===void 0&&(Fs=Qa("canvas")),Fs.width=t.width,Fs.height=t.height;let n=Fs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Qa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=sr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(sr(e[n]/255)*255):e[n]=sr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bf=0,ja=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=zi(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(lc(s[o].image)):r.push(lc(s[o]))}else r=lc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function lc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sf=0,Ln=class i extends ki{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=on,o=zr,a=Xn,c=Oi,l=i.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=zi(),this.name="",this.source=new ja(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ds?un:Dn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ru)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Or:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case Uc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Or:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case Uc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===un?ds:Ou}set encoding(t){Dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ds?un:Dn}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Ru;Ln.DEFAULT_ANISOTROPY=1;var $e=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],g=c[5],x=c[9],_=c[2],p=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(x+p)<.1&&Math.abs(l+g+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,P=(g+1)/2,O=(u+1)/2,L=(h+f)/4,I=(d+_)/4,Z=(x+p)/4;return v>P&&v>O?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=L/n,r=I/n):P>O?P<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(P),n=L/s,r=Z/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=I/r,s=Z/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-x)*(p-x)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(p-x)/S,this.y=(d-_)/S,this.z=(f-h)/S,this.w=Math.acos((l+g+u-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bc=class extends ki{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Dr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ds?un:Dn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Ln(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ja(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Bc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},to=class extends Ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Br=class extends Ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],g=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=g,t[e+2]=x,t[e+3]=_;return}if(d!==_||c!==f||l!==g||h!==x){let p=1-a,u=c*f+l*g+h*x+d*_,S=u>=0?1:-1,v=1-u*u;if(v>Number.EPSILON){let O=Math.sqrt(v),L=Math.atan2(O,u*S);p=Math.sin(p*L)/O,a=Math.sin(a*L)/O}let P=a*S;if(c=c*p+f*P,l=l*p+g*P,h=h*p+x*P,d=d*p+_*P,p===1-a){let O=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=O,l*=O,h*=O,d*=O}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],f=r[o+1],g=r[o+2],x=r[o+3];return t[e]=a*x+h*d+c*g-l*f,t[e+1]=c*x+h*f+l*d-a*g,t[e+2]=l*x+h*g+a*f-c*d,t[e+3]=h*x-a*d-c*f-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),f=c(n/2),g=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=f*h*d+l*g*x,this._y=l*g*d-f*h*x,this._z=l*h*x+f*g*d,this._w=l*h*d-f*g*x;break;case"YXZ":this._x=f*h*d+l*g*x,this._y=l*g*d-f*h*x,this._z=l*h*x-f*g*d,this._w=l*h*d+f*g*x;break;case"ZXY":this._x=f*h*d-l*g*x,this._y=l*g*d+f*h*x,this._z=l*h*x+f*g*d,this._w=l*h*d-f*g*x;break;case"ZYX":this._x=f*h*d-l*g*x,this._y=l*g*d+f*h*x,this._z=l*h*x-f*g*d,this._w=l*h*d+f*g*x;break;case"YZX":this._x=f*h*d+l*g*x,this._y=l*g*d+f*h*x,this._z=l*h*x-f*g*d,this._w=l*h*d-f*g*x;break;case"XZY":this._x=f*h*d-l*g*x,this._y=l*g*d-f*h*x,this._z=l*h*x+f*g*d,this._w=l*h*d+f*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(h-c)*g,this._y=(r-l)*g,this._z=(o-s)*g}else if(n>a&&n>d){let g=2*Math.sqrt(1+n-a-d);this._w=(h-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+l)/g}else if(a>d){let g=2*Math.sqrt(1+a-n-d);this._w=(r-l)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+h)/g}else{let g=2*Math.sqrt(1+d-n-a);this._w=(o-s)/g,this._x=(r+l)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(yn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let g=1-e;return this._w=g*o+e*this._w,this._x=g*n+e*this._x,this._y=g*s+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hc.copy(this).projectOnVector(t),this.sub(hc)}reflect(t){return this.sub(hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(yn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hc=new B,Oh=new Vi,fs=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(t.matrixWorld),this.union(ga)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cr),xa.subVectors(this.max,Cr),Os.subVectors(t.a,Cr),zs.subVectors(t.b,Cr),Bs.subVectors(t.c,Cr),Ci.subVectors(zs,Os),Ri.subVectors(Bs,zs),ns.subVectors(Os,Bs);let e=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-ns.z,ns.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,ns.z,0,-ns.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-ns.y,ns.x,0];return!uc(e,Os,zs,Bs,xa)||(e=[1,0,0,0,1,0,0,0,1],!uc(e,Os,zs,Bs,xa))?!1:(va.crossVectors(Ci,Ri),e=[va.x,va.y,va.z],uc(e,Os,zs,Bs,xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},hi=[new B,new B,new B,new B,new B,new B,new B,new B],kn=new B,ga=new fs,Os=new B,zs=new B,Bs=new B,Ci=new B,Ri=new B,ns=new B,Cr=new B,xa=new B,va=new B,is=new B;function uc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){is.fromArray(i,r);let a=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),c=t.dot(is),l=e.dot(is),h=n.dot(is);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var wf=new fs,Rr=new B,dc=new B,ps=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(dc)),this.expandByPoint(Rr.copy(t.center).sub(dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ui=new B,fc=new B,_a=new B,Pi=new B,pc=new B,ya=new B,mc=new B,hr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fc.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(fc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(_a),a=Pi.dot(this.direction),c=-Pi.dot(_a),l=Pi.lengthSq(),h=Math.abs(1-o*o),d,f,g,x;if(h>0)if(d=o*c-a,f=o*a-c,x=r*h,d>=0)if(f>=-x)if(f<=x){let _=1/h;d*=_,f*=_,g=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),g=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),g=-d*d+f*(f+2*c)+l;else f<=-x?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),g=-d*d+f*(f+2*c)+l):f<=x?(d=0,f=Math.min(Math.max(-r,-c),r),g=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),g=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),g=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(fc).addScaledVector(_a,f),g}intersectSphere(t,e){ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,s,r){pc.subVectors(e,t),ya.subVectors(n,t),mc.crossVectors(pc,ya);let o=this.direction.dot(mc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,t);let c=a*this.direction.dot(ya.crossVectors(Pi,ya));if(c<0)return null;let l=a*this.direction.dot(pc.cross(Pi));if(l<0||c+l>o)return null;let h=-a*Pi.dot(mc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class i{constructor(t,e,n,s,r,o,a,c,l,h,d,f,g,x,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,f,g,x,_,p)}set(t,e,n,s,r,o,a,c,l,h,d,f,g,x,_,p){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=g,u[7]=x,u[11]=_,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ks.setFromMatrixColumn(t,0).length(),r=1/ks.setFromMatrixColumn(t,1).length(),o=1/ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,g=o*d,x=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=g+x*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=x+g*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,g=c*d,x=l*h,_=l*d;e[0]=f+_*a,e[4]=x*a-g,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=g*a-x,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,g=c*d,x=l*h,_=l*d;e[0]=f-_*a,e[4]=-o*d,e[8]=x+g*a,e[1]=g+x*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,g=o*d,x=a*h,_=a*d;e[0]=c*h,e[4]=x*l-g,e[8]=f*l+_,e[1]=c*d,e[5]=_*l+f,e[9]=g*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,g=o*l,x=a*c,_=a*l;e[0]=c*h,e[4]=_-f*d,e[8]=x*d+g,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=g*d+x,e[10]=f-_*d}else if(t.order==="XZY"){let f=o*c,g=o*l,x=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+_,e[5]=o*h,e[9]=g*d-x,e[2]=x*d-g,e[6]=a*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tf,t,Ef)}lookAt(t,e,n){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Ii.crossVectors(n,Pn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Ii.crossVectors(n,Pn)),Ii.normalize(),Ma.crossVectors(Pn,Ii),s[0]=Ii.x,s[4]=Ma.x,s[8]=Pn.x,s[1]=Ii.y,s[5]=Ma.y,s[9]=Pn.y,s[2]=Ii.z,s[6]=Ma.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],g=n[13],x=n[2],_=n[6],p=n[10],u=n[14],S=n[3],v=n[7],P=n[11],O=n[15],L=s[0],I=s[4],Z=s[8],M=s[12],b=s[1],R=s[5],et=s[9],at=s[13],z=s[2],W=s[6],tt=s[10],ot=s[14],it=s[3],nt=s[7],dt=s[11],gt=s[15];return r[0]=o*L+a*b+c*z+l*it,r[4]=o*I+a*R+c*W+l*nt,r[8]=o*Z+a*et+c*tt+l*dt,r[12]=o*M+a*at+c*ot+l*gt,r[1]=h*L+d*b+f*z+g*it,r[5]=h*I+d*R+f*W+g*nt,r[9]=h*Z+d*et+f*tt+g*dt,r[13]=h*M+d*at+f*ot+g*gt,r[2]=x*L+_*b+p*z+u*it,r[6]=x*I+_*R+p*W+u*nt,r[10]=x*Z+_*et+p*tt+u*dt,r[14]=x*M+_*at+p*ot+u*gt,r[3]=S*L+v*b+P*z+O*it,r[7]=S*I+v*R+P*W+O*nt,r[11]=S*Z+v*et+P*tt+O*dt,r[15]=S*M+v*at+P*ot+O*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],g=t[14],x=t[3],_=t[7],p=t[11],u=t[15];return x*(+r*c*d-s*l*d-r*a*f+n*l*f+s*a*g-n*c*g)+_*(+e*c*g-e*l*f+r*o*f-s*o*g+s*l*h-r*c*h)+p*(+e*l*d-e*a*g-r*o*d+n*o*g+r*a*h-n*l*h)+u*(-s*a*h-e*c*d+e*a*f+s*o*d-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],g=t[11],x=t[12],_=t[13],p=t[14],u=t[15],S=d*p*l-_*f*l+_*c*g-a*p*g-d*c*u+a*f*u,v=x*f*l-h*p*l-x*c*g+o*p*g+h*c*u-o*f*u,P=h*_*l-x*d*l+x*a*g-o*_*g-h*a*u+o*d*u,O=x*d*c-h*_*c-x*a*f+o*_*f+h*a*p-o*d*p,L=e*S+n*v+s*P+r*O;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/L;return t[0]=S*I,t[1]=(_*f*r-d*p*r-_*s*g+n*p*g+d*s*u-n*f*u)*I,t[2]=(a*p*r-_*c*r+_*s*l-n*p*l-a*s*u+n*c*u)*I,t[3]=(d*c*r-a*f*r-d*s*l+n*f*l+a*s*g-n*c*g)*I,t[4]=v*I,t[5]=(h*p*r-x*f*r+x*s*g-e*p*g-h*s*u+e*f*u)*I,t[6]=(x*c*r-o*p*r-x*s*l+e*p*l+o*s*u-e*c*u)*I,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*g+e*c*g)*I,t[8]=P*I,t[9]=(x*d*r-h*_*r-x*n*g+e*_*g+h*n*u-e*d*u)*I,t[10]=(o*_*r-x*a*r+x*n*l-e*_*l-o*n*u+e*a*u)*I,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*g-e*a*g)*I,t[12]=O*I,t[13]=(h*_*s-x*d*s+x*n*f-e*_*f-h*n*p+e*d*p)*I,t[14]=(x*a*s-o*_*s-x*n*c+e*_*c+o*n*p-e*a*p)*I,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*f+e*a*f)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,f=r*l,g=r*h,x=r*d,_=o*h,p=o*d,u=a*d,S=c*l,v=c*h,P=c*d,O=n.x,L=n.y,I=n.z;return s[0]=(1-(_+u))*O,s[1]=(g+P)*O,s[2]=(x-v)*O,s[3]=0,s[4]=(g-P)*L,s[5]=(1-(f+u))*L,s[6]=(p+S)*L,s[7]=0,s[8]=(x+v)*I,s[9]=(p-S)*I,s[10]=(1-(f+_))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ks.set(s[0],s[1],s[2]).length(),o=ks.set(s[4],s[5],s[6]).length(),a=ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Vn.copy(this);let l=1/r,h=1/o,d=1/a;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=d,Vn.elements[9]*=d,Vn.elements[10]*=d,e.setFromRotationMatrix(Vn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=vi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,x;if(a===vi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ka)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=vi){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(o-r),f=(e+t)*l,g=(n+s)*h,x,_;if(a===vi)x=(o+r)*d,_=-2*d;else if(a===Ka)x=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ks=new B,Vn=new je,Tf=new B(0,0,0),Ef=new B(1,1,1),Ii=new B,Ma=new B,Pn=new B,zh=new je,Bh=new Vi,eo=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(yn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-yn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(yn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-yn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(yn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-yn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};eo.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Af=0,kh=new B,Vs=new Vi,di=new je,ba=new B,Pr=new B,Cf=new B,Rf=new Vi,Vh=new B(1,0,0),Hh=new B(0,1,0),Gh=new B(0,0,1),Pf={type:"added"},If={type:"removed"},En=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new eo,n=new Vi,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new xe}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(Vh,t)}rotateY(t){return this.rotateOnAxis(Hh,t)}rotateZ(t){return this.rotateOnAxis(Gh,t)}translateOnAxis(t,e){return kh.copy(t).applyQuaternion(this.quaternion),this.position.add(kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vh,t)}translateY(t){return this.translateOnAxis(Hh,t)}translateZ(t){return this.translateOnAxis(Gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ba.copy(t):ba.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Pr,ba,this.up):di.lookAt(ba,Pr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(di),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Pf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(If)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,Cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,Rf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),g=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};En.DEFAULT_UP=new B(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new B,fi=new B,gc=new B,pi=new B,Hs=new B,Gs=new B,Wh=new B,xc=new B,vc=new B,_c=new B,Sa=!1,ls=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hn.subVectors(s,e),fi.subVectors(n,e),gc.subVectors(t,e);let o=Hn.dot(Hn),a=Hn.dot(fi),c=Hn.dot(gc),l=fi.dot(fi),h=fi.dot(gc),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,g=(l*c-a*h)*f,x=(o*h-a*c)*f;return r.set(1-g-x,x,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getUV(t,e,n,s,r,o,a,c){return Sa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Sa=!0),this.getInterpolation(t,e,n,s,r,o,a,c)}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pi.x),c.addScaledVector(o,pi.y),c.addScaledVector(a,pi.z),c)}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),fi.subVectors(t,e),Hn.cross(fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Hn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Sa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Sa=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Hs.subVectors(s,n),Gs.subVectors(r,n),xc.subVectors(t,n);let c=Hs.dot(xc),l=Gs.dot(xc);if(c<=0&&l<=0)return e.copy(n);vc.subVectors(t,s);let h=Hs.dot(vc),d=Gs.dot(vc);if(h>=0&&d<=h)return e.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Hs,o);_c.subVectors(t,r);let g=Hs.dot(_c),x=Gs.dot(_c);if(x>=0&&g<=x)return e.copy(r);let _=g*l-c*x;if(_<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(Gs,a);let p=h*x-g*d;if(p<=0&&d-h>=0&&g-x>=0)return Wh.subVectors(r,s),a=(d-h)/(d-h+(g-x)),e.copy(s).addScaledVector(Wh,a);let u=1/(p+_+f);return o=_*u,a=f*u,e.copy(n).addScaledVector(Hs,o).addScaledVector(Gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},wa={h:0,s:0,l:0};function yc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var be=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ue.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ue.workingColorSpace){if(t=_f(t,1),e=yn(e,0,1),n=yn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=yc(o,r,t+1/3),this.g=yc(o,r,t),this.b=yc(o,r,t-1/3)}return Ue.toWorkingColorSpace(this,s),this}setStyle(t,e=un){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let n=ku[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}copyLinearToSRGB(t){return this.r=cc(t.r),this.g=cc(t.g),this.b=cc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return Ue.fromWorkingColorSpace(pn.copy(this),t),Math.round(yn(pn.r*255,0,255))*65536+Math.round(yn(pn.g*255,0,255))*256+Math.round(yn(pn.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.fromWorkingColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ue.workingColorSpace){return Ue.fromWorkingColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=un){Ue.fromWorkingColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(wa);let n=ac(Li.h,wa.h,e),s=ac(Li.s,wa.s,e),r=ac(Li.l,wa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new be;be.NAMES=ku;var Lf=0,yi=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=ir,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Bi,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ir&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ic&&(n.blendSrc=this.blendSrc),this.blendDst!==Bi&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ih&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Hi=class extends yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xi=Nf();function Nf(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Uf(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=yn(i,-65504,65504),xi.floatView[0]=i;let t=xi.uint32View[0],e=t>>23&511;return xi.baseTable[e]+((t&8388607)>>xi.shiftTable[e])}function Df(i){let t=i>>10;return xi.uint32View[0]=xi.mantissaTable[xi.offsetTable[t]+(i&1023)]+xi.exponentTable[t],xi.floatView[0]}var Vu={toHalfFloat:Uf,fromHalfFloat:Df},Je=new B,Ta=new ne,Ae=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ta.fromBufferAttribute(this,e),Ta.applyMatrix3(t),this.setXY(e,Ta.x,Ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dc&&(t.usage=this.usage),t}};var no=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var io=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Ff=0,Un=new je,Mc=new En,Ws=new B,In=new fs,Ir=new fs,an=new B,we=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bu(t)?io:no)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return Mc.lookAt(t),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new fe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(In.min,Ir.min),In.expandByPoint(an),an.addVectors(In.max,Ir.max),In.expandByPoint(an)):(In.expandByPoint(Ir.min),In.expandByPoint(Ir.max))}In.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)an.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(an));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)an.fromBufferAttribute(a,l),c&&(Ws.fromBufferAttribute(t,l),an.add(Ws)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let b=0;b<a;b++)l[b]=new B,h[b]=new B;let d=new B,f=new B,g=new B,x=new ne,_=new ne,p=new ne,u=new B,S=new B;function v(b,R,et){d.fromArray(s,b*3),f.fromArray(s,R*3),g.fromArray(s,et*3),x.fromArray(o,b*2),_.fromArray(o,R*2),p.fromArray(o,et*2),f.sub(d),g.sub(d),_.sub(x),p.sub(x);let at=1/(_.x*p.y-p.x*_.y);isFinite(at)&&(u.copy(f).multiplyScalar(p.y).addScaledVector(g,-_.y).multiplyScalar(at),S.copy(g).multiplyScalar(_.x).addScaledVector(f,-p.x).multiplyScalar(at),l[b].add(u),l[R].add(u),l[et].add(u),h[b].add(S),h[R].add(S),h[et].add(S))}let P=this.groups;P.length===0&&(P=[{start:0,count:n.length}]);for(let b=0,R=P.length;b<R;++b){let et=P[b],at=et.start,z=et.count;for(let W=at,tt=at+z;W<tt;W+=3)v(n[W+0],n[W+1],n[W+2])}let O=new B,L=new B,I=new B,Z=new B;function M(b){I.fromArray(r,b*3),Z.copy(I);let R=l[b];O.copy(R),O.sub(I.multiplyScalar(I.dot(R))).normalize(),L.crossVectors(Z,R);let at=L.dot(h[b])<0?-1:1;c[b*4]=O.x,c[b*4+1]=O.y,c[b*4+2]=O.z,c[b*4+3]=at}for(let b=0,R=P.length;b<R;++b){let et=P[b],at=et.start,z=et.count;for(let W=at,tt=at+z;W<tt;W+=3)M(n[W+0]),M(n[W+1]),M(n[W+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,d=new B;if(t)for(let f=0,g=t.count;f<g;f+=3){let x=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,g=e.count;f<g;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h),g=0,x=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?g=c[_]*a.data.stride+a.offset:g=c[_]*h;for(let u=0;u<h;u++)f[x++]=l[g++]}return new Ae(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let f=l[h],g=t(f,n);c.push(g)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let g=l[d];h.push(g.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,g=d.length;f<g;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xh=new je,ss=new hr,Ea=new ps,qh=new B,Xs=new B,qs=new B,Ys=new B,bc=new B,Aa=new B,Ca=new ne,Ra=new ne,Pa=new ne,Yh=new B,Zh=new B,Jh=new B,Ia=new B,La=new B,ve=class extends En{constructor(t=new we,e=new Hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Aa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(bc.fromBufferAttribute(d,t),o?Aa.addScaledVector(bc,h):Aa.addScaledVector(bc.sub(e),h))}e.add(Aa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(Ea.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Ea,qh)===null||ss.origin.distanceToSquared(qh)>(t.far-t.near)**2))&&(Xh.copy(r).invert(),ss.copy(t.ray).applyMatrix4(Xh),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=f.length;x<_;x++){let p=f[x],u=o[p.materialIndex],S=Math.max(p.start,g.start),v=Math.min(a.count,Math.min(p.start+p.count,g.start+g.count));for(let P=S,O=v;P<O;P+=3){let L=a.getX(P),I=a.getX(P+1),Z=a.getX(P+2);s=Na(this,u,t,n,l,h,d,L,I,Z),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(a.count,g.start+g.count);for(let p=x,u=_;p<u;p+=3){let S=a.getX(p),v=a.getX(p+1),P=a.getX(p+2);s=Na(this,o,t,n,l,h,d,S,v,P),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=f.length;x<_;x++){let p=f[x],u=o[p.materialIndex],S=Math.max(p.start,g.start),v=Math.min(c.count,Math.min(p.start+p.count,g.start+g.count));for(let P=S,O=v;P<O;P+=3){let L=P,I=P+1,Z=P+2;s=Na(this,u,t,n,l,h,d,L,I,Z),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(c.count,g.start+g.count);for(let p=x,u=_;p<u;p+=3){let S=p,v=p+1,P=p+2;s=Na(this,o,t,n,l,h,d,S,v,P),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Of(i,t,e,n,s,r,o,a){let c;if(t.side===mn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ti,a),c===null)return null;La.copy(a),La.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(La);return l<e.near||l>e.far?null:{distance:l,point:La.clone(),object:i}}function Na(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Xs),i.getVertexPosition(c,qs),i.getVertexPosition(l,Ys);let h=Of(i,t,e,n,Xs,qs,Ys,Ia);if(h){s&&(Ca.fromBufferAttribute(s,a),Ra.fromBufferAttribute(s,c),Pa.fromBufferAttribute(s,l),h.uv=ls.getInterpolation(Ia,Xs,qs,Ys,Ca,Ra,Pa,new ne)),r&&(Ca.fromBufferAttribute(r,a),Ra.fromBufferAttribute(r,c),Pa.fromBufferAttribute(r,l),h.uv1=ls.getInterpolation(Ia,Xs,qs,Ys,Ca,Ra,Pa,new ne),h.uv2=h.uv1),o&&(Yh.fromBufferAttribute(o,a),Zh.fromBufferAttribute(o,c),Jh.fromBufferAttribute(o,l),h.normal=ls.getInterpolation(Ia,Xs,qs,Ys,Yh,Zh,Jh,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new B,materialIndex:0};ls.getNormal(Xs,qs,Ys,d.normal),h.face=d}return h}var ms=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],f=0,g=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(d,2));function x(_,p,u,S,v,P,O,L,I,Z,M){let b=P/I,R=O/Z,et=P/2,at=O/2,z=L/2,W=I+1,tt=Z+1,ot=0,it=0,nt=new B;for(let dt=0;dt<tt;dt++){let gt=dt*R-at;for(let Pt=0;Pt<W;Pt++){let J=Pt*b-et;nt[_]=J*S,nt[p]=gt*v,nt[u]=z,l.push(nt.x,nt.y,nt.z),nt[_]=0,nt[p]=0,nt[u]=L>0?1:-1,h.push(nt.x,nt.y,nt.z),d.push(Pt/I),d.push(1-dt/Z),ot+=1}}for(let dt=0;dt<Z;dt++)for(let gt=0;gt<I;gt++){let Pt=f+gt+W*dt,J=f+gt+W*(dt+1),ct=f+(gt+1)+W*(dt+1),At=f+(gt+1)+W*dt;c.push(Pt,J,At),c.push(J,ct,At),it+=6}a.addGroup(g,it,M),g+=it,f+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ur(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=ur(i[e]);for(let s in n)t[s]=n[s]}return t}function zf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hu(i){return i.getRenderTarget()===null?i.outputColorSpace:Ue.workingColorSpace}var Bf={clone:ur,merge:_n},kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Te=class extends yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kf,this.fragmentShader=Vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ur(t.uniforms),this.uniformsGroups=zf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},so=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mn=class extends so{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oc*2*Math.atan(Math.tan(rc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zs=-90,Js=1,kc=class extends En{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Zs,Js,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Zs,Js,t,e);r.layers=this.layers,this.add(r);let o=new Mn(Zs,Js,t,e);o.layers=this.layers,this.add(o);let a=new Mn(Zs,Js,t,e);a.layers=this.layers,this.add(a);let c=new Mn(Zs,Js,t,e);c.layers=this.layers,this.add(c);let l=new Mn(Zs,Js,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ka)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,g),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ro=class extends Ln{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:or,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vc=class extends Yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Dr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ds?un:Dn),this.texture=new ro(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:on}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ms(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Di});r.uniforms.tEquirect.value=e;let o=new ve(s,r),a=e.minFilter;return e.minFilter===zr&&(e.minFilter=on),new kc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Sc=new B,Hf=new B,Gf=new xe,Gn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sc.subVectors(n,e).cross(Hf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Sc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gf.getNormalMatrix(t),s=this.coplanarPoint(Sc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new ps,Ua=new B,ao=class{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],g=s[8],x=s[9],_=s[10],p=s[11],u=s[12],S=s[13],v=s[14],P=s[15];if(n[0].setComponents(c-r,f-l,p-g,P-u).normalize(),n[1].setComponents(c+r,f+l,p+g,P+u).normalize(),n[2].setComponents(c+o,f+h,p+x,P+S).normalize(),n[3].setComponents(c-o,f-h,p-x,P-S).normalize(),n[4].setComponents(c-a,f-d,p-_,P-v).normalize(),e===vi)n[5].setComponents(c+a,f+d,p+_,P+v).normalize();else if(e===Ka)n[5].setComponents(a,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){return rs.center.set(0,0,0),rs.radius=.7071067811865476,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ua.x=s.normal.x>0?t.max.x:t.min.x,Ua.y=s.normal.y>0?t.max.y:t.min.y,Ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Gu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wf(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let d=l.array,f=l.usage,g=d.byteLength,x=i.createBuffer();i.bindBuffer(h,x),i.bufferData(h,d,f),l.onUploadCallback();let _;if(d instanceof Float32Array)_=i.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=i.SHORT;else if(d instanceof Uint32Array)_=i.UNSIGNED_INT;else if(d instanceof Int32Array)_=i.INT;else if(d instanceof Int8Array)_=i.BYTE;else if(d instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:g}}function r(l,h,d){let f=h.array,g=h._updateRange,x=h.updateRanges;if(i.bindBuffer(d,l),g.count===-1&&x.length===0&&i.bufferSubData(d,0,f),x.length!==0){for(let _=0,p=x.length;_<p;_++){let u=x[_];e?i.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f,u.start,u.count):i.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f.subarray(u.start,u.start+u.count))}h.clearUpdateRanges()}g.count!==-1&&(e?i.bufferSubData(d,g.offset*f.BYTES_PER_ELEMENT,f,g.offset,g.count):i.bufferSubData(d,g.offset*f.BYTES_PER_ELEMENT,f.subarray(g.offset,g.offset+g.count)),g.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=n.get(l);if(d===void 0)n.set(l,s(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,l,h),d.version=l.version}}return{get:o,remove:a,update:c}}var gs=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,f=e/c,g=[],x=[],_=[],p=[];for(let u=0;u<h;u++){let S=u*f-o;for(let v=0;v<l;v++){let P=v*d-r;x.push(P,-S,0),_.push(0,0,1),p.push(v/a),p.push(1-u/c)}}for(let u=0;u<c;u++)for(let S=0;S<a;S++){let v=S+l*u,P=S+l*(u+1),O=S+1+l*(u+1),L=S+1+l*u;g.push(v,P,L),g.push(P,O,L)}this.setIndex(g),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qf=`#ifdef USE_ALPHAHASH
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
#endif`,Yf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qf=`#ifdef USE_AOMAP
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
#endif`,$f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jf=`#ifdef USE_BATCHING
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
#endif`,tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sp=`#ifdef USE_IRIDESCENCE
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
#endif`,rp=`#ifdef USE_BUMPMAP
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,pp=`#define PI 3.141592653589793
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
} // validated`,mp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gp=`vec3 transformedNormal = objectNormal;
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
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",bp=`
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
}`,Sp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lp=`#ifdef USE_GRADIENTMAP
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
}`,Np=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Op=`uniform bool receiveShadow;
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
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gp=`PhysicalMaterial material;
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
#endif`,Wp=`struct PhysicalMaterial {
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
}`,Xp=`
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
#endif`,qp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Qp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,$p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,em=`#if defined( USE_POINTS_UV )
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
#endif`,nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rm=`#ifdef USE_MORPHNORMALS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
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
#endif`,om=`#ifdef USE_MORPHTARGETS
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
#endif`,cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fm=`#ifdef USE_NORMALMAP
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
#endif`,pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rm=`float getShadowMask() {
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
}`,Pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zm=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xm=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`#include <common>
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
}`,Qm=`#if DEPTH_PACKING == 3200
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
}`,$m=`#define DISTANCE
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
}`,jm=`#define DISTANCE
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
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`uniform float scale;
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#include <common>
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#define LAMBERT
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
}`,o0=`#define LAMBERT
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
}`,c0=`#define MATCAP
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
}`,l0=`#define MATCAP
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
}`,h0=`#define NORMAL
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
}`,u0=`#define NORMAL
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
}`,d0=`#define PHONG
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
}`,f0=`#define PHONG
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
}`,p0=`#define STANDARD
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
}`,m0=`#define STANDARD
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
}`,g0=`#define TOON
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
}`,x0=`#define TOON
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
}`,v0=`uniform float size;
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
}`,_0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,M0=`uniform vec3 color;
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
}`,b0=`uniform float rotation;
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
}`,S0=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:Xf,alphahash_pars_fragment:qf,alphamap_fragment:Yf,alphamap_pars_fragment:Zf,alphatest_fragment:Jf,alphatest_pars_fragment:Kf,aomap_fragment:Qf,aomap_pars_fragment:$f,batching_pars_vertex:jf,batching_vertex:tp,begin_vertex:ep,beginnormal_vertex:np,bsdfs:ip,iridescence_fragment:sp,bumpmap_pars_fragment:rp,clipping_planes_fragment:ap,clipping_planes_pars_fragment:op,clipping_planes_pars_vertex:cp,clipping_planes_vertex:lp,color_fragment:hp,color_pars_fragment:up,color_pars_vertex:dp,color_vertex:fp,common:pp,cube_uv_reflection_fragment:mp,defaultnormal_vertex:gp,displacementmap_pars_vertex:xp,displacementmap_vertex:vp,emissivemap_fragment:_p,emissivemap_pars_fragment:yp,colorspace_fragment:Mp,colorspace_pars_fragment:bp,envmap_fragment:Sp,envmap_common_pars_fragment:wp,envmap_pars_fragment:Tp,envmap_pars_vertex:Ep,envmap_physical_pars_fragment:zp,envmap_vertex:Ap,fog_vertex:Cp,fog_pars_vertex:Rp,fog_fragment:Pp,fog_pars_fragment:Ip,gradientmap_pars_fragment:Lp,lightmap_fragment:Np,lightmap_pars_fragment:Up,lights_lambert_fragment:Dp,lights_lambert_pars_fragment:Fp,lights_pars_begin:Op,lights_toon_fragment:Bp,lights_toon_pars_fragment:kp,lights_phong_fragment:Vp,lights_phong_pars_fragment:Hp,lights_physical_fragment:Gp,lights_physical_pars_fragment:Wp,lights_fragment_begin:Xp,lights_fragment_maps:qp,lights_fragment_end:Yp,logdepthbuf_fragment:Zp,logdepthbuf_pars_fragment:Jp,logdepthbuf_pars_vertex:Kp,logdepthbuf_vertex:Qp,map_fragment:$p,map_pars_fragment:jp,map_particle_fragment:tm,map_particle_pars_fragment:em,metalnessmap_fragment:nm,metalnessmap_pars_fragment:im,morphcolor_vertex:sm,morphnormal_vertex:rm,morphtarget_pars_vertex:am,morphtarget_vertex:om,normal_fragment_begin:cm,normal_fragment_maps:lm,normal_pars_fragment:hm,normal_pars_vertex:um,normal_vertex:dm,normalmap_pars_fragment:fm,clearcoat_normal_fragment_begin:pm,clearcoat_normal_fragment_maps:mm,clearcoat_pars_fragment:gm,iridescence_pars_fragment:xm,opaque_fragment:vm,packing:_m,premultiplied_alpha_fragment:ym,project_vertex:Mm,dithering_fragment:bm,dithering_pars_fragment:Sm,roughnessmap_fragment:wm,roughnessmap_pars_fragment:Tm,shadowmap_pars_fragment:Em,shadowmap_pars_vertex:Am,shadowmap_vertex:Cm,shadowmask_pars_fragment:Rm,skinbase_vertex:Pm,skinning_pars_vertex:Im,skinning_vertex:Lm,skinnormal_vertex:Nm,specularmap_fragment:Um,specularmap_pars_fragment:Dm,tonemapping_fragment:Fm,tonemapping_pars_fragment:Om,transmission_fragment:zm,transmission_pars_fragment:Bm,uv_pars_fragment:km,uv_pars_vertex:Vm,uv_vertex:Hm,worldpos_vertex:Gm,background_vert:Wm,background_frag:Xm,backgroundCube_vert:qm,backgroundCube_frag:Ym,cube_vert:Zm,cube_frag:Jm,depth_vert:Km,depth_frag:Qm,distanceRGBA_vert:$m,distanceRGBA_frag:jm,equirect_vert:t0,equirect_frag:e0,linedashed_vert:n0,linedashed_frag:i0,meshbasic_vert:s0,meshbasic_frag:r0,meshlambert_vert:a0,meshlambert_frag:o0,meshmatcap_vert:c0,meshmatcap_frag:l0,meshnormal_vert:h0,meshnormal_frag:u0,meshphong_vert:d0,meshphong_frag:f0,meshphysical_vert:p0,meshphysical_frag:m0,meshtoon_vert:g0,meshtoon_frag:x0,points_vert:v0,points_frag:_0,shadow_vert:y0,shadow_frag:M0,sprite_vert:b0,sprite_frag:S0},Tt={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},jn={basic:{uniforms:_n([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:_n([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new be(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:_n([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:_n([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:_n([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new be(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:_n([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:_n([Tt.points,Tt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:_n([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:_n([Tt.common,Tt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:_n([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:_n([Tt.sprite,Tt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:_n([Tt.common,Tt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:_n([Tt.lights,Tt.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};jn.physical={uniforms:_n([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Da={r:0,b:0,g:0};function w0(i,t,e,n,s,r,o){let a=new be(0),c=r===!0?0:1,l,h,d=null,f=0,g=null;function x(p,u){let S=!1,v=u.isScene===!0?u.background:null;v&&v.isTexture&&(v=(u.backgroundBlurriness>0?e:t).get(v)),v===null?_(a,c):v&&v.isColor&&(_(v,1),S=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===xo)?(h===void 0&&(h=new ve(new ms(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:ur(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=Ue.getTransfer(v.colorSpace)!==ke,(d!==v||f!==v.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,d=v,f=v.version,g=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ve(new gs(2,2),new Te({name:"BackgroundMaterial",uniforms:ur(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,l.material.toneMapped=Ue.getTransfer(v.colorSpace)!==ke,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||f!==v.version||g!==i.toneMapping)&&(l.material.needsUpdate=!0,d=v,f=v.version,g=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function _(p,u){p.getRGB(Da,Hu(i)),n.buffers.color.setClear(Da.r,Da.g,Da.b,u,o)}return{getClearColor:function(){return a},setClearColor:function(p,u=1){a.set(p),c=u,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,_(a,c)},render:x}}function T0(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=p(null),l=c,h=!1;function d(z,W,tt,ot,it){let nt=!1;if(o){let dt=_(ot,tt,W);l!==dt&&(l=dt,g(l.object)),nt=u(z,ot,tt,it),nt&&S(z,ot,tt,it)}else{let dt=W.wireframe===!0;(l.geometry!==ot.id||l.program!==tt.id||l.wireframe!==dt)&&(l.geometry=ot.id,l.program=tt.id,l.wireframe=dt,nt=!0)}it!==null&&e.update(it,i.ELEMENT_ARRAY_BUFFER),(nt||h)&&(h=!1,Z(z,W,tt,ot),it!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(it).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function g(z){return n.isWebGL2?i.bindVertexArray(z):r.bindVertexArrayOES(z)}function x(z){return n.isWebGL2?i.deleteVertexArray(z):r.deleteVertexArrayOES(z)}function _(z,W,tt){let ot=tt.wireframe===!0,it=a[z.id];it===void 0&&(it={},a[z.id]=it);let nt=it[W.id];nt===void 0&&(nt={},it[W.id]=nt);let dt=nt[ot];return dt===void 0&&(dt=p(f()),nt[ot]=dt),dt}function p(z){let W=[],tt=[],ot=[];for(let it=0;it<s;it++)W[it]=0,tt[it]=0,ot[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:tt,attributeDivisors:ot,object:z,attributes:{},index:null}}function u(z,W,tt,ot){let it=l.attributes,nt=W.attributes,dt=0,gt=tt.getAttributes();for(let Pt in gt)if(gt[Pt].location>=0){let ct=it[Pt],At=nt[Pt];if(At===void 0&&(Pt==="instanceMatrix"&&z.instanceMatrix&&(At=z.instanceMatrix),Pt==="instanceColor"&&z.instanceColor&&(At=z.instanceColor)),ct===void 0||ct.attribute!==At||At&&ct.data!==At.data)return!0;dt++}return l.attributesNum!==dt||l.index!==ot}function S(z,W,tt,ot){let it={},nt=W.attributes,dt=0,gt=tt.getAttributes();for(let Pt in gt)if(gt[Pt].location>=0){let ct=nt[Pt];ct===void 0&&(Pt==="instanceMatrix"&&z.instanceMatrix&&(ct=z.instanceMatrix),Pt==="instanceColor"&&z.instanceColor&&(ct=z.instanceColor));let At={};At.attribute=ct,ct&&ct.data&&(At.data=ct.data),it[Pt]=At,dt++}l.attributes=it,l.attributesNum=dt,l.index=ot}function v(){let z=l.newAttributes;for(let W=0,tt=z.length;W<tt;W++)z[W]=0}function P(z){O(z,0)}function O(z,W){let tt=l.newAttributes,ot=l.enabledAttributes,it=l.attributeDivisors;tt[z]=1,ot[z]===0&&(i.enableVertexAttribArray(z),ot[z]=1),it[z]!==W&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](z,W),it[z]=W)}function L(){let z=l.newAttributes,W=l.enabledAttributes;for(let tt=0,ot=W.length;tt<ot;tt++)W[tt]!==z[tt]&&(i.disableVertexAttribArray(tt),W[tt]=0)}function I(z,W,tt,ot,it,nt,dt){dt===!0?i.vertexAttribIPointer(z,W,tt,it,nt):i.vertexAttribPointer(z,W,tt,ot,it,nt)}function Z(z,W,tt,ot){if(n.isWebGL2===!1&&(z.isInstancedMesh||ot.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let it=ot.attributes,nt=tt.getAttributes(),dt=W.defaultAttributeValues;for(let gt in nt){let Pt=nt[gt];if(Pt.location>=0){let J=it[gt];if(J===void 0&&(gt==="instanceMatrix"&&z.instanceMatrix&&(J=z.instanceMatrix),gt==="instanceColor"&&z.instanceColor&&(J=z.instanceColor)),J!==void 0){let ct=J.normalized,At=J.itemSize,Xt=e.get(J);if(Xt===void 0)continue;let zt=Xt.buffer,ue=Xt.type,ie=Xt.bytesPerElement,$t=n.isWebGL2===!0&&(ue===i.INT||ue===i.UNSIGNED_INT||J.gpuType===Pu);if(J.isInterleavedBufferAttribute){let me=J.data,G=me.stride,Re=J.offset;if(me.isInstancedInterleavedBuffer){for(let Jt=0;Jt<Pt.locationSize;Jt++)O(Pt.location+Jt,me.meshPerAttribute);z.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Jt=0;Jt<Pt.locationSize;Jt++)P(Pt.location+Jt);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let Jt=0;Jt<Pt.locationSize;Jt++)I(Pt.location+Jt,At/Pt.locationSize,ue,ct,G*ie,(Re+At/Pt.locationSize*Jt)*ie,$t)}else{if(J.isInstancedBufferAttribute){for(let me=0;me<Pt.locationSize;me++)O(Pt.location+me,J.meshPerAttribute);z.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let me=0;me<Pt.locationSize;me++)P(Pt.location+me);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let me=0;me<Pt.locationSize;me++)I(Pt.location+me,At/Pt.locationSize,ue,ct,At*ie,At/Pt.locationSize*me*ie,$t)}}else if(dt!==void 0){let ct=dt[gt];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(Pt.location,ct);break;case 3:i.vertexAttrib3fv(Pt.location,ct);break;case 4:i.vertexAttrib4fv(Pt.location,ct);break;default:i.vertexAttrib1fv(Pt.location,ct)}}}}L()}function M(){et();for(let z in a){let W=a[z];for(let tt in W){let ot=W[tt];for(let it in ot)x(ot[it].object),delete ot[it];delete W[tt]}delete a[z]}}function b(z){if(a[z.id]===void 0)return;let W=a[z.id];for(let tt in W){let ot=W[tt];for(let it in ot)x(ot[it].object),delete ot[it];delete W[tt]}delete a[z.id]}function R(z){for(let W in a){let tt=a[W];if(tt[z.id]===void 0)continue;let ot=tt[z.id];for(let it in ot)x(ot[it].object),delete ot[it];delete tt[z.id]}}function et(){at(),h=!0,l!==c&&(l=c,g(l.object))}function at(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:et,resetDefaultState:at,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:P,disableUnusedAttributes:L}}function E0(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,d){i.drawArrays(r,h,d),e.update(d,r,1)}function c(h,d,f){if(f===0)return;let g,x;if(s)g=i,x="drawArraysInstanced";else if(g=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",g===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[x](r,h,d,f),e.update(d,r,f)}function l(h,d,f){if(f===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<f;x++)this.render(h[x],d[x]);else{g.multiDrawArraysWEBGL(r,h,0,d,0,f);let x=0;for(let _=0;_<f;_++)x+=d[_];e.update(x,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function A0(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),u=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,P=o||t.has("OES_texture_float"),O=v&&P,L=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:f,maxTextureSize:g,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:p,maxVaryings:u,maxFragmentUniforms:S,vertexTextures:v,floatFragmentTextures:P,floatVertexTextures:O,maxSamples:L}}function C0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Gn,a=new xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let g=d.length!==0||f||n!==0||s;return s=f,n=d.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,g){let x=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,u=i.get(d);if(!s||x===null||x.length===0||r&&!p)r?h(null):l();else{let S=r?0:n,v=S*4,P=u.clippingState||null;c.value=P,P=h(x,f,v,g);for(let O=0;O!==v;++O)P[O]=e[O];u.clippingState=P,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,g,x){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=c.value,x!==!0||p===null){let u=g+_*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<u)&&(p=new Float32Array(u));for(let v=0,P=g;v!==_;++v,P+=4)o.copy(d[v]).applyMatrix4(S,a),o.normal.toArray(p,P),p[P+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function R0(i){let t=new WeakMap;function e(o,a){return a===Lc?o.mapping=or:a===Nc&&(o.mapping=cr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Lc||a===Nc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Vc(c.height/2);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Hc=class extends so{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},er=4,Kh=[.125,.215,.35,.446,.526,.582],cs=20,wc=new Hc,Qh=new be,Tc=null,Ec=0,Ac=0,as=(1+Math.sqrt(5))/2,Ks=1/as,$h=[new B(1,1,1),new B(-1,1,1),new B(1,1,-1),new B(-1,1,-1),new B(0,as,Ks),new B(0,as,-Ks),new B(Ks,0,as),new B(-Ks,0,as),new B(as,Ks,0),new B(-as,Ks,0)],oo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Tc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Tc,Ec,Ac),t.scissorTest=!1,Fa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===or||t.mapping===cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Tc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:_i,format:Xn,colorSpace:qn,depthBuffer:!1},s=jh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P0(r)),this._blurMaterial=I0(r,t,e)}return s}_compileMaterial(t){let e=new ve(this._lodPlanes[0],t);this._renderer.compile(e,wc)}_sceneToCubeUV(t,e,n,s){let a=new Mn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Qh),h.toneMapping=Fi,h.autoClear=!1;let g=new Hi({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),x=new ve(new ms,g),_=!1,p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,_=!0):(g.color.copy(Qh),_=!0);for(let u=0;u<6;u++){let S=u%3;S===0?(a.up.set(0,c[u],0),a.lookAt(l[u],0,0)):S===1?(a.up.set(0,0,c[u]),a.lookAt(0,l[u],0)):(a.up.set(0,c[u],0),a.lookAt(0,0,l[u]));let v=this._cubeSize;Fa(s,S*v,u>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===or||t.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ve(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Fa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,wc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=$h[(s-1)%$h.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new ve(this._lodPlanes[s],l),f=l.uniforms,g=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*cs-1),_=r/x,p=isFinite(r)?1+Math.floor(h*_):cs;p>cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${cs}`);let u=[],S=0;for(let I=0;I<cs;++I){let Z=I/_,M=Math.exp(-Z*Z/2);u.push(M),I===0?S+=M:I<p&&(S+=2*M)}for(let I=0;I<u.length;I++)u[I]=u[I]/S;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=x,f.mipInt.value=v-n;let P=this._sizeLods[s],O=3*P*(s>v-er?s-v+er:0),L=4*(this._cubeSize-P);Fa(e,O,L,3*P,2*P),c.setRenderTarget(e),c.render(d,wc)}};function P0(i){let t=[],e=[],n=[],s=i,r=i-er+1+Kh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-er?c=Kh[o-i+er-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],g=6,x=6,_=3,p=2,u=1,S=new Float32Array(_*x*g),v=new Float32Array(p*x*g),P=new Float32Array(u*x*g);for(let L=0;L<g;L++){let I=L%3*2/3-1,Z=L>2?0:-1,M=[I,Z,0,I+2/3,Z,0,I+2/3,Z+1,0,I,Z,0,I+2/3,Z+1,0,I,Z+1,0];S.set(M,_*x*L),v.set(f,p*x*L);let b=[L,L,L,L,L,L];P.set(b,u*x*L)}let O=new we;O.setAttribute("position",new Ae(S,_)),O.setAttribute("uv",new Ae(v,p)),O.setAttribute("faceIndex",new Ae(P,u)),t.push(O),s>er&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jh(i,t,e){let n=new Yn(i,t,e);return n.texture.mapping=xo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function I0(i,t,e){let n=new Float32Array(cs),s=new B(0,1,0);return new Te({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vl(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function tu(){return new Te({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vl(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function eu(){return new Te({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function vl(){return`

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
	`}function L0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Lc||c===Nc,h=c===or||c===cr;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=t.get(a);return e===null&&(e=new oo(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),t.set(a,d),d.texture}else{if(t.has(a))return t.get(a).texture;{let d=a.image;if(l&&d&&d.height>0||h&&d&&s(d)){e===null&&(e=new oo(i));let f=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function N0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function U0(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);for(let x in f.morphAttributes){let _=f.morphAttributes[x];for(let p=0,u=_.length;p<u;p++)t.remove(_[p])}f.removeEventListener("dispose",o),delete s[f.id];let g=r.get(f);g&&(t.remove(g),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let x in f)t.update(f[x],i.ARRAY_BUFFER);let g=d.morphAttributes;for(let x in g){let _=g[x];for(let p=0,u=_.length;p<u;p++)t.update(_[p],i.ARRAY_BUFFER)}}function l(d){let f=[],g=d.index,x=d.attributes.position,_=0;if(g!==null){let S=g.array;_=g.version;for(let v=0,P=S.length;v<P;v+=3){let O=S[v+0],L=S[v+1],I=S[v+2];f.push(O,L,L,I,I,O)}}else if(x!==void 0){let S=x.array;_=x.version;for(let v=0,P=S.length/3-1;v<P;v+=3){let O=v+0,L=v+1,I=v+2;f.push(O,L,L,I,I,O)}}else return;let p=new(Bu(f)?io:no)(f,1);p.version=_;let u=r.get(d);u&&t.remove(u),r.set(d,p)}function h(d){let f=r.get(d);if(f){let g=d.index;g!==null&&f.version<g.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function D0(i,t,e,n){let s=n.isWebGL2,r;function o(g){r=g}let a,c;function l(g){a=g.type,c=g.bytesPerElement}function h(g,x){i.drawElements(r,x,a,g*c),e.update(x,r,1)}function d(g,x,_){if(_===0)return;let p,u;if(s)p=i,u="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[u](r,x,a,g*c,_),e.update(x,r,_)}function f(g,x,_){if(_===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<_;u++)this.render(g[u]/c,x[u]);else{p.multiDrawElementsWEBGL(r,x,0,a,g,0,_);let u=0;for(let S=0;S<_;S++)u+=x[S];e.update(u,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=d,this.renderMultiDraw=f}function F0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function O0(i,t){return i[0]-t[0]}function z0(i,t){return Math.abs(t[1])-Math.abs(i[1])}function B0(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new $e,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,d){let f=l.morphTargetInfluences;if(t.isWebGL2===!0){let g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=g!==void 0?g.length:0,_=r.get(h);if(_===void 0||_.count!==x){let z=function(){et.dispose(),r.delete(h),h.removeEventListener("dispose",z)};_!==void 0&&_.texture.dispose();let S=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,P=h.morphAttributes.color!==void 0,O=h.morphAttributes.position||[],L=h.morphAttributes.normal||[],I=h.morphAttributes.color||[],Z=0;S===!0&&(Z=1),v===!0&&(Z=2),P===!0&&(Z=3);let M=h.attributes.position.count*Z,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let R=new Float32Array(M*b*4*x),et=new to(R,M,b,x);et.type=Ui,et.needsUpdate=!0;let at=Z*4;for(let W=0;W<x;W++){let tt=O[W],ot=L[W],it=I[W],nt=M*b*4*W;for(let dt=0;dt<tt.count;dt++){let gt=dt*at;S===!0&&(o.fromBufferAttribute(tt,dt),R[nt+gt+0]=o.x,R[nt+gt+1]=o.y,R[nt+gt+2]=o.z,R[nt+gt+3]=0),v===!0&&(o.fromBufferAttribute(ot,dt),R[nt+gt+4]=o.x,R[nt+gt+5]=o.y,R[nt+gt+6]=o.z,R[nt+gt+7]=0),P===!0&&(o.fromBufferAttribute(it,dt),R[nt+gt+8]=o.x,R[nt+gt+9]=o.y,R[nt+gt+10]=o.z,R[nt+gt+11]=it.itemSize===4?o.w:1)}}_={count:x,texture:et,size:new ne(M,b)},r.set(h,_),h.addEventListener("dispose",z)}let p=0;for(let S=0;S<f.length;S++)p+=f[S];let u=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(i,"morphTargetBaseInfluence",u),d.getUniforms().setValue(i,"morphTargetInfluences",f),d.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),d.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let g=f===void 0?0:f.length,x=n[h.id];if(x===void 0||x.length!==g){x=[];for(let v=0;v<g;v++)x[v]=[v,0];n[h.id]=x}for(let v=0;v<g;v++){let P=x[v];P[0]=v,P[1]=f[v]}x.sort(z0);for(let v=0;v<8;v++)v<g&&x[v][1]?(a[v][0]=x[v][0],a[v][1]=x[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(O0);let _=h.morphAttributes.position,p=h.morphAttributes.normal,u=0;for(let v=0;v<8;v++){let P=a[v],O=P[0],L=P[1];O!==Number.MAX_SAFE_INTEGER&&L?(_&&h.getAttribute("morphTarget"+v)!==_[O]&&h.setAttribute("morphTarget"+v,_[O]),p&&h.getAttribute("morphNormal"+v)!==p[O]&&h.setAttribute("morphNormal"+v,p[O]),s[v]=L,u+=L):(_&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),p&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let S=h.morphTargetsRelative?1:1-u;d.getUniforms().setValue(i,"morphTargetBaseInfluence",S),d.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function k0(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var co=class extends Ln{constructor(t,e,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:us,h!==us&&h!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===us&&(n=Ni),n===void 0&&h===lr&&(n=hs),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:hn,this.minFilter=c!==void 0?c:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Wu=new Ln,Xu=new co(1,1);Xu.compareFunction=zu;var qu=new to,Yu=new Br,Zu=new ro,nu=[],iu=[],su=new Float32Array(16),ru=new Float32Array(9),au=new Float32Array(4);function gr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nu[s];if(r===void 0&&(r=new Float32Array(s),nu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _o(i,t){let e=iu[t];e===void 0&&(e=new Int32Array(t),iu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function V0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function H0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function X0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;au.set(n),i.uniformMatrix2fv(this.addr,!1,au),en(e,n)}}function q0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;ru.set(n),i.uniformMatrix3fv(this.addr,!1,ru),en(e,n)}}function Y0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;su.set(n),i.uniformMatrix4fv(this.addr,!1,su),en(e,n)}}function Z0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function Q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function $0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Xu:Wu;e.setTexture2D(t||r,s)}function ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yu,s)}function sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Zu,s)}function rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qu,s)}function ag(i){switch(i){case 5126:return V0;case 35664:return H0;case 35665:return G0;case 35666:return W0;case 35674:return X0;case 35675:return q0;case 35676:return Y0;case 5124:case 35670:return Z0;case 35667:case 35671:return J0;case 35668:case 35672:return K0;case 35669:case 35673:return Q0;case 5125:return $0;case 36294:return j0;case 36295:return tg;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}function og(i,t){i.uniform1fv(this.addr,t)}function cg(i,t){let e=gr(t,this.size,2);i.uniform2fv(this.addr,e)}function lg(i,t){let e=gr(t,this.size,3);i.uniform3fv(this.addr,e)}function hg(i,t){let e=gr(t,this.size,4);i.uniform4fv(this.addr,e)}function ug(i,t){let e=gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function dg(i,t){let e=gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function fg(i,t){let e=gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function pg(i,t){i.uniform1iv(this.addr,t)}function mg(i,t){i.uniform2iv(this.addr,t)}function gg(i,t){i.uniform3iv(this.addr,t)}function xg(i,t){i.uniform4iv(this.addr,t)}function vg(i,t){i.uniform1uiv(this.addr,t)}function _g(i,t){i.uniform2uiv(this.addr,t)}function yg(i,t){i.uniform3uiv(this.addr,t)}function Mg(i,t){i.uniform4uiv(this.addr,t)}function bg(i,t,e){let n=this.cache,s=t.length,r=_o(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Wu,r[o])}function Sg(i,t,e){let n=this.cache,s=t.length,r=_o(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Yu,r[o])}function wg(i,t,e){let n=this.cache,s=t.length,r=_o(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Zu,r[o])}function Tg(i,t,e){let n=this.cache,s=t.length,r=_o(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qu,r[o])}function Eg(i){switch(i){case 5126:return og;case 35664:return cg;case 35665:return lg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return xg;case 5125:return vg;case 36294:return _g;case 36295:return yg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Tg}}var Gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ag(e.type)}},Wc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Eg(e.type)}},Xc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Cc=/(\w+)(\])?(\[|\.)?/g;function ou(i,t){i.seq.push(t),i.map[t.id]=t}function Ag(i,t,e){let n=i.name,s=n.length;for(Cc.lastIndex=0;;){let r=Cc.exec(n),o=Cc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ou(e,l===void 0?new Gc(a,i,t):new Wc(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Xc(a),ou(e,d)),e=d}}}var rr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ag(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function cu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Cg=37297,Rg=0;function Pg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Ig(i){let t=Ue.getPrimaries(Ue.workingColorSpace),e=Ue.getPrimaries(i),n;switch(t===e?n="":t===Ja&&e===Za?n="LinearDisplayP3ToLinearSRGB":t===Za&&e===Ja&&(n="LinearSRGBToLinearDisplayP3"),i){case qn:case vo:return[n,"LinearTransferOETF"];case un:case xl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function lu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Pg(i.getShaderSource(t),o)}else return s}function Lg(i,t){let e=Ig(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Ng(i,t){let e;switch(t){case Yd:e="Linear";break;case Zd:e="Reinhard";break;case Jd:e="OptimizedCineon";break;case Kd:e="ACESFilmic";break;case $d:e="AgX";break;case Qd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Ug(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(nr).join(`
`)}function Dg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(nr).join(`
`)}function Fg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Og(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function nr(i){return i!==""}function hu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(i){return i.replace(zg,kg)}var Bg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function kg(i,t){let e=pe[t];if(e===void 0){let n=Bg.get(t);if(n!==void 0)e=pe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return qc(e)}var Vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function du(i){return i.replace(Vg,Hg)}function Hg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fu(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Gg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Au?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Sd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function Wg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case or:case cr:t="ENVMAP_TYPE_CUBE";break;case xo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cr:t="ENVMAP_MODE_REFRACTION";break}return t}function qg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cu:t="ENVMAP_BLENDING_MULTIPLY";break;case Xd:t="ENVMAP_BLENDING_MIX";break;case qd:t="ENVMAP_BLENDING_ADD";break}return t}function Yg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Zg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Gg(e),l=Wg(e),h=Xg(e),d=qg(e),f=Yg(e),g=e.isWebGL2?"":Ug(e),x=Dg(e),_=Fg(r),p=s.createProgram(),u,S,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(nr).join(`
`),u.length>0&&(u+=`
`),S=[g,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(nr).join(`
`),S.length>0&&(S+=`
`)):(u=[fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),S=[g,fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?pe.tonemapping_pars_fragment:"",e.toneMapping!==Fi?Ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Lg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),o=qc(o),o=hu(o,e),o=uu(o,e),a=qc(a),a=hu(a,e),a=uu(a,e),o=du(o),a=du(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,u=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,S=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let P=v+u+o,O=v+S+a,L=cu(s,s.VERTEX_SHADER,P),I=cu(s,s.FRAGMENT_SHADER,O);s.attachShader(p,L),s.attachShader(p,I),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function Z(et){if(i.debug.checkShaderErrors){let at=s.getProgramInfoLog(p).trim(),z=s.getShaderInfoLog(L).trim(),W=s.getShaderInfoLog(I).trim(),tt=!0,ot=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,L,I);else{let it=lu(s,L,"vertex"),nt=lu(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+at+`
`+it+`
`+nt)}else at!==""?console.warn("THREE.WebGLProgram: Program Info Log:",at):(z===""||W==="")&&(ot=!1);ot&&(et.diagnostics={runnable:tt,programLog:at,vertexShader:{log:z,prefix:u},fragmentShader:{log:W,prefix:S}})}s.deleteShader(L),s.deleteShader(I),M=new rr(s,p),b=Og(s,p)}let M;this.getUniforms=function(){return M===void 0&&Z(this),M};let b;this.getAttributes=function(){return b===void 0&&Z(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Cg)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=L,this.fragmentShader=I,this}var Jg=0,Yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zc(t),e.set(t,n)),n}},Zc=class{constructor(t){this.id=Jg++,this.code=t,this.usedTimes=0}};function Kg(i,t,e,n,s,r,o){let a=new kr,c=new Yc,l=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,f=s.vertexTextures,g=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function p(M,b,R,et,at){let z=et.fog,W=at.geometry,tt=M.isMeshStandardMaterial?et.environment:null,ot=(M.isMeshStandardMaterial?e:t).get(M.envMap||tt),it=ot&&ot.mapping===xo?ot.image.height:null,nt=x[M.type];M.precision!==null&&(g=s.getMaxPrecision(M.precision),g!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));let dt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,gt=dt!==void 0?dt.length:0,Pt=0;W.morphAttributes.position!==void 0&&(Pt=1),W.morphAttributes.normal!==void 0&&(Pt=2),W.morphAttributes.color!==void 0&&(Pt=3);let J,ct,At,Xt;if(nt){let nn=jn[nt];J=nn.vertexShader,ct=nn.fragmentShader}else J=M.vertexShader,ct=M.fragmentShader,c.update(M),At=c.getVertexShaderID(M),Xt=c.getFragmentShaderID(M);let zt=i.getRenderTarget(),ue=at.isInstancedMesh===!0,ie=at.isBatchedMesh===!0,$t=!!M.map,me=!!M.matcap,G=!!ot,Re=!!M.aoMap,Jt=!!M.lightMap,oe=!!M.bumpMap,kt=!!M.normalMap,Pe=!!M.displacementMap,Gt=!!M.emissiveMap,T=!!M.metalnessMap,y=!!M.roughnessMap,X=M.anisotropy>0,mt=M.clearcoat>0,ht=M.iridescence>0,pt=M.sheen>0,Vt=M.transmission>0,Ct=X&&!!M.anisotropyMap,Dt=mt&&!!M.clearcoatMap,Kt=mt&&!!M.clearcoatNormalMap,de=mt&&!!M.clearcoatRoughnessMap,ut=ht&&!!M.iridescenceMap,Ee=ht&&!!M.iridescenceThicknessMap,ce=pt&&!!M.sheenColorMap,se=pt&&!!M.sheenRoughnessMap,qt=!!M.specularMap,Ft=!!M.specularColorMap,ee=!!M.specularIntensityMap,Se=Vt&&!!M.transmissionMap,Ve=Vt&&!!M.thicknessMap,le=!!M.gradientMap,yt=!!M.alphaMap,F=M.alphaTest>0,bt=!!M.alphaHash,Mt=!!M.extensions,Yt=!!W.attributes.uv1,Zt=!!W.attributes.uv2,_e=!!W.attributes.uv3,ye=Fi;return M.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(ye=i.toneMapping),{isWebGL2:h,shaderID:nt,shaderType:M.type,shaderName:M.name,vertexShader:J,fragmentShader:ct,defines:M.defines,customVertexShaderID:At,customFragmentShaderID:Xt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:ie,instancing:ue,instancingColor:ue&&at.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:qn,map:$t,matcap:me,envMap:G,envMapMode:G&&ot.mapping,envMapCubeUVHeight:it,aoMap:Re,lightMap:Jt,bumpMap:oe,normalMap:kt,displacementMap:f&&Pe,emissiveMap:Gt,normalMapObjectSpace:kt&&M.normalMapType===uf,normalMapTangentSpace:kt&&M.normalMapType===hf,metalnessMap:T,roughnessMap:y,anisotropy:X,anisotropyMap:Ct,clearcoat:mt,clearcoatMap:Dt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:de,iridescence:ht,iridescenceMap:ut,iridescenceThicknessMap:Ee,sheen:pt,sheenColorMap:ce,sheenRoughnessMap:se,specularMap:qt,specularColorMap:Ft,specularIntensityMap:ee,transmission:Vt,transmissionMap:Se,thicknessMap:Ve,gradientMap:le,opaque:M.transparent===!1&&M.blending===ir,alphaMap:yt,alphaTest:F,alphaHash:bt,combine:M.combine,mapUv:$t&&_(M.map.channel),aoMapUv:Re&&_(M.aoMap.channel),lightMapUv:Jt&&_(M.lightMap.channel),bumpMapUv:oe&&_(M.bumpMap.channel),normalMapUv:kt&&_(M.normalMap.channel),displacementMapUv:Pe&&_(M.displacementMap.channel),emissiveMapUv:Gt&&_(M.emissiveMap.channel),metalnessMapUv:T&&_(M.metalnessMap.channel),roughnessMapUv:y&&_(M.roughnessMap.channel),anisotropyMapUv:Ct&&_(M.anisotropyMap.channel),clearcoatMapUv:Dt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:se&&_(M.sheenRoughnessMap.channel),specularMapUv:qt&&_(M.specularMap.channel),specularColorMapUv:Ft&&_(M.specularColorMap.channel),specularIntensityMapUv:ee&&_(M.specularIntensityMap.channel),transmissionMapUv:Se&&_(M.transmissionMap.channel),thicknessMapUv:Ve&&_(M.thicknessMap.channel),alphaMapUv:yt&&_(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(kt||X),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,vertexUv1s:Yt,vertexUv2s:Zt,vertexUv3s:_e,pointsUvs:at.isPoints===!0&&!!W.attributes.uv&&($t||yt),fog:!!z,useFog:M.fog===!0,fogExp2:z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:at.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Pt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,useLegacyLights:i._useLegacyLights,decodeVideoTexture:$t&&M.map.isVideoTexture===!0&&Ue.getTransfer(M.map.colorSpace)===ke,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===qe,flipSided:M.side===mn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:Mt&&M.extensions.derivatives===!0,extensionFragDepth:Mt&&M.extensions.fragDepth===!0,extensionDrawBuffers:Mt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:Mt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Mt&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function u(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)b.push(R),b.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(S(b,M),v(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function S(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function P(M){let b=x[M.type],R;if(b){let et=jn[b];R=Bf.clone(et.uniforms)}else R=M.uniforms;return R}function O(M,b){let R;for(let et=0,at=l.length;et<at;et++){let z=l[et];if(z.cacheKey===b){R=z,++R.usedTimes;break}}return R===void 0&&(R=new Zg(i,b,M,r),l.push(R)),R}function L(M){if(--M.usedTimes===0){let b=l.indexOf(M);l[b]=l[l.length-1],l.pop(),M.destroy()}}function I(M){c.remove(M)}function Z(){c.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:P,acquireProgram:O,releaseProgram:L,releaseShaderCache:I,programs:l,dispose:Z}}function Qg(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function $g(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function pu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,g,x,_,p){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:g,groupOrder:x,renderOrder:d.renderOrder,z:_,group:p},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=g,u.groupOrder=x,u.renderOrder=d.renderOrder,u.z=_,u.group=p),t++,u}function a(d,f,g,x,_,p){let u=o(d,f,g,x,_,p);g.transmission>0?n.push(u):g.transparent===!0?s.push(u):e.push(u)}function c(d,f,g,x,_,p){let u=o(d,f,g,x,_,p);g.transmission>0?n.unshift(u):g.transparent===!0?s.unshift(u):e.unshift(u)}function l(d,f){e.length>1&&e.sort(d||$g),n.length>1&&n.sort(f||pu),s.length>1&&s.sort(f||pu)}function h(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function jg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new mu,i.set(n,[o])):s>=r.length?(o=new mu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function tx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new be};break;case"SpotLight":e={position:new B,direction:new B,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new be,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new be,groundColor:new be};break;case"RectAreaLight":e={color:new be,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function ex(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var nx=0;function ix(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sx(i,t){let e=new tx,n=ex(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new B);let r=new B,o=new je,a=new je;function c(h,d){let f=0,g=0,x=0;for(let et=0;et<9;et++)s.probe[et].set(0,0,0);let _=0,p=0,u=0,S=0,v=0,P=0,O=0,L=0,I=0,Z=0,M=0;h.sort(ix);let b=d===!0?Math.PI:1;for(let et=0,at=h.length;et<at;et++){let z=h[et],W=z.color,tt=z.intensity,ot=z.distance,it=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)f+=W.r*tt*b,g+=W.g*tt*b,x+=W.b*tt*b;else if(z.isLightProbe){for(let nt=0;nt<9;nt++)s.probe[nt].addScaledVector(z.sh.coefficients[nt],tt);M++}else if(z.isDirectionalLight){let nt=e.get(z);if(nt.color.copy(z.color).multiplyScalar(z.intensity*b),z.castShadow){let dt=z.shadow,gt=n.get(z);gt.shadowBias=dt.bias,gt.shadowNormalBias=dt.normalBias,gt.shadowRadius=dt.radius,gt.shadowMapSize=dt.mapSize,s.directionalShadow[_]=gt,s.directionalShadowMap[_]=it,s.directionalShadowMatrix[_]=z.shadow.matrix,P++}s.directional[_]=nt,_++}else if(z.isSpotLight){let nt=e.get(z);nt.position.setFromMatrixPosition(z.matrixWorld),nt.color.copy(W).multiplyScalar(tt*b),nt.distance=ot,nt.coneCos=Math.cos(z.angle),nt.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),nt.decay=z.decay,s.spot[u]=nt;let dt=z.shadow;if(z.map&&(s.spotLightMap[I]=z.map,I++,dt.updateMatrices(z),z.castShadow&&Z++),s.spotLightMatrix[u]=dt.matrix,z.castShadow){let gt=n.get(z);gt.shadowBias=dt.bias,gt.shadowNormalBias=dt.normalBias,gt.shadowRadius=dt.radius,gt.shadowMapSize=dt.mapSize,s.spotShadow[u]=gt,s.spotShadowMap[u]=it,L++}u++}else if(z.isRectAreaLight){let nt=e.get(z);nt.color.copy(W).multiplyScalar(tt),nt.halfWidth.set(z.width*.5,0,0),nt.halfHeight.set(0,z.height*.5,0),s.rectArea[S]=nt,S++}else if(z.isPointLight){let nt=e.get(z);if(nt.color.copy(z.color).multiplyScalar(z.intensity*b),nt.distance=z.distance,nt.decay=z.decay,z.castShadow){let dt=z.shadow,gt=n.get(z);gt.shadowBias=dt.bias,gt.shadowNormalBias=dt.normalBias,gt.shadowRadius=dt.radius,gt.shadowMapSize=dt.mapSize,gt.shadowCameraNear=dt.camera.near,gt.shadowCameraFar=dt.camera.far,s.pointShadow[p]=gt,s.pointShadowMap[p]=it,s.pointShadowMatrix[p]=z.shadow.matrix,O++}s.point[p]=nt,p++}else if(z.isHemisphereLight){let nt=e.get(z);nt.skyColor.copy(z.color).multiplyScalar(tt*b),nt.groundColor.copy(z.groundColor).multiplyScalar(tt*b),s.hemi[v]=nt,v++}}S>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_FLOAT_1,s.rectAreaLTC2=Tt.LTC_FLOAT_2):(s.rectAreaLTC1=Tt.LTC_HALF_1,s.rectAreaLTC2=Tt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_FLOAT_1,s.rectAreaLTC2=Tt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_HALF_1,s.rectAreaLTC2=Tt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=g,s.ambient[2]=x;let R=s.hash;(R.directionalLength!==_||R.pointLength!==p||R.spotLength!==u||R.rectAreaLength!==S||R.hemiLength!==v||R.numDirectionalShadows!==P||R.numPointShadows!==O||R.numSpotShadows!==L||R.numSpotMaps!==I||R.numLightProbes!==M)&&(s.directional.length=_,s.spot.length=u,s.rectArea.length=S,s.point.length=p,s.hemi.length=v,s.directionalShadow.length=P,s.directionalShadowMap.length=P,s.pointShadow.length=O,s.pointShadowMap.length=O,s.spotShadow.length=L,s.spotShadowMap.length=L,s.directionalShadowMatrix.length=P,s.pointShadowMatrix.length=O,s.spotLightMatrix.length=L+I-Z,s.spotLightMap.length=I,s.numSpotLightShadowsWithMaps=Z,s.numLightProbes=M,R.directionalLength=_,R.pointLength=p,R.spotLength=u,R.rectAreaLength=S,R.hemiLength=v,R.numDirectionalShadows=P,R.numPointShadows=O,R.numSpotShadows=L,R.numSpotMaps=I,R.numLightProbes=M,s.version=nx++)}function l(h,d){let f=0,g=0,x=0,_=0,p=0,u=d.matrixWorldInverse;for(let S=0,v=h.length;S<v;S++){let P=h[S];if(P.isDirectionalLight){let O=s.directional[f];O.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),O.direction.sub(r),O.direction.transformDirection(u),f++}else if(P.isSpotLight){let O=s.spot[x];O.position.setFromMatrixPosition(P.matrixWorld),O.position.applyMatrix4(u),O.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),O.direction.sub(r),O.direction.transformDirection(u),x++}else if(P.isRectAreaLight){let O=s.rectArea[_];O.position.setFromMatrixPosition(P.matrixWorld),O.position.applyMatrix4(u),a.identity(),o.copy(P.matrixWorld),o.premultiply(u),a.extractRotation(o),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),O.halfWidth.applyMatrix4(a),O.halfHeight.applyMatrix4(a),_++}else if(P.isPointLight){let O=s.point[g];O.position.setFromMatrixPosition(P.matrixWorld),O.position.applyMatrix4(u),g++}else if(P.isHemisphereLight){let O=s.hemi[p];O.direction.setFromMatrixPosition(P.matrixWorld),O.direction.transformDirection(u),p++}}}return{setup:c,setupView:l,state:s}}function gu(i,t){let e=new sx(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(d){n.push(d)}function a(d){s.push(d)}function c(d){e.setup(n,d)}function l(d){e.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function rx(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new gu(i,t),e.set(r,[c])):o>=a.length?(c=new gu(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var Jc=class extends yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kc=class extends yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ax=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ox=`uniform sampler2D shadow_pass;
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
}`;function cx(i,t,e){let n=new ao,s=new ne,r=new ne,o=new $e,a=new Jc({depthPacking:lf}),c=new Kc,l={},h=e.maxTextureSize,d={[ti]:mn,[mn]:ti,[qe]:qe},f=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:ax,fragmentShader:ox}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let x=new we;x.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ve(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Au;let u=this.type;this.render=function(L,I,Z){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||L.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),et=i.state;et.setBlending(Di),et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);let at=u!==mi&&this.type===mi,z=u===mi&&this.type!==mi;for(let W=0,tt=L.length;W<tt;W++){let ot=L[W],it=ot.shadow;if(it===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;s.copy(it.mapSize);let nt=it.getFrameExtents();if(s.multiply(nt),r.copy(it.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,it.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,it.mapSize.y=r.y)),it.map===null||at===!0||z===!0){let gt=this.type!==mi?{minFilter:hn,magFilter:hn}:{};it.map!==null&&it.map.dispose(),it.map=new Yn(s.x,s.y,gt),it.map.texture.name=ot.name+".shadowMap",it.camera.updateProjectionMatrix()}i.setRenderTarget(it.map),i.clear();let dt=it.getViewportCount();for(let gt=0;gt<dt;gt++){let Pt=it.getViewport(gt);o.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),et.viewport(o),it.updateMatrices(ot,gt),n=it.getFrustum(),P(I,Z,it.camera,ot,this.type)}it.isPointLightShadow!==!0&&this.type===mi&&S(it,Z),it.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(M,b,R)};function S(L,I){let Z=t.update(_);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,g.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Yn(s.x,s.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(I,null,Z,f,_,null),g.uniforms.shadow_pass.value=L.mapPass.texture,g.uniforms.resolution.value=L.mapSize,g.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(I,null,Z,g,_,null)}function v(L,I,Z,M){let b=null,R=Z.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(R!==void 0)b=R;else if(b=Z.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let et=b.uuid,at=I.uuid,z=l[et];z===void 0&&(z={},l[et]=z);let W=z[at];W===void 0&&(W=b.clone(),z[at]=W,I.addEventListener("dispose",O)),b=W}if(b.visible=I.visible,b.wireframe=I.wireframe,M===mi?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:d[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,Z.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let et=i.properties.get(b);et.light=Z}return b}function P(L,I,Z,M,b){if(L.visible===!1)return;if(L.layers.test(I.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&b===mi)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,L.matrixWorld);let at=t.update(L),z=L.material;if(Array.isArray(z)){let W=at.groups;for(let tt=0,ot=W.length;tt<ot;tt++){let it=W[tt],nt=z[it.materialIndex];if(nt&&nt.visible){let dt=v(L,nt,M,b);L.onBeforeShadow(i,L,I,Z,at,dt,it),i.renderBufferDirect(Z,null,at,dt,L,it),L.onAfterShadow(i,L,I,Z,at,dt,it)}}}else if(z.visible){let W=v(L,z,M,b);L.onBeforeShadow(i,L,I,Z,at,W,null),i.renderBufferDirect(Z,null,at,W,L,null),L.onAfterShadow(i,L,I,Z,at,W,null)}}let et=L.children;for(let at=0,z=et.length;at<z;at++)P(et[at],I,Z,M,b)}function O(L){L.target.removeEventListener("dispose",O);for(let Z in l){let M=l[Z],b=L.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function lx(i,t,e){let n=e.isWebGL2;function s(){let F=!1,bt=new $e,Mt=null,Yt=new $e(0,0,0,0);return{setMask:function(Zt){Mt!==Zt&&!F&&(i.colorMask(Zt,Zt,Zt,Zt),Mt=Zt)},setLocked:function(Zt){F=Zt},setClear:function(Zt,_e,ye,Ce,nn){nn===!0&&(Zt*=Ce,_e*=Ce,ye*=Ce),bt.set(Zt,_e,ye,Ce),Yt.equals(bt)===!1&&(i.clearColor(Zt,_e,ye,Ce),Yt.copy(bt))},reset:function(){F=!1,Mt=null,Yt.set(-1,0,0,0)}}}function r(){let F=!1,bt=null,Mt=null,Yt=null;return{setTest:function(Zt){Zt?ie(i.DEPTH_TEST):$t(i.DEPTH_TEST)},setMask:function(Zt){bt!==Zt&&!F&&(i.depthMask(Zt),bt=Zt)},setFunc:function(Zt){if(Mt!==Zt){switch(Zt){case zd:i.depthFunc(i.NEVER);break;case Bd:i.depthFunc(i.ALWAYS);break;case kd:i.depthFunc(i.LESS);break;case Wa:i.depthFunc(i.LEQUAL);break;case Vd:i.depthFunc(i.EQUAL);break;case Hd:i.depthFunc(i.GEQUAL);break;case Gd:i.depthFunc(i.GREATER);break;case Wd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Zt}},setLocked:function(Zt){F=Zt},setClear:function(Zt){Yt!==Zt&&(i.clearDepth(Zt),Yt=Zt)},reset:function(){F=!1,bt=null,Mt=null,Yt=null}}}function o(){let F=!1,bt=null,Mt=null,Yt=null,Zt=null,_e=null,ye=null,Ce=null,nn=null;return{setTest:function(Ie){F||(Ie?ie(i.STENCIL_TEST):$t(i.STENCIL_TEST))},setMask:function(Ie){bt!==Ie&&!F&&(i.stencilMask(Ie),bt=Ie)},setFunc:function(Ie,Ke,gn){(Mt!==Ie||Yt!==Ke||Zt!==gn)&&(i.stencilFunc(Ie,Ke,gn),Mt=Ie,Yt=Ke,Zt=gn)},setOp:function(Ie,Ke,gn){(_e!==Ie||ye!==Ke||Ce!==gn)&&(i.stencilOp(Ie,Ke,gn),_e=Ie,ye=Ke,Ce=gn)},setLocked:function(Ie){F=Ie},setClear:function(Ie){nn!==Ie&&(i.clearStencil(Ie),nn=Ie)},reset:function(){F=!1,bt=null,Mt=null,Yt=null,Zt=null,_e=null,ye=null,Ce=null,nn=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,d=new WeakMap,f={},g={},x=new WeakMap,_=[],p=null,u=!1,S=null,v=null,P=null,O=null,L=null,I=null,Z=null,M=new be(0,0,0),b=0,R=!1,et=null,at=null,z=null,W=null,tt=null,ot=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),it=!1,nt=0,dt=i.getParameter(i.VERSION);dt.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(dt)[1]),it=nt>=1):dt.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(dt)[1]),it=nt>=2);let gt=null,Pt={},J=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),At=new $e().fromArray(J),Xt=new $e().fromArray(ct);function zt(F,bt,Mt,Yt){let Zt=new Uint8Array(4),_e=i.createTexture();i.bindTexture(F,_e),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<Mt;ye++)n&&(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)?i.texImage3D(bt,0,i.RGBA,1,1,Yt,0,i.RGBA,i.UNSIGNED_BYTE,Zt):i.texImage2D(bt+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Zt);return _e}let ue={};ue[i.TEXTURE_2D]=zt(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ue[i.TEXTURE_2D_ARRAY]=zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),ie(i.DEPTH_TEST),c.setFunc(Wa),Gt(!1),T(Ql),ie(i.CULL_FACE),kt(Di);function ie(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function $t(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function me(F,bt){return g[F]!==bt?(i.bindFramebuffer(F,bt),g[F]=bt,n&&(F===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=bt),F===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=bt)),!0):!1}function G(F,bt){let Mt=_,Yt=!1;if(F)if(Mt=x.get(bt),Mt===void 0&&(Mt=[],x.set(bt,Mt)),F.isWebGLMultipleRenderTargets){let Zt=F.texture;if(Mt.length!==Zt.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,ye=Zt.length;_e<ye;_e++)Mt[_e]=i.COLOR_ATTACHMENT0+_e;Mt.length=Zt.length,Yt=!0}}else Mt[0]!==i.COLOR_ATTACHMENT0&&(Mt[0]=i.COLOR_ATTACHMENT0,Yt=!0);else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,Yt=!0);Yt&&(e.isWebGL2?i.drawBuffers(Mt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Mt))}function Re(F){return p!==F?(i.useProgram(F),p=F,!0):!1}let Jt={[os]:i.FUNC_ADD,[wd]:i.FUNC_SUBTRACT,[Td]:i.FUNC_REVERSE_SUBTRACT};if(n)Jt[th]=i.MIN,Jt[eh]=i.MAX;else{let F=t.get("EXT_blend_minmax");F!==null&&(Jt[th]=F.MIN_EXT,Jt[eh]=F.MAX_EXT)}let oe={[Ed]:i.ZERO,[mr]:i.ONE,[Ad]:i.SRC_COLOR,[Ic]:i.SRC_ALPHA,[Nd]:i.SRC_ALPHA_SATURATE,[Id]:i.DST_COLOR,[Rd]:i.DST_ALPHA,[Cd]:i.ONE_MINUS_SRC_COLOR,[Bi]:i.ONE_MINUS_SRC_ALPHA,[Ld]:i.ONE_MINUS_DST_COLOR,[Pd]:i.ONE_MINUS_DST_ALPHA,[Ud]:i.CONSTANT_COLOR,[Dd]:i.ONE_MINUS_CONSTANT_COLOR,[Fd]:i.CONSTANT_ALPHA,[Od]:i.ONE_MINUS_CONSTANT_ALPHA};function kt(F,bt,Mt,Yt,Zt,_e,ye,Ce,nn,Ie){if(F===Di){u===!0&&($t(i.BLEND),u=!1);return}if(u===!1&&(ie(i.BLEND),u=!0),F!==pr){if(F!==S||Ie!==R){if((v!==os||L!==os)&&(i.blendEquation(i.FUNC_ADD),v=os,L=os),Ie)switch(F){case ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ar:i.blendFunc(i.ONE,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ar:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}P=null,O=null,I=null,Z=null,M.set(0,0,0),b=0,S=F,R=Ie}return}Zt=Zt||bt,_e=_e||Mt,ye=ye||Yt,(bt!==v||Zt!==L)&&(i.blendEquationSeparate(Jt[bt],Jt[Zt]),v=bt,L=Zt),(Mt!==P||Yt!==O||_e!==I||ye!==Z)&&(i.blendFuncSeparate(oe[Mt],oe[Yt],oe[_e],oe[ye]),P=Mt,O=Yt,I=_e,Z=ye),(Ce.equals(M)===!1||nn!==b)&&(i.blendColor(Ce.r,Ce.g,Ce.b,nn),M.copy(Ce),b=nn),S=F,R=!1}function Pe(F,bt){F.side===qe?$t(i.CULL_FACE):ie(i.CULL_FACE);let Mt=F.side===mn;bt&&(Mt=!Mt),Gt(Mt),F.blending===ir&&F.transparent===!1?kt(Di):kt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),c.setFunc(F.depthFunc),c.setTest(F.depthTest),c.setMask(F.depthWrite),a.setMask(F.colorWrite);let Yt=F.stencilWrite;l.setTest(Yt),Yt&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),X(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):$t(i.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(F){et!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),et=F)}function T(F){F!==Md?(ie(i.CULL_FACE),F!==at&&(F===Ql?i.cullFace(i.BACK):F===bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$t(i.CULL_FACE),at=F}function y(F){F!==z&&(it&&i.lineWidth(F),z=F)}function X(F,bt,Mt){F?(ie(i.POLYGON_OFFSET_FILL),(W!==bt||tt!==Mt)&&(i.polygonOffset(bt,Mt),W=bt,tt=Mt)):$t(i.POLYGON_OFFSET_FILL)}function mt(F){F?ie(i.SCISSOR_TEST):$t(i.SCISSOR_TEST)}function ht(F){F===void 0&&(F=i.TEXTURE0+ot-1),gt!==F&&(i.activeTexture(F),gt=F)}function pt(F,bt,Mt){Mt===void 0&&(gt===null?Mt=i.TEXTURE0+ot-1:Mt=gt);let Yt=Pt[Mt];Yt===void 0&&(Yt={type:void 0,texture:void 0},Pt[Mt]=Yt),(Yt.type!==F||Yt.texture!==bt)&&(gt!==Mt&&(i.activeTexture(Mt),gt=Mt),i.bindTexture(F,bt||ue[F]),Yt.type=F,Yt.texture=bt)}function Vt(){let F=Pt[gt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Kt(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ee(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function qt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ft(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(F){At.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),At.copy(F))}function Se(F){Xt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Xt.copy(F))}function Ve(F,bt){let Mt=d.get(bt);Mt===void 0&&(Mt=new WeakMap,d.set(bt,Mt));let Yt=Mt.get(F);Yt===void 0&&(Yt=i.getUniformBlockIndex(bt,F.name),Mt.set(F,Yt))}function le(F,bt){let Yt=d.get(bt).get(F);h.get(bt)!==Yt&&(i.uniformBlockBinding(bt,Yt,F.__bindingPointIndex),h.set(bt,Yt))}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},gt=null,Pt={},g={},x=new WeakMap,_=[],p=null,u=!1,S=null,v=null,P=null,O=null,L=null,I=null,Z=null,M=new be(0,0,0),b=0,R=!1,et=null,at=null,z=null,W=null,tt=null,At.set(0,0,i.canvas.width,i.canvas.height),Xt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:ie,disable:$t,bindFramebuffer:me,drawBuffers:G,useProgram:Re,setBlending:kt,setMaterial:Pe,setFlipSided:Gt,setCullFace:T,setLineWidth:y,setPolygonOffset:X,setScissorTest:mt,activeTexture:ht,bindTexture:pt,unbindTexture:Vt,compressedTexImage2D:Ct,compressedTexImage3D:Dt,texImage2D:qt,texImage3D:Ft,updateUBOMapping:Ve,uniformBlockBinding:le,texStorage2D:ce,texStorage3D:se,texSubImage2D:Kt,texSubImage3D:de,compressedTexSubImage2D:ut,compressedTexSubImage3D:Ee,scissor:ee,viewport:Se,reset:yt}}function hx(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,y){return g?new OffscreenCanvas(T,y):Qa("canvas")}function _(T,y,X,mt){let ht=1;if((T.width>mt||T.height>mt)&&(ht=mt/Math.max(T.width,T.height)),ht<1||y===!0)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap){let pt=y?zc:Math.floor,Vt=pt(ht*T.width),Ct=pt(ht*T.height);d===void 0&&(d=x(Vt,Ct));let Dt=X?x(Vt,Ct):d;return Dt.width=Vt,Dt.height=Ct,Dt.getContext("2d").drawImage(T,0,0,Vt,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Vt+"x"+Ct+")."),Dt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function p(T){return Nh(T.width)&&Nh(T.height)}function u(T){return a?!1:T.wrapS!==Wn||T.wrapT!==Wn||T.minFilter!==hn&&T.minFilter!==on}function S(T,y){return T.generateMipmaps&&y&&T.minFilter!==hn&&T.minFilter!==on}function v(T){i.generateMipmap(T)}function P(T,y,X,mt,ht=!1){if(a===!1)return y;if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let pt=y;if(y===i.RED&&(X===i.FLOAT&&(pt=i.R32F),X===i.HALF_FLOAT&&(pt=i.R16F),X===i.UNSIGNED_BYTE&&(pt=i.R8)),y===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(pt=i.R8UI),X===i.UNSIGNED_SHORT&&(pt=i.R16UI),X===i.UNSIGNED_INT&&(pt=i.R32UI),X===i.BYTE&&(pt=i.R8I),X===i.SHORT&&(pt=i.R16I),X===i.INT&&(pt=i.R32I)),y===i.RG&&(X===i.FLOAT&&(pt=i.RG32F),X===i.HALF_FLOAT&&(pt=i.RG16F),X===i.UNSIGNED_BYTE&&(pt=i.RG8)),y===i.RGBA){let Vt=ht?Ya:Ue.getTransfer(mt);X===i.FLOAT&&(pt=i.RGBA32F),X===i.HALF_FLOAT&&(pt=i.RGBA16F),X===i.UNSIGNED_BYTE&&(pt=Vt===ke?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function O(T,y,X){return S(T,X)===!0||T.isFramebufferTexture&&T.minFilter!==hn&&T.minFilter!==on?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function L(T){return T===hn||T===nh||T===$o?i.NEAREST:i.LINEAR}function I(T){let y=T.target;y.removeEventListener("dispose",I),M(y),y.isVideoTexture&&h.delete(y)}function Z(T){let y=T.target;y.removeEventListener("dispose",Z),R(y)}function M(T){let y=n.get(T);if(y.__webglInit===void 0)return;let X=T.source,mt=f.get(X);if(mt){let ht=mt[y.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&b(T),Object.keys(mt).length===0&&f.delete(X)}n.remove(T)}function b(T){let y=n.get(T);i.deleteTexture(y.__webglTexture);let X=T.source,mt=f.get(X);delete mt[y.__cacheKey],o.memory.textures--}function R(T){let y=T.texture,X=n.get(T),mt=n.get(y);if(mt.__webglTexture!==void 0&&(i.deleteTexture(mt.__webglTexture),o.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(X.__webglFramebuffer[ht]))for(let pt=0;pt<X.__webglFramebuffer[ht].length;pt++)i.deleteFramebuffer(X.__webglFramebuffer[ht][pt]);else i.deleteFramebuffer(X.__webglFramebuffer[ht]);X.__webglDepthbuffer&&i.deleteRenderbuffer(X.__webglDepthbuffer[ht])}else{if(Array.isArray(X.__webglFramebuffer))for(let ht=0;ht<X.__webglFramebuffer.length;ht++)i.deleteFramebuffer(X.__webglFramebuffer[ht]);else i.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&i.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&i.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let ht=0;ht<X.__webglColorRenderbuffer.length;ht++)X.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(X.__webglColorRenderbuffer[ht]);X.__webglDepthRenderbuffer&&i.deleteRenderbuffer(X.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let ht=0,pt=y.length;ht<pt;ht++){let Vt=n.get(y[ht]);Vt.__webglTexture&&(i.deleteTexture(Vt.__webglTexture),o.memory.textures--),n.remove(y[ht])}n.remove(y),n.remove(T)}let et=0;function at(){et=0}function z(){let T=et;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),et+=1,T}function W(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function tt(T,y){let X=n.get(T);if(T.isVideoTexture&&Pe(T),T.isRenderTargetTexture===!1&&T.version>0&&X.__version!==T.version){let mt=T.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{At(X,T,y);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+y)}function ot(T,y){let X=n.get(T);if(T.version>0&&X.__version!==T.version){At(X,T,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+y)}function it(T,y){let X=n.get(T);if(T.version>0&&X.__version!==T.version){At(X,T,y);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+y)}function nt(T,y){let X=n.get(T);if(T.version>0&&X.__version!==T.version){Xt(X,T,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+y)}let dt={[Or]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Uc]:i.MIRRORED_REPEAT},gt={[hn]:i.NEAREST,[nh]:i.NEAREST_MIPMAP_NEAREST,[$o]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[jd]:i.LINEAR_MIPMAP_NEAREST,[zr]:i.LINEAR_MIPMAP_LINEAR},Pt={[df]:i.NEVER,[vf]:i.ALWAYS,[ff]:i.LESS,[zu]:i.LEQUAL,[pf]:i.EQUAL,[xf]:i.GEQUAL,[mf]:i.GREATER,[gf]:i.NOTEQUAL};function J(T,y,X){if(X?(i.texParameteri(T,i.TEXTURE_WRAP_S,dt[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,dt[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,dt[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,gt[y.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,gt[y.minFilter])):(i.texParameteri(T,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(T,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(y.wrapS!==Wn||y.wrapT!==Wn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(T,i.TEXTURE_MAG_FILTER,L(y.magFilter)),i.texParameteri(T,i.TEXTURE_MIN_FILTER,L(y.minFilter)),y.minFilter!==hn&&y.minFilter!==on&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Pt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let mt=t.get("EXT_texture_filter_anisotropic");if(y.magFilter===hn||y.minFilter!==$o&&y.minFilter!==zr||y.type===Ui&&t.has("OES_texture_float_linear")===!1||a===!1&&y.type===_i&&t.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||n.get(y).__currentAnisotropy)&&(i.texParameterf(T,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy)}}function ct(T,y){let X=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",I));let mt=y.source,ht=f.get(mt);ht===void 0&&(ht={},f.set(mt,ht));let pt=W(y);if(pt!==T.__cacheKey){ht[pt]===void 0&&(ht[pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ht[pt].usedTimes++;let Vt=ht[T.__cacheKey];Vt!==void 0&&(ht[T.__cacheKey].usedTimes--,Vt.usedTimes===0&&b(y)),T.__cacheKey=pt,T.__webglTexture=ht[pt].texture}return X}function At(T,y,X){let mt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(mt=i.TEXTURE_3D);let ht=ct(T,y),pt=y.source;e.bindTexture(mt,T.__webglTexture,i.TEXTURE0+X);let Vt=n.get(pt);if(pt.version!==Vt.__version||ht===!0){e.activeTexture(i.TEXTURE0+X);let Ct=Ue.getPrimaries(Ue.workingColorSpace),Dt=y.colorSpace===Dn?null:Ue.getPrimaries(y.colorSpace),Kt=y.colorSpace===Dn||Ct===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let de=u(y)&&p(y.image)===!1,ut=_(y.image,de,!1,s.maxTextureSize);ut=Gt(y,ut);let Ee=p(ut)||a,ce=r.convert(y.format,y.colorSpace),se=r.convert(y.type),qt=P(y.internalFormat,ce,se,y.colorSpace,y.isVideoTexture);J(mt,y,Ee);let Ft,ee=y.mipmaps,Se=a&&y.isVideoTexture!==!0&&qt!==Fu,Ve=Vt.__version===void 0||ht===!0,le=O(y,ut,Ee);if(y.isDepthTexture)qt=i.DEPTH_COMPONENT,a?y.type===Ui?qt=i.DEPTH_COMPONENT32F:y.type===Ni?qt=i.DEPTH_COMPONENT24:y.type===hs?qt=i.DEPTH24_STENCIL8:qt=i.DEPTH_COMPONENT16:y.type===Ui&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===us&&qt===i.DEPTH_COMPONENT&&y.type!==gl&&y.type!==Ni&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=Ni,se=r.convert(y.type)),y.format===lr&&qt===i.DEPTH_COMPONENT&&(qt=i.DEPTH_STENCIL,y.type!==hs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=hs,se=r.convert(y.type))),Ve&&(Se?e.texStorage2D(i.TEXTURE_2D,1,qt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,qt,ut.width,ut.height,0,ce,se,null));else if(y.isDataTexture)if(ee.length>0&&Ee){Se&&Ve&&e.texStorage2D(i.TEXTURE_2D,le,qt,ee[0].width,ee[0].height);for(let yt=0,F=ee.length;yt<F;yt++)Ft=ee[yt],Se?e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Ft.width,Ft.height,ce,se,Ft.data):e.texImage2D(i.TEXTURE_2D,yt,qt,Ft.width,Ft.height,0,ce,se,Ft.data);y.generateMipmaps=!1}else Se?(Ve&&e.texStorage2D(i.TEXTURE_2D,le,qt,ut.width,ut.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut.width,ut.height,ce,se,ut.data)):e.texImage2D(i.TEXTURE_2D,0,qt,ut.width,ut.height,0,ce,se,ut.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Se&&Ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,qt,ee[0].width,ee[0].height,ut.depth);for(let yt=0,F=ee.length;yt<F;yt++)Ft=ee[yt],y.format!==Xn?ce!==null?Se?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,Ft.width,Ft.height,ut.depth,ce,Ft.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,qt,Ft.width,Ft.height,ut.depth,0,Ft.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,Ft.width,Ft.height,ut.depth,ce,se,Ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,qt,Ft.width,Ft.height,ut.depth,0,ce,se,Ft.data)}else{Se&&Ve&&e.texStorage2D(i.TEXTURE_2D,le,qt,ee[0].width,ee[0].height);for(let yt=0,F=ee.length;yt<F;yt++)Ft=ee[yt],y.format!==Xn?ce!==null?Se?e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,Ft.width,Ft.height,ce,Ft.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,qt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Ft.width,Ft.height,ce,se,Ft.data):e.texImage2D(i.TEXTURE_2D,yt,qt,Ft.width,Ft.height,0,ce,se,Ft.data)}else if(y.isDataArrayTexture)Se?(Ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,qt,ut.width,ut.height,ut.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,ce,se,ut.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,qt,ut.width,ut.height,ut.depth,0,ce,se,ut.data);else if(y.isData3DTexture)Se?(Ve&&e.texStorage3D(i.TEXTURE_3D,le,qt,ut.width,ut.height,ut.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,ce,se,ut.data)):e.texImage3D(i.TEXTURE_3D,0,qt,ut.width,ut.height,ut.depth,0,ce,se,ut.data);else if(y.isFramebufferTexture){if(Ve)if(Se)e.texStorage2D(i.TEXTURE_2D,le,qt,ut.width,ut.height);else{let yt=ut.width,F=ut.height;for(let bt=0;bt<le;bt++)e.texImage2D(i.TEXTURE_2D,bt,qt,yt,F,0,ce,se,null),yt>>=1,F>>=1}}else if(ee.length>0&&Ee){Se&&Ve&&e.texStorage2D(i.TEXTURE_2D,le,qt,ee[0].width,ee[0].height);for(let yt=0,F=ee.length;yt<F;yt++)Ft=ee[yt],Se?e.texSubImage2D(i.TEXTURE_2D,yt,0,0,ce,se,Ft):e.texImage2D(i.TEXTURE_2D,yt,qt,ce,se,Ft);y.generateMipmaps=!1}else Se?(Ve&&e.texStorage2D(i.TEXTURE_2D,le,qt,ut.width,ut.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,se,ut)):e.texImage2D(i.TEXTURE_2D,0,qt,ce,se,ut);S(y,Ee)&&v(mt),Vt.__version=pt.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Xt(T,y,X){if(y.image.length!==6)return;let mt=ct(T,y),ht=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+X);let pt=n.get(ht);if(ht.version!==pt.__version||mt===!0){e.activeTexture(i.TEXTURE0+X);let Vt=Ue.getPrimaries(Ue.workingColorSpace),Ct=y.colorSpace===Dn?null:Ue.getPrimaries(y.colorSpace),Dt=y.colorSpace===Dn||Vt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let Kt=y.isCompressedTexture||y.image[0].isCompressedTexture,de=y.image[0]&&y.image[0].isDataTexture,ut=[];for(let yt=0;yt<6;yt++)!Kt&&!de?ut[yt]=_(y.image[yt],!1,!0,s.maxCubemapSize):ut[yt]=de?y.image[yt].image:y.image[yt],ut[yt]=Gt(y,ut[yt]);let Ee=ut[0],ce=p(Ee)||a,se=r.convert(y.format,y.colorSpace),qt=r.convert(y.type),Ft=P(y.internalFormat,se,qt,y.colorSpace),ee=a&&y.isVideoTexture!==!0,Se=pt.__version===void 0||mt===!0,Ve=O(y,Ee,ce);J(i.TEXTURE_CUBE_MAP,y,ce);let le;if(Kt){ee&&Se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,Ft,Ee.width,Ee.height);for(let yt=0;yt<6;yt++){le=ut[yt].mipmaps;for(let F=0;F<le.length;F++){let bt=le[F];y.format!==Xn?se!==null?ee?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,F,0,0,bt.width,bt.height,se,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,F,Ft,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,F,0,0,bt.width,bt.height,se,qt,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,F,Ft,bt.width,bt.height,0,se,qt,bt.data)}}}else{le=y.mipmaps,ee&&Se&&(le.length>0&&Ve++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,Ft,ut[0].width,ut[0].height));for(let yt=0;yt<6;yt++)if(de){ee?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,ut[yt].width,ut[yt].height,se,qt,ut[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Ft,ut[yt].width,ut[yt].height,0,se,qt,ut[yt].data);for(let F=0;F<le.length;F++){let Mt=le[F].image[yt].image;ee?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,F+1,0,0,Mt.width,Mt.height,se,qt,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,F+1,Ft,Mt.width,Mt.height,0,se,qt,Mt.data)}}else{ee?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,se,qt,ut[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Ft,se,qt,ut[yt]);for(let F=0;F<le.length;F++){let bt=le[F];ee?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,F+1,0,0,se,qt,bt.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,F+1,Ft,se,qt,bt.image[yt])}}}S(y,ce)&&v(i.TEXTURE_CUBE_MAP),pt.__version=ht.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function zt(T,y,X,mt,ht,pt){let Vt=r.convert(X.format,X.colorSpace),Ct=r.convert(X.type),Dt=P(X.internalFormat,Vt,Ct,X.colorSpace);if(!n.get(y).__hasExternalTextures){let de=Math.max(1,y.width>>pt),ut=Math.max(1,y.height>>pt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,pt,Dt,de,ut,y.depth,0,Vt,Ct,null):e.texImage2D(ht,pt,Dt,de,ut,0,Vt,Ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),kt(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ht,n.get(X).__webglTexture,0,oe(y)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,ht,n.get(X).__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(T,y,X){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer&&!y.stencilBuffer){let mt=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(X||kt(y)){let ht=y.depthTexture;ht&&ht.isDepthTexture&&(ht.type===Ui?mt=i.DEPTH_COMPONENT32F:ht.type===Ni&&(mt=i.DEPTH_COMPONENT24));let pt=oe(y);kt(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,mt,y.width,y.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,mt,y.width,y.height)}else i.renderbufferStorage(i.RENDERBUFFER,mt,y.width,y.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,T)}else if(y.depthBuffer&&y.stencilBuffer){let mt=oe(y);X&&kt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,i.DEPTH24_STENCIL8,y.width,y.height):kt(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,i.DEPTH24_STENCIL8,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,T)}else{let mt=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let ht=0;ht<mt.length;ht++){let pt=mt[ht],Vt=r.convert(pt.format,pt.colorSpace),Ct=r.convert(pt.type),Dt=P(pt.internalFormat,Vt,Ct,pt.colorSpace),Kt=oe(y);X&&kt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Dt,y.width,y.height):kt(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,Dt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),tt(y.depthTexture,0);let mt=n.get(y.depthTexture).__webglTexture,ht=oe(y);if(y.depthTexture.format===us)kt(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(y.depthTexture.format===lr)kt(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function $t(T){let y=n.get(T),X=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");ie(y.__webglFramebuffer,T)}else if(X){y.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[mt]),y.__webglDepthbuffer[mt]=i.createRenderbuffer(),ue(y.__webglDepthbuffer[mt],T,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=i.createRenderbuffer(),ue(y.__webglDepthbuffer,T,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(T,y,X){let mt=n.get(T);y!==void 0&&zt(mt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&$t(T)}function G(T){let y=T.texture,X=n.get(T),mt=n.get(y);T.addEventListener("dispose",Z),T.isWebGLMultipleRenderTargets!==!0&&(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=y.version,o.memory.textures++);let ht=T.isWebGLCubeRenderTarget===!0,pt=T.isWebGLMultipleRenderTargets===!0,Vt=p(T)||a;if(ht){X.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(a&&y.mipmaps&&y.mipmaps.length>0){X.__webglFramebuffer[Ct]=[];for(let Dt=0;Dt<y.mipmaps.length;Dt++)X.__webglFramebuffer[Ct][Dt]=i.createFramebuffer()}else X.__webglFramebuffer[Ct]=i.createFramebuffer()}else{if(a&&y.mipmaps&&y.mipmaps.length>0){X.__webglFramebuffer=[];for(let Ct=0;Ct<y.mipmaps.length;Ct++)X.__webglFramebuffer[Ct]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(pt)if(s.drawBuffers){let Ct=T.texture;for(let Dt=0,Kt=Ct.length;Dt<Kt;Dt++){let de=n.get(Ct[Dt]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&T.samples>0&&kt(T)===!1){let Ct=pt?y:[y];X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Dt=0;Dt<Ct.length;Dt++){let Kt=Ct[Dt];X.__webglColorRenderbuffer[Dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Dt]);let de=r.convert(Kt.format,Kt.colorSpace),ut=r.convert(Kt.type),Ee=P(Kt.internalFormat,de,ut,Kt.colorSpace,T.isXRRenderTarget===!0),ce=oe(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,Ee,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,X.__webglColorRenderbuffer[Dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(X.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),J(i.TEXTURE_CUBE_MAP,y,Vt);for(let Ct=0;Ct<6;Ct++)if(a&&y.mipmaps&&y.mipmaps.length>0)for(let Dt=0;Dt<y.mipmaps.length;Dt++)zt(X.__webglFramebuffer[Ct][Dt],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Dt);else zt(X.__webglFramebuffer[Ct],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);S(y,Vt)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(pt){let Ct=T.texture;for(let Dt=0,Kt=Ct.length;Dt<Kt;Dt++){let de=Ct[Dt],ut=n.get(de);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture),J(i.TEXTURE_2D,de,Vt),zt(X.__webglFramebuffer,T,de,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,0),S(de,Vt)&&v(i.TEXTURE_2D)}e.unbindTexture()}else{let Ct=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(a?Ct=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Ct,mt.__webglTexture),J(Ct,y,Vt),a&&y.mipmaps&&y.mipmaps.length>0)for(let Dt=0;Dt<y.mipmaps.length;Dt++)zt(X.__webglFramebuffer[Dt],T,y,i.COLOR_ATTACHMENT0,Ct,Dt);else zt(X.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,Ct,0);S(y,Vt)&&v(Ct),e.unbindTexture()}T.depthBuffer&&$t(T)}function Re(T){let y=p(T)||a,X=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let mt=0,ht=X.length;mt<ht;mt++){let pt=X[mt];if(S(pt,y)){let Vt=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ct=n.get(pt).__webglTexture;e.bindTexture(Vt,Ct),v(Vt),e.unbindTexture()}}}function Jt(T){if(a&&T.samples>0&&kt(T)===!1){let y=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],X=T.width,mt=T.height,ht=i.COLOR_BUFFER_BIT,pt=[],Vt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(T),Dt=T.isWebGLMultipleRenderTargets===!0;if(Dt)for(let Kt=0;Kt<y.length;Kt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Kt=0;Kt<y.length;Kt++){pt.push(i.COLOR_ATTACHMENT0+Kt),T.depthBuffer&&pt.push(Vt);let de=Ct.__ignoreDepthValues!==void 0?Ct.__ignoreDepthValues:!1;if(de===!1&&(T.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),Dt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Kt]),de===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Vt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Vt])),Dt){let ut=n.get(y[Kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,X,mt,0,0,X,mt,ht,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Dt)for(let Kt=0;Kt<y.length;Kt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Kt]);let de=n.get(y[Kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.TEXTURE_2D,de,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}}function oe(T){return Math.min(s.maxSamples,T.samples)}function kt(T){let y=n.get(T);return a&&T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Pe(T){let y=o.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function Gt(T,y){let X=T.colorSpace,mt=T.format,ht=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===Fc||X!==qn&&X!==Dn&&(Ue.getTransfer(X)===ke?a===!1?t.has("EXT_sRGB")===!0&&mt===Xn?(T.format=Fc,T.minFilter=on,T.generateMipmaps=!1):y=$a.sRGBToLinear(y):(mt!==Xn||ht!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),y}this.allocateTextureUnit=z,this.resetTextureUnits=at,this.setTexture2D=tt,this.setTexture2DArray=ot,this.setTexture3D=it,this.setTextureCube=nt,this.rebindTextures=me,this.setupRenderTarget=G,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=kt}function ux(i,t,e){let n=e.isWebGL2;function s(r,o=Dn){let a,c=Ue.getTransfer(o);if(r===Oi)return i.UNSIGNED_BYTE;if(r===Iu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Lu)return i.UNSIGNED_SHORT_5_5_5_1;if(r===tf)return i.BYTE;if(r===ef)return i.SHORT;if(r===gl)return i.UNSIGNED_SHORT;if(r===Pu)return i.INT;if(r===Ni)return i.UNSIGNED_INT;if(r===Ui)return i.FLOAT;if(r===_i)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===nf)return i.ALPHA;if(r===Xn)return i.RGBA;if(r===sf)return i.LUMINANCE;if(r===rf)return i.LUMINANCE_ALPHA;if(r===us)return i.DEPTH_COMPONENT;if(r===lr)return i.DEPTH_STENCIL;if(r===Fc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===qr)return i.RED;if(r===Nu)return i.RED_INTEGER;if(r===af)return i.RG;if(r===Uu)return i.RG_INTEGER;if(r===Du)return i.RGBA_INTEGER;if(r===jo||r===tc||r===ec||r===nc)if(c===ke)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===jo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===tc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ec)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===nc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===jo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===tc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ec)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===nc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ih||r===sh||r===rh||r===ah)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ih)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===sh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===rh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ah)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Fu)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===oh||r===ch)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===oh)return c===ke?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===ch)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===lh||r===hh||r===uh||r===dh||r===fh||r===ph||r===mh||r===gh||r===xh||r===vh||r===_h||r===yh||r===Mh||r===bh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===lh)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===hh)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===uh)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===dh)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===fh)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ph)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===mh)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===gh)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===xh)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===vh)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===_h)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===yh)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Mh)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===bh)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ic||r===Sh||r===wh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===ic)return c===ke?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Sh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===wh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===of||r===Th||r===Eh||r===Ah)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===ic)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Th)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Eh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ah)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===hs?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Qc=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},dn=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},dx={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),u=this._getHandJoint(l,_);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),g=.02,x=.005;l.inputState.pinching&&f>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$c=class extends ki{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,g=null,x=null,_=e.getContextAttributes(),p=null,u=null,S=[],v=[],P=new ne,O=null,L=new Mn;L.layers.enable(1),L.viewport=new $e;let I=new Mn;I.layers.enable(2),I.viewport=new $e;let Z=[L,I],M=new Qc;M.layers.enable(1),M.layers.enable(2);let b=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ct=S[J];return ct===void 0&&(ct=new Fr,S[J]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(J){let ct=S[J];return ct===void 0&&(ct=new Fr,S[J]=ct),ct.getGripSpace()},this.getHand=function(J){let ct=S[J];return ct===void 0&&(ct=new Fr,S[J]=ct),ct.getHandSpace()};function et(J){let ct=v.indexOf(J.inputSource);if(ct===-1)return;let At=S[ct];At!==void 0&&(At.update(J.inputSource,J.frame,l||o),At.dispatchEvent({type:J.type,data:J.inputSource}))}function at(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",at),s.removeEventListener("inputsourceschange",z);for(let J=0;J<S.length;J++){let ct=v[J];ct!==null&&(v[J]=null,S[J].disconnect(ct))}b=null,R=null,t.setRenderTarget(p),g=null,f=null,d=null,s=null,u=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(O),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",at),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await e.makeXRCompatible(),O=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ct={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),u=new Yn(g.framebufferWidth,g.framebufferHeight,{format:Xn,type:Oi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let ct=null,At=null,Xt=null;_.depth&&(Xt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=_.stencil?lr:us,At=_.stencil?hs:Ni);let zt={colorFormat:e.RGBA8,depthFormat:Xt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),u=new Yn(f.textureWidth,f.textureHeight,{format:Xn,type:Oi,depthTexture:new co(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let ue=t.properties.get(u);ue.__ignoreDepthValues=f.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Pt.setContext(s),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function z(J){for(let ct=0;ct<J.removed.length;ct++){let At=J.removed[ct],Xt=v.indexOf(At);Xt>=0&&(v[Xt]=null,S[Xt].disconnect(At))}for(let ct=0;ct<J.added.length;ct++){let At=J.added[ct],Xt=v.indexOf(At);if(Xt===-1){for(let ue=0;ue<S.length;ue++)if(ue>=v.length){v.push(At),Xt=ue;break}else if(v[ue]===null){v[ue]=At,Xt=ue;break}if(Xt===-1)break}let zt=S[Xt];zt&&zt.connect(At)}}let W=new B,tt=new B;function ot(J,ct,At){W.setFromMatrixPosition(ct.matrixWorld),tt.setFromMatrixPosition(At.matrixWorld);let Xt=W.distanceTo(tt),zt=ct.projectionMatrix.elements,ue=At.projectionMatrix.elements,ie=zt[14]/(zt[10]-1),$t=zt[14]/(zt[10]+1),me=(zt[9]+1)/zt[5],G=(zt[9]-1)/zt[5],Re=(zt[8]-1)/zt[0],Jt=(ue[8]+1)/ue[0],oe=ie*Re,kt=ie*Jt,Pe=Xt/(-Re+Jt),Gt=Pe*-Re;ct.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Gt),J.translateZ(Pe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();let T=ie+Pe,y=$t+Pe,X=oe-Gt,mt=kt+(Xt-Gt),ht=me*$t/y*T,pt=G*$t/y*T;J.projectionMatrix.makePerspective(X,mt,ht,pt,T,y),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function it(J,ct){ct===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ct.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;M.near=I.near=L.near=J.near,M.far=I.far=L.far=J.far,(b!==M.near||R!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),b=M.near,R=M.far);let ct=J.parent,At=M.cameras;it(M,ct);for(let Xt=0;Xt<At.length;Xt++)it(At[Xt],ct);At.length===2?ot(M,L,I):M.projectionMatrix.copy(L.projectionMatrix),nt(J,M,ct)};function nt(J,ct,At){At===null?J.matrix.copy(ct.matrixWorld):(J.matrix.copy(At.matrixWorld),J.matrix.invert(),J.matrix.multiply(ct.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ct.projectionMatrix),J.projectionMatrixInverse.copy(ct.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Oc*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&g===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=J)};let dt=null;function gt(J,ct){if(h=ct.getViewerPose(l||o),x=ct,h!==null){let At=h.views;g!==null&&(t.setRenderTargetFramebuffer(u,g.framebuffer),t.setRenderTarget(u));let Xt=!1;At.length!==M.cameras.length&&(M.cameras.length=0,Xt=!0);for(let zt=0;zt<At.length;zt++){let ue=At[zt],ie=null;if(g!==null)ie=g.getViewport(ue);else{let me=d.getViewSubImage(f,ue);ie=me.viewport,zt===0&&(t.setRenderTargetTextures(u,me.colorTexture,f.ignoreDepthValues?void 0:me.depthStencilTexture),t.setRenderTarget(u))}let $t=Z[zt];$t===void 0&&($t=new Mn,$t.layers.enable(zt),$t.viewport=new $e,Z[zt]=$t),$t.matrix.fromArray(ue.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(ue.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(ie.x,ie.y,ie.width,ie.height),zt===0&&(M.matrix.copy($t.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Xt===!0&&M.cameras.push($t)}}for(let At=0;At<S.length;At++){let Xt=v[At],zt=S[At];Xt!==null&&zt!==void 0&&zt.update(Xt,ct,l||o)}dt&&dt(J,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),x=null}let Pt=new Gu;Pt.setAnimationLoop(gt),this.setAnimationLoop=function(J){dt=J},this.dispose=function(){}}};function fx(i,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,Hu(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,S,v,P){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),d(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),f(p,u),u.isMeshPhysicalMaterial&&g(p,u,P)):u.isMeshMatcapMaterial?(r(p,u),x(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),_(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?c(p,u,S,v):u.isSpriteMaterial?l(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===mn&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===mn&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let S=t.get(u).envMap;if(S&&(p.envMap.value=S,p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap){p.lightMap.value=u.lightMap;let v=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=u.lightMapIntensity*v,e(u.lightMap,p.lightMapTransform)}u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function c(p,u,S,v){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*S,p.scale.value=v*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function l(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),t.get(u).envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function g(p,u,S){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===mn&&p.clearcoatNormalScale.value.negate())),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,u){u.matcap&&(p.matcap.value=u.matcap)}function _(p,u){let S=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function px(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(S,v){let P=v.program;n.uniformBlockBinding(S,P)}function l(S,v){let P=s[S.id];P===void 0&&(x(S),P=h(S),s[S.id]=P,S.addEventListener("dispose",p));let O=v.program;n.updateUBOMapping(S,O);let L=t.render.frame;r[S.id]!==L&&(f(S),r[S.id]=L)}function h(S){let v=d();S.__bindingPointIndex=v;let P=i.createBuffer(),O=S.__size,L=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,O,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,P),P}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let v=s[S.id],P=S.uniforms,O=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let L=0,I=P.length;L<I;L++){let Z=Array.isArray(P[L])?P[L]:[P[L]];for(let M=0,b=Z.length;M<b;M++){let R=Z[M];if(g(R,L,M,O)===!0){let et=R.__offset,at=Array.isArray(R.value)?R.value:[R.value],z=0;for(let W=0;W<at.length;W++){let tt=at[W],ot=_(tt);typeof tt=="number"||typeof tt=="boolean"?(R.__data[0]=tt,i.bufferSubData(i.UNIFORM_BUFFER,et+z,R.__data)):tt.isMatrix3?(R.__data[0]=tt.elements[0],R.__data[1]=tt.elements[1],R.__data[2]=tt.elements[2],R.__data[3]=0,R.__data[4]=tt.elements[3],R.__data[5]=tt.elements[4],R.__data[6]=tt.elements[5],R.__data[7]=0,R.__data[8]=tt.elements[6],R.__data[9]=tt.elements[7],R.__data[10]=tt.elements[8],R.__data[11]=0):(tt.toArray(R.__data,z),z+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,et,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(S,v,P,O){let L=S.value,I=v+"_"+P;if(O[I]===void 0)return typeof L=="number"||typeof L=="boolean"?O[I]=L:O[I]=L.clone(),!0;{let Z=O[I];if(typeof L=="number"||typeof L=="boolean"){if(Z!==L)return O[I]=L,!0}else if(Z.equals(L)===!1)return Z.copy(L),!0}return!1}function x(S){let v=S.uniforms,P=0,O=16;for(let I=0,Z=v.length;I<Z;I++){let M=Array.isArray(v[I])?v[I]:[v[I]];for(let b=0,R=M.length;b<R;b++){let et=M[b],at=Array.isArray(et.value)?et.value:[et.value];for(let z=0,W=at.length;z<W;z++){let tt=at[z],ot=_(tt),it=P%O;it!==0&&O-it<ot.boundary&&(P+=O-it),et.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=P,P+=ot.storage}}}let L=P%O;return L>0&&(P+=O-L),S.__size=P,S.__cache={},this}function _(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function p(S){let v=S.target;v.removeEventListener("dispose",p);let P=o.indexOf(v.__bindingPointIndex);o.splice(P,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function u(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var Vr=class{constructor(t={}){let{canvas:e=yf(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let g=new Uint32Array(4),x=new Int32Array(4),_=null,p=null,u=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=un,this._useLegacyLights=!1,this.toneMapping=Fi,this.toneMappingExposure=1;let v=this,P=!1,O=0,L=0,I=null,Z=-1,M=null,b=new $e,R=new $e,et=null,at=new be(0),z=0,W=e.width,tt=e.height,ot=1,it=null,nt=null,dt=new $e(0,0,W,tt),gt=new $e(0,0,W,tt),Pt=!1,J=new ao,ct=!1,At=!1,Xt=null,zt=new je,ue=new ne,ie=new B,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function me(){return I===null?ot:1}let G=n;function Re(w,k){for(let q=0;q<w.length;q++){let H=w[q],V=e.getContext(H,k);if(V!==null)return V}return null}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",F,!1),e.addEventListener("webglcontextcreationerror",bt,!1),G===null){let k=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&k.shift(),G=Re(k,w),G===null)throw Re(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&G instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),G.getShaderPrecisionFormat===void 0&&(G.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Jt,oe,kt,Pe,Gt,T,y,X,mt,ht,pt,Vt,Ct,Dt,Kt,de,ut,Ee,ce,se,qt,Ft,ee,Se;function Ve(){Jt=new N0(G),oe=new A0(G,Jt,t),Jt.init(oe),Ft=new ux(G,Jt,oe),kt=new lx(G,Jt,oe),Pe=new F0(G),Gt=new Qg,T=new hx(G,Jt,kt,Gt,oe,Ft,Pe),y=new R0(v),X=new L0(v),mt=new Wf(G,oe),ee=new T0(G,Jt,mt,oe),ht=new U0(G,mt,Pe,ee),pt=new k0(G,ht,mt,Pe),ce=new B0(G,oe,T),de=new C0(Gt),Vt=new Kg(v,y,X,Jt,oe,ee,de),Ct=new fx(v,Gt),Dt=new jg,Kt=new rx(Jt,oe),Ee=new w0(v,y,X,kt,pt,f,c),ut=new cx(v,pt,oe),Se=new px(G,Pe,oe,kt),se=new E0(G,Jt,Pe,oe),qt=new D0(G,Jt,Pe,oe),Pe.programs=Vt.programs,v.capabilities=oe,v.extensions=Jt,v.properties=Gt,v.renderLists=Dt,v.shadowMap=ut,v.state=kt,v.info=Pe}Ve();let le=new $c(v,G);this.xr=le,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let w=Jt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Jt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(w){w!==void 0&&(ot=w,this.setSize(W,tt,!1))},this.getSize=function(w){return w.set(W,tt)},this.setSize=function(w,k,q=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,tt=k,e.width=Math.floor(w*ot),e.height=Math.floor(k*ot),q===!0&&(e.style.width=w+"px",e.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(W*ot,tt*ot).floor()},this.setDrawingBufferSize=function(w,k,q){W=w,tt=k,ot=q,e.width=Math.floor(w*q),e.height=Math.floor(k*q),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(b)},this.getViewport=function(w){return w.copy(dt)},this.setViewport=function(w,k,q,H){w.isVector4?dt.set(w.x,w.y,w.z,w.w):dt.set(w,k,q,H),kt.viewport(b.copy(dt).multiplyScalar(ot).floor())},this.getScissor=function(w){return w.copy(gt)},this.setScissor=function(w,k,q,H){w.isVector4?gt.set(w.x,w.y,w.z,w.w):gt.set(w,k,q,H),kt.scissor(R.copy(gt).multiplyScalar(ot).floor())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(w){kt.setScissorTest(Pt=w)},this.setOpaqueSort=function(w){it=w},this.setTransparentSort=function(w){nt=w},this.getClearColor=function(w){return w.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor.apply(Ee,arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha.apply(Ee,arguments)},this.clear=function(w=!0,k=!0,q=!0){let H=0;if(w){let V=!1;if(I!==null){let Rt=I.texture.format;V=Rt===Du||Rt===Uu||Rt===Nu}if(V){let Rt=I.texture.type,It=Rt===Oi||Rt===Ni||Rt===gl||Rt===hs||Rt===Iu||Rt===Lu,Qt=Ee.getClearColor(),jt=Ee.getClearAlpha(),re=Qt.r,he=Qt.g,te=Qt.b;It?(g[0]=re,g[1]=he,g[2]=te,g[3]=jt,G.clearBufferuiv(G.COLOR,0,g)):(x[0]=re,x[1]=he,x[2]=te,x[3]=jt,G.clearBufferiv(G.COLOR,0,x))}else H|=G.COLOR_BUFFER_BIT}k&&(H|=G.DEPTH_BUFFER_BIT),q&&(H|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",F,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Dt.dispose(),Kt.dispose(),Gt.dispose(),y.dispose(),X.dispose(),pt.dispose(),ee.dispose(),Se.dispose(),Vt.dispose(),le.dispose(),le.removeEventListener("sessionstart",nn),le.removeEventListener("sessionend",Ie),Xt&&(Xt.dispose(),Xt=null),Ke.stop()};function yt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let w=Pe.autoReset,k=ut.enabled,q=ut.autoUpdate,H=ut.needsUpdate,V=ut.type;Ve(),Pe.autoReset=w,ut.enabled=k,ut.autoUpdate=q,ut.needsUpdate=H,ut.type=V}function bt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Mt(w){let k=w.target;k.removeEventListener("dispose",Mt),Yt(k)}function Yt(w){Zt(w),Gt.remove(w)}function Zt(w){let k=Gt.get(w).programs;k!==void 0&&(k.forEach(function(q){Vt.releaseProgram(q)}),w.isShaderMaterial&&Vt.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,q,H,V,Rt){k===null&&(k=$t);let It=V.isMesh&&V.matrixWorld.determinant()<0,Qt=wi(w,k,q,H,V);kt.setMaterial(H,It);let jt=q.index,re=1;if(H.wireframe===!0){if(jt=ht.getWireframeAttribute(q),jt===void 0)return;re=2}let he=q.drawRange,te=q.attributes.position,Xe=he.start*re,De=(he.start+he.count)*re;Rt!==null&&(Xe=Math.max(Xe,Rt.start*re),De=Math.min(De,(Rt.start+Rt.count)*re)),jt!==null?(Xe=Math.max(Xe,0),De=Math.min(De,jt.count)):te!=null&&(Xe=Math.max(Xe,0),De=Math.min(De,te.count));let Be=De-Xe;if(Be<0||Be===1/0)return;ee.setup(V,H,Qt,q,jt);let An,Oe=se;if(jt!==null&&(An=mt.get(jt),Oe=qt,Oe.setIndex(An)),V.isMesh)H.wireframe===!0?(kt.setLineWidth(H.wireframeLinewidth*me()),Oe.setMode(G.LINES)):Oe.setMode(G.TRIANGLES);else if(V.isLine){let ae=H.linewidth;ae===void 0&&(ae=1),kt.setLineWidth(ae*me()),V.isLineSegments?Oe.setMode(G.LINES):V.isLineLoop?Oe.setMode(G.LINE_LOOP):Oe.setMode(G.LINE_STRIP)}else V.isPoints?Oe.setMode(G.POINTS):V.isSprite&&Oe.setMode(G.TRIANGLES);if(V.isBatchedMesh)Oe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)Oe.renderInstances(Xe,Be,V.count);else if(q.isInstancedBufferGeometry){let ae=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,xr=Math.min(q.instanceCount,ae);Oe.renderInstances(Xe,Be,xr)}else Oe.render(Xe,Be)};function _e(w,k,q){w.transparent===!0&&w.side===qe&&w.forceSinglePass===!1?(w.side=mn,w.needsUpdate=!0,Ss(w,k,q),w.side=ti,w.needsUpdate=!0,Ss(w,k,q),w.side=qe):Ss(w,k,q)}this.compile=function(w,k,q=null){q===null&&(q=w),p=Kt.get(q),p.init(),S.push(p),q.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),w!==q&&w.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights(v._useLegacyLights);let H=new Set;return w.traverse(function(V){let Rt=V.material;if(Rt)if(Array.isArray(Rt))for(let It=0;It<Rt.length;It++){let Qt=Rt[It];_e(Qt,q,V),H.add(Qt)}else _e(Rt,q,V),H.add(Rt)}),S.pop(),p=null,H},this.compileAsync=function(w,k,q=null){let H=this.compile(w,k,q);return new Promise(V=>{function Rt(){if(H.forEach(function(It){Gt.get(It).currentProgram.isReady()&&H.delete(It)}),H.size===0){V(w);return}setTimeout(Rt,10)}Jt.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let ye=null;function Ce(w){ye&&ye(w)}function nn(){Ke.stop()}function Ie(){Ke.start()}let Ke=new Gu;Ke.setAnimationLoop(Ce),typeof self!="undefined"&&Ke.setContext(self),this.setAnimationLoop=function(w){ye=w,le.setAnimationLoop(w),w===null?Ke.stop():Ke.start()},le.addEventListener("sessionstart",nn),le.addEventListener("sessionend",Ie),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(k),k=le.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,k,I),p=Kt.get(w,S.length),p.init(),S.push(p),zt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),J.setFromProjectionMatrix(zt),At=this.localClippingEnabled,ct=de.init(this.clippingPlanes,At),_=Dt.get(w,u.length),_.init(),u.push(_),gn(w,k,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(it,nt),this.info.render.frame++,ct===!0&&de.beginShadows();let q=p.state.shadowsArray;if(ut.render(q,w,k),ct===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ee.render(_,w),p.setupLights(v._useLegacyLights),k.isArrayCamera){let H=k.cameras;for(let V=0,Rt=H.length;V<Rt;V++){let It=H[V];Si(_,w,It,It.viewport)}}else Si(_,w,k);I!==null&&(T.updateMultisampleRenderTarget(I),T.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(v,w,k),ee.resetDefaultState(),Z=-1,M=null,S.pop(),S.length>0?p=S[S.length-1]:p=null,u.pop(),u.length>0?_=u[u.length-1]:_=null};function gn(w,k,q,H){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||J.intersectsSprite(w)){H&&ie.setFromMatrixPosition(w.matrixWorld).applyMatrix4(zt);let It=pt.update(w),Qt=w.material;Qt.visible&&_.push(w,It,Qt,q,ie.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||J.intersectsObject(w))){let It=pt.update(w),Qt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ie.copy(w.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),ie.copy(It.boundingSphere.center)),ie.applyMatrix4(w.matrixWorld).applyMatrix4(zt)),Array.isArray(Qt)){let jt=It.groups;for(let re=0,he=jt.length;re<he;re++){let te=jt[re],Xe=Qt[te.materialIndex];Xe&&Xe.visible&&_.push(w,It,Xe,q,ie.z,te)}}else Qt.visible&&_.push(w,It,Qt,q,ie.z,null)}}let Rt=w.children;for(let It=0,Qt=Rt.length;It<Qt;It++)gn(Rt[It],k,q,H)}function Si(w,k,q,H){let V=w.opaque,Rt=w.transmissive,It=w.transparent;p.setupLightsView(q),ct===!0&&de.setGlobalState(v.clippingPlanes,q),Rt.length>0&&Yr(V,Rt,k,q),H&&kt.viewport(b.copy(H)),V.length>0&&Fn(V,k,q),Rt.length>0&&Fn(Rt,k,q),It.length>0&&Fn(It,k,q),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function Yr(w,k,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;let Rt=oe.isWebGL2;Xt===null&&(Xt=new Yn(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")?_i:Oi,minFilter:zr,samples:Rt?4:0})),v.getDrawingBufferSize(ue),Rt?Xt.setSize(ue.x,ue.y):Xt.setSize(zc(ue.x),zc(ue.y));let It=v.getRenderTarget();v.setRenderTarget(Xt),v.getClearColor(at),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear();let Qt=v.toneMapping;v.toneMapping=Fi,Fn(w,q,H),T.updateMultisampleRenderTarget(Xt),T.updateRenderTargetMipmap(Xt);let jt=!1;for(let re=0,he=k.length;re<he;re++){let te=k[re],Xe=te.object,De=te.geometry,Be=te.material,An=te.group;if(Be.side===qe&&Xe.layers.test(H.layers)){let Oe=Be.side;Be.side=mn,Be.needsUpdate=!0,bs(Xe,q,H,De,Be,An),Be.side=Oe,Be.needsUpdate=!0,jt=!0}}jt===!0&&(T.updateMultisampleRenderTarget(Xt),T.updateRenderTargetMipmap(Xt)),v.setRenderTarget(It),v.setClearColor(at,z),v.toneMapping=Qt}function Fn(w,k,q){let H=k.isScene===!0?k.overrideMaterial:null;for(let V=0,Rt=w.length;V<Rt;V++){let It=w[V],Qt=It.object,jt=It.geometry,re=H===null?It.material:H,he=It.group;Qt.layers.test(q.layers)&&bs(Qt,k,q,jt,re,he)}}function bs(w,k,q,H,V,Rt){w.onBeforeRender(v,k,q,H,V,Rt),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(v,k,q,H,w,Rt),V.transparent===!0&&V.side===qe&&V.forceSinglePass===!1?(V.side=mn,V.needsUpdate=!0,v.renderBufferDirect(q,k,H,V,w,Rt),V.side=ti,V.needsUpdate=!0,v.renderBufferDirect(q,k,H,V,w,Rt),V.side=qe):v.renderBufferDirect(q,k,H,V,w,Rt),w.onAfterRender(v,k,q,H,V,Rt)}function Ss(w,k,q){k.isScene!==!0&&(k=$t);let H=Gt.get(w),V=p.state.lights,Rt=p.state.shadowsArray,It=V.state.version,Qt=Vt.getParameters(w,V.state,Rt,k,q),jt=Vt.getProgramCacheKey(Qt),re=H.programs;H.environment=w.isMeshStandardMaterial?k.environment:null,H.fog=k.fog,H.envMap=(w.isMeshStandardMaterial?X:y).get(w.envMap||H.environment),re===void 0&&(w.addEventListener("dispose",Mt),re=new Map,H.programs=re);let he=re.get(jt);if(he!==void 0){if(H.currentProgram===he&&H.lightsStateVersion===It)return Wi(w,Qt),he}else Qt.uniforms=Vt.getUniforms(w),w.onBuild(q,Qt,v),w.onBeforeCompile(Qt,v),he=Vt.acquireProgram(Qt,jt),re.set(jt,he),H.uniforms=Qt.uniforms;let te=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(te.clippingPlanes=de.uniform),Wi(w,Qt),H.needsLights=ei(w),H.lightsStateVersion=It,H.needsLights&&(te.ambientLightColor.value=V.state.ambient,te.lightProbe.value=V.state.probe,te.directionalLights.value=V.state.directional,te.directionalLightShadows.value=V.state.directionalShadow,te.spotLights.value=V.state.spot,te.spotLightShadows.value=V.state.spotShadow,te.rectAreaLights.value=V.state.rectArea,te.ltc_1.value=V.state.rectAreaLTC1,te.ltc_2.value=V.state.rectAreaLTC2,te.pointLights.value=V.state.point,te.pointLightShadows.value=V.state.pointShadow,te.hemisphereLights.value=V.state.hemi,te.directionalShadowMap.value=V.state.directionalShadowMap,te.directionalShadowMatrix.value=V.state.directionalShadowMatrix,te.spotShadowMap.value=V.state.spotShadowMap,te.spotLightMatrix.value=V.state.spotLightMatrix,te.spotLightMap.value=V.state.spotLightMap,te.pointShadowMap.value=V.state.pointShadowMap,te.pointShadowMatrix.value=V.state.pointShadowMatrix),H.currentProgram=he,H.uniformsList=null,he}function Gi(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=rr.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Wi(w,k){let q=Gt.get(w);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function wi(w,k,q,H,V){k.isScene!==!0&&(k=$t),T.resetTextureUnits();let Rt=k.fog,It=H.isMeshStandardMaterial?k.environment:null,Qt=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:qn,jt=(H.isMeshStandardMaterial?X:y).get(H.envMap||It),re=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,he=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),te=!!q.morphAttributes.position,Xe=!!q.morphAttributes.normal,De=!!q.morphAttributes.color,Be=Fi;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Be=v.toneMapping);let An=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Oe=An!==void 0?An.length:0,ae=Gt.get(H),xr=p.state.lights;if(ct===!0&&(At===!0||w!==M)){let cn=w===M&&H.id===Z;de.setState(H,w,cn)}let He=!1;H.version===ae.__version?(ae.needsLights&&ae.lightsStateVersion!==xr.state.version||ae.outputColorSpace!==Qt||V.isBatchedMesh&&ae.batching===!1||!V.isBatchedMesh&&ae.batching===!0||V.isInstancedMesh&&ae.instancing===!1||!V.isInstancedMesh&&ae.instancing===!0||V.isSkinnedMesh&&ae.skinning===!1||!V.isSkinnedMesh&&ae.skinning===!0||V.isInstancedMesh&&ae.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&ae.instancingColor===!1&&V.instanceColor!==null||ae.envMap!==jt||H.fog===!0&&ae.fog!==Rt||ae.numClippingPlanes!==void 0&&(ae.numClippingPlanes!==de.numPlanes||ae.numIntersection!==de.numIntersection)||ae.vertexAlphas!==re||ae.vertexTangents!==he||ae.morphTargets!==te||ae.morphNormals!==Xe||ae.morphColors!==De||ae.toneMapping!==Be||oe.isWebGL2===!0&&ae.morphTargetsCount!==Oe)&&(He=!0):(He=!0,ae.__version=H.version);let ni=ae.currentProgram;He===!0&&(ni=Ss(H,k,V));let Jr=!1,Nn=!1,ws=!1,Ye=ni.getUniforms(),ii=ae.uniforms;if(kt.useProgram(ni.program)&&(Jr=!0,Nn=!0,ws=!0),H.id!==Z&&(Z=H.id,Nn=!0),Jr||M!==w){Ye.setValue(G,"projectionMatrix",w.projectionMatrix),Ye.setValue(G,"viewMatrix",w.matrixWorldInverse);let cn=Ye.map.cameraPosition;cn!==void 0&&cn.setValue(G,ie.setFromMatrixPosition(w.matrixWorld)),oe.logarithmicDepthBuffer&&Ye.setValue(G,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Ye.setValue(G,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Nn=!0,ws=!0)}if(V.isSkinnedMesh){Ye.setOptional(G,V,"bindMatrix"),Ye.setOptional(G,V,"bindMatrixInverse");let cn=V.skeleton;cn&&(oe.floatVertexTextures?(cn.boneTexture===null&&cn.computeBoneTexture(),Ye.setValue(G,"boneTexture",cn.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}V.isBatchedMesh&&(Ye.setOptional(G,V,"batchingTexture"),Ye.setValue(G,"batchingTexture",V._matricesTexture,T));let vr=q.morphAttributes;if((vr.position!==void 0||vr.normal!==void 0||vr.color!==void 0&&oe.isWebGL2===!0)&&ce.update(V,q,ni),(Nn||ae.receiveShadow!==V.receiveShadow)&&(ae.receiveShadow=V.receiveShadow,Ye.setValue(G,"receiveShadow",V.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(ii.envMap.value=jt,ii.flipEnvMap.value=jt.isCubeTexture&&jt.isRenderTargetTexture===!1?-1:1),Nn&&(Ye.setValue(G,"toneMappingExposure",v.toneMappingExposure),ae.needsLights&&Zr(ii,ws),Rt&&H.fog===!0&&Ct.refreshFogUniforms(ii,Rt),Ct.refreshMaterialUniforms(ii,H,ot,tt,Xt),rr.upload(G,Gi(ae),ii,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(rr.upload(G,Gi(ae),ii,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Ye.setValue(G,"center",V.center),Ye.setValue(G,"modelViewMatrix",V.modelViewMatrix),Ye.setValue(G,"normalMatrix",V.normalMatrix),Ye.setValue(G,"modelMatrix",V.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let cn=H.uniformsGroups;for(let Xi=0,Ts=cn.length;Xi<Ts;Xi++)if(oe.isWebGL2){let Kr=cn[Xi];Se.update(Kr,ni),Se.bind(Kr,ni)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ni}function Zr(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function ei(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,k,q){Gt.get(w.texture).__webglTexture=k,Gt.get(w.depthTexture).__webglTexture=q;let H=Gt.get(w);H.__hasExternalTextures=!0,H.__hasExternalTextures&&(H.__autoAllocateDepthBuffer=q===void 0,H.__autoAllocateDepthBuffer||Jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,k){let q=Gt.get(w);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,q=0){I=w,O=k,L=q;let H=!0,V=null,Rt=!1,It=!1;if(w){let jt=Gt.get(w);jt.__useDefaultFramebuffer!==void 0?(kt.bindFramebuffer(G.FRAMEBUFFER,null),H=!1):jt.__webglFramebuffer===void 0?T.setupRenderTarget(w):jt.__hasExternalTextures&&T.rebindTextures(w,Gt.get(w.texture).__webglTexture,Gt.get(w.depthTexture).__webglTexture);let re=w.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(It=!0);let he=Gt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(he[k])?V=he[k][q]:V=he[k],Rt=!0):oe.isWebGL2&&w.samples>0&&T.useMultisampledRTT(w)===!1?V=Gt.get(w).__webglMultisampledFramebuffer:Array.isArray(he)?V=he[q]:V=he,b.copy(w.viewport),R.copy(w.scissor),et=w.scissorTest}else b.copy(dt).multiplyScalar(ot).floor(),R.copy(gt).multiplyScalar(ot).floor(),et=Pt;if(kt.bindFramebuffer(G.FRAMEBUFFER,V)&&oe.drawBuffers&&H&&kt.drawBuffers(w,V),kt.viewport(b),kt.scissor(R),kt.setScissorTest(et),Rt){let jt=Gt.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+k,jt.__webglTexture,q)}else if(It){let jt=Gt.get(w.texture),re=k||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,jt.__webglTexture,q||0,re)}Z=-1},this.readRenderTargetPixels=function(w,k,q,H,V,Rt,It){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=Gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Qt=Qt[It]),Qt){kt.bindFramebuffer(G.FRAMEBUFFER,Qt);try{let jt=w.texture,re=jt.format,he=jt.type;if(re!==Xn&&Ft.convert(re)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let te=he===_i&&(Jt.has("EXT_color_buffer_half_float")||oe.isWebGL2&&Jt.has("EXT_color_buffer_float"));if(he!==Oi&&Ft.convert(he)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_TYPE)&&!(he===Ui&&(oe.isWebGL2||Jt.has("OES_texture_float")||Jt.has("WEBGL_color_buffer_float")))&&!te){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-H&&q>=0&&q<=w.height-V&&G.readPixels(k,q,H,V,Ft.convert(re),Ft.convert(he),Rt)}finally{let jt=I!==null?Gt.get(I).__webglFramebuffer:null;kt.bindFramebuffer(G.FRAMEBUFFER,jt)}}},this.copyFramebufferToTexture=function(w,k,q=0){let H=Math.pow(2,-q),V=Math.floor(k.image.width*H),Rt=Math.floor(k.image.height*H);T.setTexture2D(k,0),G.copyTexSubImage2D(G.TEXTURE_2D,q,0,0,w.x,w.y,V,Rt),kt.unbindTexture()},this.copyTextureToTexture=function(w,k,q,H=0){let V=k.image.width,Rt=k.image.height,It=Ft.convert(q.format),Qt=Ft.convert(q.type);T.setTexture2D(q,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,q.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,q.unpackAlignment),k.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,H,w.x,w.y,V,Rt,It,Qt,k.image.data):k.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,H,w.x,w.y,k.mipmaps[0].width,k.mipmaps[0].height,It,k.mipmaps[0].data):G.texSubImage2D(G.TEXTURE_2D,H,w.x,w.y,It,Qt,k.image),H===0&&q.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),kt.unbindTexture()},this.copyTextureToTexture3D=function(w,k,q,H,V=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Rt=w.max.x-w.min.x+1,It=w.max.y-w.min.y+1,Qt=w.max.z-w.min.z+1,jt=Ft.convert(H.format),re=Ft.convert(H.type),he;if(H.isData3DTexture)T.setTexture3D(H,0),he=G.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)T.setTexture2DArray(H,0),he=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let te=G.getParameter(G.UNPACK_ROW_LENGTH),Xe=G.getParameter(G.UNPACK_IMAGE_HEIGHT),De=G.getParameter(G.UNPACK_SKIP_PIXELS),Be=G.getParameter(G.UNPACK_SKIP_ROWS),An=G.getParameter(G.UNPACK_SKIP_IMAGES),Oe=q.isCompressedTexture?q.mipmaps[V]:q.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,Oe.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Oe.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,w.min.x),G.pixelStorei(G.UNPACK_SKIP_ROWS,w.min.y),G.pixelStorei(G.UNPACK_SKIP_IMAGES,w.min.z),q.isDataTexture||q.isData3DTexture?G.texSubImage3D(he,V,k.x,k.y,k.z,Rt,It,Qt,jt,re,Oe.data):q.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),G.compressedTexSubImage3D(he,V,k.x,k.y,k.z,Rt,It,Qt,jt,Oe.data)):G.texSubImage3D(he,V,k.x,k.y,k.z,Rt,It,Qt,jt,re,Oe),G.pixelStorei(G.UNPACK_ROW_LENGTH,te),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Xe),G.pixelStorei(G.UNPACK_SKIP_PIXELS,De),G.pixelStorei(G.UNPACK_SKIP_ROWS,Be),G.pixelStorei(G.UNPACK_SKIP_IMAGES,An),V===0&&H.generateMipmaps&&G.generateMipmap(he),kt.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),kt.unbindTexture()},this.resetState=function(){O=0,L=0,I=null,kt.reset(),ee.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===xl?"display-p3":"srgb",e.unpackColorSpace=Ue.workingColorSpace===vo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===un?ds:Ou}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ds?un:qn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},jc=class extends Vr{};jc.prototype.isWebGL1Renderer=!0;var xs=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},tl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Dc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vn=new B,lo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},dr=class extends yi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qs,Lr=new B,$s=new B,js=new B,tr=new ne,Nr=new ne,Ju=new je,Oa=new B,Ur=new B,za=new B,xu=new ne,Rc=new ne,vu=new ne,Hr=class extends En{constructor(t=new dr){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new we;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new tl(e,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new lo(n,3,0,!1)),Qs.setAttribute("uv",new lo(n,2,3,!1))}this.geometry=Qs,this.material=t,this.center=new ne(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),Ju.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-js.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ba(Oa.set(-.5,-.5,0),js,o,$s,s,r),Ba(Ur.set(.5,-.5,0),js,o,$s,s,r),Ba(za.set(.5,.5,0),js,o,$s,s,r),xu.set(0,0),Rc.set(1,0),vu.set(1,1);let a=t.ray.intersectTriangle(Oa,Ur,za,!1,Lr);if(a===null&&(Ba(Ur.set(-.5,.5,0),js,o,$s,s,r),Rc.set(0,1),a=t.ray.intersectTriangle(Oa,za,Ur,!1,Lr),a===null))return;let c=t.ray.origin.distanceTo(Lr);c<t.near||c>t.far||e.push({distance:c,point:Lr.clone(),uv:ls.getInterpolation(Lr,Oa,Ur,za,xu,Rc,vu,new ne),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ba(i,t,e,n,s,r){tr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Nr.x=r*tr.x-s*tr.y,Nr.y=s*tr.x+r*tr.y):Nr.copy(tr),i.copy(t),i.x+=Nr.x,i.y+=Nr.y,i.applyMatrix4(Ju)}var Gr=class extends Ln{constructor(t=null,e=1,n=1,s,r,o,a,c,l=hn,h=hn,d,f){super(null,o,a,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wr=class extends yi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},_u=new B,yu=new B,Mu=new je,Pc=new hr,ka=new ps,el=class extends En{constructor(t=new we,e=new Wr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)_u.fromBufferAttribute(e,s-1),yu.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=_u.distanceTo(yu);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,t.ray.intersectsSphere(ka)===!1)return;Mu.copy(s).invert(),Pc.copy(t.ray).applyMatrix4(Mu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new B,h=new B,d=new B,f=new B,g=this.isLineSegments?2:1,x=n.index,p=n.attributes.position;if(x!==null){let u=Math.max(0,o.start),S=Math.min(x.count,o.start+o.count);for(let v=u,P=S-1;v<P;v+=g){let O=x.getX(v),L=x.getX(v+1);if(l.fromBufferAttribute(p,O),h.fromBufferAttribute(p,L),Pc.distanceSqToSegment(l,h,f,d)>c)continue;f.applyMatrix4(this.matrixWorld);let Z=t.ray.origin.distanceTo(f);Z<t.near||Z>t.far||e.push({distance:Z,point:d.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let u=Math.max(0,o.start),S=Math.min(p.count,o.start+o.count);for(let v=u,P=S-1;v<P;v+=g){if(l.fromBufferAttribute(p,v),h.fromBufferAttribute(p,v+1),Pc.distanceSqToSegment(l,h,f,d)>c)continue;f.applyMatrix4(this.matrixWorld);let L=t.ray.origin.distanceTo(f);L<t.near||L>t.far||e.push({distance:L,point:d.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},bu=new B,Su=new B,ho=class extends el{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)bu.fromBufferAttribute(e,s),Su.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bu.distanceTo(Su);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var nl=class extends yi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wu=new je,il=new hr,Va=new ps,Ha=new B,vs=class extends En{constructor(t=new we,e=new nl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,t.ray.intersectsSphere(Va)===!1)return;wu.copy(s).invert(),il.copy(t.ray).applyMatrix4(wu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let x=f,_=g;x<_;x++){let p=l.getX(x);Ha.fromBufferAttribute(d,p),Tu(Ha,p,c,s,t,e,this)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,_=g;x<_;x++)Ha.fromBufferAttribute(d,x),Tu(Ha,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tu(i,t,e,n,s,r,o){let a=il.distanceSqToPoint(i);if(a<e){let c=new B;il.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var Mi=class extends Ln{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var uo=class i extends we{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new B,h=new ne;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let g=n+d/e*s;l.x=t*Math.cos(g),l.y=t*Math.sin(g),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_s=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],g=[],x=0,_=[],p=n/2,u=0;S(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new fe(d,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(g,2));function S(){let P=new B,O=new B,L=0,I=(e-t)/n;for(let Z=0;Z<=r;Z++){let M=[],b=Z/r,R=b*(e-t)+t;for(let et=0;et<=s;et++){let at=et/s,z=at*c+a,W=Math.sin(z),tt=Math.cos(z);O.x=R*W,O.y=-b*n+p,O.z=R*tt,d.push(O.x,O.y,O.z),P.set(W,I,tt).normalize(),f.push(P.x,P.y,P.z),g.push(at,1-b),M.push(x++)}_.push(M)}for(let Z=0;Z<s;Z++)for(let M=0;M<r;M++){let b=_[M][Z],R=_[M+1][Z],et=_[M+1][Z+1],at=_[M][Z+1];h.push(b,R,at),h.push(R,et,at),L+=6}l.addGroup(u,L,0),u+=L}function v(P){let O=x,L=new ne,I=new B,Z=0,M=P===!0?t:e,b=P===!0?1:-1;for(let et=1;et<=s;et++)d.push(0,p*b,0),f.push(0,b,0),g.push(.5,.5),x++;let R=x;for(let et=0;et<=s;et++){let z=et/s*c+a,W=Math.cos(z),tt=Math.sin(z);I.x=M*tt,I.y=p*b,I.z=M*W,d.push(I.x,I.y,I.z),f.push(0,b,0),L.x=W*.5+.5,L.y=tt*.5*b+.5,g.push(L.x,L.y),x++}for(let et=0;et<s;et++){let at=O+et,z=R+et;P===!0?h.push(z,z+1,at):h.push(z+1,z,at),Z+=3}l.addGroup(u,Z,P===!0?1:2),u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sl=class i extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let v=new B,P=new B,O=new B;for(let L=0;L<e.length;L+=3)g(e[L+0],v),g(e[L+1],P),g(e[L+2],O),c(v,P,O,S)}function c(S,v,P,O){let L=O+1,I=[];for(let Z=0;Z<=L;Z++){I[Z]=[];let M=S.clone().lerp(P,Z/L),b=v.clone().lerp(P,Z/L),R=L-Z;for(let et=0;et<=R;et++)et===0&&Z===L?I[Z][et]=M:I[Z][et]=M.clone().lerp(b,et/R)}for(let Z=0;Z<L;Z++)for(let M=0;M<2*(L-Z)-1;M++){let b=Math.floor(M/2);M%2===0?(f(I[Z][b+1]),f(I[Z+1][b]),f(I[Z][b])):(f(I[Z][b+1]),f(I[Z+1][b+1]),f(I[Z+1][b]))}}function l(S){let v=new B;for(let P=0;P<r.length;P+=3)v.x=r[P+0],v.y=r[P+1],v.z=r[P+2],v.normalize().multiplyScalar(S),r[P+0]=v.x,r[P+1]=v.y,r[P+2]=v.z}function h(){let S=new B;for(let v=0;v<r.length;v+=3){S.x=r[v+0],S.y=r[v+1],S.z=r[v+2];let P=p(S)/2/Math.PI+.5,O=u(S)/Math.PI+.5;o.push(P,1-O)}x(),d()}function d(){for(let S=0;S<o.length;S+=6){let v=o[S+0],P=o[S+2],O=o[S+4],L=Math.max(v,P,O),I=Math.min(v,P,O);L>.9&&I<.1&&(v<.2&&(o[S+0]+=1),P<.2&&(o[S+2]+=1),O<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function g(S,v){let P=S*3;v.x=t[P+0],v.y=t[P+1],v.z=t[P+2]}function x(){let S=new B,v=new B,P=new B,O=new B,L=new ne,I=new ne,Z=new ne;for(let M=0,b=0;M<r.length;M+=9,b+=6){S.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),P.set(r[M+6],r[M+7],r[M+8]),L.set(o[b+0],o[b+1]),I.set(o[b+2],o[b+3]),Z.set(o[b+4],o[b+5]),O.copy(S).add(v).add(P).divideScalar(3);let R=p(O);_(L,b+0,S,R),_(I,b+2,v,R),_(Z,b+4,P,R)}}function _(S,v,P,O){O<0&&S.x===1&&(o[v]=S.x-1),P.x===0&&P.z===0&&(o[v]=O/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function u(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var fo=class i extends sl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var po=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new B,f=new B,g=[],x=[],_=[],p=[];for(let u=0;u<=n;u++){let S=[],v=u/n,P=0;u===0&&o===0?P=.5/e:u===n&&c===Math.PI&&(P=-.5/e);for(let O=0;O<=e;O++){let L=O/e;d.x=-t*Math.cos(s+L*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(s+L*r)*Math.sin(o+v*a),x.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),p.push(L+P,1-v),S.push(l++)}h.push(S)}for(let u=0;u<n;u++)for(let S=0;S<e;S++){let v=h[u][S+1],P=h[u][S],O=h[u+1][S],L=h[u+1][S+1];(u!==0||o>0)&&g.push(v,P,L),(u!==n-1||c<Math.PI)&&g.push(P,O,L)}this.setIndex(g),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mo=class i extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new B,d=new B,f=new B;for(let g=0;g<=n;g++)for(let x=0;x<=s;x++){let _=x/s*r,p=g/n*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(x/s),l.push(g/n)}for(let g=1;g<=n;g++)for(let x=1;x<=s;x++){let _=(s+1)*g+x-1,p=(s+1)*(g-1)+x-1,u=(s+1)*(g-1)+x,S=(s+1)*g+x;o.push(_,p,S),o.push(p,u,S)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};function Ga(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function mx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var fr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rl=class extends fr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rh:r=t,a=2*e-n;break;case Ph:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rh:o=t,c=2*n-e;break;case Ph:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,g=this._weightNext,x=(n-e)/(s-e),_=x*x,p=_*x,u=-f*p+2*f*_-f*x,S=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*x+1,v=(-1-g)*p+(1.5+g)*_+.5*x,P=g*p-g*_;for(let O=0;O!==a;++O)r[O]=u*o[h+O]+S*o[l+O]+v*o[c+O]+P*o[d+O];return r}},al=class extends fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*h;return r}},ol=class extends fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ga(e,this.TimeBufferType),this.values=Ga(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ga(t.times,Array),values:Ga(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xa:e=this.InterpolantFactoryMethodDiscrete;break;case qa:e=this.InterpolantFactoryMethodLinear;break;case sc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xa;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&mx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,f=d-n,g=d+n;for(let x=0;x!==n;++x){let _=e[d+x];if(_!==e[f+x]||_!==e[g+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let g=0;g!==n;++g)e[f+g]=e[d+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=qa;var ys=class extends Zn{};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Xa;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends Zn{};cl.prototype.ValueTypeName="color";var ll=class extends Zn{};ll.prototype.ValueTypeName="number";var hl=class extends fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Vi.slerpFlat(r,0,o,l-a,o,l,c);return r}},Xr=class extends Zn{InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.DefaultInterpolation=qa;Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Zn{};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Xa;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends Zn{};ul.prototype.ValueTypeName="vector";var dl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let g=l[d],x=l[d+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null}}},gx=new dl,fl=class{constructor(t){this.manager=t!==void 0?t:gx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var _l="\\[\\]\\.:\\/",xx=new RegExp("["+_l+"]","g"),yl="[^"+_l+"]",vx="[^"+_l.replace("\\.","")+"]",_x=/((?:WC+[\/:])*)/.source.replace("WC",yl),yx=/(WCOD+)?/.source.replace("WCOD",vx),Mx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yl),bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yl),Sx=new RegExp("^"+_x+yx+Mx+bx+"$"),wx=["material","materials","bones","map"],pl=class{constructor(t,e,n){let s=n||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},We=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xx,"")}static parseTrackName(t){let e=Sx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=pl;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rx=new Float32Array(1);var go=class{constructor(t,e,n=0,s=1/0){this.ray=new hr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return ml(t,this,n,e),n.sort(Eu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ml(t[s],this,n,e);return n.sort(Eu),n}};function Eu(i,t){return i.distance-t.distance}function ml(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)ml(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Ku="Bkg66AYpQkQPtSM4HZhIGzikX5x8qTlvkMYoNzsoTThrQTx46zdW9EAlp1FuB0hTXxGZrkoYJD+JCkq+A5YkqlARsdOdDFU+uoRDplUQDTF7F1nCJY8g8F0R5K9p2mDiuVLcJ2OL6fTf1WQ3e4gdq2cQstxmQGcxXpx7qWqCJ2wFEWsfbErM1nAT0VBaLXIrioXGrnPITrs7y3QRzTkICXUSAjqvKHUbWGLanHYvxTtK/nYWIOw3vXghlDw9/XgUB1euvHkamomWT3kmUyTpRnpYS8QZz3ol/3XSV3uSKEx32ntrHpMiRnweVlleq32g97vZwn1R6j/sP34wUbPVnX65tEZTF38oR10ysn8s5NlQr38c/RrzfoFoCUR35oEQ52Sw84G4nBZeIYKbN244HIKZwAdr5oOO0sma2oMbhZZGzISNfgFfKYQkZgypMoTG0z1A8oQXWJ52aYS7QPJSvYTJi7vdEYQ4dCE/OoUoBxYzPIWxDn65FIcxFQpaVocjYYdfuokm+FUcx4kNCWOzq4k7Kqb+JYorbGE7worO644dToouSNlBOYprMwdoUIqdZb86SYrABjuT/4sXogEfVIxOwZH2s4wXuarU34wclbM7z4yayZybvIwZpZsLxI0YqXUwUI4rVJ2BJo6J2ucLDo/A4rx+yJAXrATVw5CU535dTJAsLbej6ZEuAPbwJ5HO805T1pIgTeMCWZJC7mPEsZMajN1QMJOOLfagFZMoaCDRBZXLRbH58JUsipS/vJUW13cwHZY1oavV45YiJzun5pY9fIHdt5Ybz4IN55YdIcuB1ZcuBaOo8pgh3qcjCZidYRSYHZk5YjyKz5kc8z/sNJkgHIa63pmBQg+qVZk4Y5QqGppivZ+owpoWzDQrL5q9+3K3uZqCnIatnZoWzbr1ypsWt00+y5vKu8OU1Zyy49IYD5y/N62/+pzG7q58V5yDTXJrpJwSaIfw/ZxNojuY950TU47Ky50vYJ4w6Z03D71/Bp2dujbE+J44CbCQHp6H77d3FJ6csYJzrJ4VvrpiSp6HP6Z0xZ4SWzp64p95AbLyLJ9plAQhkp9mC7Hf158T+MTZ25+OWgKYFZ8VrFZv3Z9WzanKpZ9InylYLaBD1LkHsaC8/roRuaAacShIIqAfDYuWD6CFXOgQ6aA6HRVwqKFFqdIvQKEoFUQFIKHKXKNTnqEp9O1NqqGzsR+uxqE1Zswa4qFOfk/KC6Ie9Yl/NqIddqrc2qIWSSrnOKIUbq6a26JGm+UU+KJ72iAYTKJwX2h1o6NDT/L7KqN94EgEuKOhT4WD6KMnseuM/6SJUSrK7KXHBjwSHqUZJmjQIaV5CMG71KWKB44M36WEyr3vxqVboMu3E6UpCBfCMaY2DXdJP6aar6MpZqYu47PkyaYUlencyqYgoSf2Q6YcnEM/1aYYNEsb3qYgzIHV36atrzVTPqdeOogjn6cWCZt7Nqc7INDEJ6eVEdn66qd3z0e+I6iyom4FO6jI5cw6YKiLIcO4y6nGLl91CKqKfXP46KqjsXtgpqokAty+vKqMZD4izaqb3F9TRKo+FrVfsKrDAbhTI6ow2Z8fxKoTvmPqMKvDjWXjrqvCAbhZNKu4tkaRwqwe12V/SaxY5LZ1XawcHcid2awdfjalOqwZ45yYo6xChzPmCaxYTjYv4Ky667RVDaycMr5Ry6yfTOL9Kq2LU/xobq2PzKMxxq4R7K1U+a6JycPh+66GF+VaZK4UkUjpp64+V9fV/q4h3U9rwq+/d5YO2q+VuaAL3K/Pesp+Lq8jZihrlq/H/gbkK6+nPrly3K8VYfSA6a8vojf06LAdG21lnLAhbqTcU7CdtjC3sbAgXHBGqLAfpUICILHI2LnSr7EZwAuPvbGA6yA9N7HBvoIcUbEwfreCwrFU078a8rGL5sum2LGdOy0np7GE3XfyFbEoblOl3LKiVhSNWrIZrzmX/LIQDUhXErJUtlpaVrJ+Ms9uBLNICKRywLMVpl0hCbNs1ZAn/7MzlDshDrQYtG3GqLTC4onVBLTFmOzGUrTEwy+SFrQ6tg9lwrTCySrDEbQed5O2xLQSLqLotbSEYt3yV7SDCfJnD7QfGhQRKrVZsKplybUTl71sJ7VzU93ZobU482EjrLUVom1OIbVHxssO+bUetG0IPbYruwg5UrZjMgyF8bacwlSmtLYWwaJhL7aICB2aBLcxfJOYw7cX+GvXF7clSrJbN7eEgBJW6bdx+UpG2LfVnngRL7e0WKBxObeIy8SgvrcWS/MFt7cw3EjE0bgcPk5DH7hNf/MmXriRHNW5G7jFjfP9IriFsCcd8riEUGcSDrhcG2plsrgh5shzL7goQ8r84bibeuzRCLgxwS9HG7mNRVgQDbm8M3ux0rmH0qgf+7kkA7wa6rlC2S3vz7kdrj3s6rkyyJh/vrkWvsNwZ7lZ4tbhoblzdANz87qhRRi+trocxXj76rqX+LPvyboTkVKzIrqFpWARQ7op/ZoyK7qq4KNuzLrB4k2GF7ozitgp7rqAbBEoRbundjhE9rsdPT0T4LtYWH6CArtczIMZqruz8A5d9LuSYklNMLsyf1y8tLsXdWVzxrtNlKb917uw3LqyqbseOB7FJrweaSTXDLyBjGxu7ryNEYs/mryfdr3zo7ycQxDTFbyJvSg1IrwhtlIAyrzTXrTBw7yzrPUyPLwecH0aobw4AdzCFL1SLy46Fr2KmmWvWb1MNajvFb0vLcHDuL0eyu/5/71R8qRlKb1I36an1b0WHZaOW74jE9/erL6lxTP5B74YFV3O0L4WF9NcGr6rAvfk4b6gkwanTL4UnRSatr58xjVrOr6bC2gap76NhX3zQ76eIOdO6L5IeCMO4b/Jmr+ZKb+GYvirBL+EUDR5A78WXD/a679K81NLxr+NCKleBr83TsGaDb84f9QdCb992yWM8sCA+idLIsAe6j80TcCN4OB5PsDJ1CTXDcAgjp2xAsAo2b7iUMCeX+fwkcCNBPQ49cDL0RNN8cCakK49G8BGoOIbNsBPvWAFvcGd2L3aA8EsTzshp8FodT5O4sGKH0X/9cEdf8sU4cGN8s+SScE3OvCDR8ErWB5+T8HRCSiOPMFSvi7zGMGKODxN/MEV6FnxocGZjlyovcFrhLMIrMHEYNyhFsEiveQh4MGM6esMJMFUOEy9m8KNPU+JJ8KOEGn3U8JFLXRNrMKGpZyGE8Iszt1/8sIosCHMP8KKJHSpMMKQkXjYLMJlJSLG1sJeklHh2cIYL6b9DsJDtM3mS8KHwdd5QsKn/DCJ1MOIn292rMNImadmJcMqAvwSQsOKshXuA8MqWWNXNMMv6nqaYsPJKbDSAsMqWbxuQcMWTm8O6MO6BpUgxMMS152Wj8O32yfVo8SZ4SfrLcQqvy+zFsSHHl/BqcQegHA8DcQZTHFqu8RGxYVqmcQYV8HoKMQmcsIN4sQ8OtPvY8SBKC3aw8SUvT1gt8Q57kNz0MR+SW0YxMQt84VAY8Qcs4b3usQtCapGFsRYNsT2HsSdQsZH9MSsFwrBNsU1dDGo68WU4jqOzcWZaa1tpcWWnLDLj8WEVb/6NMWvg+4H/sUiJSioIsUihF2FvsUqGZVIwMUT/Jz098VOHKp01sUU/tNuAcVnrAHwvsWNLxRwG8UjYWn9JMWiH6KwusUlLPenv8WMXR9Y88aVn0mb3cbWjWJLA8YiiYMN/8YrrNTlMcaOFWdg/sarEXmBssYYL5D1x8afOiuFCMYr5Vly+sYn/ISQuMYV6KAWvcYaUKb36saNLK7eQcYZYrX8K8cmhM6e5sc/z+J3B8dfqQThwcc5ORA2useJ+x4KS8d0HzE7+8cTGlK+mMeP3HYhrMei4Kub4scjHcArBMcrKAxuscccAFJr8seOdFLS1sc4R13SGceUft+MOscr8hX/ZsgohUad5MiQNSzbQ8gm2T8cw8ibHWBsO8hWAWJgp8gWsM7FwMgg6c49xsgeFdjcQ8i5avlq48iU8C6fz8m7fD6tN8mZqE1an8l0dlzJzcmGEoKGtckYD6kt0Mkkb9VPmMkl3u8kwsmO7/KEIcmTeyrnMskqCubXQMmAVRUG4snDpEIT98msAG+3lslNJo80Tsk5bvgurclRb2CToco3lnn6DspSzKxT5MowbhIXSMoewTJf+8oZZUtBHcqCTE3t2coZypxAysoYAKtKU8pdMa6ruMqUpsdrmsqZjtoxK8pQUV6X2MqnfoHV3MpJmcpuFcqU9srX98qUaRgjMMsq8TX2VcuEol3nKMuNtImvrssW+MCOA8t+PNsTEMsc4P/DCctSxyxH9stJfH1JCcu+z5m+Scta8/DV/8sgnSGPRstkoFibkstROl1Yw8t/F3mTCMsidpN4FsvA/JgfysslEZy1ucsZe/Or7MvFsDQ4E8ycDVFAJszCwXna5sw+H4NZn8zIR4P6pMwXGJ36zcywQrVltMy5Lph398xbkqGbv8wYHKNgrMwx2e8UU8x2agiDIsyWMxlbnswrWhx4AMwTbSBn3sw4oknh7sy2H2bEq8wnS3X65cyU1smAPsy0DuF+58wn7OMqHMyX5Ts3Dc2HqqjNGc3KNRHjOs1eMR0DRs1ba1MNvs0YH8U2us2McswNyM2ckBxSx86NVUvE6c4dBlzdws4zJmnj6s6E+HA1kM7Gmn3+qM6Ch6avoc6cWcwYys4sfPX5tM6IXxzqns4iUC3ZRM6GbEC4Dc457YBrDM6JfdR1xM6Si9632c7L9O/Iwc7Flznl9M6GJkW/HM4dkak16M6Mht0P3M5T2vJDjM49b/wACM5bfSVmEs+XPCgPIs8jB1wdCM8oOYEcpM9L2qWZLM8bPKo6Js+j7+d5JM9Sge2vNc+5xkxN/88oirnUNM8ng/wNP88hu0AWIc971080Lc9IcKvT789WBbqe3c9E3gWAWdA1yyiEzNCFqO3u9NCKoJdk8dCsPpiMQdAxIbHczdDCVu0gUdBE5PGK2dAedJMBz9DAHcg4HdBYzjp2CNEaxlR239Fwn280NNGDurBaPNEn9/JQEdFanPS50dGHKyU/VdFSLS+1H9E21rKsdNGCl9qXWdE8s+QKo9FZUx5/NtJKVCjv3tJTJFSXu9Ib1qupy9IWeK/A5dI+sMN1ZdIfYsg/+dKVSMmPp9IZsMl6NNLGc92wK9KRGOMHONIy4Pdm99LCkQO9o9JiXlIUKdKYxoymJ9JhyZIC0dJPoJUyAtI0OazoP9IkUrLCkdKSzstKy9Jcu+eYU9L/UeghRtIcOQysetKhIRoovNIaLR1K7NIcQoM0j9Ic/4XROtJjPrClztIXsbyw7dIxKPgT89KXeA0MntNY1iucR9MnATFzDtM6MDGwOtOd9TaN89MVZFlsPdPDf4ncxtM+OZqna9O3FOjtVtNXWwwwQ9MpvRIGDdOGiyO/wtNvAiY84dMdhC3HttNHRjRaXtMnu1/dENM21LsOydOURMC3HtNRVuvqW9NOMQs5C9OHUx1iDtNHbS2mDNMjczHLEdM0LTKmINMd5YsGudMWS6Pqu9Mfy85JwNNLoN3uFtOQTfoSCdOSWC9yINRCmGapc9S9fm/R09S3MrqG1dRQttdzUNQz9OMP6NSBcOwvL9RXjfYbwtRSjiaSANRi0DhD7dQRp3HssNSOvX7Hz9Qe1aejbtQsM7Bg6NSEz+tG7NQgRPAA0tQpHPyJPdQgawpA1tQZVxoIDNQjCSjMItQdpCh/ytQkMy9/GdQt/T9VQdTSBF3VBNQVjXQzI9Qq5nvU/tSKKn5IpdQZs4X36NRP8pjPr9QweNg27tSFjlwCq9UcHpoCidWqWqQoNdVH+6tS4tV7Jdxu/tWHfSaKRNUi2zEG5NXIDztyGtX2vEL0KdWOlF287NWCo2WqINXCiYD1pdVEcYzuGNVW4ZMU0dUZg54HwtUZCLm77dUsrE+yDNW3cYllutWu/Jl2v9VTD7gr2tV9hsF0pdU/h8NKM9Wcjgb0L9Yc2wawKdZ/pAxvTtY5Sz2DotY+qkWy3tYQAFnOkdac4WIqrtbIjGbPudY5o5Ulv9Zkw6Z2w9a1C7rjBda89cd7NdY7W8jbGdY36eetGNac6u/ZQ9bQESIOHNaPqjOoDNYpOEaptNYmLkoWU9Z9vlZqntYd8V1NCNYkyYQ0KNaZK6Mg1daWD7ske9YqIMSLqNa6k808Ntam/ecI0dYjnAV2ptcitQdHrtcqpReVDNeAbyVCRNexgCtoH9eSEjQ/+NdCrzeY7dcfkD/SzdcY+0m/59ci3FbC+9eJaJZvxdcUMdEs/tcgWQBy99fL8UIGzteK/k2D3NcbXHXyw9c0jsGaHdcYSdXVzdcZb4wf+Ncn6daFbtcj9vml4te6Mfs3ytcfNBQmvtjIzigxXdjjhjt/DdgYAD/WHNhjOUSIBtg+vFVSA9ilEmw4Dti5g6D5AtiPRLR1DtgfEbn54dhPy9GeGdh29tHbGNiQh+P8s9g7LApOIdiGN1Md29gh8Fah5NgYH8pioNhdS+rKsdhG3Ui9s9iCpUwEK9imbZnPx9gWzLoiJdi3u7/vKthOL+OhMdgevPY3a9h4g/jx8tgarfi80diXWEEBFdkYvEYQ5tmaE02EwNmtM02G2tkX1Feextmdv3WzHNktRZ482NmxQah1CtlkT8DbAdkt2u5HStmO1/lJIdlmNCjK7tnIYi0e9dl62jRyTNkmHM2sN9kZzdWX2NnMktnILdmtDt1wFdlG0d3a+NnMmgIT5dnMqAjKCtm+mS2pq9mU4DF2xNlKfUPtU9kruFBK4NlcWleox9nHoVjdy9k+IZs+uNkWxM8UI9m+CBLOB9qvDx7q0dqKhTcf79oeH0I1FNoWOVzBBNqiBGBUxdpp/nAlrtrIznJ1jdoVS3jP+to9YbB54do1bs1TaNqmudB+CtqegBrcX9o3pynM+9prsjcSBNqdk2FkSdpFZ3eK39orcIHzt9oYf69evNohAPQ/0dokWh2W5dtYniNQKdvEEzVwAtuxAkWq0dsX2UVuCtsqBVX3udsW6mC/mNtlYmQ8JduiMGYHStsrbH7Bv9uof5tOKttMf5/S+dtIkuI7DttdwOvDx9uv8werRNsh0yqZp9u+WS82FttCgkhuA9uWFGx5/9slJ6Sjq9s5866B49uMBfZvBdsdhPY83tuBrhXYZNs4oDCr1duJ0kfQEtud5kyAvdtIBlS7yNsV/GsgMts7kpxaF9soJNFsR9tQROFw3NvI2OfhKNtbzvyIAts87fxR69sl+/+9otsgTDzdBdweMT4fsNyUo11Dr9wXYm5MsNwe3X3BHNxfEZPUGNxbItiPJ9ymtOHU79yFGuX84NyBJ+wW0dwtIe17ONyy3vH4PtysQgNRNNwtvQzLKtyVEz65N9yHM2XfzNy1/mbIqNwhYqf6G9wu1dWHYNyrKd0pttxEl+ZR5NwWhu+bo9wl//7GUdyf2h2YKdyXsI5Dqdwa7444pNx6upj87Nw1yqBTJtyk/sGlvtyNh85P6dwwZN3jUdxeUuWeIdzKFfBUPdwfnAV0pt032whsOt0aAkCh+92gT1FFzt0gupeoSd0/EbrE+N1Oyb1r2N1kwt3lM90gkPdERt1GkDh2L92lO0ZX390kr2VR/t0zFWbEM92DIWZQY912eJ4qG91wLKLa490hHaSVy90ZytRc2d26k/ZiDd3Eg/omEt2GqgBY590jUSW8U91ZHjaJzd2erUp6bd2w9k8TEd2oQ2nkTN0sYaYQwN0XVa6g3d10b8GH192Gc+drZd2XZ+4vQt0eBu9dRt0xfh7cMd7DcSquqN7H0D5FJ94nKWGwNt6QCXjZIN7O+pmwv94ZrLvcvd4mmd6JJt57LOHEQ97FmCa5xt6OL6/1E94oNq+n3t4/ybycZt5Tu8k1IN52Jsxoxt6TK9Q/It4joDse+d4WL2nNvd6daHLdqd7S2ozIqt4hz5MMXN7F2qxJ2N4XD7x09N41APnDId46WQd1vt+HnSfvyt+f9ChzZd8uGjpnBN8Ue1x8W9+eLmUQ/N9RJ269sd/Iknc4qt9e0KgTJd93h6n7298h48dWON86MNGc3N8gB/7+198o6S2HR98sk2tr7d8fv3Qvy9+NYJ0gGN+JgKTqyN8oXalgPN9gVs51Xd8r8wDi9+CPCgMDN+AuMBSIBOCFAiJWOOCYak/9ReAoT1XV5eAxE6aw8eCMW9siMuDHEworVOCIpyrY3eAc4jW0HuA4Ajue9eAObmE52+DHOXZvCuBJf3Y5p+CLg3vUsuAgPoiqr+AZt4niq+AZm68Y9OA6FcDA+uBP9MXTw+CL/sn6BeA43B9aHuAtaFKY1+DLGVRxueARGV229eB8zGLLyuBXFocix+Ag6JHETeDLkZ/FXeDHD6lh2+AhS6vVreBBk8Vup+AcGcl2VOCemf/BI+DGjCn/3OEabTRwDuExskCkHOFA9ZLatuGI/6YaNOEeUqd8wOFRhrOq8OFYebgJNeEsTMFsDOGHYc97AOFim9vfFOE0T/FOSeFBE/YvR+GSDx1oJ+EcrzAdFeFCJTboFeEi8z5GpuGO7E3Cy+EeIFD30+GC9VCn1+Edim8HruFXJ4BoCeE0PKv9ueGCtAzqHeGOexPN8OFJSUcTDuER40ld4+FNnU1Z2OHHB12IHuEpAGGum+EZQ3RtPeEk+oah9OGkkoeUuuGUEacPz+GI5MDv1eF1NcOK2eHLNMRL8+GFh9V4J+E6HA32IuKROCVpRuIeUC2TOeKNpjGjFuI3GEHC6uItgVcZGeJd8GFUWuJOAsDTF+KlMMVJ6+Iw4cdrOOI5a9ASY+J3OuAg0uKBsxA9VOKLbxTLn+KFIhZW1uIYxx9oOOIuWF8FteId1madBuKrtGpxC+LHjHF6LeJ6WZAa9+LJypC2ReI1SK4VkOLQqtHiKuKJtebU9OI5afI45eKwZS/tFOKKvDgHOeJneVHt2+IeQlMMveKQjVUF/uK8jnHVq+LEHIhGqeKRe+fNSOIcQ+s9r+KSkftlw+Iw+DjL4eMj2nsP8uMhe3yWzuMhQ7TBw+NUg8cg8+NMl9SZ2uNz1uFpDuNCVvT1d+O2P/tB4uMq";var bi=()=>new Promise(i=>setTimeout(i)),Ml=.16;window.boot3=async()=>{let t=new Float32Array(65536),e=0,n=6e3,s=3/n,r=m=>(m-e)*s,o=Math.PI*2,a=[{d:1.5,c:16,s:14,q:0,p:.3,w:34,m:3,f:32},{d:2,c:24,s:22,q:1,p:.6,w:60,m:5,f:15},{d:2,c:36,s:30,q:1,p:1,w:80,m:5,f:15}],c=a[TIER],l=1,h=(m,C)=>{let A=Math.min(254.999,Math.max(0,(m+1)/2*255)),N=Math.min(256-1.001,Math.max(0,(C+1)/2*255)),U=A|0,E=N|0,Y=A-U,D=N-E,Q=E*256+U;return r((t[Q]*(1-Y)+t[Q+1]*Y)*(1-D)+(t[Q+256]*(1-Y)+t[Q+256+1]*Y)*D)},d=new Vr({canvas:$("sky"),antialias:!0,powerPreference:"high-performance"});d.outputColorSpace=qn,d.setClearColor(0,0);let f=0,g=!1,x=!1,_=performance.now(),p=new xs,u=new Mn(24,1,.1,60),S=new dn;p.add(S);let v=new Uint16Array(256*256),P=new Gr(v,256,256,qr,_i);P.minFilter=P.magFilter=on;let O=TIER?64:32,L=work("noise",{Q:O});await bi();let I=new Br(null,O,O,O);I.format=qr,I.minFilter=I.magFilter=on,I.wrapS=I.wrapT=I.wrapR=Or,I.unpackAlignment=1;let Z=L.then(({nd:m})=>{I.image.data=m,I.needsUpdate=!0}),M=()=>({value:new be}),b=m=>({value:m}),R={ht:{value:P},nt:{value:I},sat:{value:null},vex:b(3),sun:{value:new B(0,1,0)},sc:M(),amb:M(),haze:M(),cov:b(0),base:b(.5),th:b(.2),wisp:b(0),csz:b(1),time:b(0),low:b(-.17),off:{value:new ne},wv:{value:new ne},glp:{value:new B(0,9,0)},gls:b(.1),cst:b(20),sst:b(16),cq:b(1),uL:b(1),night:b(0),lit:{value:null},lk:b(0),hp:{value:P},satp:{value:null},mx:b(1),shd:{value:null},skyt:M(),wet:{value:null},wk:b(0),deep:b(Ml),snow:b(0),dusk:b(0),seaT:{value:new B(1,1,1)},isl:b(VIEW.island?1:0),rip:{value:Array.from({length:12},()=>new $e(9,9,9,0))}},et=!!(d.extensions.get("EXT_color_buffer_float")||d.extensions.get("EXT_color_buffer_half_float")),at=(et?`#define PK(v) (v)
#define UNPK(v) (v)
`:`#define PK(v) ((v)*vec4(1.,.8,5.,5.)+vec4(0.,0.,.5,.5))
#define UNPK(v) (((v)-vec4(0.,0.,.5,.5))/vec4(1.,.8,5.,5.))
`)+`precision highp float;precision highp sampler3D;uniform sampler3D nt;uniform highp sampler2D ht;uniform sampler2D sat;uniform vec3 sun,sc,amb,haze,glp;uniform float cov,base,th,vex,wisp,csz,time,low,gls,uL,night,lk;uniform sampler2D lit;uniform highp sampler2D hp;uniform sampler2D satp,shd;uniform float mx,wk;uniform sampler2D wet;uniform vec3 skyt;uniform float deep,snow,dusk,isl;uniform vec3 seaT;uniform vec4 rip[12];
 float lum(sampler2D t){return clamp(.4/dot(textureLod(t,vec2(.5),9.).rgb,vec3(.3,.59,.11)),.62,1.8);}/* the smallest copy of a picture is its average colour */
 float Rw(vec2 p){return smoothstep(0.,.42,mx*1.43-length(p));}uniform int cst,sst,cq;uniform vec2 off,wv;
 float H(vec2 p){vec2 q=(p+1.)*.498046875+.001953125;float a=texture2D(ht,q).r;if(mx<1.){float w=Rw(p);a=mix(texture2D(hp,q).r,a,w)+w*(1.-w)*.13;}return a;}
 float Hs(vec2 p){vec2 t=(p+1.)*127.5,i=floor(t),f=t-i,o=1.-f,w0=o*o*o/6.,w1=(4.-6.*f*f+3.*f*f*f)/6.,w3=f*f*f/6.,g0=w0+w1,g1=1.-g0;vec2 a=(i+w1/g0-1.)/127.5-1.,b=(i+w3/g1+1.)/127.5-1.;return g0.y*(g0.x*H(a)+g1.x*H(vec2(b.x,a.y)))+g1.y*(g0.x*H(vec2(a.x,b.y))+g1.x*H(b));}
 float dens(vec3 p){float y=(p.y-base)/th;if(y<0.||y>1.)return 0.;vec2 q=(p.xz-off)*csz;if(wisp>.5)q=mat2(.8,.6,-.6,.8)*q*vec2(.45,1.5);vec2 qa=mat2(.921,.389,-.389,.921)*q,qb=mat2(.454,.891,-.891,.454)*q+vec2(.37,.71),qc=mat2(-.616,.788,-.788,-.616)*q+vec2(.13,.29);float n=texture(nt,vec3(qa*.237,.13+y*.05)).r*.42+texture(nt,vec3(qb*.613,.41+y*.12)).r*.34+texture(nt,vec3(qc*1.483,y*.35)).r*.24;n=.5+(n-.5)*1.24;float c=mix(.67,.3,cov);float top=.32+.72*smoothstep(.32,.66,texture(nt,vec3(qb*.341+.2,.7)).r*.6+texture(nt,vec3(qa*.887,.23)).r*.4);float e=smoothstep(c,c+mix(.17,.34,wisp),n-y*y*.16*(1.2-cov));float ed=smoothstep(mix(1.06,1.28,wisp),mix(.72,.44,wisp),length(p.xz));return e*ed*smoothstep(0.,.09,y)*smoothstep(top,top*.52,y)*mix(1.,.24,wisp);}
 float veil(vec3 w){vec3 d=w-cameraPosition;float L=length(d),iy=1./(abs(d.y)<1e-4?1e-4:d.y),a=(base+th-cameraPosition.y)*iy,b=(base-cameraPosition.y)*iy,s=clamp(min(a,b),0.,1.),e=clamp(max(a,b),0.,1.),k=0.;if(e<=s||cov<.02)return 1.;for(int i=0;i<12;i++)k+=dens(cameraPosition+d*mix(s,e,(float(i)+.5)/12.));return exp(-k/12.*(e-s)*L*16.);}`,z={...R,top:R.skyt,bot:M(),sp:{value:new B},asp:b(1),hi:b(0),bow:b(0),tw:b(0)},W=new ve(new gs(2,2),new Te({uniforms:z,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=position.xy;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:at+`varying vec2 u;uniform vec3 top,bot,sp;uniform float asp,hi,bow,tw;void main(){float y=u.y*.5+.5;vec3 c=mix(bot,top,smoothstep(.12,1.05,y));vec2 q=vec2(u.x*asp,u.y),d=q-sp.xy;float r=length(d)/min(1.,max(.42,asp*.8)),a=atan(d.y,d.x);
 float ray=0.;if(cq>0)ray=texture(nt,vec3(cos(a)*.55,sin(a)*.55,time*.006)).r*texture(nt,vec3(cos(a)*1.7,sin(a)*1.7,.5-time*.004)).r;float fog=1.-cov*.75;
 float cl=texture(nt,vec3(q.x*.16+time*.0025,y*.75,.3)).r*.6+texture(nt,vec3(q.x*.5+time*.004,y*2.3,.62)).r*.4;c=mix(c,mix(vec3(1.),haze*1.12,night),smoothstep(.47,.74,cl)*smoothstep(.3,.8,y)*(.16+.5*hi)*(1.-.45*night));c+=vec3(.95,.4,.16)*tw*fog*exp(-abs(q.x-sp.x)*.75)*exp(-pow((y-.42)*3.4,2.))*.5;
 vec3 g=sc/max(sc.r,.01);float k=(exp(-r*2.)*.5+exp(-r*6.)*.5+exp(-pow(r*13.,2.))*.8+smoothstep(.16,.5,ray)*exp(-r*1.2)*.55)*sp.z*fog*mix(.62,1.,step(1.,asp));c=1.-(1.-min(c,vec3(1.)))*(1.-min(g*k,vec3(1.)));
 float ice=smoothstep(.06,.32,hi)*(1.-smoothstep(.45,.8,cov)),thin=max(ice,.5*smoothstep(.02,.1,cov)*(1.-smoothstep(.3,.6,cov)));float ph=mix(.5,1.,step(1.,asp));ice*=ph;thin*=ph;if(thin*sp.z>.01){vec2 e=d/min(1.,max(.5,asp*.8));float R=length(e),t=(R-.6)/.075;vec3 sp3=exp(-pow((vec3(t)-vec3(.22,.5,.8))*3.1,vec3(2.)));float w=.45+.9*cl;c+=(sp3*.75+.25*exp(-pow(t-.6,2.)*3.))*.062*ice*sp.z*w*smoothstep(-.7,.1,e.y+.5);
  for(int i=0;i<2;i++){vec2 g=e-vec2(i==0?.645:-.645,0.);float o=(i==0?g.x:-g.x)*11.;c+=exp(-pow((vec3(o)-vec3(-.55,0.,.6))*1.5,vec3(2.)))*exp(-pow(g.y*13.,2.))*.13*ice*sp.z*w;}
  vec3 ir=.5+.5*cos(6.283*(R*3.4+cl*1.7+vec3(0.,.34,.67)));c=mix(c,c*(.9+.2*ir),smoothstep(.44,.66,cl)*smoothstep(.62,.2,R)*smoothstep(.07,.17,R)*.5*thin*sp.z);}
 if(bow>.01){float w=(length(q-vec2(.34*step(1.,asp),-1.15))-1.5)/.085;vec3 rb=clamp(vec3(abs(w*1.6-2.4)-.7,1.5-abs(w*3.2-1.6),1.4-abs(w*3.-.35)),0.,1.);rb.r=clamp(1.6-abs(w*2.6-2.5),0.,1.);c+=rb*smoothstep(0.,.15,w)*smoothstep(1.15,.9,w)*bow*.42*mix(1.,smoothstep(-.3,.02,u.x),step(1.,asp))*smoothstep(-.6,.4,q.y)*.3;}
 c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)/170.;gl_FragColor=vec4(c,1.);}`}));W.frustumCulled=!1,W.renderOrder=-9;let tt=new xs;tt.add(W),await bi();let ot=Uint8Array.from(atob(Ku),m=>m.charCodeAt(0)),it=ot.length/6|0,nt=new DataView(ot.buffer),dt=new Float32Array(it*3),gt=new Float32Array(it*4),Pt=new we;for(let m=0;m<it;m++){let C=nt.getUint8(m*6+4)/36-1.6,A=nt.getUint8(m*6+5)/100-.4,N=Math.max(0,Math.min(1,(A+.1)/1.5));gt.set([1-.12*(1-N),1-.1*N,1-.32*N,Math.pow(10,-.13*(C-1.2))],m*4)}Pt.setAttribute("position",new Ae(dt,3)),Pt.setAttribute("c",new Ae(gt,4));let J={asp:z.asp,time:R.time,vz:b(0),vy:b(0),al:b(0),dp:b(1),wide:b(0)},ct=new vs(Pt,new Te({uniforms:J,transparent:!0,depthWrite:!1,blending:ar,vertexShader:"attribute vec4 c;uniform float asp,time,vz,vy,al,dp,wide;varying vec4 k;void main(){float d=mod(position.x-vz+3.14159265,6.2831853)-3.14159265,x=-d*cos(position.y)*.95/asp,y=.2+position.y*.84+vy;float tw=.82+.18*sin(time*(1.3+fract(position.x*91.)*2.)+position.x*57.);k=vec4(c.rgb,min(1.,c.a*1.05)*tw*al*smoothstep(.18,.5,y)*mix(1.,mix(.4,1.,smoothstep(-.5,-.05,x)),wide));gl_Position=position.y<.02||al<.01?vec4(2.,2.,2.,1.):vec4(x,y,.999,1.);gl_PointSize=(1.7+2.6*min(1.4,c.a))*dp;}",fragmentShader:"varying vec4 k;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(k.rgb,k.a*smoothstep(1.,.15,r));}"}));ct.frustumCulled=!1,ct.renderOrder=-8,p.add(ct);let At={...J,mp:{value:new ne(0,-1)},ld:{value:new B(0,0,1)},ml:b(0),nt:R.nt},Xt=new we;Xt.setAttribute("position",new Ae(new Float32Array(3),3));let zt=new vs(Xt,new Te({uniforms:At,transparent:!0,depthWrite:!1,blending:pr,blendSrc:mr,blendDst:Bi,vertexShader:"uniform vec2 mp;uniform float asp,vz,vy,dp;varying float hide;void main(){float d=mod(mp.x-vz+3.14159265,6.2831853)-3.14159265;hide=smoothstep(-.02,.1,mp.y);gl_Position=vec4(-d*cos(mp.y)*.95/asp,.2+mp.y*.84+vy,.9985,1.);gl_PointSize=190.*dp;}",fragmentShader:"precision highp float;precision highp sampler3D;uniform sampler3D nt;uniform vec3 ld;uniform float al,ml;varying float hide;void main(){vec2 q=(gl_PointCoord-.5)*vec2(2.,-2.);float r=length(q),R=.135;vec2 p=q/R;float z=sqrt(max(0.,1.-dot(p,p))),disc=smoothstep(R*1.03,R*.95,r);float lt=smoothstep(-.06,.22,dot(vec3(p,z),ld));float mr=smoothstep(.42,.62,texture(nt,vec3(p*.21+.3,.4)).r);vec3 c=vec3(1.,.97,.9)*(lt*(1.-.3*mr)+.035)*disc;float g=(exp(-r*r*16.)*.2+exp(-r*4.2)*.16)*smoothstep(1.,.5,r)*ml;c+=vec3(.75,.85,1.)*g*(1.-disc);float a=al*hide;gl_FragColor=vec4(c*a,disc*a);}"}));zt.frustumCulled=!1,zt.renderOrder=-7,p.add(zt);let ue=(m,C,A)=>{let N=Math.PI/180,U=Ot=>Math.sin(Ot*N),E=(218.316+13.176396*m+6.289*U(134.963+13.064993*m))*N,Y=5.128*U(93.272+13.22935*m)*N,D=(280.459+.98564736*m+1.915*U(357.529+.98560028*m))*N,Q=23.44*N,rt=(Ot,xt)=>[Math.atan2(Math.sin(Ot)*Math.cos(Q)-Math.tan(xt)*Math.sin(Q),Math.cos(Ot)),Math.asin(Math.sin(xt)*Math.cos(Q)+Math.cos(xt)*Math.sin(Q)*Math.sin(Ot))],st=([Ot,xt])=>{let Nt=A-Ot;return[Math.atan2(-Math.cos(xt)*Math.sin(Nt),-(Math.sin(xt)*Math.cos(C)-Math.cos(xt)*Math.cos(Nt)*Math.sin(C))),Math.asin(Math.sin(xt)*Math.sin(C)+Math.cos(xt)*Math.cos(C)*Math.cos(Nt))]},j=st(rt(E,Y)),vt=st(rt(D,0)),_t=Math.acos(Math.max(-1,Math.min(1,Math.cos(Y)*Math.cos(E-D)))),Lt=vt[0]-j[0],Wt=-Math.cos(vt[1])*Math.sin(Lt),St=Math.cos(j[1])*Math.sin(vt[1])-Math.sin(j[1])*Math.cos(vt[1])*Math.cos(Lt),lt=Math.hypot(Wt,St)||1;At.mp.value.set(j[0],j[1]),At.ld.value.set(Wt/lt*Math.sin(_t),St/lt*Math.sin(_t),-Math.cos(_t)),At.ml.value=(1-Math.cos(_t))/2,window.moon3=()=>[j[0],j[1],(1-Math.cos(_t))/2]},ie={h:{value:new ne},d:{value:new ne},a:b(0),asp:z.asp},$t=new we;$t.setAttribute("position",new Ae(new Float32Array([0,-1,0,0,1,0,1,-1,0,1,1,0]),3)),$t.setIndex([0,1,2,1,3,2]);let me=new ve($t,new Te({uniforms:ie,transparent:!0,depthWrite:!1,side:qe,blending:ar,vertexShader:"uniform vec2 h,d;uniform float asp;varying vec2 u;void main(){u=position.xy;vec2 n=normalize(vec2(-d.y,d.x));vec2 p=h-d*(1.-position.x)+n*position.y*.0026*position.x;gl_Position=vec4(p.x/asp,p.y,.9988,1.);}",fragmentShader:"uniform float a;varying vec2 u;void main(){gl_FragColor=vec4(mix(vec3(.7,.85,1.),vec3(1.),u.x),a*pow(u.x,2.4)*smoothstep(1.,.94,u.x)*(1.-u.y*u.y)*1.3);}"}));me.frustumCulled=!1,me.renderOrder=-7,p.add(me);let G=5,Re=null,Jt=(m,C)=>{if(me.visible=!1,C<.25||ze)return;if(G-=m,!Re&&G<0){let U=Math.random()<.5?-1:1,E=z.asp.value;Re={x:(Math.random()*1.5-.45)*E*.8,y:.45+Math.random()*.5,dx:U*(.55+Math.random()*.5),dy:-(.25+Math.random()*.35),t:0,l:.55+Math.random()*.4}}if(!Re)return;Re.t+=m;let A=Re.t/Re.l;if(A>=1){Re=null,G=7+Math.random()*13;return}let N=Math.min(.34,A*.7);ie.h.value.set(Re.x+Re.dx*A,Re.y+Re.dy*A),ie.d.value.set(Re.dx*N,Re.dy*N),ie.a.value=Math.sin(A*Math.PI)**.8*C,me.visible=!0};window.meteor3=()=>{G=0};let oe=(m,C)=>{for(let A=0;A<it;A++){let N=nt.getUint16(A*6,!0)/65535*o,U=nt.getInt16(A*6+2,!0)/32767*Math.PI/2,E=C-N,Y=Math.sin(U),D=Math.cos(U),Q=Math.sin(m),rt=Math.cos(m);dt[A*3]=Math.atan2(-D*Math.sin(E),-(Y*rt-D*Math.cos(E)*Q)),dt[A*3+1]=Math.asin(Y*Q+D*rt*Math.cos(E))}Pt.attributes.position.needsUpdate=!0},kt="vec3 sea(vec2 p,float px){vec2 wd=wv/max(length(wv),.01);if(length(wv)<.3)wd=vec2(.8,.6);float fr=19.,k=.052,h=0.,t=time*.17;vec2 g=vec2(0.);for(int i=0;i<WN;i++){float an=sin(float(i)*2.39996+.6)*(.95+.04*float(i));vec2 d=vec2(wd.x*cos(an)-wd.y*sin(an),wd.x*sin(an)+wd.y*cos(an));float ph=dot(d,p)*fr-t*sqrt(fr)*.95+float(i)*4.13,w=exp(sin(ph)-1.),dw=w*cos(ph),v=smoothstep(2.4,.5,px*fr);g+=d*dw*k*v;h+=w*k*v;p-=d*dw*.38/fr;fr*=1.26;k*=.93;}return vec3(g,h);}".replace("WN",String([10,15,20][TIER]));await bi();let Pe=[80,130,190][TIER],Gt=[240,360,540][TIER],T=new we,y=new Float32Array((Pe+1)*(Gt+1)*3),X=new Uint32Array(Pe*Gt*6);for(let m=0,C=0,A=0;m<=Pe;m++)for(let N=0;N<=Gt;N++,C+=3){let U=N/Gt*Math.PI*2,E=m/Pe*.998;if(y[C]=Math.sin(U)*E,y[C+2]=Math.cos(U)*E,m<Pe&&N<Gt){let Y=m*(Gt+1)+N;X.set([Y,Y+Gt+1,Y+1,Y+1,Y+Gt+1,Y+Gt+2],A),A+=6}}T.setAttribute("position",new Ae(y,3)),T.setIndex(new Ae(X,1));let mt=new Te({uniforms:R,vertexShader:at+"varying vec3 P;void main(){vec3 q=position;q.y=Hs(q.xz)-.014*isl*pow(smoothstep(.945,1.,length(q.xz)),2.2)*smoothstep(.3,.65,textureLod(wet,vec2(q.x*.985+1.,1.-q.z*.985)*.5,1.).r)*wk*step(1.,mx);P=q;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}",fragmentShader:at+kt+`varying vec3 P;void main(){vec2 uv=(P.xz+1.)*.5;vec4 bk=UNPK(texture2D(shd,uv));float ao=bk.g;vec3 n=normalize(vec3(bk.b,.017,bk.a)),V=normalize(cameraPosition-P);vec2 su=vec2(uv.x,1.-uv.y);vec3 raw=texture2D(sat,su).rgb;raw=clamp(raw+(raw-texture2D(sat,su,1.8).rgb)*.72,0.,1.);vec3 c=min(raw*lum(sat),vec3(1.));float rp=0.;if(mx<1.){float w=Rw(P.xz);c=mix(min(texture2D(satp,vec2(uv.x,1.-uv.y)).rgb*lum(satp),vec3(1.)),c,w);rp=w*(1.-w)*4.;}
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
 c=c/(1.+max(c-.72,0.)*.75);gl_FragColor=vec4(c,1.);}`}),ht=(m,C,A={})=>{let N=new ve(new gs(2,2),new Te({uniforms:m,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:C,...A}));return N.frustumCulled=!1,N},pt=(m,C,A)=>new Yn(m,C,{...A,depthBuffer:!1,minFilter:on,magFilter:on}),Vt=TIER>1?1024:TIER?640:384,Ct=pt(Vt,Vt,et?{type:_i}:{}),Dt=new xs;{let m={...R};delete m.shd,Dt.add(ht(m,at.replace("satp,shd","satp")+"varying vec2 u;void main(){vec2 p=u*2.-1.;float h=Hs(p),sh=1.,sd=.4/float(sst);for(int i=1;i<=sst;i++){vec3 q=vec3(p.x,h,p.y)+sun*float(i)*sd;if(length(q.xz)>1.)break;sh=min(sh,smoothstep(-.012,.004,q.y-H(q.xz)));}float m4=(Hs(p+vec2(.032,0.))+Hs(p-vec2(.032,0.))+Hs(p+vec2(0.,.032))+Hs(p-vec2(0.,.032)))*.25,e=.0085;gl_FragColor=PK(vec4(sh,1.-clamp((m4-h)*13.,-.08,.36),Hs(p-vec2(e,0.))-Hs(p+vec2(e,0.)),Hs(p-vec2(0.,e))-Hs(p+vec2(0.,e))));}"))}R.shd.value=Ct.texture;let Kt="",de=pt(4,4),ut=ht({t:{value:de.texture}},"varying vec2 u;uniform sampler2D t;void main(){vec3 c=texture2D(t,u).rgb;c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)/170.;gl_FragColor=vec4(c,1.);}");ut.renderOrder=-9,p.add(ut);let Ee=new ve(T,mt);Ee.frustumCulled=!1,S.add(Ee);let ce=new ve(new _s(.998,.998,1,Gt,4,!0),new Te({uniforms:R,transparent:!0,depthWrite:!0,vertexShader:at+"varying vec3 P;varying float k;void main(){k=position.y+.5;float t=Hs(position.xz);P=vec3(position.x,mix(low+.032,t,k),position.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}",fragmentShader:at+"varying vec3 P;varying float k;void main(){float t=Hs(P.xz),d=t-P.y,b=P.y-(low+.032);vec3 n=normalize(vec3(P.x,0.,P.z)),V=normalize(cameraPosition-P);float gr=texture(nt,vec3(P.xz*2.8,P.y*9.)).r*.6+texture(nt,vec3(P.xz*8.,P.y*22.)).r*.4;vec3 base9=mix(vec3(.80,.76,.70),vec3(.92,.88,.82),smoothstep(0.,.14,b));base9=mix(vec3(.44,.38,.31),base9,smoothstep(.003,.024,d));vec3 c=base9*(.94+.10*(gr-.5))*(amb*.96+sc*max(dot(n,sun),0.)*.46);c*=mix(.76,1.,smoothstep(0.,.028,d))*mix(.78,1.,smoothstep(0.,.045,b));c+=haze*.16*pow(1.-max(dot(n,V),0.),2.8)+sc*.08*pow(max(dot(n,sun),0.),3.);c=mix(c,haze,.10+.34*smoothstep(.12,0.,b));c=c/(1.+max(c-.80,0.)*.85);gl_FragColor=vec4(c,(1.-isl)*smoothstep(0.,.012,b+.002));}"}));ce.frustumCulled=!1,ce.renderOrder=1,S.add(ce);let se=[36,58,88][TIER],qt=(m,C)=>{let A=[],N=[];for(let E=0;E<C;E++){let Y=A.length/3;for(let D=0;D<=m;D++)for(let Q=0;Q<=Gt;Q++)A.push(Q/Gt*Math.PI*2,D/m,E);for(let D=0;D<m;D++)for(let Q=0;Q<Gt;Q++){let rt=Y+D*(Gt+1)+Q;N.push(rt,rt+Gt+1,rt+1,rt+1,rt+Gt+1,rt+Gt+2)}}let U=new we;return U.setAttribute("position",new fe(A,3)),U.setIndex(N),U},Ft=`varying vec3 P;varying float k,top;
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
 gl_FragColor=vec4(c,(1.-smoothstep(.64,1.02,k+(mst-.5)*.42))*isl);}`.replace("LOW",TIER?"0":"1"),ee=new ve(qt(se,1),new Te({uniforms:R,side:qe,transparent:!0,vertexShader:at+`varying vec3 P;varying float k,top;float nz(vec3 p){return texture(nt,p).r;}void main(){vec2 d=vec2(sin(position.x),cos(position.x));k=position.y;top=Hs(d*.998)-.014*smoothstep(.3,.65,textureLod(wet,vec2(d.x*.985+1.,1.-d.y*.985)*.5,1.).r)*wk*step(1.,mx);float v=k,b=pow(max(0.,1.-v*(.22+.36*v)),.68),on=smoothstep(0.,.14,v);float y=mix(top,low-deep,v);
  float big=nz(vec3(d*.45*(.5+.5*b),v*.4+.1))-.5,mid=nz(vec3(d*1.1*b,y*1.4+.4))-.5,sm=nz(vec3(d*2.7*b,y*3.2))-.5;float seaTop=smoothstep(.3,.65,textureLod(wet,vec2(d.x*.985+1.,1.-d.y*.985)*.5,1.).r)*wk*step(1.,mx);float R=.998*b+on*(-.014-seaTop*.006+b*(big*.22+mid*.14+sm*.06));R=v<.001?.998-seaTop*.003:clamp(R,0.,mix(.998,.984,on));
  float sp=max(0.,nz(vec3(d*b*1.1,.63))-.42);y-=sp*.14*smoothstep(.3,.85,v)*smoothstep(0.,.35,b);P=vec3(d.x*R,y,d.y*R);gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}`,fragmentShader:at+Ft}));ee.frustumCulled=!1,ee.renderOrder=1.15,S.add(ee);let Se=(()=>{if(!TIER)return null;let m=[],C=[];for(let U=0;U<7;U++){let E=new fo(1,TIER>1?6:4).attributes.position,Y=U*2.39996+.5,D=.55+.42*(U*.618%1),Q=.1+.13*((U*.414+.2)%1),rt=.012+.018*(U*.733%1)**2;for(let st=0;st<E.count;st++)m.push(E.getX(st),E.getY(st),E.getZ(st)),C.push(Math.sin(Y)*D,-Q,Math.cos(Y)*D,rt)}let A=new we;A.setAttribute("position",new fe(m,3)),A.setAttribute("m",new fe(C,4));let N=new ve(A,new Te({uniforms:R,transparent:!0,vertexShader:at+"attribute vec4 m;varying vec3 P;varying float k,top;void main(){vec3 q=position;float a=time*.04*sign(m.x)+m.w*90.;q.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*q.xz;vec3 o=position*.24+m.xyz;float n=texture(nt,o).r*.65+texture(nt,o*2.7).r*.35;q*=(.4+1.1*n)*m.w;q.y*=q.y<0.?1.4:.8;P=vec3(m.x,low-deep*.55+m.y+.008*sin(time*.35+m.w*300.),m.z)+q;k=.42;top=P.y+1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}",fragmentShader:at+Ft}));return N.frustumCulled=!1,N.renderOrder=1,S.add(N),N})(),Ve=(TIER>1,2),le=new ve(qt([16,24,32][TIER],Ve),new Te({uniforms:R,side:qe,transparent:!0,depthWrite:!1,vertexShader:at+"varying vec3 P;varying float k,ly,an;void main(){vec2 d=vec2(sin(position.x),cos(position.x));k=position.y;ly=position.z;an=position.x/6.2831853;float t=k,L=mix(.40,.32,step(.5,ly)),wob=texture(nt,vec3(an*9.,t*.35-time*.10,ly*.3)).r-.5;float lip=smoothstep(0.,.18,t);float o=mix(.0004,.022+.012*ly,pow(t,.92))+wob*.018*lip*(1.+ly*.5);P=vec3(d.x*(.998+o),Hs(d*.998)-.014*smoothstep(.3,.65,textureLod(wet,vec2(d.x*.985+1.,1.-d.y*.985)*.5,1.).r)-L*pow(t,1.72),d.y*(.998+o));gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}",fragmentShader:at+`varying vec3 P;varying float k,ly,an;void main(){vec2 d=normalize(P.xz);float t=k,s=ly*.37;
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
  gl_FragColor=vec4(tint,a*w*isl);}`}));le.frustumCulled=!1,le.renderOrder=2,S.add(le),await bi();let yt=[];for(let m=0;m<5;m++){let C=new ve(new gs(6,6),new Te({uniforms:{...R,lay:b(m)},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv*6.-3.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:at+"varying vec2 u;uniform float lay;void main(){float r=length(u),a=time*(.012+lay*.004);vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*u;float n=texture(nt,vec3(q*.33,lay*.17+time*.004)).r*.6+texture(nt,vec3(q*1.05,lay*.23)).r*.4;float m=smoothstep(.4+lay*.025,.68,n)*smoothstep(2.3,.9,r)*smoothstep(.0,.35,r)*.5;vec3 c=mix(haze,vec3(1.),.62*(1.-.93*night));if(lay<.5){float s=.2*pow(max(0.,1.-r/1.1),1.6);float t=m+s*(1.-m);gl_FragColor=vec4(mix(vec3(.1,.17,.25),c,m/max(t,.001)),t);}else gl_FragColor=vec4(c,m);}"}));C.rotation.x=-Math.PI/2,C.renderOrder=m,C.material.depthTest=!1,yt.push(C),tt.add(C)}let F=(m,C)=>{let A=new ve(new ms(2.4,1,2.4),new Te({uniforms:m,transparent:!0,depthWrite:!1,depthTest:!1,side:mn,vertexShader:"varying vec3 W;void main(){vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:at+"varying vec3 W;void main(){vec3 cam=cameraPosition,d=normalize(W-cam),a=vec3(-1.2,base,-1.2),b=vec3(1.2,base+th,1.2),t0=(a-cam)/d,t1=(b-cam)/d,lo=min(t0,t1),hi=max(t0,t1);float s=max(max(lo.x,lo.y),max(lo.z,0.)),e=min(hi.x,min(hi.y,hi.z));if(e<=s)discard;float st=(e-s)/float(cst);float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));float T=1.,mu=max(dot(d,sun),0.),ph=.32+.48*pow(mu,4.)+1.05*pow(mu,14.);vec3 c=vec3(0.);for(int i=0;i<cst;i++){vec3 p=cam+d*(s+st*(float(i)+j));float k=dens(p);if(k>.008){if(wisp<.5&&length(p.xz)<1.&&p.y<H(p.xz))break;float sh=cq>0?dens(p+sun*.03)+dens(p+sun*.07)+dens(p+sun*.13):dens(p+sun*.06)*2.4;float y=(p.y-base)/th;float pwd=mix(1.,1.-exp(-k*7.5),.5+.5*mu);vec3 l=amb*mix(vec3(.50,.58,.72),vec3(1.06,1.03,.99),y)+sc*(exp(-sh*1.85)+.34*exp(-sh*.42))*ph*pwd+haze*mix(.14,.05,y);/* at night cloud thins to a veil, and glows where there are towns beneath it */if(night>.01)l=mix(l,l*.8+vec3(1.,.66,.36)*lk*dot(textureLod(lit,vec2(p.x+1.,1.-p.z)*.5,6.).rgb,vec3(1.6))*(1.-.6*y),night);l=l/(1.+max(l-vec3(1.),vec3(0.))*.45);float A=1.-exp(-k*st*24.*(1.-.74*night));c+=T*A*l;T*=1.-A;if(T<.02)break;}}gl_FragColor=vec4(c,1.-T);}",premultipliedAlpha:!0,blending:pr,blendSrc:mr,blendDst:Bi}));A.frustumCulled=!1;let N=new xs,U=pt(4,4),E=ht({t:{value:U.texture}},"varying vec2 u;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,u);}",{transparent:!0,premultipliedAlpha:!0,blending:pr,blendSrc:mr,blendDst:Bi});return N.add(A),E.renderOrder=C,p.add(E),A.userData={cs:N,t:U,q:E},A},bt={...R,cov:b(0),base:b(.62),th:b(.09),wisp:b(1),cst:b(12)},Mt=F(R,3),Yt=F(bt,6);await bi();let Zt=80,_e=26,ye=new Float32Array(Zt*_e*6),Ce=new Float32Array(Zt*_e*8),nn=[];for(let m=0;m<Zt;m++)for(let C=0;C<_e-1;C++){let A=(m*_e+C)*2;nn.push(A,A+1,A+2,A+1,A+3,A+2)}let Ie="attribute vec4 c;varying vec4 k;varying vec3 W;void main(){k=c;W=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",Ke=(m,C,A)=>{let N=new we;return N.setAttribute("position",new Ae(m,3)),N.setAttribute("c",new Ae(C,4)),N.setIndex(A),N},gn=Ke(ye,Ce,nn),Si=new ve(gn,new Te({uniforms:R,transparent:!0,depthWrite:!1,side:qe,vertexShader:Ie,fragmentShader:at+"varying vec4 k;varying vec3 W;void main(){gl_FragColor=vec4(k.rgb,k.a*veil(W));}"}));Si.frustumCulled=!1,Si.renderOrder=2,S.add(Si);let Yr=Array.from({length:Zt},()=>({x:0,z:0,a:Math.random()**1.6*.17+.014,l:1+Math.random()})),Fn=210,bs=460,Ss=0,Gi=Fn+bs+Ss,Wi=new Float32Array(Gi*3),wi=new Float32Array(Gi*4),Zr=new Float32Array(Gi),ei=new we;ei.setAttribute("position",new Ae(Wi,3)),ei.setAttribute("c",new Ae(wi,4)),ei.setAttribute("s",new Ae(Zr,1));let w=b(1),k=new vs(ei,new Te({uniforms:{px:w},transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 c;attribute float s;uniform float px;varying vec4 k;void main(){k=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=s*px/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec4 k;void main(){float r=length(gl_PointCoord-.5)*2.;float a=(exp(-r*r*5.)*.55+smoothstep(.34,.12,r))*smoothstep(1.,.7,r)*k.a;gl_FragColor=vec4(k.rgb*a,a*.62);}",blending:pr,blendSrc:mr,blendDst:Bi}));k.frustumCulled=!1,k.renderOrder=4,p.add(k);let q=Array.from({length:Gi},()=>({x:0,y:0,z:0,l:1+Math.random(),v:.6+Math.random()*.8,p:Math.random()*6.28,o:null})),H=[],V=[],Rt=null;await bi();let It=new dn,Qt=new Te({uniforms:R,side:qe,transparent:!0,vertexShader:"attribute vec3 c;varying vec3 W,n,k;void main(){k=c;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:at+"varying vec3 W,n,k;void main(){vec3 V=normalize(cameraPosition-W),m=normalize(n),Hv=normalize(sun+V);if(dot(m,V)<0.)m=-m;float NdV=max(dot(m,V),0.),gls2=step(k.r+k.g+k.b,.6),rim=pow(1.-NdV,mix(3.2,2.2,gls2)),diff=max(dot(m,sun),0.),coat=pow(max(dot(m,Hv),0.),96.)*.28,sp=pow(max(dot(reflect(-sun,m),V),0.),mix(28.,72.,gls2))*(.42+gls2*1.15);vec3 refCol=mix(haze,skyt,clamp(reflect(-V,m).y*.85+.35,0.,1.));vec3 l=amb*mix(.64,.96,m.y*.5+.5)+sc*diff*mix(.64,.36,gls2)+sc*(sp+coat*(1.-gls2));vec3 col=k*l+mix(haze,amb,.4)*rim*.18*(1.-gls2);col=mix(col,col*1.02+refCol*rim*.78+sc*sp*.28,gls2);gl_FragColor=vec4(col/(1.+max(col-vec3(1.),vec3(0.))*.35),veil(W));}"}),jt=.01533,re=28,he=(m,C)=>{let A=[];for(let N=0;N<m.length-1;N++)for(let U=0;U<C;U++){let E=U/C,Y=m[Math.max(0,N-1)],D=m[N],Q=m[N+1],rt=m[Math.min(m.length-1,N+2)];A.push(D.map((st,j)=>{let vt=Q[j]-D[j],_t=N?(Q[j]-Y[j])/2:vt,Lt=N<m.length-2?(rt[j]-D[j])/2:vt,Wt=vt===0?0:1;return D[j]+E*(Wt*_t)+E*E*(3*vt-Wt*(2*_t+Lt))+E*E*E*(Wt*(_t+Lt)-2*vt)}))}return A.push(m[m.length-1]),A},te=[[0,0],[.02,.32],[.07,.62],[.16,.88],[.3,1],[.48,.9],[.68,.6],[.86,.26],[1,0]];function Xe(m,C){let A=[],N=[],U=(lt,Ot,xt,Nt)=>{for(let ft of[lt,Ot,xt])A.push(...ft.map(wt=>wt*jt)),N.push(...Nt)},E=(lt,Ot,xt,Nt,ft)=>{U(lt,Ot,xt,ft),U(lt,xt,Nt,ft)},Y=m.paint,D=Y.wing||[1,1,1],Q=Y.body||[1,1,1],rt=m.span/2,st=[.1,.16,.21];for(let lt of[1,-1]){let Ot=[];for(let ft=0;ft<m.wing.length;ft++){Ot.push(m.wing[ft]);let wt=m.wing[ft+1];if(wt&&m.wing[ft][0]<Y.from&&wt[0]>Y.from){let Et=(Y.from-m.wing[ft][0])/(wt[0]-m.wing[ft][0]);Ot.push(m.wing[ft].map((Ht,Me)=>Ht+(wt[Me]-Ht)*Et))}}for(let ft=0;ft<Ot.length-1;ft++){let[wt,Et]=[Ot[ft],Ot[ft+1]],Ht=wt[0]>=Y.from-.001?C||Y.tip:D,Me=(ge,Ge,es)=>[lt*ge[0]*rt,ge[3]+es*ge[2]*.085,ge[1]+ge[2]*Ge];for(let ge=0;ge<te.length-1;ge++){let[Ge,es]=[te[ge],te[ge+1]];E(Me(wt,...Ge),Me(Et,...Ge),Me(Et,...es),Me(wt,...es),Ht)}E(Me(wt,0,0),Me(Et,0,0),Me(Et,1,0),Me(wt,1,0),Ht)}{let ft=Ot.at(-1),wt=C||Y.tip,Et=(Ht,Me)=>[lt*ft[0]*rt,ft[3]+Me*ft[2]*.085,ft[1]+ft[2]*Ht];for(let Ht=1;Ht<te.length-1;Ht++)U(Et(...te[0]),Et(...te[Ht]),Et(...te[Ht+1]),wt)}let xt=m.tail,Nt=Y.tail||[1,1,1];E([0,xt.y,xt.z],[lt*xt.s,xt.y+.02,xt.z+.12],[lt*xt.s,xt.y+.02,xt.z+.12+xt.t],[0,xt.y,xt.z+xt.c],Nt)}let j=m.fin;for(let lt=1;lt<j.length-1;lt++)U([0,j[0][1],j[0][0]],[0,j[lt][1],j[lt][0]],[0,j[lt+1][1],j[lt+1][0]],Y.rudder||Q);let vt=(lt,Ot,xt,Nt)=>Array.from({length:re},(ft,wt)=>{let Et=wt/re*o,Ht=Math.cos(Et);return[Math.sin(Et)*Ot,(xt+Nt)/2+Ht*(xt-Nt)/2,lt]}),_t=he(m.body,6);for(let lt=0;lt<_t.length-1;lt++){let Ot=vt(..._t[lt]),xt=vt(..._t[lt+1]),Nt=Y.nose&&_t[lt+1][0]<Y.noseTo+.2?Y.nose:Q;for(let ft=0;ft<re;ft++)E(Ot[ft],xt[ft],xt[(ft+1)%re],Ot[(ft+1)%re],Nt)}for(let[lt,Ot,xt,Nt,ft]of m.can)for(let wt=0;wt<14;wt++){let Et=ge=>{let Ge=Math.sin(Math.PI*Math.min(.97,Math.max(.03,ge)))**.6;return Array.from({length:15},(es,ln)=>{let Kl=(ln/14-.5)*Math.PI;return[Math.sin(Kl)*xt*Ge,ft+Math.cos(Kl)*(Nt-ft)*Ge,lt+(Ot-lt)*ge]})},Ht=Et(wt/14),Me=Et((wt+1)/14);for(let ge=0;ge<14;ge++)E(Ht[ge],Me[ge],Me[ge+1],Ht[ge+1],st)}let Lt=new we;Lt.setAttribute("position",new fe(A,3)),Lt.setAttribute("c",new fe(N,3)),Lt.computeVertexNormals();let Wt=new ve(Lt,Qt);Wt.renderOrder=5,Wt.frustumCulled=!1;let St=m.wing.at(-1);return Wt.userData.tip=[rt*jt,St[3]*jt,(St[1]+St[2]*.6)*jt],Wt}let De={},Be=null,An=VIEW.glider,Oe=()=>{let m=VIEW.glider;De[m]&&De[m].userData.tc!==VIEW.tips&&(It.remove(De[m]),De[m].geometry.dispose(),De[m]=null),De[m]||(De[m]=Xe(GLIDERS[m],hexRGB(tipOf(m))),De[m].userData.tc=VIEW.tips,It.add(De[m]));for(let C in De)De[C]&&(De[C].visible=C===m);Be=De[m]},ae=new dn;S.add(ae);let xr=(()=>{let m=[],C=[],A=(rt,st,j,vt)=>{for(let _t of[rt,st,j])m.push(..._t),C.push(...vt)},N=(rt,st,j,vt,_t)=>{A(rt,st,j,_t),A(rt,j,vt,_t)},U=[.96,.95,.92],E=[.26,.22,.19],Y=[1,.99,.96],D=[.78,.28,.2];N([-.004,.001,-.011],[.004,.001,-.011],[.003,.001,.008],[-.003,.001,.008],E),A([0,.001,.015],[.003,.001,.008],[-.003,.001,.008],E),N([-.004,.001,-.011],[-.0035,.003,-.011],[.0035,.003,-.011],[.004,.001,-.011],U),N([-.004,.001,-.011],[-.003,.001,.008],[-.003,.003,.008],[-.0035,.003,-.011],U),N([.004,.001,-.011],[.0035,.003,-.011],[.003,.003,.008],[.003,.001,.008],U),A([0,.003,.015],[0,.001,.015],[.003,.001,.008],U),A([0,.003,.015],[-.003,.001,.008],[0,.001,.015],U),A([0,.003,.015],[.003,.001,.008],[.003,.003,.008],U),A([0,.003,.015],[-.003,.003,.008],[-.003,.001,.008],U),N([-.002,.003,-.004],[.002,.003,-.004],[.0018,.0048,.002],[-.0018,.0048,.002],D),N([-5e-4,.004,.0012],[5e-4,.004,.0012],[4e-4,.029,.0012],[-4e-4,.029,.0012],E),N([0,.006,.001],[0,.0068,.001],[.0012,.0068,-.0095],[.0012,.006,-.0095],E),N([0,.0068,.001],[.0018,.013,-.003],[.0012,.006,-.0095],[.0014,.017,-.002],Y),A([0,.0068,.001],[0,.0285,.001],[.0014,.017,-.002],Y),A([.0014,.017,-.002],[0,.0285,.001],[.0012,.006,-.0095],Y),A([0,.0052,.0028],[0,.023,.0018],[.0012,.011,.0085],Y),A([.0012,.011,.0085],[0,.023,.0018],[6e-4,.005,.0138],Y);let Q=new we;return Q.setAttribute("position",new fe(m,3)),Q.setAttribute("c",new fe(C,3)),Q.computeVertexNormals(),Q})(),He=new Te({uniforms:R,side:qe,vertexShader:"attribute vec3 c;varying vec3 k,n,W;void main(){k=c;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:at+"varying vec3 k,n,W;void main(){vec3 m=normalize(n),V=normalize(cameraPosition-W);if(dot(m,V)<0.)m=-m;vec3 l=amb*(.78+.22*m.y)+sc*max(dot(m,sun),0.)*.65;gl_FragColor=vec4(min(k*l,vec3(1.05)),1.);}"}),ni=new Te({transparent:!0,depthWrite:!1,side:qe,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){float edge=smoothstep(0.,.18,u.x)*smoothstep(1.,.82,u.x);float side=smoothstep(.15,.48,abs(u.x-.5)*2.);float fade=(1.-u.y)*(1.-u.y)*smoothstep(0.,.15,u.y);gl_FragColor=vec4(1.,1.,1.,fade*(.24+.32*side)*edge);}"}),Jr=(()=>{let m=new we;return m.setAttribute("position",new fe([0,.0015,-.009,-.009,.0015,-.062,0,.0015,-.058,0,.0015,-.009,0,.0015,-.058,.009,.0015,-.062],3)),m.setAttribute("uv",new fe([.5,0,0,1,.5,1,.5,0,.5,1,1,1],2)),m})(),Nn=[],ws=()=>{for(let C of Nn)ae.remove(C.m);if(Nn.length=0,!Ne||!wetAt)return;let m=[];for(let C=0;C<140&&m.length<5;C++){let A=C*2.39996+.2,N=.24+.62*(C*.618%1),U=Math.cos(A)*N,E=Math.sin(A)*N;if(wetAt(U,E)!==!0)continue;let Y=!0;for(let D=0;D<6;D++)if(wetAt(U+Math.cos(D*1.05)*.035,E+Math.sin(D*1.05)*.035)!==!0){Y=!1;break}!Y||m.some(D=>Math.hypot(D[0]-U,D[1]-E)<.22)||m.push([U,E])}for(let C=0;C<m.length;C++){let A=new dn,N=new ve(xr,He),U=new ve(Jr,ni);A.add(N),A.add(U),ae.add(A);let[E,Y]=m[C];Nn.push({m:A,cx:E,cz:Y,r:.035+.025*(C%3),sp:.045+.02*(C%2),ph:C*1.9,dir:C%2?1:-1,sz:.65+.28*(C%3)})}},Ye=new dn;S.add(Ye);let ii=(()=>{let m=[],C=[],A=(j,vt,_t,Lt)=>{for(let Wt of[j,vt,_t])m.push(...Wt),C.push(...Lt)},N=(j,vt,_t,Lt,Wt)=>{A(j,vt,_t,Wt),A(j,_t,Lt,Wt)},U=[.1,.16,.21],E=[.24,.3,.34],Y=[[.042,0,.001,.001],[-.036,.002,.008,.006]],D=[[.04,0,.002,.002],[.034,.001,.007,.005],[.022,.003,.012,.009],[.006,.004,.014,.011],[-.012,.003,.011,.009],[-.028,.001,.006,.005],[-.04,0,.0025,.0025]],Q=12,rt=([j,vt,_t,Lt])=>Array.from({length:Q},(Wt,St)=>{let lt=St/Q*o;return[Math.cos(lt)*_t,vt+Math.sin(lt)*Lt,j]});for(let j=0;j<D.length-1;j++){let vt=rt(D[j]),_t=rt(D[j+1]);for(let Lt=0;Lt<Q;Lt++){let Wt=Math.sin(Lt/Q*o)<0?E:U;N(vt[Lt],_t[Lt],_t[(Lt+1)%Q],vt[(Lt+1)%Q],Wt)}}for(let j of[-1,1])N([j*.01,-.001,.014],[j*.011,-.001,.004],[j*.034,-.005,-.006],[j*.028,-.003,.002],U);A([0,.011,-.004],[0,.02,-.012],[0,.008,-.018],U),A([0,0,-.038],[-.025,.002,-.054],[-.004,0,-.048],U),A([0,0,-.038],[-.004,0,-.048],[0,.001,-.044],U),A([0,0,-.038],[0,.001,-.044],[.004,0,-.048],U),A([0,0,-.038],[.004,0,-.048],[.025,.002,-.054],U);let st=new we;return st.setAttribute("position",new fe(m,3)),st.setAttribute("c",new fe(C,3)),st.computeVertexNormals(),st})(),vr=new Te({uniforms:R,side:qe,transparent:!0,vertexShader:"attribute vec3 c;varying vec3 k,n,W;void main(){k=c;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:at+"varying vec3 k,n,W;void main(){vec3 m=normalize(n),V=normalize(cameraPosition-W);if(dot(m,V)<0.)m=-m;float dl=max(dot(m,sun),0.),sp=pow(max(dot(reflect(-sun,m),V),0.),36.)*.75;vec3 l=k*(amb*.85+sc*dl*.55)+sc*sp*vec3(.92,.96,1.);gl_FragColor=vec4(min(l,vec3(1.05)),.96);}"}),cn=document.createElement("canvas");cn.width=cn.height=32;let Xi=cn.getContext("2d"),Ts=Xi.createRadialGradient(16,16,0,16,16,16);Ts.addColorStop(0,"rgba(242,249,255,0.95)"),Ts.addColorStop(.5,"rgba(220,238,250,0.45)"),Ts.addColorStop(1,"rgba(220,238,250,0)"),Xi.fillStyle=Ts,Xi.fillRect(0,0,32,32);let Kr=new dr({map:new Mi(cn),transparent:!0,opacity:0,depthWrite:!1}),qi=[],bl=()=>{for(let m of qi)Ye.remove(m.m);if(qi.length=0,!(!Ne||!wetAt))for(let m=0;m<160&&qi.length<2;m++){let C=m*2.39996+1.1,A=.36+.46*(m*.618%1),N=Math.cos(C)*A,U=Math.sin(C)*A;if(wetAt(N,U)!==!0)continue;let E=!0;for(let rt=0;rt<6;rt++)if(wetAt(N+Math.cos(rt*1.05)*.075,U+Math.sin(rt*1.05)*.075)!==!0){E=!1;break}if(!E||qi.some(rt=>Math.hypot(rt.x-N,rt.z-U)<.32))continue;let Y=new dn,D=new ve(ii,vr),Q=new Hr(Kr.clone());Q.scale.set(.048,.085,1),Q.position.set(0,.028,.026),Y.add(D,Q),Ye.add(Y),qi.push({m:Y,sp:Q,x:N,z:U,ang:m*2.1+.4,t:m*7.5+2,cyc:16+m*5,rip:!1})}},Qu=(m,C)=>{let A=Ne&&Bn&&state==="ok"&&Bt.wk>.05&&n<=12e3&&qi.length>0;if(Ye.visible=A,!A)return;let N=Math.max(.75,Math.min(1.65,Ze*1.25));for(let U of qi){U.t=(U.t+m)%U.cyc;let E=U.t/4.6;if(E<1){let Y=Math.sin(E*Math.PI);U.m.visible=!0;let D=h(U.x,U.z)*C;U.m.position.set(U.x,D-.012+Y*.02,U.z),U.m.rotation.set(-Math.cos(E*Math.PI)*.48,U.ang,0,"YXZ"),U.m.scale.setScalar(N);let Q=E>.22&&E<.72?Math.sin((E-.22)/.5*Math.PI):0;U.sp.material.opacity=Q*.72,U.sp.position.y=.022+Q*.042,E>.18&&!U.rip&&(U.rip=!0,Yo(U.x,U.z,.95))}else U.m.visible=!1,U.rip=!1}},si=new dn;S.add(si);let yo=(m,C)=>new Te({uniforms:{sun:R.sun,amb:R.amb,sc:R.sc,bc:{value:new be(m)},map:{value:C||null},hasM:{value:C?1:0}},side:C?qe:ti,vertexShader:"varying vec3 vN,vV;varying vec2 vU;void main(){vU=uv;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"uniform vec3 sun,amb,sc,bc;uniform sampler2D map;uniform float hasM;varying vec3 vN,vV;varying vec2 vU;void main(){vec3 n=normalize(vN);if(dot(n,vV)<0.)n=-n;vec3 base=hasM>.5?texture2D(map,vU).rgb:bc;float d=max(dot(n,sun),0.);vec3 l=amb*(.68+.28*n.y)+sc*d*.62;gl_FragColor=vec4(min(base*l,vec3(1.08)),1.);}"}),Mo=yo(8161426),$u=yo(5661292),bo=new ve(new uo(.0075,16),new Hi({color:1779762,transparent:!0,opacity:.26,depthWrite:!1}));bo.rotation.x=-Math.PI/2,bo.position.y=6e-4,si.add(bo);let Sl=new ve(new _s(8e-4,.0013,.044,8),$u);Sl.position.y=.022,si.add(Sl);let wl=new ve(new po(.0014,8,8),Mo);wl.position.y=.044,si.add(wl);let Yi=new dn;Yi.position.y=.041,si.add(Yi);let So=new ve(new _s(45e-5,45e-5,.007,6),Mo);So.rotation.x=Math.PI/2,So.position.z=.0035,Yi.add(So);let Tl=new ve(new mo(.0046,45e-5,6,16),Mo);Tl.position.z=.0068,Yi.add(Tl);let Qr=document.createElement("canvas");Qr.width=32,Qr.height=64;let $r=Qr.getContext("2d");["#d84a1e","#f4f1ea","#d84a1e","#f4f1ea","#d84a1e"].forEach((m,C)=>{let A=C*12.8;$r.fillStyle=m,$r.fillRect(0,A,32,13),$r.fillStyle="rgba(20,30,40,.16)",$r.fillRect(0,A+12.2,32,.8)});let _r=new _s(.0047,.0019,.031,14,7,!0);_r.rotateX(-Math.PI/2),_r.translate(0,0,.0223);let wo=new Float32Array(_r.attributes.position.array),ju=new ve(_r,yo(16777215,new Mi(Qr)));Yi.add(ju);let td=(m,C)=>{let A=_r.attributes.position,N=.0011+.0014*Math.min(1,C/8),U=4.2+C*.55;for(let E=0;E<A.count;E++){let Y=wo[E*3+2],D=Math.max(0,(Y-.0068)/.031),Q=-D*D*.0032*Math.exp(-C/7);A.setY(E,wo[E*3+1]+Q+Math.sin(m*U-D*4.6)*N*D),A.setX(E,wo[E*3]+Math.cos(m*U*.7-D*3.8)*N*.35*D)}A.needsUpdate=!0},El=4,Al=new Float32Array(El*18),To=new we;To.setAttribute("position",new Ae(Al,3));let yr=new ve(To,new Hi({color:16448767,side:qe}));yr.frustumCulled=!1,yr.renderOrder=2,p.add(yr);let xn=null,Es=null,As=null,ed=m=>{if(!VIEW.sound||document.hidden){Es&&xn&&Es.gain.setTargetAtTime(0,xn.currentTime,.2);return}if(!xn)try{xn=new(window.AudioContext||window.webkitAudioContext);let A=xn.createBuffer(1,xn.sampleRate*2,xn.sampleRate),N=A.getChannelData(0),U=0;for(let Y=0;Y<N.length;Y++)U=(U+.04*(Math.random()*2-1))/1.04,N[Y]=U*3.2;let E=xn.createBufferSource();E.buffer=A,E.loop=!0,As=xn.createBiquadFilter(),As.type="bandpass",As.frequency.value=380,As.Q.value=.8,Es=xn.createGain(),Es.gain.value=0,E.connect(As).connect(Es).connect(xn.destination),E.start()}catch{return}xn.state==="suspended"&&xn.resume();let C=Math.min(.16,.025+m*.012);Es.gain.setTargetAtTime(C,xn.currentTime,.35),As.frequency.setTargetAtTime(260+m*28,xn.currentTime,.35)},nd=(m,C)=>{if(!Nn.length){ae.visible=!1;return}if(ae.visible=Ne&&Bn&&state==="ok"&&Bt.wk>.05,!ae.visible)return;let A=Math.max(.85,Math.min(1.85,Ze*1.48));for(let N of Nn){let U=m*N.sp*N.dir+N.ph,E=N.cx+Math.cos(U)*N.r,Y=N.cz+Math.sin(U)*N.r,D=-Math.sin(U)*N.dir,Q=Math.cos(U)*N.dir,rt=h(E,Y)*C+.001*C;N.m.position.set(E,rt+.001*Math.sin(m*1.1+N.ph),Y),N.m.rotation.set(Math.sin(m*.9+N.ph)*.05,Math.atan2(D,Q),Math.cos(m*.7+N.ph)*.07,"YXZ"),N.m.scale.setScalar(N.sz*A)}},Ti=new dn;p.add(Ti);let id=(()=>{let m=[],C=[],A=[],N=(xt,Nt,ft,wt,Et=[0,0],Ht=[0,0],Me=[0,0])=>{for(let[ge,Ge]of[[xt,Et],[Nt,Ht],[ft,Me]])m.push(...ge),C.push(...wt),A.push(...Ge)},U=(xt,Nt,ft,wt,Et,Ht=0,Me=0,ge=1,Ge=1)=>{N(xt,Nt,ft,Et,[Ht,Me],[ge,Me],[ge,Ge]),N(xt,ft,wt,Et,[Ht,Me],[ge,Ge],[Ht,Ge])},E=[[.98,.95,.89],[.85,.36,.2],[.98,.95,.89],[.3,.45,.58]],Y=28,D=[[.011,.002],[.015,.01],[.022,.022],[.03,.036],[.037,.05],[.041,.064],[.042,.076],[.04,.086],[.035,.095],[.027,.102],[.016,.107],[.006,.109],[0,.11]],Q=(xt,Nt)=>{let[ft,wt]=D[Math.min(D.length-1,xt)],Et=Nt/Y*o,Ht=1+.028*Math.abs(Math.sin(Nt/Y*Math.PI*14));return[Math.cos(Et)*ft*Ht,wt-.022,Math.sin(Et)*ft*Ht]};for(let xt=0;xt<D.length-1;xt++)for(let Nt=0;Nt<Y;Nt++){let ft=E[Math.floor(Nt/2)%4];U(Q(xt,Nt),Q(xt,Nt+1),Q(xt+1,Nt+1),Q(xt+1,Nt),ft,Nt/Y,xt/(D.length-1),(Nt+1)/Y,(xt+1)/(D.length-1))}let rt=[.22,.2,.19];for(let xt=0;xt<Y;xt++){let Nt=xt/Y*o,ft=(xt+1)/Y*o;U([Math.cos(Nt)*.011,-.02,Math.sin(Nt)*.011],[Math.cos(ft)*.011,-.02,Math.sin(ft)*.011],[Math.cos(ft)*.012,-.014,Math.sin(ft)*.012],[Math.cos(Nt)*.012,-.014,Math.sin(Nt)*.012],rt)}let st=.0085,j=.0085,vt=-.048,_t=-.034,Lt=[.48,.33,.19],Wt=[.3,.2,.11];U([-st,vt,-j],[st,vt,-j],[st,_t,-j],[-st,_t,-j],Lt),U([st,vt,-j],[st,vt,j],[st,_t,j],[st,_t,-j],Lt),U([st,vt,j],[-st,vt,j],[-st,_t,j],[st,_t,j],Lt),U([-st,vt,j],[-st,vt,-j],[-st,_t,-j],[-st,_t,j],Lt),U([-st,vt,-j],[-st,vt,j],[st,vt,j],[st,vt,-j],Wt),U([-st-.001,_t-.002,-j-.001],[st+.001,_t-.002,-j-.001],[st+.001,_t+.001,-j-.001],[-st-.001,_t+.001,-j-.001],Wt),U([st+.001,_t-.002,-j-.001],[st+.001,_t-.002,j+.001],[st+.001,_t+.001,j+.001],[st+.001,_t+.001,-j-.001],Wt),U([st+.001,_t-.002,j+.001],[-st-.001,_t-.002,j+.001],[-st-.001,_t+.001,j+.001],[st+.001,_t+.001,j+.001],Wt),U([-st-.001,_t-.002,j+.001],[-st-.001,_t-.002,-j-.001],[-st-.001,_t+.001,-j-.001],[-st-.001,_t+.001,j+.001],Wt);let St=[.22,.21,.2];for(let[xt,Nt]of[[-1,-1],[1,-1],[1,1],[-1,1]])U([xt*st,_t,Nt*j],[xt*st+7e-4,_t,Nt*j],[xt*.0105,-.02,Nt*.0105+7e-4],[xt*.0105,-.02,Nt*.0105],St);let lt=new we;lt.setAttribute("position",new fe(m,3)),lt.setAttribute("c",new fe(C,3)),lt.setAttribute("uv",new fe(A,2)),lt.computeVertexNormals();let Ot=new ve(lt,new Te({uniforms:R,side:qe,transparent:!0,vertexShader:"attribute vec3 c;varying vec3 k,n,W;varying vec2 u9;void main(){k=c;u9=uv;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:at+"varying vec3 k,n,W;varying vec2 u9;void main(){vec3 m=normalize(n),V=normalize(cameraPosition-W);if(dot(m,V)<0.)m=-m;float dl=max(dot(m,sun),0.),bk=pow(max(dot(-V,sun),0.),2.5)*(1.-abs(dot(m,V)))*.35;float seam=1.-.08*smoothstep(.92,1.,abs(sin(u9.y*3.14159*6.)));vec3 l=amb*(.78+.22*m.y)+sc*(dl*.62+bk)+haze*.12*pow(1.-max(dot(m,V),0.),2.5);gl_FragColor=vec4(min(k*l*seam,vec3(1.06)),veil(W));}"}));return Ot.renderOrder=4.8,Ot.frustumCulled=!1,Ot})();Ti.add(id);let jr=document.createElement("canvas");jr.width=jr.height=64;let Eo=jr.getContext("2d"),ta=Eo.createRadialGradient(32,32,0,32,32,32);ta.addColorStop(0,"rgba(255,214,140,1)"),ta.addColorStop(.4,"rgba(255,148,68,.55)"),ta.addColorStop(1,"rgba(255,120,40,0)"),Eo.fillStyle=ta,Eo.fillRect(0,0,64,64);let Cl=new dr({map:new Mi(jr),transparent:!0,opacity:0,depthWrite:!1,blending:ar}),Ao=new Hr(Cl);Ao.position.set(0,.018,0),Ao.scale.set(.056,.056,1),Ti.add(Ao);let Cs=0,sd=(m,C,A)=>{let N=Ne&&Bn&&state==="ok"&&VIEW.balloon&&Bt.bal>.5;if(Cs+=((N?1:0)-Cs)*(ze?1:1-Math.exp(-m*1.8)),Ti.visible=Cs>.02,!Ti.visible)return;let U=C*.022+1.2,E=.76+.04*Math.sin(C*.04),Y=Math.cos(U)*E,D=Math.sin(U)*E,Q=Ut.cov>.12?Math.max(.26,R.base.value-.08):.46,rt=Math.max(h(Y,D)+.16,Math.min(Q,.28+.05*Math.sin(C*.12+.5)));Ti.position.set(Y,rt*A,D),Ti.rotation.set(Math.sin(C*.25)*.025,C*.035,Math.cos(C*.21)*.025),Ti.scale.setScalar(1.22*Ze*Cs);let st=.5+.5*Math.sin(C*1.1)**6;Cl.opacity=(Ut.tw*.45+Ut.night*.65)*(.35+.65*st)*Cs};Oe(),p.add(It);let ri=90,Rl=(m,C,A,N,U,E)=>{let Y=new dn,D=new Float32Array(ri*12),Q=new Float32Array(ri*16),rt=[];for(let vt=0;vt<2;vt++)for(let _t=0;_t<ri-1;_t++){let Lt=(vt*ri+_t)*2;rt.push(Lt,Lt+1,Lt+2,Lt+1,Lt+3,Lt+2)}let st=Ke(D,Q,rt),j=new ve(st,Pl);return j.frustumCulled=!1,j.renderOrder=4.5,Y.visible=j.visible=!1,p.add(Y,j),{g:Y,mesh:null,tp:D,tc:Q,tg:st,tr:j,hist:[],hacc:0,ph:m,rm:C,vm:A,lo:N,hi:U,sm:E,F:{r:0,v:0,p:0,x:Math.cos(m)*.22,y:.22+N,z:Math.sin(m)*.22,a:m+1.5,b:0,vy:0,up:!0,c:[Math.cos(m)*.16,Math.sin(m)*.16],top:.48+U,s:0}}},Pl=new Te({uniforms:R,transparent:!0,depthWrite:!1,side:qe,vertexShader:Ie,fragmentShader:at+"varying vec4 k;varying vec3 W;void main(){gl_FragColor=vec4(k.rgb,k.a*veil(W));}"}),Rs=[Rl(2.1,1.18,.93,.04,.045,.9),Rl(4.2,.86,1.06,-.035,-.055,.83)],Il=()=>{for(let m of Rs)m.mesh&&m.mesh.geometry!==Be.geometry&&(m.g.remove(m.mesh),m.mesh=null),!m.mesh&&Be&&(m.mesh=new ve(Be.geometry,Qt),m.mesh.renderOrder=5,m.mesh.frustumCulled=!1,m.g.add(m.mesh))},Ei=36,Zi=new Float32Array(Ei*3),ea=new Float32Array(Ei),Co=new Float32Array(Ei),Ps=Array.from({length:Ei},()=>[0,0,0]),Mr=new Float32Array(Ei),na=new Float32Array(Ei);Mr.fill(99),na.fill(1);let rd=0,Ro=0,Ji=new we;Ji.setAttribute("position",new Ae(Zi,3)),Ji.setAttribute("al",new Ae(ea,1)),Ji.setAttribute("sz",new Ae(Co,1));let ad=new Te({uniforms:{px:w},transparent:!0,depthWrite:!1,vertexShader:"attribute float al,sz;uniform float px;varying float vA;void main(){vA=al;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=max(0.,sz*px/max(-mv.z,.2));gl_Position=projectionMatrix*mv;}",fragmentShader:"varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,d);a=a*a*vA;if(a<.005)discard;gl_FragColor=vec4(.98,.99,1.,a);}"}),ia=new vs(Ji,ad);ia.frustumCulled=!1,ia.renderOrder=4.6,p.add(ia);let Po=(m,C,A,N,U)=>{let E=rd++%Ei;Zi[E*3]=m.x,Zi[E*3+1]=m.y,Zi[E*3+2]=m.z,Ps[E][0]=C+(Math.random()-.5)*.012,Ps[E][1]=A+.006+Math.random()*.008,Ps[E][2]=N+(Math.random()-.5)*.012,Mr[E]=0,na[E]=1.2+Math.random()*.8,Co[E]=U,ea[E]=0};Il(),window.view3=()=>{let m=An;if(An=VIEW.glider,m!==An){sn=[];for(let C of Rs)C.hist=[]}Oe(),Il(),ko=VIEW.spin,bn=!0},ce.visible=!VIEW.island,ee.visible=!!VIEW.island,le.visible=!!VIEW.island,Se&&(Se.visible=!!VIEW.island);let Ll=7,Nl=new Float32Array(Ll*18),Io=new we;Io.setAttribute("position",new Ae(Nl,3));let br=new ve(Io,new Hi({color:8016436,side:qe}));br.frustumCulled=!1,br.renderOrder=2,p.add(br);function od(m,C){if(br.visible=Ne&&Bn&&state==="ok"&&Bt.night<.3&&(H.length>8||V.length>0)&&Bt.rain<.1,!!br.visible){if(!Rt){Rt=[];for(let A=0;A<3;A++)Rt.push(V.length?V[A%V.length]:H[(A*.31+.2)*H.length|0])}for(let A=0;A<Ll;A++){let N=Rt[A%3],U=(.028+.01*(A%4))*Ze,E=m*(.55+.07*(A%5))*(A%2?1:-1)+A*2.4,Y=A%2?1:-1,D=N[0]+Math.cos(E)*U,Q=N[1]+Math.sin(E)*U,rt=(h(N[0],N[1])+.085+.03*(A%3)+.014*Math.sin(m*.3+A))*C,st=.0105*Ze*(Cn?.45:1),j=-Math.sin(E)*Y,vt=Math.cos(E)*Y,_t=-vt,Lt=j,Wt=.25+.35*Math.max(0,Math.sin(m*.7+A*1.7))*Math.sin(m*9+A);for(let St=0;St<2;St++){let lt=St?1:-1;Nl.set([D+j*st*.32,rt,Q+vt*st*.32,D-j*st*.4,rt,Q-vt*st*.4,D+_t*lt*st-j*st*.12,rt+st*Wt,Q+Lt*lt*st-vt*st*.12],A*18+St*9)}}Io.attributes.position.needsUpdate=!0}}let ai=150,Ki=new Float32Array(ai*12),Jn=new Float32Array(ai*16),Ul=[];for(let m=0;m<2;m++)for(let C=0;C<ai-1;C++){let A=(m*ai+C)*2;Ul.push(A,A+1,A+2,A+1,A+3,A+2)}let Lo=Ke(Ki,Jn,Ul),Sr=new ve(Lo,Pl);Sr.frustumCulled=!1,Sr.renderOrder=4.5,p.add(Sr);let sn=[],No=0,Cn=!1,Le={st:0,s:0,sp:1,v:0,t:0,ca:0,done:!1,k:0},K={r:0,v:0,p:0,x:.25,y:.16,z:.15,a:0,b:0,vy:0,up:!0,c:[.12,-.05],top:.5,s:0},Uo=TIER>1?320:140,sa=new we,Do=new Float32Array(Uo*6);sa.setAttribute("position",new Ae(Do,3));let Qi=new ho(sa,new Wr({color:15003381,transparent:!0,opacity:.42}));Qi.frustumCulled=!1,Qi.renderOrder=2,p.add(Qi);let Fo=()=>{let m=Math.random()*6.28,C=Math.sqrt(Math.random())*.96;return[Math.cos(m)*C,Math.sin(m)*C]},cd=Array.from({length:Uo},()=>{let[m,C]=Fo();return[m,Math.random(),C]}),Oo=!0,Bt={cov:0,hi:0,bm:300,wx:0,wz:0,rain:0,snow:0,fly:0,sun:0,night:0,bow:0,tw:0,lk:0,wk:0,up:1,st:0,s:new B(.4,.6,.4),sc:[1.4,1.3,1.1],am:[.7,.76,.84],hz:[.8,.88,.92],top:[.45,.7,.88],bot:[.94,.95,.92]},Ut={cov:0,hi:0,bm:300,wx:0,wz:0,snow:0,night:0,bow:0,tw:0,lk:0,wk:0,up:1,st:0},zo=!0,$i=.24,Ex=0,oi=-.17,Kn=-1.98,On=.44,bn=!0,Bo=!0,zn=0,Ne=!1,Dl=1,Ze=1,Fl=1,Qe={lift:1,clouds:1,wind:1,dust:1,on:0},ze=matchMedia("(prefers-reduced-motion:reduce)").matches,ko=VIEW.spin,Qn=[0,1].map(m=>{let C=document.createElement("canvas");C.width=C.height=TIER>1?2048:1024;let A=C.getContext("2d");A.scale(C.width/1024,C.width/1024),A.fillStyle="#8d9a96",A.fillRect(0,0,1024,1024);let N=new Mi(C);N.anisotropy=16;let U=m?new Uint16Array(256*256):v,E=m?new Gr(U,256,256,qr,_i):P;return E.minFilter=E.magFilter=on,{c:C,x:A,t:N,a:U,h:E}}),Ai=0;R.sat.value=Qn[0].t,R.satp.value=Qn[1].t,R.hp.value=Qn[1].h;let Ol=()=>{if(H=[],!Ne)return;let m=2*n/255;for(let C=8;C<248;C+=3)for(let A=8;A<248;A+=3){let N=A/127.5-1,U=C/127.5-1;if(N*N+U*U>.85)continue;let E=C*256+A;t[E]<=1||(Bt.wx*(t[E+2]-t[E-2])+Bt.wz*(t[E+2*256]-t[E-2*256]))/(4*m)>1.6&&H.push([N,U])}},Vo=.016,Bn=!1,Ho=0,Go=0,ra=0,Wo=0,Sn=VIEW.island?1:0;window.land3=(m,C,A,N)=>{if(!m){Bn=!1,Bt.lk=Bt.wk=0,Bt.cov=Bt.hi=0,Bt.rain=0,Bt.bow=0,m==="gone"&&(Ne=!1,R.mx.value=1),bn=!0;return}if(N){if(Wo&&Ne&&!ze&&g){let E=Qn[Ai];Ai^=1;let Y=Qn[Ai];R.sat.value=Y.t,R.satp.value=E.t,R.ht.value=Y.h,R.hp.value=E.h,R.mx.value=0}else R.mx.value=1,zn=0;Ut.lk=Bt.lk=0,Ut.wk=Bt.wk=0,zo=!0,ws(),bl(),Bt.cov=0,sn=[],K.s=0,K.x=.25,K.z=.15,K.y=.14,K.up=!0,Yr.forEach(E=>E.l=1+Math.random()),q.forEach(E=>E.l=1+Math.random())}Ne=Bn=!0,Wo=1,f++,n=C,Ze=Math.max(.28,Math.min(1.32,Math.pow(6e3/C,.82))),R.csz.value=Dl=Math.pow(C/6e3,.45);{t.set(m),e=(m[127*256+127]+m[128*256+128])/2;let U=1e9,E=-1e9;for(let Q=0;Q<256;Q+=3)for(let rt=0;rt<256;rt+=3)if((rt-127)**2+(Q-127)**2<16e3){let st=m[Q*256+rt];U=Math.min(U,st),E=Math.max(E,st)}let Y=Math.max(1,Math.min(3*Math.max(1,Math.pow(C/6e3,.7)),.4*n/Math.max(1,E-U)));s=Y/n,R.vex.value=Y,window.VEX=Y<1.8?Math.round(Y*10)/10:Math.round(Y),oi=r(U)-.13,$i=Math.max(.24,r(E));let D=Qn[Ai];A(D.x),D.t.needsUpdate=!0}for(let U=0;U<256*256;U++)Qn[Ai].a[U]=Vu.toHalfFloat(r(t[U]));if(Qn[Ai].h.needsUpdate=!0,R.mx.value>=1&&(R.low.value=oi),Ol(),Bl(),Vl(),bn=!0,!ra){ra=1;let U=Qn[Ai];setTimeout(()=>{d.initTexture(U.t),d.initTexture(U.h),setTimeout(()=>{d.initTexture(wr),ra=2})})}};let zl=()=>{let m=[];for(let C=0;C<60&&m.length<4;C++){let A=C*2.39996+.45,N=.3+.32*(C*.618%1),U=Math.cos(A)*N,E=Math.sin(A)*N,Y=0;for(let rt=0;rt<9;rt++)wetAt(U+Math.cos(rt)*.05,E+Math.sin(rt*1.7)*.05)&&Y++;let D=wetAt(U,E)!==null,Q=Math.abs(h(U+.02,E)-h(U-.02,E))+Math.abs(h(U,E+.02)-h(U,E-.02));Y||!D&&Q<1e-5||m.some(rt=>Math.hypot(rt[0]-U,rt[1]-E)<.38)||m.push([U,E])}return m},Bl=()=>{Cn||(V=Bt.sun>350&&Bt.fly?zl():[])};window.scene3=(m,C,A)=>{let N=Math.floor((Date.parse(C)-Date.parse(C.slice(0,4)+"-01-01"))/864e5),U=-.4093*Math.cos(2*Math.PI*(N+10)/365),E=(m.h-raw.utc_offset_seconds/3600+place.lo/15-12)*Math.PI/12,Y=place.la*Math.PI/180,D=Math.sin(Y)*Math.sin(U)+Math.cos(Y)*Math.cos(U)*Math.cos(E),Q=-Math.cos(U)*Math.sin(E),rt=Math.cos(Y)*Math.sin(U)-Math.sin(Y)*Math.cos(U)*Math.cos(E);if(Bt.s.set(Q,Math.max(D,.025),-rt).normalize(),zo){zo=!1;let Et=Math.atan2(Q,-rt)-Math.PI+.62;Bo?Kn=Et:(li=Math.atan2(Math.sin(Et-Kn),Math.cos(Et-Kn)),$n=0)}Bt.cov=m.lc<4?0:m.lc/100,Bt.hi=(m.hi||0)/100,Bt.bm=m.base*.3048;let st=(m.dir+180)*Math.PI/180;Bt.wx=Math.sin(st)*m.wind*.514,Bt.wz=-Math.cos(st)*m.wind*.514,Bt.rain=m.rain,Bt.snow=m.snow&&m.rain>=.05?.85:m.snow?.22:0,Bt.fly=A?1:0,Bt.sun=m.sun,Fl=D,Bt.night=Math.max(0,Math.min(1,-D/.1)),Bt.tw=Math.max(0,Math.min(1,(D+.2)/.17))*(1-Math.max(0,Math.min(1,D/.08))),Bt.bow=m.rain>=.1&&m.lc<80&&m.sun>90&&D>.02&&D<.67?1:0,Bt.bal=!place.sea&&m.wind<=14&&m.gust<=22&&m.rain<.1&&D>-.05?1:0,Rt=null,V=m.sun>350&&A?zl():[];let j=Bt.cov,vt=(Et,Ht,Me)=>Et.map((ge,Ge)=>ge+(Ht[Ge]-ge)*Me),_t=Math.max(0,D),Lt=Math.max(0,1-_t/.54)**1.15,Wt=Math.max(0,1-Math.abs(D-.03)/.18)**1.1,St=Et=>Et.map(Ht=>Ht/255),lt=D<-.1,Ot=Math.max(0,Math.min(1,(D+.02)/.05)),xt=lt?vt([14,24,48],[24,30,42],j):vt(vt(vt([104,174,226],[118,162,212],Lt),[126,112,172],Wt),[164,180,192],j*.82),Nt=lt?vt([38,52,84],[44,52,66],j):vt(vt(vt([238,244,240],[255,218,178],Lt),[255,172,126],Wt),[226,229,228],j*.82);R.dusk.value=Wt;let ft=new Date(C+"T12:00Z").getUTCMonth();R.seaT.value.set(...ft>=8&&ft<=10?[1.04,.99,.92]:ft<=1||ft===11?[.95,.98,1.04]:ft>=2&&ft<=4?[.98,1.02,.98]:[1.02,1.01,.97]),Bt.top=St(xt),Bt.bot=St(Nt),Bt.hz=St(lt?[46,62,96]:vt(vt(Nt,xt,.42),[255,255,255],.25)),$("app").classList.toggle("night",lt),$("app").style.background=`rgb(${vt(Nt,xt,.3).map(Math.round)})`;let wt=document.querySelector('meta[name="theme-color"]');if(wt&&(wt.content=`rgb(${xt.map(Math.round)})`),Bt.sc=vt(vt([1.42,1.34,1.18],[1.85,1.26,.76],Lt),[1.85,.78,.42],Wt).map((Et,Ht)=>Et*(1-j*.32)*Ot+[.1,.12,.18][Ht]*(1-Ot)),Bt.am=vt(vt(vt([.62,.72,.86],[.72,.76,.88],Lt),[.8,.84,.88],j),[.27,.33,.5],Math.min(1,Bt.night*1+(1-Ot)*.35)),Bt.up=Ot,Bt.st=Math.max(0,Math.min(1,(-D-.07)/.13)),Bt.st>0){let Et=Date.parse(C+"T00:00Z")/864e5+(m.h-raw.utc_offset_seconds/3600)/24-10957.5,Ht=(280.46062+360.98564737*Et+place.lo)%360*Math.PI/180;oe(Y,Ht),ue(Et,Y,Ht)}Ol(),bn=!0};let Is=document.createElement("canvas");Is.width=Is.height=TIER?1024:512;let aa=Is.getContext("2d");aa.fillStyle="#000",aa.fillRect(0,0,Is.width,Is.height),TIER||aa.scale(.5,.5);let wr=new Mi(Is);wr.anisotropy=4,R.lit.value=wr;let oa=document.createElement("canvas");oa.width=oa.height=1024;let kl=oa.getContext("2d");kl.fillRect(0,0,1024,1024);let ca=new Mi(oa);ca.anisotropy=8,R.wet.value=ca,window.wet3=(m,C)=>{m(kl),ca.needsUpdate=!0,Bt.wk=C?1:0,Bl(),ws(),bl(),bn=!0},window.night3=(m,C)=>{m(aa),wr.needsUpdate=!0,Bt.lk=C?1:0,bn=!0};let Xo=m=>{let C=Math.sin(m),A=Math.cos(m),N=Sn*(Ml+.06),U=C+A*Math.min($i,.4),E=Math.max(C-A*oi,A*(N-oi));return[(U+E)/2,(U-E)/2/A]},rn,wn;function Vl(){if(!rn)return;u.fov=24;let m=$("app").getBoundingClientRect(),C=$("stage").getBoundingClientRect(),A=wn/2/Math.tan(u.fov*Math.PI/360),N=Math.max(105,Math.min(C.width*.445,C.height*.485/Xo(.44)[0]));if(u.userData.r=Math.max(2.6,Math.sqrt((A/N)**2+1)),u.userData.v=N/(C.height*.47),Cn){u.fov=innerWidth<innerHeight?68:52,u.clearViewOffset(),u.updateProjectionMatrix(),w.value=wn*u.fov/60;return}u.setViewOffset(rn,wn,-(C.left+C.width/2-m.left-rn/2),-(C.top+C.height*.5-m.top-wn/2),rn,wn),bn=!0}let qo="";function Ls(){let m=$("app").getBoundingClientRect(),C=Math.min(devicePixelRatio,c.d,Math.sqrt(8e6/Math.max(1,m.width*m.height)))*l;if(!m.width||!m.height)return;if(m.width!==rn||m.height!==wn){rn=m.width,wn=m.height,qo="",d.setPixelRatio(C),d.setSize(rn,wn,!1),J.dp.value=Math.max(1,C),J.wide.value=rn>860?1:0;let N=C>1.3?TIER>1?.55:.45:.8,U=C>1.3?.6:.9;de.setSize(Math.max(2,rn*C*U|0),Math.max(2,wn*C*U|0));for(let E of[Mt,Yt])E.userData.t.setSize(Math.max(2,rn*C*N|0),Math.max(2,wn*C*N|0));u.aspect=z.asp.value=rn/wn}w.value=wn*C/2/Math.tan(.2094),Vl();let A=u.view?[rn,wn,C,u.view.offsetX|0,u.view.offsetY|0].join():"";A!==qo&&(qo=A,Oo=!0,g&&(ua=performance.now()-16,fa(performance.now(),1)))}window.resize3=Ls,window.fly9=()=>[K.x,K.y,K.z,K.a,K.b],window.turn3=()=>[Kn,$n,On],window.rip3=(m,C)=>{Yo(m,C,1),bn=!0},window.bal3=()=>({vis:Cs,ok:Bt.bal,on:VIEW.balloon}),window.boats3=()=>Nn.length,window.refreshTex3=()=>{if(Qo){location.reload();return}let m=Qn[Ai];m.t.needsUpdate=!0,m.h.needsUpdate=!0,wr.needsUpdate=!0,ca.needsUpdate=!0,Kt="",bn=!0,resize3()},window.step3=()=>{ua=0,fa(performance.now(),1)};let Hl=new ResizeObserver(Ls);Hl.observe($("app")),Hl.observe($("stage"));let Rn=null,$n=0,Gl=1,ci=[],li=0,ji=$("drag"),Wl=m=>Math.min(1.15,Math.max(.2,m)),Xl=new go,ql=new Gn(new B(0,1,0),0),ts=new B,Ns=null,Ax=0,Yo=(m,C,A=1)=>{let N=R.rip.value,U=N.findIndex(E=>E.w<.01);if(U<0){U=0;for(let E=1;E<N.length;E++)N[E].z>N[U].z&&(U=E)}N[U].set(m,C,0,A)},ld=(m,C)=>{if(!Ne||!wetAt)return;let A=d.domElement.getBoundingClientRect(),N=(m-A.left)/A.width*2-1,U=-((C-A.top)/A.height)*2+1;Xl.setFromCamera({x:N,y:U},u),ql.constant=-h(0,0),Xl.ray.intersectPlane(ql,ts)&&Math.hypot(ts.x,ts.z)<.98&&wetAt(ts.x,ts.z)===!0&&(Yo(ts.x,ts.z,1),bn=!0)};ji.ondragstart=m=>m.preventDefault(),ji.onpointerdown=m=>{if(!(Rn||m.button)){m.preventDefault(),$n=li=0,Rn={id:m.pointerId,x:m.clientX,y:m.clientY},Ns={x:m.clientX,y:m.clientY,t:m.timeStamp},ci=[[m.timeStamp,m.clientX]];try{ji.setPointerCapture(m.pointerId)}catch{}}},ji.onpointermove=m=>{if(!Rn||m.pointerId!==Rn.id)return;Kn-=(m.clientX-Rn.x)*.006;let C=(m.clientY-Rn.y)*.004,A=On>1.15&&C>0||On<.2&&C<0;for(On=Math.min(1.25,Math.max(.12,On+C*(A?.25:1))),Rn.x=m.clientX,Rn.y=m.clientY,ci.push([m.timeStamp,m.clientX]);ci.length>2&&m.timeStamp-ci[0][0]>90;)ci.shift();bn=!0},ji.onpointerup=ji.onpointercancel=ji.onlostpointercapture=m=>{if(!Rn||m.pointerId!==Rn.id)return;Rn=null,m.type==="pointerup"&&Ns&&Math.hypot(m.clientX-Ns.x,m.clientY-Ns.y)<6&&m.timeStamp-Ns.t<380&&ld(m.clientX,m.clientY),Ns=null;let C=ci[0],A=ci[ci.length-1];$n=ze||m.type==="pointercancel"||ci.length<2||m.timeStamp-A[0]>60?0:Math.max(-2.4,Math.min(2.4,-(A[1]-C[1])*.006/Math.max(.016,(A[0]-C[0])/1e3))),Math.abs($n)>.15&&(Gl=Math.sign($n)),ze&&(On=Wl(On)),bn=!0};let la=new B,ha=new B,Tn=new B,Yl=(m,C,A,N,U=0,E=0)=>{la.set(C,A,N).project(u),$(m).style.transform=`translate(${(la.x+1)/2*rn+U}px,${(1-la.y)/2*wn+E}px)`},ua=0,Tr=0;function hd(m){let C=Math.hypot(Ut.wx,Ut.wz),A=Ut.wx/(C||1),N=Ut.wz/(C||1),U=.013+C*.0012;Yr.forEach((E,Y)=>{if(Y>=c.w)return;if(E.x+=Ut.wx*m*.026,E.z+=Ut.wz*m*.026,E.l+=m*.2,E.l>1||E.x*E.x+E.z*E.z>1){let Q=E.x===0;[E.x,E.z]=Fo(),E.l=ze||Q?Math.random():0}let D=Math.sin(E.l*Math.PI)*.75*Qe.wind*Qe.on*(1-.6*Ut.night);for(let Q=0;Q<_e;Q++){let rt=E.x-A*U*Q,st=E.z-N*U*Q,j=Math.sqrt(rt*rt+st*st),vt=Y*_e+Q,_t=vt*6,Lt=vt*8;if(j>=1){if(Ce[Lt+3]=Ce[Lt+7]=0,Q)for(let ge=0;ge<6;ge++)ye[_t+ge]=ye[_t-6+ge];continue}let Wt=h(rt,st),St=h(rt+A*.055,st+N*.055),lt=h(rt-A*.055,st-N*.055),Ot=(Wt*2+St+lt+h(rt-N*.05,st+A*.05)+h(rt+N*.05,st-A*.05))/6,xt=Math.max(Wt+.024,Ot)+E.a,Nt=.0022*(1-Q/_e*.65),ft=Math.max(0,Math.min(1,(C*(St-lt)/.11/R.vex.value-1.45)/1.2)),wt=Math.min(1,Q/4),Et=1-Q/_e,Ht=Math.max(0,Math.min(1,(1-j)*3.8)),Me=wt*wt*Et*D*Ht*Ht;ye[_t]=rt-N*Nt,ye[_t+1]=ye[_t+4]=xt,ye[_t+2]=st+A*Nt,ye[_t+3]=rt+N*Nt,ye[_t+5]=st-A*Nt,Ce[Lt]=Ce[Lt+4]=1,Ce[Lt+1]=Ce[Lt+5]=1-.38*ft,Ce[Lt+2]=Ce[Lt+6]=1-.72*ft,Ce[Lt+3]=Ce[Lt+7]=Me}}),gn.attributes.position.needsUpdate=gn.attributes.c.needsUpdate=!0}let ud=[1,.97,.88],dd=[1,.62,.2],fd=[1,.95,.84];function pd(m,C,A){let N=Ne?Qe.on*Math.min(1,zn*1.5):0,U=N*Qe.dust*(.25+.75*Ut.up),E=N*Qe.lift*Ut.up,Y=state==="ok";q.forEach((D,Q)=>{if(Q*.618%1>c.p){wi[Q*4+3]=0;return}let rt=0,st=ud,j=.007;D.l+=m*(Q<Fn?.13:Q<Fn+bs?.24:.2)*D.v;let vt=D.l>1;if(Q<Fn){if(vt){let Wt=D.l>=1&&D.x===0&&D.z===0;[D.x,D.z]=Fo(),D.y=h(D.x,D.z)+.03+Math.random()**1.5*.5,D.l=Wt?Math.random():0}D.x+=Ut.wx*m*.012+Math.sin(C*.6+D.p)*m*.012,D.z+=Ut.wz*m*.012+Math.cos(C*.5+D.p)*m*.012,D.y+=Math.sin(C*.4+D.p)*m*.01,rt=Math.sin(D.l*Math.PI)*(.45+.45*Math.sin(C*2.2*D.v+D.p))*da(1.05,.85,Math.hypot(D.x,D.z)),j=.01+.009*D.v}else if(Q<Fn+bs){if(vt){if(D.l=Math.random()*.15,D.o=null,H.length&&(!V.length||Q%2)){let Wt=H[Math.random()*H.length|0];D.o="h",D.x=Wt[0]+(Math.random()-.5)*.03,D.z=Wt[1]+(Math.random()-.5)*.03,D.y=h(D.x,D.z)+.005}else if(V.length){let Wt=V[Math.random()*V.length|0];D.o=Wt,D.y=0}}if(D.o==="h")D.x+=Ut.wx*m*.009,D.z+=Ut.wz*m*.009,D.y+=m*.085*D.v,rt=Math.sin(D.l*Math.PI)*.95;else if(D.o){let Wt=D.p+D.l*9,St=(.035+.05*D.l)*Ze;D.x=D.o[0]+Math.cos(Wt)*St+Ut.wx*D.l*.006,D.z=D.o[1]+Math.sin(Wt)*St+Ut.wz*D.l*.006,D.y=h(D.o[0],D.o[1])+D.l*Math.min(.6,Math.max(.25,R.base.value)),rt=Math.sin(D.l*Math.PI)*.8}st=dd,j=.0155}else{if(vt){let Wt=Math.random()*6.28,St=D.x===0&&D.z===0;D.x=Math.cos(Wt)*.998,D.z=Math.sin(Wt)*.998,D.y=h(D.x,D.z)-Math.random()*.05,D.l=St?Math.random():0}D.y-=m*.035*D.v,D.x*=1+m*.012,D.z*=1+m*.012,rt=Math.sin(D.l*Math.PI)*.75,st=fd,j=.009+.006*D.v}let _t=Q*3,Lt=Q*4;Wi[_t]=D.x,Wi[_t+1]=D.y*A,Wi[_t+2]=D.z,wi[Lt]=st[0],wi[Lt+1]=st[1],wi[Lt+2]=st[2],wi[Lt+3]=rt*(Q<Fn?U:E),Zr[Q]=Cn?j*.3:j}),ei.attributes.position.needsUpdate=ei.attributes.c.needsUpdate=ei.attributes.s.needsUpdate=!0}let da=(m,C,A)=>{let N=Math.max(0,Math.min(1,(A-m)/(C-m)));return N*N*(3-2*N)};function md(m,C,A,N,U){let E=m.F;if(E.s+=((N?1:0)-E.s)*(ze?1:1-Math.exp(-C*2.2)),m.g.visible=m.tr.visible=E.s>.03,!m.g.visible){m.hist=[];return}let Y=H.length>8||V.length,D=.135*Math.sqrt(Ze)*m.vm,Q=(.055+.055*Ze)*m.rm,rt=D/(Q*.85),st,j;if(E.up){let wt=E.x-E.c[0],Et=E.z-E.c[1],Ht=Math.hypot(wt,Et)||.001,Me=Math.max(-1,Math.min(1,(Ht-Q)/Q*1.3));st=Et/Ht-wt/Ht*Me,j=-wt/Ht-Et/Ht*Me,E.vy+=((Y?.05:.036)-E.vy)*(1-Math.exp(-C*1.5)),E.y>E.top&&(E.up=!1,E.c=Er())}else if(st=E.c[0]-E.x,j=E.c[1]-E.z,E.vy+=(-.02-E.vy)*(1-Math.exp(-C*1.5)),Math.hypot(st,j)<Q*1.4)if(E.y<.34+$i*.3+m.lo){E.up=!0;let wt=Ut.cov>.1?R.base.value+R.th.value*(.3+Math.random()*.45)+m.hi:.5+Math.random()*.2+m.hi;E.top=Math.min(.88,Math.max(h(E.x,E.z)+.24,wt))}else E.c=Er();let vt=Math.hypot(E.x,E.z);if(vt>.46){let wt=da(.46,.6,vt)*1.8,Et=Math.hypot(st,j)||1;st=st/Et-E.x/vt*wt,j=j/Et-E.z/vt*wt}for(let wt of U){if(wt===E)continue;let Et=E.x-wt.x,Ht=E.z-wt.z,Me=Math.hypot(Et,Ht);if(Me<.12&&Math.abs(E.y-wt.y)<.065){let ge=(.12-Me)/.12*1.4;st+=Et/(Me||.001)*ge,j+=Ht/(Me||.001)*ge}}let Lt=Math.atan2(-st,-j)-E.a;Lt=Math.atan2(Math.sin(Lt),Math.cos(Lt));let Wt=rt*Math.tanh(Lt*2.2/rt*.9);E.r+=(Wt-E.r)*(1-Math.exp(-C*3.2)),E.a+=E.r*C,E.b+=(Math.max(-.68,Math.min(.68,E.r/rt*.62))-E.b)*(1-Math.exp(-C*2.4)),E.x-=Math.sin(E.a)*D*C,E.z-=Math.cos(E.a)*D*C;let St=-Math.sin(E.a),lt=-Math.cos(E.a),Ot=h(E.x,E.z);for(let wt of[.05,.1,.16])Ot=Math.max(Ot,h(E.x+St*wt,E.z+lt*wt)-wt*.15);let xt=Ot+.095,Nt=E.vy+Math.max(0,xt-E.y)*2.6;E.v+=(Nt-E.v)*(1-Math.exp(-C*3)),E.y=Math.max(E.y+E.v*C,h(E.x,E.z)+.025),E.p+=(E.v*2.1-E.p)*(1-Math.exp(-C*2.4));let ft=1.35*m.sm*Ze*E.s;if(m.g.position.set(E.x,E.y*A,E.z),m.g.rotation.set(E.p,E.a,E.b,"YXZ"),m.g.scale.setScalar(ft),m.g.updateMatrixWorld(),E.s<.97)m.hist=[];else if(!ze){m.hacc+=C;let wt=Be.userData.tip,Et=[1,-1].map(Ht=>new B(Ht*wt[0],wt[1],wt[2]).applyMatrix4(m.g.matrixWorld));!m.hist.length||m.hacc>.036?(m.hacc=0,m.hist.unshift(Et),m.hist.length>ri&&m.hist.pop()):m.hist[0]=Et}for(let wt=0;wt<2;wt++)for(let Et=0;Et<ri;Et++){let Ht=wt*ri+Et,Me=m.hist[Math.min(Et,m.hist.length-1)],ge=m.hist[Math.min(Et+1,m.hist.length-1)];if(!Me){m.tc.fill(0);break}let Ge=Me[wt];ha.subVectors(Ge,ge[wt]),Tn.subVectors(u.position,Ge).cross(ha).normalize().multiplyScalar(.0011+.0028*Et/ri*Math.sqrt(Ze));{let ln=Ht*6;m.tp[ln]=Ge.x+Tn.x,m.tp[ln+1]=Ge.y+Tn.y,m.tp[ln+2]=Ge.z+Tn.z,m.tp[ln+3]=Ge.x-Tn.x,m.tp[ln+4]=Ge.y-Tn.y,m.tp[ln+5]=Ge.z-Tn.z}let es=Et<m.hist.length-1?(1-Et/ri)**1.5*.72*E.s:0;{let ln=Ht*8;m.tc[ln]=m.tc[ln+1]=m.tc[ln+2]=m.tc[ln+4]=m.tc[ln+5]=m.tc[ln+6]=1,m.tc[ln+3]=m.tc[ln+7]=es}}m.tg.attributes.position.needsUpdate=m.tg.attributes.c.needsUpdate=!0,Ut.cov*Qe.clouds>.12&&E.y>R.base.value-.035&&E.y<R.base.value+R.th.value*.78&&m.hist.length&&Math.random()<.28&&Po(m.hist[0][Math.random()<.5?0:1],Ut.wx*.004,0,Ut.wz*.004,.022+.028*Ze)}function Zo(m){let C=!1;for(let A=0;A<Ei;A++){if(Mr[A]>=na[A]){ea[A]=0;continue}C=!0,Mr[A]+=m;let N=Mr[A]/na[A];Zi[A*3]+=Ps[A][0]*m,Zi[A*3+1]+=Ps[A][1]*m,Zi[A*3+2]+=Ps[A][2]*m,Co[A]+=.035*m,ea[A]=Math.sin(N*Math.PI)*.24}ia.visible=C,C&&(Ji.attributes.position.needsUpdate=Ji.attributes.al.needsUpdate=Ji.attributes.sz.needsUpdate=!0)}function gd(m,C){if(Cn){for(let ft of Rs)ft.g.visible=ft.tr.visible=!1,ft.hist=[];return Zo(m),vd(m)}let A=Ne&&Bn&&state==="ok"&&Bt.fly>.5;if(K.s+=((A?1:0)-K.s)*(ze?1:1-Math.exp(-m*2.5)),It.visible=Sr.visible=K.s>.03,!It.visible){sn=[],R.glp.value.set(0,9,0);for(let ft of Rs)ft.g.visible=ft.tr.visible=!1,ft.hist=[];Zo(m);return}let N=H.length>8||V.length,U=.135*Math.sqrt(Ze),E=.055+.055*Ze,Y=U/(E*.85),D,Q;if(K.up){let ft=K.x-K.c[0],wt=K.z-K.c[1],Et=Math.hypot(ft,wt)||.001,Ht=Math.max(-1,Math.min(1,(Et-E)/E*1.3));D=wt/Et-ft/Et*Ht,Q=-ft/Et-wt/Et*Ht,K.vy+=((N?.052:.038)-K.vy)*(1-Math.exp(-m*1.5)),K.y>K.top&&(K.up=!1,K.c=Er())}else if(D=K.c[0]-K.x,Q=K.c[1]-K.z,K.vy+=(-.02-K.vy)*(1-Math.exp(-m*1.5)),Math.hypot(D,Q)<E*1.4)if(K.y<.34+$i*.3){K.up=!0;let ft=Ut.cov>.1?R.base.value+R.th.value*(.35+Math.random()*.5):.5+Math.random()*.22;K.top=Math.min(.86,Math.max(h(K.x,K.z)+.22,ft))}else K.c=Er();let rt=Math.hypot(K.x,K.z);if(rt>.46){let ft=da(.46,.62,rt)*1.8,wt=Math.hypot(D,Q)||1;D=D/wt-K.x/rt*ft,Q=Q/wt-K.z/rt*ft}let j=Math.atan2(-D,-Q)-K.a;j=Math.atan2(Math.sin(j),Math.cos(j));let vt=Y*Math.tanh(j*2.2/Y*.9);K.r+=(vt-K.r)*(1-Math.exp(-m*3.2)),K.a+=K.r*m,K.b+=(Math.max(-.68,Math.min(.68,K.r/Y*.62))-K.b)*(1-Math.exp(-m*2.4)),K.x-=Math.sin(K.a)*U*m,K.z-=Math.cos(K.a)*U*m;let _t=-Math.sin(K.a),Lt=-Math.cos(K.a),Wt=h(K.x,K.z);for(let ft of[.05,.1,.16])Wt=Math.max(Wt,h(K.x+_t*ft,K.z+Lt*ft)-ft*.15);let St=Wt+.085,lt=K.vy+Math.max(0,St-K.y)*2.6;K.v+=(lt-K.v)*(1-Math.exp(-m*3)),K.y=Math.max(K.y+K.v*m,h(K.x,K.z)+.02),K.p+=(K.v*2.1-K.p)*(1-Math.exp(-m*2.4));let Ot=1.35*Ze*K.s;It.position.set(K.x,K.y*C,K.z),It.rotation.set(K.p,K.a,K.b,"YXZ"),It.scale.setScalar(Ot),Zl(m,Ot),Ro+=m,Ut.cov*Qe.clouds>.12&&K.y>R.base.value-.035&&K.y<R.base.value+R.th.value*.78&&sn.length&&Ro>.09&&(Ro=0,Po(sn[0][0],Ut.wx*.004,0,Ut.wz*.004,.026+.032*Ze),Po(sn[0][1],Ut.wx*.004,0,Ut.wz*.004,.026+.032*Ze));let xt=Math.max(1,Math.min(3,VIEW.gliders||1)),Nt=[K,...Rs.filter((ft,wt)=>wt<xt-1).map(ft=>ft.F)];Rs.forEach((ft,wt)=>md(ft,m,C,A&&wt<xt-1,Nt)),Zo(m)}function Zl(m,C){if(It.updateMatrixWorld(),R.glp.value.copy(It.position),R.gls.value=C,K.s<.97&&!Cn)sn=[];else if(!ze){No+=m;let A=Be.userData.tip,N=[1,-1].map(U=>new B(U*A[0],A[1],A[2]).applyMatrix4(It.matrixWorld));!sn.length||No>.03?(No=0,sn.unshift(N),sn.length>ai&&sn.pop()):sn[0]=N}for(let A=0;A<2;A++)for(let N=0;N<ai;N++){let U=A*ai+N,E=sn[Math.min(N,sn.length-1)],Y=sn[Math.min(N+1,sn.length-1)];if(!E){Jn.fill(0);break}let D=E[A];ha.subVectors(D,Y[A]),Tn.subVectors(u.position,D).cross(ha).normalize().multiplyScalar((.0012+.0032*N/ai*Math.sqrt(Ze))*(Cn?.16:1));{let rt=U*6;Ki[rt]=D.x+Tn.x,Ki[rt+1]=D.y+Tn.y,Ki[rt+2]=D.z+Tn.z,Ki[rt+3]=D.x-Tn.x,Ki[rt+4]=D.y-Tn.y,Ki[rt+5]=D.z-Tn.z}let Q=N<sn.length-1?(1-N/ai)**1.5*.8*K.s:0;{let rt=U*8;Jn[rt]=Jn[rt+1]=Jn[rt+2]=Jn[rt+4]=Jn[rt+5]=Jn[rt+6]=1,Jn[rt+3]=Jn[rt+7]=Q}}Lo.attributes.position.needsUpdate=Lo.attributes.c.needsUpdate=!0}let xd=(m,C,A)=>{let U=R.vex.value,E=(Ut.wx*(h(m+.02,C)-h(m-.02,C))+Ut.wz*(h(m,C+.02)-h(m,C-.02)))/(2*.02*U),Y=A-h(m,C),D=Math.max(-2.2,Math.min(4.5,E*1.7))*Math.exp(-Y/.17);for(let Q of V)D+=3.4*Math.exp(-(((m-Q[0])**2+(C-Q[1])**2)/.0052))*Math.max(0,Math.min(1,(R.base.value+.03-A)/.05));return D};window.fly3=m=>{if(m&&!Ne)return!1;if(Cn=m,sn=[],$("app").classList.toggle("flying",m),m){Object.assign(Le,{st:0,s:0,sp:1,v:0,t:0,done:!1}),K.x=K.z=0;let A=null,N=9;for(let U of V.length?V:H){let E=Math.hypot(...U);E>.07&&E<N&&(N=E,A=U)}K.y=(A&&!V.length?400:610)*s,K.a=Le.ca=A?Math.atan2(-A[0],-A[1]):Math.atan2(Ut.wx,Ut.wz),K.b=0,u.near=.006,u.far=14}else K.s=0,K.y=Math.max(K.y,.2),K.up=!0,K.c=Er(),u.near=.1,u.far=60,u.up.set(0,1,0);return rn=0,Ls(),!0},window.stick3=(m,C)=>{m!==null&&(Le.st=Math.max(-1,Math.min(1,m))),C&&(Le.sp=C)};function vd(m){It.visible=Sr.visible=!0,K.s=1;let C=.05*Math.min(1,Math.sqrt(6e3/n))*Le.sp,A=Math.hypot(K.x,K.z),N=Le.st,U=A>.88;if(U){let Y=Math.atan2(K.x,K.z)-K.a;Y=Math.atan2(Math.sin(Y),Math.cos(Y)),N=-Math.max(-1,Math.min(1,Y*1.6))}if(!Le.done){Le.t+=m,Le.s+=(N-Le.s)*Math.min(1,m*3.4);let Y=-Le.s*.95;K.a+=Y*m,K.b+=(Y*.85-K.b)*Math.min(1,m*3.6),K.x-=Math.sin(K.a)*C*m,K.z-=Math.cos(K.a)*C*m;let D=xd(K.x,K.z,K.y)-.6-(Le.sp-1)*(Le.sp-1)*1.6-Math.abs(K.b)*.35;Le.v+=(D-Le.v)*Math.min(1,m*2.2),K.y+=Le.v*C/38/.6*R.vex.value*m;let Q=h(K.x,K.z);K.y<Q+.0045&&(K.y=Q+.0045,Le.done=!0,K.b=0)}let E=.3;It.position.set(K.x,K.y,K.z),It.rotation.set((1-Le.sp)*.25+Le.v*.02,K.a,K.b,"YXZ"),It.scale.setScalar(E),Zl(Le.done?0:m,E),(++Le.k%5===0||Le.done)&&hud3({ft:(K.y-h(0,0))/s*3.281,agl:(K.y-h(K.x,K.z))/s*3.281,kt:Le.done?0:Le.v*1.944,t:Le.t,done:Le.done,home:A<.09,out:U,lift:(H.length>8||V.length>0)&&VIEW.lift})}let Er=()=>{if(V.length&&Math.random()<.6){let A=V[Math.random()*V.length|0];if(Math.hypot(...A)<.44)return A}for(let A=0;A<8&&H.length>8;A++){let N=H[Math.random()*H.length|0];if(Math.hypot(...N)<.42)return N}let m=Math.random()*6.28,C=.12+Math.random()*.28;return[Math.cos(m)*C,Math.sin(m)*C]};(()=>{c=a[TIER],R.cst.value=c.c,R.sst.value=c.s,R.cq.value=c.q})();let _d=coarse?.6:.8,Us=[],Jo=0,Ar=0,Ko=!1,Jl=2;function yd(m){if(Ko||m>250||zn<1&&Ne||R.mx.value<1||!document.hasFocus()){Us=[];return}if(Us.push(m),Us.length<80)return;Us.sort((N,U)=>N-U);let C=Us[40];if(Us=[],Jl-- >0)return;let A=c.f>20?46:25;if(Ar){if(C>Ar*.88){l=Math.min(1,l/.88),Ko=!0,rn=0,Ls(),Ar=0;return}Ar=0}if(C<=A){Jo=0;return}if(!(++Jo<2)){if(Jo=0,l*.88<_d){Ko=!0;return}Ar=C,l*=.88,Jl=1,rn=0,Ls()}}let Qo=!1;d.domElement.addEventListener("webglcontextlost",()=>{Qo=!0,$("app").classList.remove("night"),window.scene3=window.view3=window.night3=window.wet3=null,setTimeout(()=>flat3(),50)},{once:!0}),d.getContext().isContextLost()&&d.domElement.dispatchEvent(new Event("webglcontextlost"));function fa(m,C){if(Qo)return;C||requestAnimationFrame(fa);let A=m-ua;if(!C&&A<(TIER>1&&(Rn||Math.abs($n)>.12||li||R.mx.value<1||zn<1)?5:c.f-2.5))return;Vo+=(Math.min(.05,A/1e3||.016)-Vo)*(C?0:.18);let N=Vo;if(ua=m,!x||!g&&!(Ne&&ra===2&&state==="ok")&&m-_<5e3||document.hidden||ze&&!ko&&!bn&&!Cn&&zn>=1||$("dlg").open||$("pick").open||!rn)return;let U=Bo||ze?1:1-Math.exp(-N*4),E=(St,lt)=>{let Ot=St.value;Ot.r+=(lt[0]-Ot.r)*U,Ot.g+=(lt[1]-Ot.g)*U,Ot.b+=(lt[2]-Ot.b)*U};for(let St of["cov","hi","bm","wx","wz","snow","night","bow","tw","lk","wk","up","st"])Ut[St]+=(Bt[St]-Ut[St])*U;R.snow.value=Ut.snow;for(let St in Qe)Qe[St]+=((St==="on"?Ne&&Bn&&state==="ok":VIEW[St])?1:0)*U-Qe[St]*U;R.uL.value=Qe.lift*Ut.up*Qe.on,R.night.value=Ut.night,z.bow.value=Ut.bow,z.tw.value=Ut.tw,R.lk.value=Ut.lk,R.mx.value<1&&(Ut.wk=0),R.wk.value=Ut.wk,R.sun.value.lerp(Bt.s,U).normalize(),E(R.sc,Bt.sc),E(R.amb,Bt.am),E(R.haze,Bt.hz),E(z.top,Bt.top),E(z.bot,Bt.bot),z.hi.value=Ut.hi,Bo=!1,R.mx.value<1&&(R.mx.value=Math.min(1,R.mx.value+N/1.5),R.low.value+=(oi-R.low.value)*(1-Math.exp(-N*4)),R.mx.value>=1&&(R.low.value=oi)),zn=Ne?ze?1:Math.min(1,zn+N/2.4):Math.max(0,zn-(ze?1:N/.5));let Y=1-(1-zn)**4,D=ze?20:m/1e3;if(R.time.value=D,S.scale.y=Math.max(.02,Y),S.visible=Ne||zn>.01||!Wo,yd(A),!Rn){let St=ko?Gl*(.055+(Ne?.5*(1-Y):0)):0,lt=Math.exp(-N/.42);Kn+=St*N+($n-St)*.42*(1-lt),$n=St+($n-St)*lt,ze||(On+=(Wl(On)-On)*(1-Math.exp(-N*12)))}if(li){let St=ze?li:li*(1-Math.exp(-N*3.2));Kn+=St,li-=St,Math.abs(li)<.001&&(li=0)}Sn+=((VIEW.island?1:0)-Sn)*(ze?1:1-Math.exp(-N*4.2)),R.isl.value=Sn,ce.material.depthWrite=Sn<.02,ce.visible=Sn<.985,ee.visible=le.visible=Sn>.015,Se&&(Se.visible=Sn>.005),R.cov.value=Ut.cov*Qe.clouds,R.base.value=Math.min(.8,Math.max(.09,Ut.bm*s)),R.th.value=(.15+.13*(1-Math.abs(Ut.cov-.5)))/Math.sqrt(Dl),Mt.visible=Ne&&R.cov.value>.03,Mt.scale.y=R.th.value,Mt.position.y=R.base.value+R.th.value/2,R.wv.value.set(Ut.wx,Ut.wz),ze||(R.off.value.x+=Ut.wx*N*.0035,R.off.value.y+=Ut.wz*N*.0035),bt.cov.value=Ut.hi*.8*Qe.clouds,bt.base.value=Math.max(.56,$i+.14,R.base.value+R.th.value*(Ut.cov>.08?1.22:0)),Yt.visible=Ne&&c.q>0&&Ut.hi*Qe.clouds>.04,Yt.scale.y=bt.th.value,Yt.position.y=bt.base.value+bt.th.value/2,yt.forEach((St,lt)=>{St.visible=lt<c.m&&(lt>0||Ne||zn>.01),St.position.y=(oi-(.05+(Ml-.02)*Sn))*Y+lt*(.021+.015*Sn)});let Q=On+.3*(1-Y),rt=u.userData.r*Math.max(1,u.userData.v*((Math.sin(Q)+Math.cos(Q)*($i-oi)/2)*(1-Sn)+Xo(Q)[0]*Sn)),st=Oo||ze?1:1-Math.exp(-N*4.5);Oo=!1,Ho+=(rt-Ho)*st,Go+=(($i+oi)/2*(1-Sn)+Xo(Q)[1]*Sn-Go)*st;let j=Ho*(1+.45*(1-Y));u.position.set(Math.sin(Kn)*Math.cos(Q)*j,Math.sin(Q)*j,Math.cos(Kn)*Math.cos(Q)*j),u.lookAt(0,Go,0);let vt=Kn;if(Cn){let St=K.a-Le.ca;St=Math.atan2(Math.sin(St),Math.cos(St)),Le.ca+=St*Math.min(1,N*3),vt=Le.ca;let lt=Math.sin(vt),Ot=Math.cos(vt),xt=.105*Math.max(1,Math.min(1.75,1.05/z.asp.value));u.position.set(K.x+lt*xt,0,K.z+Ot*xt),u.position.y=Math.max(K.y+xt*.42,h(u.position.x,u.position.z)+.012),u.lookAt(K.x-lt*.2,K.y-.034,K.z-Ot*.2),u.rotateZ(K.b*.28)}u.updateMatrixWorld();let _t=Math.atan2(R.sun.value.x,R.sun.value.z)-(vt+Math.PI),Lt=Math.cos(_t);z.sp.value.set(-Math.sin(_t)*z.asp.value*.92+(rn>860&&!Cn?.22:0),Math.max(-.12,Math.min(.94,Fl*1.15+.28+(Q-.44)*.9)),da(-.35,.35,Lt)*(Bt.rain>=.1?.3:1)*Math.max(.45*Ut.tw,Ut.up)),Si.visible=Ne&&Qe.wind*Qe.on>.02,gn.setDrawRange(0,c.w*(_e-1)*6),Tr=Math.min(.1,Tr+N),Si.visible&&(Tr>.03||ze)&&(hd(ze?0:Tr),Tr=0),pd(ze?0:N,D,Y),od(D,Y);{let St=Math.hypot(Ut.wx,Ut.wz);if(si.visible=VIEW.sock&&Ne&&Bn&&state==="ok"&&!place.sea,si.visible){let lt=Math.max(-.45,Math.min(.45,180/n)),Ot=Math.max(-.45,Math.min(.45,-140/n)),xt=h(lt,Ot);si.position.set(lt,xt,Ot),Yi.rotation.y=Math.atan2(Ut.wx,Ut.wz),Yi.rotation.x=.42*Math.exp(-St/6)+Math.sin(D*(3.8+St*.45))*.038*Math.min(1,St/3),td(D,St),si.scale.setScalar(Math.max(.52,Math.min(1.22,Ze)))}if(yr.visible=Ne&&Bn&&state==="ok"&&Bt.wk>.05&&Bt.rain<.1&&Bt.night<.4,yr.visible){for(let lt=0;lt<El;lt++){let Ot=D*(.16+lt*.03)+lt*1.6,xt=.48+lt*.08,Nt=Math.cos(Ot)*xt,ft=Math.sin(Ot)*xt,wt=(h(Nt,ft)+.11+.025*lt)*Y,Et=.009*Ze,Ht=Math.sin(D*4.2+lt*2)*.35;Al.set([Nt,wt,ft,Nt-Et,wt+Ht*Et,ft,Nt+Et,wt+Ht*Et,ft,Nt,wt,ft,Nt-Et*.4,wt,ft-Et*.8,Nt+Et*.4,wt,ft-Et*.8],lt*18)}To.attributes.position.needsUpdate=!0}ed(St)}nd(D,Y),Qu(ze?0:N,Y),sd(ze?0:N,D,Y);for(let St of R.rip.value)St.w>.01&&(St.z+=N,St.z>4.9&&(St.w=0));if(gd(ze&&!Cn?0:N,Y),Qi.visible=Ne&&Bn&&state==="ok"&&Bt.rain>=.1,Qi.visible){let St=Ut.snow>.3;Qi.material.color.setHex(St?16777215:15003381),Qi.material.opacity=(St?.72:.42)*Qe.on,sa.setDrawRange(0,2*Math.round(Uo*Math.min(1,.35+Bt.rain*.5))),cd.forEach((lt,Ot)=>{lt[1]-=N*(St?.28:1.4),lt[1]<0&&(lt[1]=1);let xt=h(lt[0],lt[2])+lt[1]*Math.max(.1,R.base.value),Nt=St?Math.sin(D*1.2+Ot)*.012:0;St?Do.set([lt[0]+Nt,xt,lt[2],lt[0]+Nt+.006,xt+.012,lt[2]+.004],Ot*6):Do.set([lt[0],xt,lt[2],lt[0]-Ut.wx*.004,xt+.06,lt[2]-Ut.wz*.004],Ot*6)}),sa.attributes.position.needsUpdate=!0}let Wt=[R.sun.value.x.toFixed(3),R.sun.value.y.toFixed(3),R.sun.value.z.toFixed(3),n,R.mx.value,f,R.sst.value].join();Wt!==Kt&&(Kt=Wt,d.setRenderTarget(Ct),d.render(Dt,u)),d.setRenderTarget(de),d.render(tt,u);for(let St of[Mt,Yt]){let lt=St.userData;lt.q.visible=St.visible,St.visible&&(d.setRenderTarget(lt.t),d.clear(),d.render(lt.cs,u))}d.setRenderTarget(null),J.vz.value=vt+Math.PI,J.vy.value=(Q-.44)*.95,J.al.value=Ut.st*(1-.97*R.cov.value)*(1-.6*Ut.hi*Qe.clouds),ct.visible=J.al.value>.01,zt.visible=ct.visible&&At.mp.value.y>0,Jt(N,J.al.value),d.render(p,u),!g&&(Ne||m-_>4e3)&&(g=!0,d.domElement.classList.add("on")),Yl("pin",0,0,0,0,-44),$("pin").style.visibility=!VIEW.pin||la.z>1?"hidden":"",Cn||Yl("north",0,h(0,-.99)*Y,-1.05),bn=!1}await bi(),Ls(),Mt.visible=Yt.visible=!0;let pa=()=>{x=!0};try{let m=[p,tt,Dt,Mt.userData.cs,Yt.userData.cs];Z.then(async()=>{let C=[];for(let A of m)for(let N of A===p?[...p.children]:[A])C.push(d.compileAsync(N,u,A===p?p:null)),await bi();await Promise.all(C),d.initTexture(I),await bi()}).then(pa,pa),setTimeout(pa,6e3)}catch{pa()}requestAnimationFrame(fa)};})();
