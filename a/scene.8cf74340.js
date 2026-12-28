/* Includes three.js, (c) 2010-2023 three.js authors, MIT licence: threejs.org/license. Star data: d3-celestial, (c) 2015 Olaf Frohn, BSD-3-Clause */
(()=>{var qd=0,_h=1,Xd=2;var Ju=1,Yd=2,Ai=3,di=0,yn=1,Ke=2;var Ji=0,gr=1,_r=2,yh=3,Mh=4,Ar=5,ys=100,Zd=101,Jd=102,bh=103,wh=104,Kd=200,Cr=201,Qd=202,$d=203,Kc=204,ji=205,jd=206,tf=207,ef=208,nf=209,sf=210,rf=211,af=212,of=213,cf=214,lf=0,hf=1,uf=2,ro=3,df=4,ff=5,pf=6,mf=7,Ku=0,gf=1,xf=2,Ki=0,vf=1,_f=2,yf=3,Mf=4,bf=5,wf=6;var Qu=300,yr=301,Mr=302,Qc=303,$c=304,Lo=306,Jr=1e3,ei=1001,jc=1002,pn=1003,Sh=1004;var xc=1005;var fn=1006,Sf=1007;var Kr=1008;var Qi=1009,Tf=1010,Ef=1011,Ul=1012,$u=1013,Yi=1014,Zi=1015,Ii=1016,ju=1017,td=1018,ws=1020,Af=1021,ni=1023,Cf=1024,Rf=1025,Ss=1026,br=1027,sa=1028,ed=1029,Pf=1030,nd=1031,id=1033,vc=33776,_c=33777,yc=33778,Mc=33779,Th=35840,Eh=35841,Ah=35842,Ch=35843,sd=36196,Rh=37492,Ph=37496,Ih=37808,Lh=37809,Dh=37810,Nh=37811,Uh=37812,Fh=37813,Oh=37814,zh=37815,Bh=37816,kh=37817,Vh=37818,Hh=37819,Gh=37820,Wh=37821,bc=36492,qh=36494,Xh=36495,If=36283,Yh=36284,Zh=36285,Jh=36286;var ao=2300,oo=2301,wc=2302,Kh=2400,Qh=2401,$h=2402;var rd=3e3,Ts=3001,Lf=3200,Df=3201,Nf=0,Uf=1,qn="",mn="srgb",ii="srgb-linear",Fl="display-p3",Do="display-p3-linear",co="linear",Xe="srgb",lo="rec709",ho="p3";var Zs=7680;var jh=519,Ff=512,Of=513,zf=514,ad=515,Bf=516,kf=517,Vf=518,Hf=519,tl=35044;var tu="300 es",el=1035,Pi=2e3,uo=2001,ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sc=Math.PI/180,nl=180/Math.PI;function $i(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function Tn(i,t,e){return Math.max(t,Math.min(e,i))}function Gf(i,t){return(i%t+t)%t}function Tc(i,t,e){return(1-e)*i+e*t}function eu(i){return(i&i-1)===0&&i!==0}function il(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ci(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var te=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_e=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],g=n[5],x=n[8],_=s[0],p=s[3],u=s[6],w=s[1],v=s[4],I=s[7],z=s[2],F=s[5],U=s[8];return r[0]=o*_+a*w+c*z,r[3]=o*p+a*v+c*F,r[6]=o*u+a*I+c*U,r[1]=l*_+h*w+d*z,r[4]=l*p+h*v+d*F,r[7]=l*u+h*I+d*U,r[2]=f*_+g*w+x*z,r[5]=f*p+g*v+x*F,r[8]=f*u+g*I+x*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,f=a*c-h*r,g=l*r-o*c,x=e*d+n*f+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=d*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=g*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ec.makeScale(t,e)),this}rotate(t){return this.premultiply(Ec.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ec.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ec=new _e;function od(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wf(){let i=fo("canvas");return i.style.display="block",i}var nu={};function Yr(i){i in nu||(nu[i]=!0,console.warn(i))}var iu=new _e().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),su=new _e().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Pa={[ii]:{transfer:co,primaries:lo,toReference:i=>i,fromReference:i=>i},[mn]:{transfer:Xe,primaries:lo,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Do]:{transfer:co,primaries:ho,toReference:i=>i.applyMatrix3(su),fromReference:i=>i.applyMatrix3(iu)},[Fl]:{transfer:Xe,primaries:ho,toReference:i=>i.convertSRGBToLinear().applyMatrix3(su),fromReference:i=>i.applyMatrix3(iu).convertLinearToSRGB()}},qf=new Set([ii,Do]),Be={enabled:!0,_workingColorSpace:ii,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!qf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Pa[t].toReference,s=Pa[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Pa[i].primaries},getTransfer:function(i){return i===qn?co:Pa[i].transfer}};function xr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ac(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Js,po=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Js===void 0&&(Js=fo("canvas")),Js.width=t.width,Js.height=t.height;let n=Js.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Js}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=fo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xr(e[n]/255)*255):e[n]=xr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xf=0,mo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=$i(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Cc(s[o].image)):r.push(Cc(s[o]))}else r=Cc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Cc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?po.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yf=0,kn=class i extends ts{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ei,s=ei,r=fn,o=Kr,a=ni,c=Qi,l=i.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=$i(),this.name="",this.source=new mo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Yr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ts?mn:qn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jr:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case jc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jr:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case jc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Yr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===mn?Ts:rd}set encoding(t){Yr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ts?mn:qn}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Qu;kn.DEFAULT_ANISOTROPY=1;var sn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],g=c[5],x=c[9],_=c[2],p=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(x+p)<.1&&Math.abs(l+g+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,I=(g+1)/2,z=(u+1)/2,F=(h+f)/4,U=(d+_)/4,Q=(x+p)/4;return v>I&&v>z?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=F/n,r=U/n):I>z?I<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(I),n=F/s,r=Q/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=U/r,s=Q/r),this.set(n,s,r,e),this}let w=Math.sqrt((p-x)*(p-x)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(p-x)/w,this.y=(d-_)/w,this.z=(f-h)/w,this.w=Math.acos((l+g+u-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sl=class extends ts{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new sn(0,0,t,e),this.scissorTest=!1,this.viewport=new sn(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Yr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ts?mn:qn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new kn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new mo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends sl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},go=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qr=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var es=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],g=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=g,t[e+2]=x,t[e+3]=_;return}if(d!==_||c!==f||l!==g||h!==x){let p=1-a,u=c*f+l*g+h*x+d*_,w=u>=0?1:-1,v=1-u*u;if(v>Number.EPSILON){let z=Math.sqrt(v),F=Math.atan2(z,u*w);p=Math.sin(p*F)/z,a=Math.sin(a*F)/z}let I=a*w;if(c=c*p+f*I,l=l*p+g*I,h=h*p+x*I,d=d*p+_*I,p===1-a){let z=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=z,l*=z,h*=z,d*=z}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],f=r[o+1],g=r[o+2],x=r[o+3];return t[e]=a*x+h*d+c*g-l*f,t[e+1]=c*x+h*f+l*d-a*g,t[e+2]=l*x+h*g+a*f-c*d,t[e+3]=h*x-a*d-c*f-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),f=c(n/2),g=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=f*h*d+l*g*x,this._y=l*g*d-f*h*x,this._z=l*h*x+f*g*d,this._w=l*h*d-f*g*x;break;case"YXZ":this._x=f*h*d+l*g*x,this._y=l*g*d-f*h*x,this._z=l*h*x-f*g*d,this._w=l*h*d+f*g*x;break;case"ZXY":this._x=f*h*d-l*g*x,this._y=l*g*d+f*h*x,this._z=l*h*x+f*g*d,this._w=l*h*d-f*g*x;break;case"ZYX":this._x=f*h*d-l*g*x,this._y=l*g*d+f*h*x,this._z=l*h*x-f*g*d,this._w=l*h*d+f*g*x;break;case"YZX":this._x=f*h*d+l*g*x,this._y=l*g*d+f*h*x,this._z=l*h*x-f*g*d,this._w=l*h*d-f*g*x;break;case"XZY":this._x=f*h*d-l*g*x,this._y=l*g*d-f*h*x,this._z=l*h*x+f*g*d,this._w=l*h*d+f*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(h-c)*g,this._y=(r-l)*g,this._z=(o-s)*g}else if(n>a&&n>d){let g=2*Math.sqrt(1+n-a-d);this._w=(h-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+l)/g}else if(a>d){let g=2*Math.sqrt(1+a-n-d);this._w=(r-l)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+h)/g}else{let g=2*Math.sqrt(1+d-n-a);this._w=(o-s)/g,this._x=(r+l)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Tn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let g=1-e;return this._w=g*o+e*this._w,this._x=g*n+e*this._x,this._y=g*s+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rc.copy(this).projectOnVector(t),this.sub(Rc)}reflect(t){return this.sub(Rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rc=new k,ru=new es,Es=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(t.matrixWorld),this.union(Ia)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(kr),La.subVectors(this.max,kr),Ks.subVectors(t.a,kr),Qs.subVectors(t.b,kr),$s.subVectors(t.c,kr),Hi.subVectors(Qs,Ks),Gi.subVectors($s,Qs),ms.subVectors(Ks,$s);let e=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-ms.z,ms.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,ms.z,0,-ms.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-ms.y,ms.x,0];return!Pc(e,Ks,Qs,$s,La)||(e=[1,0,0,0,1,0,0,0,1],!Pc(e,Ks,Qs,$s,La))?!1:(Da.crossVectors(Hi,Gi),e=[Da.x,Da.y,Da.z],Pc(e,Ks,Qs,$s,La))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},bi=[new k,new k,new k,new k,new k,new k,new k,new k],Qn=new k,Ia=new Es,Ks=new k,Qs=new k,$s=new k,Hi=new k,Gi=new k,ms=new k,kr=new k,La=new k,Da=new k,gs=new k;function Pc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gs.fromArray(i,r);let a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),c=t.dot(gs),l=e.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Zf=new Es,Vr=new k,Ic=new k,As=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vr.subVectors(t,this.center);let e=Vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vr.copy(t.center).add(Ic)),this.expandByPoint(Vr.copy(t.center).sub(Ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},wi=new k,Lc=new k,Na=new k,Wi=new k,Dc=new k,Ua=new k,Nc=new k,wr=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lc.copy(t).add(e).multiplyScalar(.5),Na.copy(e).sub(t).normalize(),Wi.copy(this.origin).sub(Lc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Na),a=Wi.dot(this.direction),c=-Wi.dot(Na),l=Wi.lengthSq(),h=Math.abs(1-o*o),d,f,g,x;if(h>0)if(d=o*c-a,f=o*a-c,x=r*h,d>=0)if(f>=-x)if(f<=x){let _=1/h;d*=_,f*=_,g=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),g=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),g=-d*d+f*(f+2*c)+l;else f<=-x?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),g=-d*d+f*(f+2*c)+l):f<=x?(d=0,f=Math.min(Math.max(-r,-c),r),g=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),g=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),g=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Lc).addScaledVector(Na,f),g}intersectSphere(t,e){wi.subVectors(t.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,n,s,r){Dc.subVectors(e,t),Ua.subVectors(n,t),Nc.crossVectors(Dc,Ua);let o=this.direction.dot(Nc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,t);let c=a*this.direction.dot(Ua.crossVectors(Wi,Ua));if(c<0)return null;let l=a*this.direction.dot(Dc.cross(Wi));if(l<0||c+l>o)return null;let h=-a*Wi.dot(Nc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class i{constructor(t,e,n,s,r,o,a,c,l,h,d,f,g,x,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,f,g,x,_,p)}set(t,e,n,s,r,o,a,c,l,h,d,f,g,x,_,p){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=g,u[7]=x,u[11]=_,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/js.setFromMatrixColumn(t,0).length(),r=1/js.setFromMatrixColumn(t,1).length(),o=1/js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,g=o*d,x=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=g+x*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=x+g*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,g=c*d,x=l*h,_=l*d;e[0]=f+_*a,e[4]=x*a-g,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=g*a-x,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,g=c*d,x=l*h,_=l*d;e[0]=f-_*a,e[4]=-o*d,e[8]=x+g*a,e[1]=g+x*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,g=o*d,x=a*h,_=a*d;e[0]=c*h,e[4]=x*l-g,e[8]=f*l+_,e[1]=c*d,e[5]=_*l+f,e[9]=g*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,g=o*l,x=a*c,_=a*l;e[0]=c*h,e[4]=_-f*d,e[8]=x*d+g,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=g*d+x,e[10]=f-_*d}else if(t.order==="XZY"){let f=o*c,g=o*l,x=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+_,e[5]=o*h,e[9]=g*d-x,e[2]=x*d-g,e[6]=a*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jf,t,Kf)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),qi.crossVectors(n,zn),qi.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),qi.crossVectors(n,zn)),qi.normalize(),Fa.crossVectors(zn,qi),s[0]=qi.x,s[4]=Fa.x,s[8]=zn.x,s[1]=qi.y,s[5]=Fa.y,s[9]=zn.y,s[2]=qi.z,s[6]=Fa.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],g=n[13],x=n[2],_=n[6],p=n[10],u=n[14],w=n[3],v=n[7],I=n[11],z=n[15],F=s[0],U=s[4],Q=s[8],b=s[12],M=s[1],A=s[5],it=s[9],at=s[13],B=s[2],X=s[6],nt=s[10],ot=s[14],rt=s[3],st=s[7],dt=s[11],vt=s[15];return r[0]=o*F+a*M+c*B+l*rt,r[4]=o*U+a*A+c*X+l*st,r[8]=o*Q+a*it+c*nt+l*dt,r[12]=o*b+a*at+c*ot+l*vt,r[1]=h*F+d*M+f*B+g*rt,r[5]=h*U+d*A+f*X+g*st,r[9]=h*Q+d*it+f*nt+g*dt,r[13]=h*b+d*at+f*ot+g*vt,r[2]=x*F+_*M+p*B+u*rt,r[6]=x*U+_*A+p*X+u*st,r[10]=x*Q+_*it+p*nt+u*dt,r[14]=x*b+_*at+p*ot+u*vt,r[3]=w*F+v*M+I*B+z*rt,r[7]=w*U+v*A+I*X+z*st,r[11]=w*Q+v*it+I*nt+z*dt,r[15]=w*b+v*at+I*ot+z*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],g=t[14],x=t[3],_=t[7],p=t[11],u=t[15];return x*(+r*c*d-s*l*d-r*a*f+n*l*f+s*a*g-n*c*g)+_*(+e*c*g-e*l*f+r*o*f-s*o*g+s*l*h-r*c*h)+p*(+e*l*d-e*a*g-r*o*d+n*o*g+r*a*h-n*l*h)+u*(-s*a*h-e*c*d+e*a*f+s*o*d-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],g=t[11],x=t[12],_=t[13],p=t[14],u=t[15],w=d*p*l-_*f*l+_*c*g-a*p*g-d*c*u+a*f*u,v=x*f*l-h*p*l-x*c*g+o*p*g+h*c*u-o*f*u,I=h*_*l-x*d*l+x*a*g-o*_*g-h*a*u+o*d*u,z=x*d*c-h*_*c-x*a*f+o*_*f+h*a*p-o*d*p,F=e*w+n*v+s*I+r*z;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/F;return t[0]=w*U,t[1]=(_*f*r-d*p*r-_*s*g+n*p*g+d*s*u-n*f*u)*U,t[2]=(a*p*r-_*c*r+_*s*l-n*p*l-a*s*u+n*c*u)*U,t[3]=(d*c*r-a*f*r-d*s*l+n*f*l+a*s*g-n*c*g)*U,t[4]=v*U,t[5]=(h*p*r-x*f*r+x*s*g-e*p*g-h*s*u+e*f*u)*U,t[6]=(x*c*r-o*p*r-x*s*l+e*p*l+o*s*u-e*c*u)*U,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*g+e*c*g)*U,t[8]=I*U,t[9]=(x*d*r-h*_*r-x*n*g+e*_*g+h*n*u-e*d*u)*U,t[10]=(o*_*r-x*a*r+x*n*l-e*_*l-o*n*u+e*a*u)*U,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*g-e*a*g)*U,t[12]=z*U,t[13]=(h*_*s-x*d*s+x*n*f-e*_*f-h*n*p+e*d*p)*U,t[14]=(x*a*s-o*_*s-x*n*c+e*_*c+o*n*p-e*a*p)*U,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*f+e*a*f)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,f=r*l,g=r*h,x=r*d,_=o*h,p=o*d,u=a*d,w=c*l,v=c*h,I=c*d,z=n.x,F=n.y,U=n.z;return s[0]=(1-(_+u))*z,s[1]=(g+I)*z,s[2]=(x-v)*z,s[3]=0,s[4]=(g-I)*F,s[5]=(1-(f+u))*F,s[6]=(p+w)*F,s[7]=0,s[8]=(x+v)*U,s[9]=(p-w)*U,s[10]=(1-(f+_))*U,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=js.set(s[0],s[1],s[2]).length(),o=js.set(s[4],s[5],s[6]).length(),a=js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],$n.copy(this);let l=1/r,h=1/o,d=1/a;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=d,$n.elements[9]*=d,$n.elements[10]*=d,e.setFromRotationMatrix($n),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Pi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,x;if(a===Pi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===uo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Pi){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(o-r),f=(e+t)*l,g=(n+s)*h,x,_;if(a===Pi)x=(o+r)*d,_=-2*d;else if(a===uo)x=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},js=new k,$n=new rn,Jf=new k(0,0,0),Kf=new k(1,1,1),qi=new k,Fa=new k,zn=new k,au=new rn,ou=new es,xo=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Tn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Tn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xo.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qf=0,cu=new k,tr=new es,Si=new rn,Oa=new k,Hr=new k,$f=new k,jf=new es,lu=new k(1,0,0),hu=new k(0,1,0),uu=new k(0,0,1),tp={type:"added"},ep={type:"removed"},Nn=class i extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new xo,n=new es,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rn},normalMatrix:{value:new _e}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.multiply(tr),this}rotateOnWorldAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.premultiply(tr),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oa.copy(t):Oa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Hr,Oa,this.up):Si.lookAt(Oa,Hr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(Si),this.quaternion.premultiply(tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(tp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ep)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,$f),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,jf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),g=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Nn.DEFAULT_UP=new k(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new k,Ti=new k,Uc=new k,Ei=new k,er=new k,nr=new k,du=new k,Fc=new k,Oc=new k,zc=new k,za=!1,bs=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Ti.subVectors(n,e),Uc.subVectors(t,e);let o=jn.dot(jn),a=jn.dot(Ti),c=jn.dot(Uc),l=Ti.dot(Ti),h=Ti.dot(Uc),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,g=(l*c-a*h)*f,x=(o*h-a*c)*f;return r.set(1-g-x,x,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getUV(t,e,n,s,r,o,a,c){return za===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),za=!0),this.getInterpolation(t,e,n,s,r,o,a,c)}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ei.x),c.addScaledVector(o,Ei.y),c.addScaledVector(a,Ei.z),c)}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Ti.subVectors(t,e),jn.cross(Ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),jn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return za===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),za=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;er.subVectors(s,n),nr.subVectors(r,n),Fc.subVectors(t,n);let c=er.dot(Fc),l=nr.dot(Fc);if(c<=0&&l<=0)return e.copy(n);Oc.subVectors(t,s);let h=er.dot(Oc),d=nr.dot(Oc);if(h>=0&&d<=h)return e.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(er,o);zc.subVectors(t,r);let g=er.dot(zc),x=nr.dot(zc);if(x>=0&&g<=x)return e.copy(r);let _=g*l-c*x;if(_<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(nr,a);let p=h*x-g*d;if(p<=0&&d-h>=0&&g-x>=0)return du.subVectors(r,s),a=(d-h)/(d-h+(g-x)),e.copy(s).addScaledVector(du,a);let u=1/(p+_+f);return o=_*u,a=f*u,e.copy(n).addScaledVector(er,o).addScaledVector(nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function Bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Be.workingColorSpace){return this.r=t,this.g=e,this.b=n,Be.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Be.workingColorSpace){if(t=Gf(t,1),e=Tn(e,0,1),n=Tn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Bc(o,r,t+1/3),this.g=Bc(o,r,t),this.b=Bc(o,r,t-1/3)}return Be.toWorkingColorSpace(this,s),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){let n=cd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}copyLinearToSRGB(t){return this.r=Ac(t.r),this.g=Ac(t.g),this.b=Ac(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return Be.fromWorkingColorSpace(vn.copy(this),t),Math.round(Tn(vn.r*255,0,255))*65536+Math.round(Tn(vn.g*255,0,255))*256+Math.round(Tn(vn.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.fromWorkingColorSpace(vn.copy(this),e);let n=vn.r,s=vn.g,r=vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Be.workingColorSpace){return Be.fromWorkingColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=mn){Be.fromWorkingColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,s=vn.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(Ba);let n=Tc(Xi.h,Ba.h,e),s=Tc(Xi.s,Ba.s,e),r=Tc(Xi.l,Ba.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Se;Se.NAMES=cd;var np=0,Li=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=gr,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kc,this.blendDst=ji,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gr&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Kc&&(n.blendSrc=this.blendSrc),this.blendDst!==ji&&(n.blendDst=this.blendDst),this.blendEquation!==ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ro&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ns=class extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ri=ip();function ip(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function sp(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Tn(i,-65504,65504),Ri.floatView[0]=i;let t=Ri.uint32View[0],e=t>>23&511;return Ri.baseTable[e]+((t&8388607)>>Ri.shiftTable[e])}function rp(i){let t=i>>10;return Ri.uint32View[0]=Ri.mantissaTable[Ri.offsetTable[t]+(i&1023)]+Ri.exponentTable[t],Ri.floatView[0]}var ld={toHalfFloat:sp,fromHalfFloat:rp},$e=new k,ka=new te,Ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ka.fromBufferAttribute(this,e),ka.applyMatrix3(t),this.setXY(e,ka.x,ka.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ci(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ci(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ci(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ci(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ci(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array),r=Ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tl&&(t.usage=this.usage),t}};var vo=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _o=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}};var ap=0,Wn=new rn,kc=new Nn,ir=new k,Bn=new Es,Gr=new Es,dn=new k,Ee=class i extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(od(t)?_o:vo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new _e().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return kc.lookAt(t),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new me(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new As);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Bn.min,Gr.min),Bn.expandByPoint(dn),dn.addVectors(Bn.max,Gr.max),Bn.expandByPoint(dn)):(Bn.expandByPoint(Gr.min),Bn.expandByPoint(Gr.max))}Bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(dn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)dn.fromBufferAttribute(a,l),c&&(ir.fromBufferAttribute(t,l),dn.add(ir)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let M=0;M<a;M++)l[M]=new k,h[M]=new k;let d=new k,f=new k,g=new k,x=new te,_=new te,p=new te,u=new k,w=new k;function v(M,A,it){d.fromArray(s,M*3),f.fromArray(s,A*3),g.fromArray(s,it*3),x.fromArray(o,M*2),_.fromArray(o,A*2),p.fromArray(o,it*2),f.sub(d),g.sub(d),_.sub(x),p.sub(x);let at=1/(_.x*p.y-p.x*_.y);isFinite(at)&&(u.copy(f).multiplyScalar(p.y).addScaledVector(g,-_.y).multiplyScalar(at),w.copy(g).multiplyScalar(_.x).addScaledVector(f,-p.x).multiplyScalar(at),l[M].add(u),l[A].add(u),l[it].add(u),h[M].add(w),h[A].add(w),h[it].add(w))}let I=this.groups;I.length===0&&(I=[{start:0,count:n.length}]);for(let M=0,A=I.length;M<A;++M){let it=I[M],at=it.start,B=it.count;for(let X=at,nt=at+B;X<nt;X+=3)v(n[X+0],n[X+1],n[X+2])}let z=new k,F=new k,U=new k,Q=new k;function b(M){U.fromArray(r,M*3),Q.copy(U);let A=l[M];z.copy(A),z.sub(U.multiplyScalar(U.dot(A))).normalize(),F.crossVectors(Q,A);let at=F.dot(h[M])<0?-1:1;c[M*4]=z.x,c[M*4+1]=z.y,c[M*4+2]=z.z,c[M*4+3]=at}for(let M=0,A=I.length;M<A;++M){let it=I[M],at=it.start,B=it.count;for(let X=at,nt=at+B;X<nt;X+=3)b(n[X+0]),b(n[X+1]),b(n[X+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,h=new k,d=new k;if(t)for(let f=0,g=t.count;f<g;f+=3){let x=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,g=e.count;f<g;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h),g=0,x=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?g=c[_]*a.data.stride+a.offset:g=c[_]*h;for(let u=0;u<h;u++)f[x++]=l[g++]}return new Ie(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let f=l[h],g=t(f,n);c.push(g)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let g=l[d];h.push(g.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,g=d.length;f<g;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fu=new rn,xs=new wr,Va=new As,pu=new k,sr=new k,rr=new k,ar=new k,Vc=new k,Ha=new k,Ga=new te,Wa=new te,qa=new te,mu=new k,gu=new k,xu=new k,Xa=new k,Ya=new k,ye=class extends Nn{constructor(t=new Ee,e=new ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ha.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Vc.fromBufferAttribute(d,t),o?Ha.addScaledVector(Vc,h):Ha.addScaledVector(Vc.sub(e),h))}e.add(Ha)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(Va.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Va,pu)===null||xs.origin.distanceToSquared(pu)>(t.far-t.near)**2))&&(fu.copy(r).invert(),xs.copy(t.ray).applyMatrix4(fu),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=f.length;x<_;x++){let p=f[x],u=o[p.materialIndex],w=Math.max(p.start,g.start),v=Math.min(a.count,Math.min(p.start+p.count,g.start+g.count));for(let I=w,z=v;I<z;I+=3){let F=a.getX(I),U=a.getX(I+1),Q=a.getX(I+2);s=Za(this,u,t,n,l,h,d,F,U,Q),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(a.count,g.start+g.count);for(let p=x,u=_;p<u;p+=3){let w=a.getX(p),v=a.getX(p+1),I=a.getX(p+2);s=Za(this,o,t,n,l,h,d,w,v,I),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=f.length;x<_;x++){let p=f[x],u=o[p.materialIndex],w=Math.max(p.start,g.start),v=Math.min(c.count,Math.min(p.start+p.count,g.start+g.count));for(let I=w,z=v;I<z;I+=3){let F=I,U=I+1,Q=I+2;s=Za(this,u,t,n,l,h,d,F,U,Q),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(c.count,g.start+g.count);for(let p=x,u=_;p<u;p+=3){let w=p,v=p+1,I=p+2;s=Za(this,o,t,n,l,h,d,w,v,I),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function op(i,t,e,n,s,r,o,a){let c;if(t.side===yn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===di,a),c===null)return null;Ya.copy(a),Ya.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ya);return l<e.near||l>e.far?null:{distance:l,point:Ya.clone(),object:i}}function Za(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,sr),i.getVertexPosition(c,rr),i.getVertexPosition(l,ar);let h=op(i,t,e,n,sr,rr,ar,Xa);if(h){s&&(Ga.fromBufferAttribute(s,a),Wa.fromBufferAttribute(s,c),qa.fromBufferAttribute(s,l),h.uv=bs.getInterpolation(Xa,sr,rr,ar,Ga,Wa,qa,new te)),r&&(Ga.fromBufferAttribute(r,a),Wa.fromBufferAttribute(r,c),qa.fromBufferAttribute(r,l),h.uv1=bs.getInterpolation(Xa,sr,rr,ar,Ga,Wa,qa,new te),h.uv2=h.uv1),o&&(mu.fromBufferAttribute(o,a),gu.fromBufferAttribute(o,c),xu.fromBufferAttribute(o,l),h.normal=bs.getInterpolation(Xa,sr,rr,ar,mu,gu,xu,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new k,materialIndex:0};bs.getNormal(sr,rr,ar,d.normal),h.face=d}return h}var Cs=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],f=0,g=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(d,2));function x(_,p,u,w,v,I,z,F,U,Q,b){let M=I/U,A=z/Q,it=I/2,at=z/2,B=F/2,X=U+1,nt=Q+1,ot=0,rt=0,st=new k;for(let dt=0;dt<nt;dt++){let vt=dt*A-at;for(let Lt=0;Lt<X;Lt++){let j=Lt*M-it;st[_]=j*w,st[p]=vt*v,st[u]=B,l.push(st.x,st.y,st.z),st[_]=0,st[p]=0,st[u]=F>0?1:-1,h.push(st.x,st.y,st.z),d.push(Lt/U),d.push(1-dt/Q),ot+=1}}for(let dt=0;dt<Q;dt++)for(let vt=0;vt<U;vt++){let Lt=f+vt+X*dt,j=f+vt+X*(dt+1),ct=f+(vt+1)+X*(dt+1),Ct=f+(vt+1)+X*dt;c.push(Lt,j,Ct),c.push(j,ct,Ct),rt+=6}a.addGroup(g,rt,b),g+=rt,f+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Sr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Sn(i){let t={};for(let e=0;e<i.length;e++){let n=Sr(i[e]);for(let s in n)t[s]=n[s]}return t}function cp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hd(i){return i.getRenderTarget()===null?i.outputColorSpace:Be.workingColorSpace}var lp={clone:Sr,merge:Sn},hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Sr(t.uniforms),this.uniformsGroups=cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},yo=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=Pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},En=class extends yo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nl*2*Math.atan(Math.tan(Sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},or=-90,cr=1,rl=class extends Nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(or,cr,t,e);s.layers=this.layers,this.add(s);let r=new En(or,cr,t,e);r.layers=this.layers,this.add(r);let o=new En(or,cr,t,e);o.layers=this.layers,this.add(o);let a=new En(or,cr,t,e);a.layers=this.layers,this.add(a);let c=new En(or,cr,t,e);c.layers=this.layers,this.add(c);let l=new En(or,cr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,g),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Mo=class extends kn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:yr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},al=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Yr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Ts?mn:qn),this.texture=new Mo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cs(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Ji});r.uniforms.tEquirect.value=e;let o=new ye(s,r),a=e.minFilter;return e.minFilter===Kr&&(e.minFilter=fn),new rl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Hc=new k,dp=new k,fp=new _e,ti=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Hc.subVectors(n,e).cross(dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Hc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||fp.getNormalMatrix(t),s=this.coplanarPoint(Hc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new As,Ja=new k,bo=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],g=s[8],x=s[9],_=s[10],p=s[11],u=s[12],w=s[13],v=s[14],I=s[15];if(n[0].setComponents(c-r,f-l,p-g,I-u).normalize(),n[1].setComponents(c+r,f+l,p+g,I+u).normalize(),n[2].setComponents(c+o,f+h,p+x,I+w).normalize(),n[3].setComponents(c-o,f-h,p-x,I-w).normalize(),n[4].setComponents(c-a,f-d,p-_,I-v).normalize(),e===Pi)n[5].setComponents(c+a,f+d,p+_,I+v).normalize();else if(e===uo)n[5].setComponents(a,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){return vs.center.set(0,0,0),vs.radius=.7071067811865476,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ja.x=s.normal.x>0?t.max.x:t.min.x,Ja.y=s.normal.y>0?t.max.y:t.min.y,Ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ud(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function pp(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let d=l.array,f=l.usage,g=d.byteLength,x=i.createBuffer();i.bindBuffer(h,x),i.bufferData(h,d,f),l.onUploadCallback();let _;if(d instanceof Float32Array)_=i.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=i.SHORT;else if(d instanceof Uint32Array)_=i.UNSIGNED_INT;else if(d instanceof Int32Array)_=i.INT;else if(d instanceof Int8Array)_=i.BYTE;else if(d instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:g}}function r(l,h,d){let f=h.array,g=h._updateRange,x=h.updateRanges;if(i.bindBuffer(d,l),g.count===-1&&x.length===0&&i.bufferSubData(d,0,f),x.length!==0){for(let _=0,p=x.length;_<p;_++){let u=x[_];e?i.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f,u.start,u.count):i.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f.subarray(u.start,u.start+u.count))}h.clearUpdateRanges()}g.count!==-1&&(e?i.bufferSubData(d,g.offset*f.BYTES_PER_ELEMENT,f,g.offset,g.count):i.bufferSubData(d,g.offset*f.BYTES_PER_ELEMENT,f.subarray(g.offset,g.offset+g.count)),g.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=n.get(l);if(d===void 0)n.set(l,s(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,l,h),d.version=l.version}}return{get:o,remove:a,update:c}}var Rs=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,f=e/c,g=[],x=[],_=[],p=[];for(let u=0;u<h;u++){let w=u*f-o;for(let v=0;v<l;v++){let I=v*d-r;x.push(I,-w,0),_.push(0,0,1),p.push(v/a),p.push(1-u/c)}}for(let u=0;u<c;u++)for(let w=0;w<a;w++){let v=w+l*u,I=w+l*(u+1),z=w+1+l*(u+1),F=w+1+l*u;g.push(v,I,F),g.push(I,z,F)}this.setIndex(g),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(_,3)),this.setAttribute("uv",new me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gp=`#ifdef USE_ALPHAHASH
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
#endif`,xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mp=`#ifdef USE_AOMAP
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
#endif`,bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wp=`#ifdef USE_BATCHING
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
#endif`,Sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cp=`#ifdef USE_IRIDESCENCE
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
#endif`,Rp=`#ifdef USE_BUMPMAP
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,zp=`#define PI 3.141592653589793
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
} // validated`,Bp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`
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
}`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,im=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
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
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fm=`PhysicalMaterial material;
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
#endif`,pm=`struct PhysicalMaterial {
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
}`,mm=`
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Mm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tm=`#if defined( USE_POINTS_UV )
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
#endif`,Em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rm=`#ifdef USE_MORPHNORMALS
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
#endif`,Pm=`#ifdef USE_MORPHTARGETS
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
#endif`,Im=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Om=`#ifdef USE_NORMALMAP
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
#endif`,zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jm=`float getShadowMask() {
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
}`,t0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,n0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,p0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m0=`uniform sampler2D t2D;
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`#include <common>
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
}`,M0=`#if DEPTH_PACKING == 3200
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
}`,b0=`#define DISTANCE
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
}`,w0=`#define DISTANCE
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`uniform float scale;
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
}`,A0=`uniform vec3 diffuse;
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
}`,C0=`#include <common>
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
}`,R0=`uniform vec3 diffuse;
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
}`,P0=`#define LAMBERT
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
}`,I0=`#define LAMBERT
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
}`,L0=`#define MATCAP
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
}`,D0=`#define MATCAP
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
}`,N0=`#define NORMAL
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
}`,U0=`#define NORMAL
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
}`,F0=`#define PHONG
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
}`,O0=`#define PHONG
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
}`,z0=`#define STANDARD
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
}`,B0=`#define STANDARD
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
}`,k0=`#define TOON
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
}`,V0=`#define TOON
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
}`,H0=`uniform float size;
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
}`,G0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,q0=`uniform vec3 color;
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
}`,X0=`uniform float rotation;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:mp,alphahash_pars_fragment:gp,alphamap_fragment:xp,alphamap_pars_fragment:vp,alphatest_fragment:_p,alphatest_pars_fragment:yp,aomap_fragment:Mp,aomap_pars_fragment:bp,batching_pars_vertex:wp,batching_vertex:Sp,begin_vertex:Tp,beginnormal_vertex:Ep,bsdfs:Ap,iridescence_fragment:Cp,bumpmap_pars_fragment:Rp,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Ip,clipping_planes_pars_vertex:Lp,clipping_planes_vertex:Dp,color_fragment:Np,color_pars_fragment:Up,color_pars_vertex:Fp,color_vertex:Op,common:zp,cube_uv_reflection_fragment:Bp,defaultnormal_vertex:kp,displacementmap_pars_vertex:Vp,displacementmap_vertex:Hp,emissivemap_fragment:Gp,emissivemap_pars_fragment:Wp,colorspace_fragment:qp,colorspace_pars_fragment:Xp,envmap_fragment:Yp,envmap_common_pars_fragment:Zp,envmap_pars_fragment:Jp,envmap_pars_vertex:Kp,envmap_physical_pars_fragment:cm,envmap_vertex:Qp,fog_vertex:$p,fog_pars_vertex:jp,fog_fragment:tm,fog_pars_fragment:em,gradientmap_pars_fragment:nm,lightmap_fragment:im,lightmap_pars_fragment:sm,lights_lambert_fragment:rm,lights_lambert_pars_fragment:am,lights_pars_begin:om,lights_toon_fragment:lm,lights_toon_pars_fragment:hm,lights_phong_fragment:um,lights_phong_pars_fragment:dm,lights_physical_fragment:fm,lights_physical_pars_fragment:pm,lights_fragment_begin:mm,lights_fragment_maps:gm,lights_fragment_end:xm,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:Mm,map_fragment:bm,map_pars_fragment:wm,map_particle_fragment:Sm,map_particle_pars_fragment:Tm,metalnessmap_fragment:Em,metalnessmap_pars_fragment:Am,morphcolor_vertex:Cm,morphnormal_vertex:Rm,morphtarget_pars_vertex:Pm,morphtarget_vertex:Im,normal_fragment_begin:Lm,normal_fragment_maps:Dm,normal_pars_fragment:Nm,normal_pars_vertex:Um,normal_vertex:Fm,normalmap_pars_fragment:Om,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:km,iridescence_pars_fragment:Vm,opaque_fragment:Hm,packing:Gm,premultiplied_alpha_fragment:Wm,project_vertex:qm,dithering_fragment:Xm,dithering_pars_fragment:Ym,roughnessmap_fragment:Zm,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:Qm,shadowmap_vertex:$m,shadowmask_pars_fragment:jm,skinbase_vertex:t0,skinning_pars_vertex:e0,skinning_vertex:n0,skinnormal_vertex:i0,specularmap_fragment:s0,specularmap_pars_fragment:r0,tonemapping_fragment:a0,tonemapping_pars_fragment:o0,transmission_fragment:c0,transmission_pars_fragment:l0,uv_pars_fragment:h0,uv_pars_vertex:u0,uv_vertex:d0,worldpos_vertex:f0,background_vert:p0,background_frag:m0,backgroundCube_vert:g0,backgroundCube_frag:x0,cube_vert:v0,cube_frag:_0,depth_vert:y0,depth_frag:M0,distanceRGBA_vert:b0,distanceRGBA_frag:w0,equirect_vert:S0,equirect_frag:T0,linedashed_vert:E0,linedashed_frag:A0,meshbasic_vert:C0,meshbasic_frag:R0,meshlambert_vert:P0,meshlambert_frag:I0,meshmatcap_vert:L0,meshmatcap_frag:D0,meshnormal_vert:N0,meshnormal_frag:U0,meshphong_vert:F0,meshphong_frag:O0,meshphysical_vert:z0,meshphysical_frag:B0,meshtoon_vert:k0,meshtoon_frag:V0,points_vert:H0,points_frag:G0,shadow_vert:W0,shadow_frag:q0,sprite_vert:X0,sprite_frag:Y0},Tt={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},ui={basic:{uniforms:Sn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Sn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Se(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Sn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Sn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Sn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Se(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Sn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Sn([Tt.points,Tt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Sn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Sn([Tt.common,Tt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Sn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Sn([Tt.sprite,Tt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:Sn([Tt.common,Tt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:Sn([Tt.lights,Tt.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};ui.physical={uniforms:Sn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var Ka={r:0,b:0,g:0};function Z0(i,t,e,n,s,r,o){let a=new Se(0),c=r===!0?0:1,l,h,d=null,f=0,g=null;function x(p,u){let w=!1,v=u.isScene===!0?u.background:null;v&&v.isTexture&&(v=(u.backgroundBlurriness>0?e:t).get(v)),v===null?_(a,c):v&&v.isColor&&(_(v,1),w=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Lo)?(h===void 0&&(h=new ye(new Cs(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:Sr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(z,F,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=Be.getTransfer(v.colorSpace)!==Xe,(d!==v||f!==v.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,d=v,f=v.version,g=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ye(new Rs(2,2),new Ce({name:"BackgroundMaterial",uniforms:Sr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,l.material.toneMapped=Be.getTransfer(v.colorSpace)!==Xe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||f!==v.version||g!==i.toneMapping)&&(l.material.needsUpdate=!0,d=v,f=v.version,g=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function _(p,u){p.getRGB(Ka,hd(i)),n.buffers.color.setClear(Ka.r,Ka.g,Ka.b,u,o)}return{getClearColor:function(){return a},setClearColor:function(p,u=1){a.set(p),c=u,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,_(a,c)},render:x}}function J0(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=p(null),l=c,h=!1;function d(B,X,nt,ot,rt){let st=!1;if(o){let dt=_(ot,nt,X);l!==dt&&(l=dt,g(l.object)),st=u(B,ot,nt,rt),st&&w(B,ot,nt,rt)}else{let dt=X.wireframe===!0;(l.geometry!==ot.id||l.program!==nt.id||l.wireframe!==dt)&&(l.geometry=ot.id,l.program=nt.id,l.wireframe=dt,st=!0)}rt!==null&&e.update(rt,i.ELEMENT_ARRAY_BUFFER),(st||h)&&(h=!1,Q(B,X,nt,ot),rt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(rt).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function g(B){return n.isWebGL2?i.bindVertexArray(B):r.bindVertexArrayOES(B)}function x(B){return n.isWebGL2?i.deleteVertexArray(B):r.deleteVertexArrayOES(B)}function _(B,X,nt){let ot=nt.wireframe===!0,rt=a[B.id];rt===void 0&&(rt={},a[B.id]=rt);let st=rt[X.id];st===void 0&&(st={},rt[X.id]=st);let dt=st[ot];return dt===void 0&&(dt=p(f()),st[ot]=dt),dt}function p(B){let X=[],nt=[],ot=[];for(let rt=0;rt<s;rt++)X[rt]=0,nt[rt]=0,ot[rt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:nt,attributeDivisors:ot,object:B,attributes:{},index:null}}function u(B,X,nt,ot){let rt=l.attributes,st=X.attributes,dt=0,vt=nt.getAttributes();for(let Lt in vt)if(vt[Lt].location>=0){let ct=rt[Lt],Ct=st[Lt];if(Ct===void 0&&(Lt==="instanceMatrix"&&B.instanceMatrix&&(Ct=B.instanceMatrix),Lt==="instanceColor"&&B.instanceColor&&(Ct=B.instanceColor)),ct===void 0||ct.attribute!==Ct||Ct&&ct.data!==Ct.data)return!0;dt++}return l.attributesNum!==dt||l.index!==ot}function w(B,X,nt,ot){let rt={},st=X.attributes,dt=0,vt=nt.getAttributes();for(let Lt in vt)if(vt[Lt].location>=0){let ct=st[Lt];ct===void 0&&(Lt==="instanceMatrix"&&B.instanceMatrix&&(ct=B.instanceMatrix),Lt==="instanceColor"&&B.instanceColor&&(ct=B.instanceColor));let Ct={};Ct.attribute=ct,ct&&ct.data&&(Ct.data=ct.data),rt[Lt]=Ct,dt++}l.attributes=rt,l.attributesNum=dt,l.index=ot}function v(){let B=l.newAttributes;for(let X=0,nt=B.length;X<nt;X++)B[X]=0}function I(B){z(B,0)}function z(B,X){let nt=l.newAttributes,ot=l.enabledAttributes,rt=l.attributeDivisors;nt[B]=1,ot[B]===0&&(i.enableVertexAttribArray(B),ot[B]=1),rt[B]!==X&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](B,X),rt[B]=X)}function F(){let B=l.newAttributes,X=l.enabledAttributes;for(let nt=0,ot=X.length;nt<ot;nt++)X[nt]!==B[nt]&&(i.disableVertexAttribArray(nt),X[nt]=0)}function U(B,X,nt,ot,rt,st,dt){dt===!0?i.vertexAttribIPointer(B,X,nt,rt,st):i.vertexAttribPointer(B,X,nt,ot,rt,st)}function Q(B,X,nt,ot){if(n.isWebGL2===!1&&(B.isInstancedMesh||ot.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let rt=ot.attributes,st=nt.getAttributes(),dt=X.defaultAttributeValues;for(let vt in st){let Lt=st[vt];if(Lt.location>=0){let j=rt[vt];if(j===void 0&&(vt==="instanceMatrix"&&B.instanceMatrix&&(j=B.instanceMatrix),vt==="instanceColor"&&B.instanceColor&&(j=B.instanceColor)),j!==void 0){let ct=j.normalized,Ct=j.itemSize,Gt=e.get(j);if(Gt===void 0)continue;let Bt=Gt.buffer,he=Gt.type,ne=Gt.bytesPerElement,Qt=n.isWebGL2===!0&&(he===i.INT||he===i.UNSIGNED_INT||j.gpuType===$u);if(j.isInterleavedBufferAttribute){let xe=j.data,q=xe.stride,Ne=j.offset;if(xe.isInstancedInterleavedBuffer){for(let Zt=0;Zt<Lt.locationSize;Zt++)z(Lt.location+Zt,xe.meshPerAttribute);B.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Zt=0;Zt<Lt.locationSize;Zt++)I(Lt.location+Zt);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let Zt=0;Zt<Lt.locationSize;Zt++)U(Lt.location+Zt,Ct/Lt.locationSize,he,ct,q*ne,(Ne+Ct/Lt.locationSize*Zt)*ne,Qt)}else{if(j.isInstancedBufferAttribute){for(let xe=0;xe<Lt.locationSize;xe++)z(Lt.location+xe,j.meshPerAttribute);B.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let xe=0;xe<Lt.locationSize;xe++)I(Lt.location+xe);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let xe=0;xe<Lt.locationSize;xe++)U(Lt.location+xe,Ct/Lt.locationSize,he,ct,Ct*ne,Ct/Lt.locationSize*xe*ne,Qt)}}else if(dt!==void 0){let ct=dt[vt];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(Lt.location,ct);break;case 3:i.vertexAttrib3fv(Lt.location,ct);break;case 4:i.vertexAttrib4fv(Lt.location,ct);break;default:i.vertexAttrib1fv(Lt.location,ct)}}}}F()}function b(){it();for(let B in a){let X=a[B];for(let nt in X){let ot=X[nt];for(let rt in ot)x(ot[rt].object),delete ot[rt];delete X[nt]}delete a[B]}}function M(B){if(a[B.id]===void 0)return;let X=a[B.id];for(let nt in X){let ot=X[nt];for(let rt in ot)x(ot[rt].object),delete ot[rt];delete X[nt]}delete a[B.id]}function A(B){for(let X in a){let nt=a[X];if(nt[B.id]===void 0)continue;let ot=nt[B.id];for(let rt in ot)x(ot[rt].object),delete ot[rt];delete nt[B.id]}}function it(){at(),h=!0,l!==c&&(l=c,g(l.object))}function at(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:it,resetDefaultState:at,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:I,disableUnusedAttributes:F}}function K0(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,d){i.drawArrays(r,h,d),e.update(d,r,1)}function c(h,d,f){if(f===0)return;let g,x;if(s)g=i,x="drawArraysInstanced";else if(g=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",g===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[x](r,h,d,f),e.update(d,r,f)}function l(h,d,f){if(f===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<f;x++)this.render(h[x],d[x]);else{g.multiDrawArraysWEBGL(r,h,0,d,0,f);let x=0;for(let _=0;_<f;_++)x+=d[_];e.update(x,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Q0(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),u=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,I=o||t.has("OES_texture_float"),z=v&&I,F=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:f,maxTextureSize:g,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:p,maxVaryings:u,maxFragmentUniforms:w,vertexTextures:v,floatFragmentTextures:I,floatVertexTextures:z,maxSamples:F}}function $0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ti,a=new _e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let g=d.length!==0||f||n!==0||s;return s=f,n=d.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,g){let x=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,u=i.get(d);if(!s||x===null||x.length===0||r&&!p)r?h(null):l();else{let w=r?0:n,v=w*4,I=u.clippingState||null;c.value=I,I=h(x,f,v,g);for(let z=0;z!==v;++z)I[z]=e[z];u.clippingState=I,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,g,x){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=c.value,x!==!0||p===null){let u=g+_*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<u)&&(p=new Float32Array(u));for(let v=0,I=g;v!==_;++v,I+=4)o.copy(d[v]).applyMatrix4(w,a),o.normal.toArray(p,I),p[I+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function j0(i){let t=new WeakMap;function e(o,a){return a===Qc?o.mapping=yr:a===$c&&(o.mapping=Mr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qc||a===$c)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new al(c.height/2);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ol=class extends yo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pr=4,vu=[.125,.215,.35,.446,.526,.582],Ms=20,Gc=new ol,_u=new Se,Wc=null,qc=0,Xc=0,_s=(1+Math.sqrt(5))/2,lr=1/_s,yu=[new k(1,1,1),new k(-1,1,1),new k(1,1,-1),new k(-1,1,-1),new k(0,_s,lr),new k(0,_s,-lr),new k(lr,0,_s),new k(-lr,0,_s),new k(_s,lr,0),new k(-_s,lr,0)],wo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Wc=this._renderer.getRenderTarget(),qc=this._renderer.getActiveCubeFace(),Xc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wc,qc,Xc),t.scissorTest=!1,Qa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===yr||t.mapping===Mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wc=this._renderer.getRenderTarget(),qc=this._renderer.getActiveCubeFace(),Xc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Ii,format:ni,colorSpace:ii,depthBuffer:!1},s=Mu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tg(r)),this._blurMaterial=eg(r,t,e)}return s}_compileMaterial(t){let e=new ye(this._lodPlanes[0],t);this._renderer.compile(e,Gc)}_sceneToCubeUV(t,e,n,s){let a=new En(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(_u),h.toneMapping=Ki,h.autoClear=!1;let g=new ns({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),x=new ye(new Cs,g),_=!1,p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,_=!0):(g.color.copy(_u),_=!0);for(let u=0;u<6;u++){let w=u%3;w===0?(a.up.set(0,c[u],0),a.lookAt(l[u],0,0)):w===1?(a.up.set(0,0,c[u]),a.lookAt(0,l[u],0)):(a.up.set(0,c[u],0),a.lookAt(0,0,l[u]));let v=this._cubeSize;Qa(s,w*v,u>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===yr||t.mapping===Mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Qa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Gc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=yu[(s-1)%yu.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new ye(this._lodPlanes[s],l),f=l.uniforms,g=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*Ms-1),_=r/x,p=isFinite(r)?1+Math.floor(h*_):Ms;p>Ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ms}`);let u=[],w=0;for(let U=0;U<Ms;++U){let Q=U/_,b=Math.exp(-Q*Q/2);u.push(b),U===0?w+=b:U<p&&(w+=2*b)}for(let U=0;U<u.length;U++)u[U]=u[U]/w;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=x,f.mipInt.value=v-n;let I=this._sizeLods[s],z=3*I*(s>v-pr?s-v+pr:0),F=4*(this._cubeSize-I);Qa(e,z,F,3*I,2*I),c.setRenderTarget(e),c.render(d,Gc)}};function tg(i){let t=[],e=[],n=[],s=i,r=i-pr+1+vu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-pr?c=vu[o-i+pr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],g=6,x=6,_=3,p=2,u=1,w=new Float32Array(_*x*g),v=new Float32Array(p*x*g),I=new Float32Array(u*x*g);for(let F=0;F<g;F++){let U=F%3*2/3-1,Q=F>2?0:-1,b=[U,Q,0,U+2/3,Q,0,U+2/3,Q+1,0,U,Q,0,U+2/3,Q+1,0,U,Q+1,0];w.set(b,_*x*F),v.set(f,p*x*F);let M=[F,F,F,F,F,F];I.set(M,u*x*F)}let z=new Ee;z.setAttribute("position",new Ie(w,_)),z.setAttribute("uv",new Ie(v,p)),z.setAttribute("faceIndex",new Ie(I,u)),t.push(z),s>pr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mu(i,t,e){let n=new si(i,t,e);return n.texture.mapping=Lo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function eg(i,t,e){let n=new Float32Array(Ms),s=new k(0,1,0);return new Ce({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function bu(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function wu(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Ol(){return`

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
	`}function ng(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Qc||c===$c,h=c===yr||c===Mr;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=t.get(a);return e===null&&(e=new wo(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),t.set(a,d),d.texture}else{if(t.has(a))return t.get(a).texture;{let d=a.image;if(l&&d&&d.height>0||h&&d&&s(d)){e===null&&(e=new wo(i));let f=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ig(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function sg(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);for(let x in f.morphAttributes){let _=f.morphAttributes[x];for(let p=0,u=_.length;p<u;p++)t.remove(_[p])}f.removeEventListener("dispose",o),delete s[f.id];let g=r.get(f);g&&(t.remove(g),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let x in f)t.update(f[x],i.ARRAY_BUFFER);let g=d.morphAttributes;for(let x in g){let _=g[x];for(let p=0,u=_.length;p<u;p++)t.update(_[p],i.ARRAY_BUFFER)}}function l(d){let f=[],g=d.index,x=d.attributes.position,_=0;if(g!==null){let w=g.array;_=g.version;for(let v=0,I=w.length;v<I;v+=3){let z=w[v+0],F=w[v+1],U=w[v+2];f.push(z,F,F,U,U,z)}}else if(x!==void 0){let w=x.array;_=x.version;for(let v=0,I=w.length/3-1;v<I;v+=3){let z=v+0,F=v+1,U=v+2;f.push(z,F,F,U,U,z)}}else return;let p=new(od(f)?_o:vo)(f,1);p.version=_;let u=r.get(d);u&&t.remove(u),r.set(d,p)}function h(d){let f=r.get(d);if(f){let g=d.index;g!==null&&f.version<g.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function rg(i,t,e,n){let s=n.isWebGL2,r;function o(g){r=g}let a,c;function l(g){a=g.type,c=g.bytesPerElement}function h(g,x){i.drawElements(r,x,a,g*c),e.update(x,r,1)}function d(g,x,_){if(_===0)return;let p,u;if(s)p=i,u="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[u](r,x,a,g*c,_),e.update(x,r,_)}function f(g,x,_){if(_===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<_;u++)this.render(g[u]/c,x[u]);else{p.multiDrawElementsWEBGL(r,x,0,a,g,0,_);let u=0;for(let w=0;w<_;w++)u+=x[w];e.update(u,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=d,this.renderMultiDraw=f}function ag(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function og(i,t){return i[0]-t[0]}function cg(i,t){return Math.abs(t[1])-Math.abs(i[1])}function lg(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new sn,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,d){let f=l.morphTargetInfluences;if(t.isWebGL2===!0){let g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=g!==void 0?g.length:0,_=r.get(h);if(_===void 0||_.count!==x){let B=function(){it.dispose(),r.delete(h),h.removeEventListener("dispose",B)};_!==void 0&&_.texture.dispose();let w=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,I=h.morphAttributes.color!==void 0,z=h.morphAttributes.position||[],F=h.morphAttributes.normal||[],U=h.morphAttributes.color||[],Q=0;w===!0&&(Q=1),v===!0&&(Q=2),I===!0&&(Q=3);let b=h.attributes.position.count*Q,M=1;b>t.maxTextureSize&&(M=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*M*4*x),it=new go(A,b,M,x);it.type=Zi,it.needsUpdate=!0;let at=Q*4;for(let X=0;X<x;X++){let nt=z[X],ot=F[X],rt=U[X],st=b*M*4*X;for(let dt=0;dt<nt.count;dt++){let vt=dt*at;w===!0&&(o.fromBufferAttribute(nt,dt),A[st+vt+0]=o.x,A[st+vt+1]=o.y,A[st+vt+2]=o.z,A[st+vt+3]=0),v===!0&&(o.fromBufferAttribute(ot,dt),A[st+vt+4]=o.x,A[st+vt+5]=o.y,A[st+vt+6]=o.z,A[st+vt+7]=0),I===!0&&(o.fromBufferAttribute(rt,dt),A[st+vt+8]=o.x,A[st+vt+9]=o.y,A[st+vt+10]=o.z,A[st+vt+11]=rt.itemSize===4?o.w:1)}}_={count:x,texture:it,size:new te(b,M)},r.set(h,_),h.addEventListener("dispose",B)}let p=0;for(let w=0;w<f.length;w++)p+=f[w];let u=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(i,"morphTargetBaseInfluence",u),d.getUniforms().setValue(i,"morphTargetInfluences",f),d.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),d.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let g=f===void 0?0:f.length,x=n[h.id];if(x===void 0||x.length!==g){x=[];for(let v=0;v<g;v++)x[v]=[v,0];n[h.id]=x}for(let v=0;v<g;v++){let I=x[v];I[0]=v,I[1]=f[v]}x.sort(cg);for(let v=0;v<8;v++)v<g&&x[v][1]?(a[v][0]=x[v][0],a[v][1]=x[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(og);let _=h.morphAttributes.position,p=h.morphAttributes.normal,u=0;for(let v=0;v<8;v++){let I=a[v],z=I[0],F=I[1];z!==Number.MAX_SAFE_INTEGER&&F?(_&&h.getAttribute("morphTarget"+v)!==_[z]&&h.setAttribute("morphTarget"+v,_[z]),p&&h.getAttribute("morphNormal"+v)!==p[z]&&h.setAttribute("morphNormal"+v,p[z]),s[v]=F,u+=F):(_&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),p&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let w=h.morphTargetsRelative?1:1-u;d.getUniforms().setValue(i,"morphTargetBaseInfluence",w),d.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function hg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var So=class extends kn{constructor(t,e,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:Ss,h!==Ss&&h!==br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ss&&(n=Yi),n===void 0&&h===br&&(n=ws),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:pn,this.minFilter=c!==void 0?c:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},dd=new kn,fd=new So(1,1);fd.compareFunction=ad;var pd=new go,md=new Qr,gd=new Mo,Su=[],Tu=[],Eu=new Float32Array(16),Au=new Float32Array(9),Cu=new Float32Array(4);function Rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Su[s];if(r===void 0&&(r=new Float32Array(s),Su[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function No(i,t){let e=Tu[t];e===void 0&&(e=new Int32Array(t),Tu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ug(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function mg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;Cu.set(n),i.uniformMatrix2fv(this.addr,!1,Cu),on(e,n)}}function gg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;Au.set(n),i.uniformMatrix3fv(this.addr,!1,Au),on(e,n)}}function xg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;Eu.set(n),i.uniformMatrix4fv(this.addr,!1,Eu),on(e,n)}}function vg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function bg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function Eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?fd:dd;e.setTexture2D(t||r,s)}function Ag(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||md,s)}function Cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||gd,s)}function Rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pd,s)}function Pg(i){switch(i){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return xg;case 5124:case 35670:return vg;case 35667:case 35671:return _g;case 35668:case 35672:return yg;case 35669:case 35673:return Mg;case 5125:return bg;case 36294:return wg;case 36295:return Sg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Rg}}function Ig(i,t){i.uniform1fv(this.addr,t)}function Lg(i,t){let e=Rr(t,this.size,2);i.uniform2fv(this.addr,e)}function Dg(i,t){let e=Rr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ng(i,t){let e=Rr(t,this.size,4);i.uniform4fv(this.addr,e)}function Ug(i,t){let e=Rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fg(i,t){let e=Rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Og(i,t){let e=Rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zg(i,t){i.uniform1iv(this.addr,t)}function Bg(i,t){i.uniform2iv(this.addr,t)}function kg(i,t){i.uniform3iv(this.addr,t)}function Vg(i,t){i.uniform4iv(this.addr,t)}function Hg(i,t){i.uniform1uiv(this.addr,t)}function Gg(i,t){i.uniform2uiv(this.addr,t)}function Wg(i,t){i.uniform3uiv(this.addr,t)}function qg(i,t){i.uniform4uiv(this.addr,t)}function Xg(i,t,e){let n=this.cache,s=t.length,r=No(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||dd,r[o])}function Yg(i,t,e){let n=this.cache,s=t.length,r=No(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||md,r[o])}function Zg(i,t,e){let n=this.cache,s=t.length,r=No(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||gd,r[o])}function Jg(i,t,e){let n=this.cache,s=t.length,r=No(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||pd,r[o])}function Kg(i){switch(i){case 5126:return Ig;case 35664:return Lg;case 35665:return Dg;case 35666:return Ng;case 35674:return Ug;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return zg;case 35667:case 35671:return Bg;case 35668:case 35672:return kg;case 35669:case 35673:return Vg;case 5125:return Hg;case 36294:return Gg;case 36295:return Wg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Jg}}var cl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pg(e.type)}},ll=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kg(e.type)}},hl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Yc=/(\w+)(\])?(\[|\.)?/g;function Ru(i,t){i.seq.push(t),i.map[t.id]=t}function Qg(i,t,e){let n=i.name,s=n.length;for(Yc.lastIndex=0;;){let r=Yc.exec(n),o=Yc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ru(e,l===void 0?new cl(a,i,t):new ll(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new hl(a),Ru(e,d)),e=d}}}var vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Qg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Pu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var $g=37297,jg=0;function tx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function ex(i){let t=Be.getPrimaries(Be.workingColorSpace),e=Be.getPrimaries(i),n;switch(t===e?n="":t===ho&&e===lo?n="LinearDisplayP3ToLinearSRGB":t===lo&&e===ho&&(n="LinearSRGBToLinearDisplayP3"),i){case ii:case Do:return[n,"LinearTransferOETF"];case mn:case Fl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+tx(i.getShaderSource(t),o)}else return s}function nx(i,t){let e=ex(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function ix(i,t){let e;switch(t){case vf:e="Linear";break;case _f:e="Reinhard";break;case yf:e="OptimizedCineon";break;case Mf:e="ACESFilmic";break;case wf:e="AgX";break;case bf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function sx(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(mr).join(`
`)}function rx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(mr).join(`
`)}function ax(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ox(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function mr(i){return i!==""}function Lu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Du(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ul(i){return i.replace(cx,hx)}var lx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function hx(i,t){let e=ge[t];if(e===void 0){let n=lx.get(t);if(n!==void 0)e=ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ul(e)}var ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nu(i){return i.replace(ux,dx)}function dx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uu(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function fx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ju?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Yd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(t="SHADOWMAP_TYPE_VSM"),t}function px(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case yr:case Mr:t="ENVMAP_TYPE_CUBE";break;case Lo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Mr:t="ENVMAP_MODE_REFRACTION";break}return t}function gx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ku:t="ENVMAP_BLENDING_MULTIPLY";break;case gf:t="ENVMAP_BLENDING_MIX";break;case xf:t="ENVMAP_BLENDING_ADD";break}return t}function xx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function vx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=fx(e),l=px(e),h=mx(e),d=gx(e),f=xx(e),g=e.isWebGL2?"":sx(e),x=rx(e),_=ax(r),p=s.createProgram(),u,w,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(mr).join(`
`),u.length>0&&(u+=`
`),w=[g,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(mr).join(`
`),w.length>0&&(w+=`
`)):(u=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),w=[g,Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?ge.tonemapping_pars_fragment:"",e.toneMapping!==Ki?ix("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,nx("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mr).join(`
`)),o=ul(o),o=Lu(o,e),o=Du(o,e),a=ul(a),a=Lu(a,e),a=Du(a,e),o=Nu(o),a=Nu(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,u=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,w=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+w);let I=v+u+o,z=v+w+a,F=Pu(s,s.VERTEX_SHADER,I),U=Pu(s,s.FRAGMENT_SHADER,z);s.attachShader(p,F),s.attachShader(p,U),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function Q(it){if(i.debug.checkShaderErrors){let at=s.getProgramInfoLog(p).trim(),B=s.getShaderInfoLog(F).trim(),X=s.getShaderInfoLog(U).trim(),nt=!0,ot=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,F,U);else{let rt=Iu(s,F,"vertex"),st=Iu(s,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+at+`
`+rt+`
`+st)}else at!==""?console.warn("THREE.WebGLProgram: Program Info Log:",at):(B===""||X==="")&&(ot=!1);ot&&(it.diagnostics={runnable:nt,programLog:at,vertexShader:{log:B,prefix:u},fragmentShader:{log:X,prefix:w}})}s.deleteShader(F),s.deleteShader(U),b=new vr(s,p),M=ox(s,p)}let b;this.getUniforms=function(){return b===void 0&&Q(this),b};let M;this.getAttributes=function(){return M===void 0&&Q(this),M};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,$g)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=F,this.fragmentShader=U,this}var _x=0,dl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fl(t),e.set(t,n)),n}},fl=class{constructor(t){this.id=_x++,this.code=t,this.usedTimes=0}};function yx(i,t,e,n,s,r,o){let a=new $r,c=new dl,l=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,f=s.vertexTextures,g=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return b===0?"uv":`uv${b}`}function p(b,M,A,it,at){let B=it.fog,X=at.geometry,nt=b.isMeshStandardMaterial?it.environment:null,ot=(b.isMeshStandardMaterial?e:t).get(b.envMap||nt),rt=ot&&ot.mapping===Lo?ot.image.height:null,st=x[b.type];b.precision!==null&&(g=s.getMaxPrecision(b.precision),g!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));let dt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,vt=dt!==void 0?dt.length:0,Lt=0;X.morphAttributes.position!==void 0&&(Lt=1),X.morphAttributes.normal!==void 0&&(Lt=2),X.morphAttributes.color!==void 0&&(Lt=3);let j,ct,Ct,Gt;if(st){let cn=ui[st];j=cn.vertexShader,ct=cn.fragmentShader}else j=b.vertexShader,ct=b.fragmentShader,c.update(b),Ct=c.getVertexShaderID(b),Gt=c.getFragmentShaderID(b);let Bt=i.getRenderTarget(),he=at.isInstancedMesh===!0,ne=at.isBatchedMesh===!0,Qt=!!b.map,xe=!!b.matcap,q=!!ot,Ne=!!b.aoMap,Zt=!!b.lightMap,ce=!!b.bumpMap,kt=!!b.normalMap,Ue=!!b.displacementMap,Ht=!!b.emissiveMap,E=!!b.metalnessMap,y=!!b.roughnessMap,Y=b.anisotropy>0,xt=b.clearcoat>0,ht=b.iridescence>0,gt=b.sheen>0,Vt=b.transmission>0,Rt=Y&&!!b.anisotropyMap,Ft=xt&&!!b.clearcoatMap,Jt=xt&&!!b.clearcoatNormalMap,ue=xt&&!!b.clearcoatRoughnessMap,ut=ht&&!!b.iridescenceMap,Re=ht&&!!b.iridescenceThicknessMap,de=gt&&!!b.sheenColorMap,ie=gt&&!!b.sheenRoughnessMap,Wt=!!b.specularMap,zt=!!b.specularColorMap,se=!!b.specularIntensityMap,Ae=Vt&&!!b.transmissionMap,Ye=Vt&&!!b.thicknessMap,fe=!!b.gradientMap,bt=!!b.alphaMap,O=b.alphaTest>0,St=!!b.alphaHash,wt=!!b.extensions,qt=!!X.attributes.uv1,Xt=!!X.attributes.uv2,be=!!X.attributes.uv3,we=Ki;return b.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(we=i.toneMapping),{isWebGL2:h,shaderID:st,shaderType:b.type,shaderName:b.name,vertexShader:j,fragmentShader:ct,defines:b.defines,customVertexShaderID:Ct,customFragmentShaderID:Gt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:ne,instancing:he,instancingColor:he&&at.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:ii,map:Qt,matcap:xe,envMap:q,envMapMode:q&&ot.mapping,envMapCubeUVHeight:rt,aoMap:Ne,lightMap:Zt,bumpMap:ce,normalMap:kt,displacementMap:f&&Ue,emissiveMap:Ht,normalMapObjectSpace:kt&&b.normalMapType===Uf,normalMapTangentSpace:kt&&b.normalMapType===Nf,metalnessMap:E,roughnessMap:y,anisotropy:Y,anisotropyMap:Rt,clearcoat:xt,clearcoatMap:Ft,clearcoatNormalMap:Jt,clearcoatRoughnessMap:ue,iridescence:ht,iridescenceMap:ut,iridescenceThicknessMap:Re,sheen:gt,sheenColorMap:de,sheenRoughnessMap:ie,specularMap:Wt,specularColorMap:zt,specularIntensityMap:se,transmission:Vt,transmissionMap:Ae,thicknessMap:Ye,gradientMap:fe,opaque:b.transparent===!1&&b.blending===gr,alphaMap:bt,alphaTest:O,alphaHash:St,combine:b.combine,mapUv:Qt&&_(b.map.channel),aoMapUv:Ne&&_(b.aoMap.channel),lightMapUv:Zt&&_(b.lightMap.channel),bumpMapUv:ce&&_(b.bumpMap.channel),normalMapUv:kt&&_(b.normalMap.channel),displacementMapUv:Ue&&_(b.displacementMap.channel),emissiveMapUv:Ht&&_(b.emissiveMap.channel),metalnessMapUv:E&&_(b.metalnessMap.channel),roughnessMapUv:y&&_(b.roughnessMap.channel),anisotropyMapUv:Rt&&_(b.anisotropyMap.channel),clearcoatMapUv:Ft&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:de&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:ie&&_(b.sheenRoughnessMap.channel),specularMapUv:Wt&&_(b.specularMap.channel),specularColorMapUv:zt&&_(b.specularColorMap.channel),specularIntensityMapUv:se&&_(b.specularIntensityMap.channel),transmissionMapUv:Ae&&_(b.transmissionMap.channel),thicknessMapUv:Ye&&_(b.thicknessMap.channel),alphaMapUv:bt&&_(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(kt||Y),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,vertexUv1s:qt,vertexUv2s:Xt,vertexUv3s:be,pointsUvs:at.isPoints===!0&&!!X.attributes.uv&&(Qt||bt),fog:!!B,useFog:b.fog===!0,fogExp2:B&&B.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:at.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Lt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Qt&&b.map.isVideoTexture===!0&&Be.getTransfer(b.map.colorSpace)===Xe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ke,flipSided:b.side===yn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:wt&&b.extensions.derivatives===!0,extensionFragDepth:wt&&b.extensions.fragDepth===!0,extensionDrawBuffers:wt&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:wt&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:wt&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function u(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)M.push(A),M.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(w(M,b),v(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function w(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.isWebGL2&&a.enable(0),M.supportsVertexTextures&&a.enable(1),M.instancing&&a.enable(2),M.instancingColor&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.useLegacyLights&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),b.push(a.mask)}function I(b){let M=x[b.type],A;if(M){let it=ui[M];A=lp.clone(it.uniforms)}else A=b.uniforms;return A}function z(b,M){let A;for(let it=0,at=l.length;it<at;it++){let B=l[it];if(B.cacheKey===M){A=B,++A.usedTimes;break}}return A===void 0&&(A=new vx(i,M,b,r),l.push(A)),A}function F(b){if(--b.usedTimes===0){let M=l.indexOf(b);l[M]=l[l.length-1],l.pop(),b.destroy()}}function U(b){c.remove(b)}function Q(){c.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:I,acquireProgram:z,releaseProgram:F,releaseShaderCache:U,programs:l,dispose:Q}}function Mx(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function bx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Fu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ou(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,g,x,_,p){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:g,groupOrder:x,renderOrder:d.renderOrder,z:_,group:p},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=g,u.groupOrder=x,u.renderOrder=d.renderOrder,u.z=_,u.group=p),t++,u}function a(d,f,g,x,_,p){let u=o(d,f,g,x,_,p);g.transmission>0?n.push(u):g.transparent===!0?s.push(u):e.push(u)}function c(d,f,g,x,_,p){let u=o(d,f,g,x,_,p);g.transmission>0?n.unshift(u):g.transparent===!0?s.unshift(u):e.unshift(u)}function l(d,f){e.length>1&&e.sort(d||bx),n.length>1&&n.sort(f||Fu),s.length>1&&s.sort(f||Fu)}function h(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function wx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ou,i.set(n,[o])):s>=r.length?(o=new Ou,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Sx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Se};break;case"SpotLight":e={position:new k,direction:new k,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":e={color:new Se,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Tx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ex=0;function Ax(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Cx(i,t){let e=new Sx,n=Tx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new k);let r=new k,o=new rn,a=new rn;function c(h,d){let f=0,g=0,x=0;for(let it=0;it<9;it++)s.probe[it].set(0,0,0);let _=0,p=0,u=0,w=0,v=0,I=0,z=0,F=0,U=0,Q=0,b=0;h.sort(Ax);let M=d===!0?Math.PI:1;for(let it=0,at=h.length;it<at;it++){let B=h[it],X=B.color,nt=B.intensity,ot=B.distance,rt=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)f+=X.r*nt*M,g+=X.g*nt*M,x+=X.b*nt*M;else if(B.isLightProbe){for(let st=0;st<9;st++)s.probe[st].addScaledVector(B.sh.coefficients[st],nt);b++}else if(B.isDirectionalLight){let st=e.get(B);if(st.color.copy(B.color).multiplyScalar(B.intensity*M),B.castShadow){let dt=B.shadow,vt=n.get(B);vt.shadowBias=dt.bias,vt.shadowNormalBias=dt.normalBias,vt.shadowRadius=dt.radius,vt.shadowMapSize=dt.mapSize,s.directionalShadow[_]=vt,s.directionalShadowMap[_]=rt,s.directionalShadowMatrix[_]=B.shadow.matrix,I++}s.directional[_]=st,_++}else if(B.isSpotLight){let st=e.get(B);st.position.setFromMatrixPosition(B.matrixWorld),st.color.copy(X).multiplyScalar(nt*M),st.distance=ot,st.coneCos=Math.cos(B.angle),st.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),st.decay=B.decay,s.spot[u]=st;let dt=B.shadow;if(B.map&&(s.spotLightMap[U]=B.map,U++,dt.updateMatrices(B),B.castShadow&&Q++),s.spotLightMatrix[u]=dt.matrix,B.castShadow){let vt=n.get(B);vt.shadowBias=dt.bias,vt.shadowNormalBias=dt.normalBias,vt.shadowRadius=dt.radius,vt.shadowMapSize=dt.mapSize,s.spotShadow[u]=vt,s.spotShadowMap[u]=rt,F++}u++}else if(B.isRectAreaLight){let st=e.get(B);st.color.copy(X).multiplyScalar(nt),st.halfWidth.set(B.width*.5,0,0),st.halfHeight.set(0,B.height*.5,0),s.rectArea[w]=st,w++}else if(B.isPointLight){let st=e.get(B);if(st.color.copy(B.color).multiplyScalar(B.intensity*M),st.distance=B.distance,st.decay=B.decay,B.castShadow){let dt=B.shadow,vt=n.get(B);vt.shadowBias=dt.bias,vt.shadowNormalBias=dt.normalBias,vt.shadowRadius=dt.radius,vt.shadowMapSize=dt.mapSize,vt.shadowCameraNear=dt.camera.near,vt.shadowCameraFar=dt.camera.far,s.pointShadow[p]=vt,s.pointShadowMap[p]=rt,s.pointShadowMatrix[p]=B.shadow.matrix,z++}s.point[p]=st,p++}else if(B.isHemisphereLight){let st=e.get(B);st.skyColor.copy(B.color).multiplyScalar(nt*M),st.groundColor.copy(B.groundColor).multiplyScalar(nt*M),s.hemi[v]=st,v++}}w>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_FLOAT_1,s.rectAreaLTC2=Tt.LTC_FLOAT_2):(s.rectAreaLTC1=Tt.LTC_HALF_1,s.rectAreaLTC2=Tt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_FLOAT_1,s.rectAreaLTC2=Tt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_HALF_1,s.rectAreaLTC2=Tt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=g,s.ambient[2]=x;let A=s.hash;(A.directionalLength!==_||A.pointLength!==p||A.spotLength!==u||A.rectAreaLength!==w||A.hemiLength!==v||A.numDirectionalShadows!==I||A.numPointShadows!==z||A.numSpotShadows!==F||A.numSpotMaps!==U||A.numLightProbes!==b)&&(s.directional.length=_,s.spot.length=u,s.rectArea.length=w,s.point.length=p,s.hemi.length=v,s.directionalShadow.length=I,s.directionalShadowMap.length=I,s.pointShadow.length=z,s.pointShadowMap.length=z,s.spotShadow.length=F,s.spotShadowMap.length=F,s.directionalShadowMatrix.length=I,s.pointShadowMatrix.length=z,s.spotLightMatrix.length=F+U-Q,s.spotLightMap.length=U,s.numSpotLightShadowsWithMaps=Q,s.numLightProbes=b,A.directionalLength=_,A.pointLength=p,A.spotLength=u,A.rectAreaLength=w,A.hemiLength=v,A.numDirectionalShadows=I,A.numPointShadows=z,A.numSpotShadows=F,A.numSpotMaps=U,A.numLightProbes=b,s.version=Ex++)}function l(h,d){let f=0,g=0,x=0,_=0,p=0,u=d.matrixWorldInverse;for(let w=0,v=h.length;w<v;w++){let I=h[w];if(I.isDirectionalLight){let z=s.directional[f];z.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),z.direction.sub(r),z.direction.transformDirection(u),f++}else if(I.isSpotLight){let z=s.spot[x];z.position.setFromMatrixPosition(I.matrixWorld),z.position.applyMatrix4(u),z.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),z.direction.sub(r),z.direction.transformDirection(u),x++}else if(I.isRectAreaLight){let z=s.rectArea[_];z.position.setFromMatrixPosition(I.matrixWorld),z.position.applyMatrix4(u),a.identity(),o.copy(I.matrixWorld),o.premultiply(u),a.extractRotation(o),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),z.halfWidth.applyMatrix4(a),z.halfHeight.applyMatrix4(a),_++}else if(I.isPointLight){let z=s.point[g];z.position.setFromMatrixPosition(I.matrixWorld),z.position.applyMatrix4(u),g++}else if(I.isHemisphereLight){let z=s.hemi[p];z.direction.setFromMatrixPosition(I.matrixWorld),z.direction.transformDirection(u),p++}}}return{setup:c,setupView:l,state:s}}function zu(i,t){let e=new Cx(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(d){n.push(d)}function a(d){s.push(d)}function c(d){e.setup(n,d)}function l(d){e.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Rx(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new zu(i,t),e.set(r,[c])):o>=a.length?(c=new zu(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var pl=class extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ml=class extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ix=`uniform sampler2D shadow_pass;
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
}`;function Lx(i,t,e){let n=new bo,s=new te,r=new te,o=new sn,a=new pl({depthPacking:Df}),c=new ml,l={},h=e.maxTextureSize,d={[di]:yn,[yn]:di,[Ke]:Ke},f=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:Px,fragmentShader:Ix}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let x=new Ee;x.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ye(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ju;let u=this.type;this.render=function(F,U,Q){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||F.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),it=i.state;it.setBlending(Ji),it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);let at=u!==Ai&&this.type===Ai,B=u===Ai&&this.type!==Ai;for(let X=0,nt=F.length;X<nt;X++){let ot=F[X],rt=ot.shadow;if(rt===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(rt.autoUpdate===!1&&rt.needsUpdate===!1)continue;s.copy(rt.mapSize);let st=rt.getFrameExtents();if(s.multiply(st),r.copy(rt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,rt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,rt.mapSize.y=r.y)),rt.map===null||at===!0||B===!0){let vt=this.type!==Ai?{minFilter:pn,magFilter:pn}:{};rt.map!==null&&rt.map.dispose(),rt.map=new si(s.x,s.y,vt),rt.map.texture.name=ot.name+".shadowMap",rt.camera.updateProjectionMatrix()}i.setRenderTarget(rt.map),i.clear();let dt=rt.getViewportCount();for(let vt=0;vt<dt;vt++){let Lt=rt.getViewport(vt);o.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),it.viewport(o),rt.updateMatrices(ot,vt),n=rt.getFrustum(),I(U,Q,rt.camera,ot,this.type)}rt.isPointLightShadow!==!0&&this.type===Ai&&w(rt,Q),rt.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(b,M,A)};function w(F,U){let Q=t.update(_);f.defines.VSM_SAMPLES!==F.blurSamples&&(f.defines.VSM_SAMPLES=F.blurSamples,g.defines.VSM_SAMPLES=F.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new si(s.x,s.y)),f.uniforms.shadow_pass.value=F.map.texture,f.uniforms.resolution.value=F.mapSize,f.uniforms.radius.value=F.radius,i.setRenderTarget(F.mapPass),i.clear(),i.renderBufferDirect(U,null,Q,f,_,null),g.uniforms.shadow_pass.value=F.mapPass.texture,g.uniforms.resolution.value=F.mapSize,g.uniforms.radius.value=F.radius,i.setRenderTarget(F.map),i.clear(),i.renderBufferDirect(U,null,Q,g,_,null)}function v(F,U,Q,b){let M=null,A=Q.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(A!==void 0)M=A;else if(M=Q.isPointLight===!0?c:a,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let it=M.uuid,at=U.uuid,B=l[it];B===void 0&&(B={},l[it]=B);let X=B[at];X===void 0&&(X=M.clone(),B[at]=X,U.addEventListener("dispose",z)),M=X}if(M.visible=U.visible,M.wireframe=U.wireframe,b===Ai?M.side=U.shadowSide!==null?U.shadowSide:U.side:M.side=U.shadowSide!==null?U.shadowSide:d[U.side],M.alphaMap=U.alphaMap,M.alphaTest=U.alphaTest,M.map=U.map,M.clipShadows=U.clipShadows,M.clippingPlanes=U.clippingPlanes,M.clipIntersection=U.clipIntersection,M.displacementMap=U.displacementMap,M.displacementScale=U.displacementScale,M.displacementBias=U.displacementBias,M.wireframeLinewidth=U.wireframeLinewidth,M.linewidth=U.linewidth,Q.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let it=i.properties.get(M);it.light=Q}return M}function I(F,U,Q,b,M){if(F.visible===!1)return;if(F.layers.test(U.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&M===Ai)&&(!F.frustumCulled||n.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,F.matrixWorld);let at=t.update(F),B=F.material;if(Array.isArray(B)){let X=at.groups;for(let nt=0,ot=X.length;nt<ot;nt++){let rt=X[nt],st=B[rt.materialIndex];if(st&&st.visible){let dt=v(F,st,b,M);F.onBeforeShadow(i,F,U,Q,at,dt,rt),i.renderBufferDirect(Q,null,at,dt,F,rt),F.onAfterShadow(i,F,U,Q,at,dt,rt)}}}else if(B.visible){let X=v(F,B,b,M);F.onBeforeShadow(i,F,U,Q,at,X,null),i.renderBufferDirect(Q,null,at,X,F,null),F.onAfterShadow(i,F,U,Q,at,X,null)}}let it=F.children;for(let at=0,B=it.length;at<B;at++)I(it[at],U,Q,b,M)}function z(F){F.target.removeEventListener("dispose",z);for(let Q in l){let b=l[Q],M=F.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}function Dx(i,t,e){let n=e.isWebGL2;function s(){let O=!1,St=new sn,wt=null,qt=new sn(0,0,0,0);return{setMask:function(Xt){wt!==Xt&&!O&&(i.colorMask(Xt,Xt,Xt,Xt),wt=Xt)},setLocked:function(Xt){O=Xt},setClear:function(Xt,be,we,Le,cn){cn===!0&&(Xt*=Le,be*=Le,we*=Le),St.set(Xt,be,we,Le),qt.equals(St)===!1&&(i.clearColor(Xt,be,we,Le),qt.copy(St))},reset:function(){O=!1,wt=null,qt.set(-1,0,0,0)}}}function r(){let O=!1,St=null,wt=null,qt=null;return{setTest:function(Xt){Xt?ne(i.DEPTH_TEST):Qt(i.DEPTH_TEST)},setMask:function(Xt){St!==Xt&&!O&&(i.depthMask(Xt),St=Xt)},setFunc:function(Xt){if(wt!==Xt){switch(Xt){case lf:i.depthFunc(i.NEVER);break;case hf:i.depthFunc(i.ALWAYS);break;case uf:i.depthFunc(i.LESS);break;case ro:i.depthFunc(i.LEQUAL);break;case df:i.depthFunc(i.EQUAL);break;case ff:i.depthFunc(i.GEQUAL);break;case pf:i.depthFunc(i.GREATER);break;case mf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Xt}},setLocked:function(Xt){O=Xt},setClear:function(Xt){qt!==Xt&&(i.clearDepth(Xt),qt=Xt)},reset:function(){O=!1,St=null,wt=null,qt=null}}}function o(){let O=!1,St=null,wt=null,qt=null,Xt=null,be=null,we=null,Le=null,cn=null;return{setTest:function(Fe){O||(Fe?ne(i.STENCIL_TEST):Qt(i.STENCIL_TEST))},setMask:function(Fe){St!==Fe&&!O&&(i.stencilMask(Fe),St=Fe)},setFunc:function(Fe,je,Mn){(wt!==Fe||qt!==je||Xt!==Mn)&&(i.stencilFunc(Fe,je,Mn),wt=Fe,qt=je,Xt=Mn)},setOp:function(Fe,je,Mn){(be!==Fe||we!==je||Le!==Mn)&&(i.stencilOp(Fe,je,Mn),be=Fe,we=je,Le=Mn)},setLocked:function(Fe){O=Fe},setClear:function(Fe){cn!==Fe&&(i.clearStencil(Fe),cn=Fe)},reset:function(){O=!1,St=null,wt=null,qt=null,Xt=null,be=null,we=null,Le=null,cn=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,d=new WeakMap,f={},g={},x=new WeakMap,_=[],p=null,u=!1,w=null,v=null,I=null,z=null,F=null,U=null,Q=null,b=new Se(0,0,0),M=0,A=!1,it=null,at=null,B=null,X=null,nt=null,ot=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),rt=!1,st=0,dt=i.getParameter(i.VERSION);dt.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(dt)[1]),rt=st>=1):dt.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(dt)[1]),rt=st>=2);let vt=null,Lt={},j=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),Ct=new sn().fromArray(j),Gt=new sn().fromArray(ct);function Bt(O,St,wt,qt){let Xt=new Uint8Array(4),be=i.createTexture();i.bindTexture(O,be),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<wt;we++)n&&(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)?i.texImage3D(St,0,i.RGBA,1,1,qt,0,i.RGBA,i.UNSIGNED_BYTE,Xt):i.texImage2D(St+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Xt);return be}let he={};he[i.TEXTURE_2D]=Bt(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=Bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(he[i.TEXTURE_2D_ARRAY]=Bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=Bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),ne(i.DEPTH_TEST),c.setFunc(ro),Ht(!1),E(_h),ne(i.CULL_FACE),kt(Ji);function ne(O){f[O]!==!0&&(i.enable(O),f[O]=!0)}function Qt(O){f[O]!==!1&&(i.disable(O),f[O]=!1)}function xe(O,St){return g[O]!==St?(i.bindFramebuffer(O,St),g[O]=St,n&&(O===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=St),O===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=St)),!0):!1}function q(O,St){let wt=_,qt=!1;if(O)if(wt=x.get(St),wt===void 0&&(wt=[],x.set(St,wt)),O.isWebGLMultipleRenderTargets){let Xt=O.texture;if(wt.length!==Xt.length||wt[0]!==i.COLOR_ATTACHMENT0){for(let be=0,we=Xt.length;be<we;be++)wt[be]=i.COLOR_ATTACHMENT0+be;wt.length=Xt.length,qt=!0}}else wt[0]!==i.COLOR_ATTACHMENT0&&(wt[0]=i.COLOR_ATTACHMENT0,qt=!0);else wt[0]!==i.BACK&&(wt[0]=i.BACK,qt=!0);qt&&(e.isWebGL2?i.drawBuffers(wt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(wt))}function Ne(O){return p!==O?(i.useProgram(O),p=O,!0):!1}let Zt={[ys]:i.FUNC_ADD,[Zd]:i.FUNC_SUBTRACT,[Jd]:i.FUNC_REVERSE_SUBTRACT};if(n)Zt[bh]=i.MIN,Zt[wh]=i.MAX;else{let O=t.get("EXT_blend_minmax");O!==null&&(Zt[bh]=O.MIN_EXT,Zt[wh]=O.MAX_EXT)}let ce={[Kd]:i.ZERO,[Cr]:i.ONE,[Qd]:i.SRC_COLOR,[Kc]:i.SRC_ALPHA,[sf]:i.SRC_ALPHA_SATURATE,[ef]:i.DST_COLOR,[jd]:i.DST_ALPHA,[$d]:i.ONE_MINUS_SRC_COLOR,[ji]:i.ONE_MINUS_SRC_ALPHA,[nf]:i.ONE_MINUS_DST_COLOR,[tf]:i.ONE_MINUS_DST_ALPHA,[rf]:i.CONSTANT_COLOR,[af]:i.ONE_MINUS_CONSTANT_COLOR,[of]:i.CONSTANT_ALPHA,[cf]:i.ONE_MINUS_CONSTANT_ALPHA};function kt(O,St,wt,qt,Xt,be,we,Le,cn,Fe){if(O===Ji){u===!0&&(Qt(i.BLEND),u=!1);return}if(u===!1&&(ne(i.BLEND),u=!0),O!==Ar){if(O!==w||Fe!==A){if((v!==ys||F!==ys)&&(i.blendEquation(i.FUNC_ADD),v=ys,F=ys),Fe)switch(O){case gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _r:i.blendFunc(i.ONE,i.ONE);break;case yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _r:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}I=null,z=null,U=null,Q=null,b.set(0,0,0),M=0,w=O,A=Fe}return}Xt=Xt||St,be=be||wt,we=we||qt,(St!==v||Xt!==F)&&(i.blendEquationSeparate(Zt[St],Zt[Xt]),v=St,F=Xt),(wt!==I||qt!==z||be!==U||we!==Q)&&(i.blendFuncSeparate(ce[wt],ce[qt],ce[be],ce[we]),I=wt,z=qt,U=be,Q=we),(Le.equals(b)===!1||cn!==M)&&(i.blendColor(Le.r,Le.g,Le.b,cn),b.copy(Le),M=cn),w=O,A=!1}function Ue(O,St){O.side===Ke?Qt(i.CULL_FACE):ne(i.CULL_FACE);let wt=O.side===yn;St&&(wt=!wt),Ht(wt),O.blending===gr&&O.transparent===!1?kt(Ji):kt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),c.setFunc(O.depthFunc),c.setTest(O.depthTest),c.setMask(O.depthWrite),a.setMask(O.colorWrite);let qt=O.stencilWrite;l.setTest(qt),qt&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Y(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):Qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(O){it!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),it=O)}function E(O){O!==qd?(ne(i.CULL_FACE),O!==at&&(O===_h?i.cullFace(i.BACK):O===Xd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Qt(i.CULL_FACE),at=O}function y(O){O!==B&&(rt&&i.lineWidth(O),B=O)}function Y(O,St,wt){O?(ne(i.POLYGON_OFFSET_FILL),(X!==St||nt!==wt)&&(i.polygonOffset(St,wt),X=St,nt=wt)):Qt(i.POLYGON_OFFSET_FILL)}function xt(O){O?ne(i.SCISSOR_TEST):Qt(i.SCISSOR_TEST)}function ht(O){O===void 0&&(O=i.TEXTURE0+ot-1),vt!==O&&(i.activeTexture(O),vt=O)}function gt(O,St,wt){wt===void 0&&(vt===null?wt=i.TEXTURE0+ot-1:wt=vt);let qt=Lt[wt];qt===void 0&&(qt={type:void 0,texture:void 0},Lt[wt]=qt),(qt.type!==O||qt.texture!==St)&&(vt!==wt&&(i.activeTexture(wt),vt=wt),i.bindTexture(O,St||he[O]),qt.type=O,qt.texture=St)}function Vt(){let O=Lt[vt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ft(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Jt(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function de(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ie(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Wt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(O){Ct.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Ct.copy(O))}function Ae(O){Gt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Gt.copy(O))}function Ye(O,St){let wt=d.get(St);wt===void 0&&(wt=new WeakMap,d.set(St,wt));let qt=wt.get(O);qt===void 0&&(qt=i.getUniformBlockIndex(St,O.name),wt.set(O,qt))}function fe(O,St){let qt=d.get(St).get(O);h.get(St)!==qt&&(i.uniformBlockBinding(St,qt,O.__bindingPointIndex),h.set(St,qt))}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},vt=null,Lt={},g={},x=new WeakMap,_=[],p=null,u=!1,w=null,v=null,I=null,z=null,F=null,U=null,Q=null,b=new Se(0,0,0),M=0,A=!1,it=null,at=null,B=null,X=null,nt=null,Ct.set(0,0,i.canvas.width,i.canvas.height),Gt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:ne,disable:Qt,bindFramebuffer:xe,drawBuffers:q,useProgram:Ne,setBlending:kt,setMaterial:Ue,setFlipSided:Ht,setCullFace:E,setLineWidth:y,setPolygonOffset:Y,setScissorTest:xt,activeTexture:ht,bindTexture:gt,unbindTexture:Vt,compressedTexImage2D:Rt,compressedTexImage3D:Ft,texImage2D:Wt,texImage3D:zt,updateUBOMapping:Ye,uniformBlockBinding:fe,texStorage2D:de,texStorage3D:ie,texSubImage2D:Jt,texSubImage3D:ue,compressedTexSubImage2D:ut,compressedTexSubImage3D:Re,scissor:se,viewport:Ae,reset:bt}}function Nx(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,y){return g?new OffscreenCanvas(E,y):fo("canvas")}function _(E,y,Y,xt){let ht=1;if((E.width>xt||E.height>xt)&&(ht=xt/Math.max(E.width,E.height)),ht<1||y===!0)if(typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&E instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&E instanceof ImageBitmap){let gt=y?il:Math.floor,Vt=gt(ht*E.width),Rt=gt(ht*E.height);d===void 0&&(d=x(Vt,Rt));let Ft=Y?x(Vt,Rt):d;return Ft.width=Vt,Ft.height=Rt,Ft.getContext("2d").drawImage(E,0,0,Vt,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+Vt+"x"+Rt+")."),Ft}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E;return E}function p(E){return eu(E.width)&&eu(E.height)}function u(E){return a?!1:E.wrapS!==ei||E.wrapT!==ei||E.minFilter!==pn&&E.minFilter!==fn}function w(E,y){return E.generateMipmaps&&y&&E.minFilter!==pn&&E.minFilter!==fn}function v(E){i.generateMipmap(E)}function I(E,y,Y,xt,ht=!1){if(a===!1)return y;if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let gt=y;if(y===i.RED&&(Y===i.FLOAT&&(gt=i.R32F),Y===i.HALF_FLOAT&&(gt=i.R16F),Y===i.UNSIGNED_BYTE&&(gt=i.R8)),y===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(gt=i.R8UI),Y===i.UNSIGNED_SHORT&&(gt=i.R16UI),Y===i.UNSIGNED_INT&&(gt=i.R32UI),Y===i.BYTE&&(gt=i.R8I),Y===i.SHORT&&(gt=i.R16I),Y===i.INT&&(gt=i.R32I)),y===i.RG&&(Y===i.FLOAT&&(gt=i.RG32F),Y===i.HALF_FLOAT&&(gt=i.RG16F),Y===i.UNSIGNED_BYTE&&(gt=i.RG8)),y===i.RGBA){let Vt=ht?co:Be.getTransfer(xt);Y===i.FLOAT&&(gt=i.RGBA32F),Y===i.HALF_FLOAT&&(gt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(gt=Vt===Xe?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(gt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(gt=i.RGB5_A1)}return(gt===i.R16F||gt===i.R32F||gt===i.RG16F||gt===i.RG32F||gt===i.RGBA16F||gt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function z(E,y,Y){return w(E,Y)===!0||E.isFramebufferTexture&&E.minFilter!==pn&&E.minFilter!==fn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function F(E){return E===pn||E===Sh||E===xc?i.NEAREST:i.LINEAR}function U(E){let y=E.target;y.removeEventListener("dispose",U),b(y),y.isVideoTexture&&h.delete(y)}function Q(E){let y=E.target;y.removeEventListener("dispose",Q),A(y)}function b(E){let y=n.get(E);if(y.__webglInit===void 0)return;let Y=E.source,xt=f.get(Y);if(xt){let ht=xt[y.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&M(E),Object.keys(xt).length===0&&f.delete(Y)}n.remove(E)}function M(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let Y=E.source,xt=f.get(Y);delete xt[y.__cacheKey],o.memory.textures--}function A(E){let y=E.texture,Y=n.get(E),xt=n.get(y);if(xt.__webglTexture!==void 0&&(i.deleteTexture(xt.__webglTexture),o.memory.textures--),E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(Y.__webglFramebuffer[ht]))for(let gt=0;gt<Y.__webglFramebuffer[ht].length;gt++)i.deleteFramebuffer(Y.__webglFramebuffer[ht][gt]);else i.deleteFramebuffer(Y.__webglFramebuffer[ht]);Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer[ht])}else{if(Array.isArray(Y.__webglFramebuffer))for(let ht=0;ht<Y.__webglFramebuffer.length;ht++)i.deleteFramebuffer(Y.__webglFramebuffer[ht]);else i.deleteFramebuffer(Y.__webglFramebuffer);if(Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer)for(let ht=0;ht<Y.__webglColorRenderbuffer.length;ht++)Y.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(Y.__webglColorRenderbuffer[ht]);Y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Y.__webglDepthRenderbuffer)}if(E.isWebGLMultipleRenderTargets)for(let ht=0,gt=y.length;ht<gt;ht++){let Vt=n.get(y[ht]);Vt.__webglTexture&&(i.deleteTexture(Vt.__webglTexture),o.memory.textures--),n.remove(y[ht])}n.remove(y),n.remove(E)}let it=0;function at(){it=0}function B(){let E=it;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),it+=1,E}function X(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function nt(E,y){let Y=n.get(E);if(E.isVideoTexture&&Ue(E),E.isRenderTargetTexture===!1&&E.version>0&&Y.__version!==E.version){let xt=E.image;if(xt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(Y,E,y);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+y)}function ot(E,y){let Y=n.get(E);if(E.version>0&&Y.__version!==E.version){Ct(Y,E,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+y)}function rt(E,y){let Y=n.get(E);if(E.version>0&&Y.__version!==E.version){Ct(Y,E,y);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+y)}function st(E,y){let Y=n.get(E);if(E.version>0&&Y.__version!==E.version){Gt(Y,E,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+y)}let dt={[Jr]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[jc]:i.MIRRORED_REPEAT},vt={[pn]:i.NEAREST,[Sh]:i.NEAREST_MIPMAP_NEAREST,[xc]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Sf]:i.LINEAR_MIPMAP_NEAREST,[Kr]:i.LINEAR_MIPMAP_LINEAR},Lt={[Ff]:i.NEVER,[Hf]:i.ALWAYS,[Of]:i.LESS,[ad]:i.LEQUAL,[zf]:i.EQUAL,[Vf]:i.GEQUAL,[Bf]:i.GREATER,[kf]:i.NOTEQUAL};function j(E,y,Y){if(Y?(i.texParameteri(E,i.TEXTURE_WRAP_S,dt[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,dt[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,dt[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,vt[y.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,vt[y.minFilter])):(i.texParameteri(E,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(E,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(y.wrapS!==ei||y.wrapT!==ei)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(E,i.TEXTURE_MAG_FILTER,F(y.magFilter)),i.texParameteri(E,i.TEXTURE_MIN_FILTER,F(y.minFilter)),y.minFilter!==pn&&y.minFilter!==fn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Lt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let xt=t.get("EXT_texture_filter_anisotropic");if(y.magFilter===pn||y.minFilter!==xc&&y.minFilter!==Kr||y.type===Zi&&t.has("OES_texture_float_linear")===!1||a===!1&&y.type===Ii&&t.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||n.get(y).__currentAnisotropy)&&(i.texParameterf(E,xt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy)}}function ct(E,y){let Y=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",U));let xt=y.source,ht=f.get(xt);ht===void 0&&(ht={},f.set(xt,ht));let gt=X(y);if(gt!==E.__cacheKey){ht[gt]===void 0&&(ht[gt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ht[gt].usedTimes++;let Vt=ht[E.__cacheKey];Vt!==void 0&&(ht[E.__cacheKey].usedTimes--,Vt.usedTimes===0&&M(y)),E.__cacheKey=gt,E.__webglTexture=ht[gt].texture}return Y}function Ct(E,y,Y){let xt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(xt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(xt=i.TEXTURE_3D);let ht=ct(E,y),gt=y.source;e.bindTexture(xt,E.__webglTexture,i.TEXTURE0+Y);let Vt=n.get(gt);if(gt.version!==Vt.__version||ht===!0){e.activeTexture(i.TEXTURE0+Y);let Rt=Be.getPrimaries(Be.workingColorSpace),Ft=y.colorSpace===qn?null:Be.getPrimaries(y.colorSpace),Jt=y.colorSpace===qn||Rt===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let ue=u(y)&&p(y.image)===!1,ut=_(y.image,ue,!1,s.maxTextureSize);ut=Ht(y,ut);let Re=p(ut)||a,de=r.convert(y.format,y.colorSpace),ie=r.convert(y.type),Wt=I(y.internalFormat,de,ie,y.colorSpace,y.isVideoTexture);j(xt,y,Re);let zt,se=y.mipmaps,Ae=a&&y.isVideoTexture!==!0&&Wt!==sd,Ye=Vt.__version===void 0||ht===!0,fe=z(y,ut,Re);if(y.isDepthTexture)Wt=i.DEPTH_COMPONENT,a?y.type===Zi?Wt=i.DEPTH_COMPONENT32F:y.type===Yi?Wt=i.DEPTH_COMPONENT24:y.type===ws?Wt=i.DEPTH24_STENCIL8:Wt=i.DEPTH_COMPONENT16:y.type===Zi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===Ss&&Wt===i.DEPTH_COMPONENT&&y.type!==Ul&&y.type!==Yi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=Yi,ie=r.convert(y.type)),y.format===br&&Wt===i.DEPTH_COMPONENT&&(Wt=i.DEPTH_STENCIL,y.type!==ws&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=ws,ie=r.convert(y.type))),Ye&&(Ae?e.texStorage2D(i.TEXTURE_2D,1,Wt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,Wt,ut.width,ut.height,0,de,ie,null));else if(y.isDataTexture)if(se.length>0&&Re){Ae&&Ye&&e.texStorage2D(i.TEXTURE_2D,fe,Wt,se[0].width,se[0].height);for(let bt=0,O=se.length;bt<O;bt++)zt=se[bt],Ae?e.texSubImage2D(i.TEXTURE_2D,bt,0,0,zt.width,zt.height,de,ie,zt.data):e.texImage2D(i.TEXTURE_2D,bt,Wt,zt.width,zt.height,0,de,ie,zt.data);y.generateMipmaps=!1}else Ae?(Ye&&e.texStorage2D(i.TEXTURE_2D,fe,Wt,ut.width,ut.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut.width,ut.height,de,ie,ut.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,ut.width,ut.height,0,de,ie,ut.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ae&&Ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Wt,se[0].width,se[0].height,ut.depth);for(let bt=0,O=se.length;bt<O;bt++)zt=se[bt],y.format!==ni?de!==null?Ae?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,zt.width,zt.height,ut.depth,de,zt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,Wt,zt.width,zt.height,ut.depth,0,zt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,zt.width,zt.height,ut.depth,de,ie,zt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,Wt,zt.width,zt.height,ut.depth,0,de,ie,zt.data)}else{Ae&&Ye&&e.texStorage2D(i.TEXTURE_2D,fe,Wt,se[0].width,se[0].height);for(let bt=0,O=se.length;bt<O;bt++)zt=se[bt],y.format!==ni?de!==null?Ae?e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,zt.width,zt.height,de,zt.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,Wt,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?e.texSubImage2D(i.TEXTURE_2D,bt,0,0,zt.width,zt.height,de,ie,zt.data):e.texImage2D(i.TEXTURE_2D,bt,Wt,zt.width,zt.height,0,de,ie,zt.data)}else if(y.isDataArrayTexture)Ae?(Ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Wt,ut.width,ut.height,ut.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,de,ie,ut.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,ut.width,ut.height,ut.depth,0,de,ie,ut.data);else if(y.isData3DTexture)Ae?(Ye&&e.texStorage3D(i.TEXTURE_3D,fe,Wt,ut.width,ut.height,ut.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,de,ie,ut.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,ut.width,ut.height,ut.depth,0,de,ie,ut.data);else if(y.isFramebufferTexture){if(Ye)if(Ae)e.texStorage2D(i.TEXTURE_2D,fe,Wt,ut.width,ut.height);else{let bt=ut.width,O=ut.height;for(let St=0;St<fe;St++)e.texImage2D(i.TEXTURE_2D,St,Wt,bt,O,0,de,ie,null),bt>>=1,O>>=1}}else if(se.length>0&&Re){Ae&&Ye&&e.texStorage2D(i.TEXTURE_2D,fe,Wt,se[0].width,se[0].height);for(let bt=0,O=se.length;bt<O;bt++)zt=se[bt],Ae?e.texSubImage2D(i.TEXTURE_2D,bt,0,0,de,ie,zt):e.texImage2D(i.TEXTURE_2D,bt,Wt,de,ie,zt);y.generateMipmaps=!1}else Ae?(Ye&&e.texStorage2D(i.TEXTURE_2D,fe,Wt,ut.width,ut.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,de,ie,ut)):e.texImage2D(i.TEXTURE_2D,0,Wt,de,ie,ut);w(y,Re)&&v(xt),Vt.__version=gt.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Gt(E,y,Y){if(y.image.length!==6)return;let xt=ct(E,y),ht=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+Y);let gt=n.get(ht);if(ht.version!==gt.__version||xt===!0){e.activeTexture(i.TEXTURE0+Y);let Vt=Be.getPrimaries(Be.workingColorSpace),Rt=y.colorSpace===qn?null:Be.getPrimaries(y.colorSpace),Ft=y.colorSpace===qn||Vt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let Jt=y.isCompressedTexture||y.image[0].isCompressedTexture,ue=y.image[0]&&y.image[0].isDataTexture,ut=[];for(let bt=0;bt<6;bt++)!Jt&&!ue?ut[bt]=_(y.image[bt],!1,!0,s.maxCubemapSize):ut[bt]=ue?y.image[bt].image:y.image[bt],ut[bt]=Ht(y,ut[bt]);let Re=ut[0],de=p(Re)||a,ie=r.convert(y.format,y.colorSpace),Wt=r.convert(y.type),zt=I(y.internalFormat,ie,Wt,y.colorSpace),se=a&&y.isVideoTexture!==!0,Ae=gt.__version===void 0||xt===!0,Ye=z(y,Re,de);j(i.TEXTURE_CUBE_MAP,y,de);let fe;if(Jt){se&&Ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,zt,Re.width,Re.height);for(let bt=0;bt<6;bt++){fe=ut[bt].mipmaps;for(let O=0;O<fe.length;O++){let St=fe[O];y.format!==ni?ie!==null?se?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,O,0,0,St.width,St.height,ie,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,O,zt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,O,0,0,St.width,St.height,ie,Wt,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,O,zt,St.width,St.height,0,ie,Wt,St.data)}}}else{fe=y.mipmaps,se&&Ae&&(fe.length>0&&Ye++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,zt,ut[0].width,ut[0].height));for(let bt=0;bt<6;bt++)if(ue){se?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,ut[bt].width,ut[bt].height,ie,Wt,ut[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,zt,ut[bt].width,ut[bt].height,0,ie,Wt,ut[bt].data);for(let O=0;O<fe.length;O++){let wt=fe[O].image[bt].image;se?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,O+1,0,0,wt.width,wt.height,ie,Wt,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,O+1,zt,wt.width,wt.height,0,ie,Wt,wt.data)}}else{se?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,ie,Wt,ut[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,zt,ie,Wt,ut[bt]);for(let O=0;O<fe.length;O++){let St=fe[O];se?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,O+1,0,0,ie,Wt,St.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,O+1,zt,ie,Wt,St.image[bt])}}}w(y,de)&&v(i.TEXTURE_CUBE_MAP),gt.__version=ht.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Bt(E,y,Y,xt,ht,gt){let Vt=r.convert(Y.format,Y.colorSpace),Rt=r.convert(Y.type),Ft=I(Y.internalFormat,Vt,Rt,Y.colorSpace);if(!n.get(y).__hasExternalTextures){let ue=Math.max(1,y.width>>gt),ut=Math.max(1,y.height>>gt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,gt,Ft,ue,ut,y.depth,0,Vt,Rt,null):e.texImage2D(ht,gt,Ft,ue,ut,0,Vt,Rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),kt(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,ht,n.get(Y).__webglTexture,0,ce(y)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xt,ht,n.get(Y).__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function he(E,y,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer&&!y.stencilBuffer){let xt=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Y||kt(y)){let ht=y.depthTexture;ht&&ht.isDepthTexture&&(ht.type===Zi?xt=i.DEPTH_COMPONENT32F:ht.type===Yi&&(xt=i.DEPTH_COMPONENT24));let gt=ce(y);kt(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,xt,y.width,y.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,xt,y.width,y.height)}else i.renderbufferStorage(i.RENDERBUFFER,xt,y.width,y.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,E)}else if(y.depthBuffer&&y.stencilBuffer){let xt=ce(y);Y&&kt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,i.DEPTH24_STENCIL8,y.width,y.height):kt(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,i.DEPTH24_STENCIL8,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,E)}else{let xt=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let ht=0;ht<xt.length;ht++){let gt=xt[ht],Vt=r.convert(gt.format,gt.colorSpace),Rt=r.convert(gt.type),Ft=I(gt.internalFormat,Vt,Rt,gt.colorSpace),Jt=ce(y);Y&&kt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Ft,y.width,y.height):kt(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,Ft,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ft,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),nt(y.depthTexture,0);let xt=n.get(y.depthTexture).__webglTexture,ht=ce(y);if(y.depthTexture.format===Ss)kt(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xt,0);else if(y.depthTexture.format===br)kt(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function Qt(E){let y=n.get(E),Y=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");ne(y.__webglFramebuffer,E)}else if(Y){y.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[xt]),y.__webglDepthbuffer[xt]=i.createRenderbuffer(),he(y.__webglDepthbuffer[xt],E,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=i.createRenderbuffer(),he(y.__webglDepthbuffer,E,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(E,y,Y){let xt=n.get(E);y!==void 0&&Bt(xt.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Qt(E)}function q(E){let y=E.texture,Y=n.get(E),xt=n.get(y);E.addEventListener("dispose",Q),E.isWebGLMultipleRenderTargets!==!0&&(xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture()),xt.__version=y.version,o.memory.textures++);let ht=E.isWebGLCubeRenderTarget===!0,gt=E.isWebGLMultipleRenderTargets===!0,Vt=p(E)||a;if(ht){Y.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(a&&y.mipmaps&&y.mipmaps.length>0){Y.__webglFramebuffer[Rt]=[];for(let Ft=0;Ft<y.mipmaps.length;Ft++)Y.__webglFramebuffer[Rt][Ft]=i.createFramebuffer()}else Y.__webglFramebuffer[Rt]=i.createFramebuffer()}else{if(a&&y.mipmaps&&y.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Rt=0;Rt<y.mipmaps.length;Rt++)Y.__webglFramebuffer[Rt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(gt)if(s.drawBuffers){let Rt=E.texture;for(let Ft=0,Jt=Rt.length;Ft<Jt;Ft++){let ue=n.get(Rt[Ft]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&E.samples>0&&kt(E)===!1){let Rt=gt?y:[y];Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Ft=0;Ft<Rt.length;Ft++){let Jt=Rt[Ft];Y.__webglColorRenderbuffer[Ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Ft]);let ue=r.convert(Jt.format,Jt.colorSpace),ut=r.convert(Jt.type),Re=I(Jt.internalFormat,ue,ut,Jt.colorSpace,E.isXRRenderTarget===!0),de=ce(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Re,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),he(Y.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,xt.__webglTexture),j(i.TEXTURE_CUBE_MAP,y,Vt);for(let Rt=0;Rt<6;Rt++)if(a&&y.mipmaps&&y.mipmaps.length>0)for(let Ft=0;Ft<y.mipmaps.length;Ft++)Bt(Y.__webglFramebuffer[Rt][Ft],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ft);else Bt(Y.__webglFramebuffer[Rt],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);w(y,Vt)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){let Rt=E.texture;for(let Ft=0,Jt=Rt.length;Ft<Jt;Ft++){let ue=Rt[Ft],ut=n.get(ue);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture),j(i.TEXTURE_2D,ue,Vt),Bt(Y.__webglFramebuffer,E,ue,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,0),w(ue,Vt)&&v(i.TEXTURE_2D)}e.unbindTexture()}else{let Rt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(a?Rt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Rt,xt.__webglTexture),j(Rt,y,Vt),a&&y.mipmaps&&y.mipmaps.length>0)for(let Ft=0;Ft<y.mipmaps.length;Ft++)Bt(Y.__webglFramebuffer[Ft],E,y,i.COLOR_ATTACHMENT0,Rt,Ft);else Bt(Y.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,Rt,0);w(y,Vt)&&v(Rt),e.unbindTexture()}E.depthBuffer&&Qt(E)}function Ne(E){let y=p(E)||a,Y=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let xt=0,ht=Y.length;xt<ht;xt++){let gt=Y[xt];if(w(gt,y)){let Vt=E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Rt=n.get(gt).__webglTexture;e.bindTexture(Vt,Rt),v(Vt),e.unbindTexture()}}}function Zt(E){if(a&&E.samples>0&&kt(E)===!1){let y=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],Y=E.width,xt=E.height,ht=i.COLOR_BUFFER_BIT,gt=[],Vt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(E),Ft=E.isWebGLMultipleRenderTargets===!0;if(Ft)for(let Jt=0;Jt<y.length;Jt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Jt=0;Jt<y.length;Jt++){gt.push(i.COLOR_ATTACHMENT0+Jt),E.depthBuffer&&gt.push(Vt);let ue=Rt.__ignoreDepthValues!==void 0?Rt.__ignoreDepthValues:!1;if(ue===!1&&(E.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),Ft&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Jt]),ue===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Vt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Vt])),Ft){let ut=n.get(y[Jt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,Y,xt,0,0,Y,xt,ht,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ft)for(let Jt=0;Jt<y.length;Jt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Jt]);let ue=n.get(y[Jt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.TEXTURE_2D,ue,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}}function ce(E){return Math.min(s.maxSamples,E.samples)}function kt(E){let y=n.get(E);return a&&E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ue(E){let y=o.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Ht(E,y){let Y=E.colorSpace,xt=E.format,ht=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===el||Y!==ii&&Y!==qn&&(Be.getTransfer(Y)===Xe?a===!1?t.has("EXT_sRGB")===!0&&xt===ni?(E.format=el,E.minFilter=fn,E.generateMipmaps=!1):y=po.sRGBToLinear(y):(xt!==ni||ht!==Qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),y}this.allocateTextureUnit=B,this.resetTextureUnits=at,this.setTexture2D=nt,this.setTexture2DArray=ot,this.setTexture3D=rt,this.setTextureCube=st,this.rebindTextures=xe,this.setupRenderTarget=q,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=kt}function Ux(i,t,e){let n=e.isWebGL2;function s(r,o=qn){let a,c=Be.getTransfer(o);if(r===Qi)return i.UNSIGNED_BYTE;if(r===ju)return i.UNSIGNED_SHORT_4_4_4_4;if(r===td)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Tf)return i.BYTE;if(r===Ef)return i.SHORT;if(r===Ul)return i.UNSIGNED_SHORT;if(r===$u)return i.INT;if(r===Yi)return i.UNSIGNED_INT;if(r===Zi)return i.FLOAT;if(r===Ii)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Af)return i.ALPHA;if(r===ni)return i.RGBA;if(r===Cf)return i.LUMINANCE;if(r===Rf)return i.LUMINANCE_ALPHA;if(r===Ss)return i.DEPTH_COMPONENT;if(r===br)return i.DEPTH_STENCIL;if(r===el)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===sa)return i.RED;if(r===ed)return i.RED_INTEGER;if(r===Pf)return i.RG;if(r===nd)return i.RG_INTEGER;if(r===id)return i.RGBA_INTEGER;if(r===vc||r===_c||r===yc||r===Mc)if(c===Xe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===vc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===_c)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===yc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Mc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===vc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===_c)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===yc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Mc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Th||r===Eh||r===Ah||r===Ch)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Th)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Eh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ah)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ch)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===sd)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Rh||r===Ph)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Rh)return c===Xe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Ph)return c===Xe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ih||r===Lh||r===Dh||r===Nh||r===Uh||r===Fh||r===Oh||r===zh||r===Bh||r===kh||r===Vh||r===Hh||r===Gh||r===Wh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Ih)return c===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Lh)return c===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Dh)return c===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Nh)return c===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Uh)return c===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Fh)return c===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Oh)return c===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===zh)return c===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Bh)return c===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===kh)return c===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Vh)return c===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Hh)return c===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Gh)return c===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Wh)return c===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===bc||r===qh||r===Xh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===bc)return c===Xe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===qh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Xh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===If||r===Yh||r===Zh||r===Jh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===bc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Yh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Zh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Jh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ws?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var gl=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},_n=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fx={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),u=this._getHandJoint(l,_);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),g=.02,x=.005;l.inputState.pinching&&f>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xl=class extends ts{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,g=null,x=null,_=e.getContextAttributes(),p=null,u=null,w=[],v=[],I=new te,z=null,F=new En;F.layers.enable(1),F.viewport=new sn;let U=new En;U.layers.enable(2),U.viewport=new sn;let Q=[F,U],b=new gl;b.layers.enable(1),b.layers.enable(2);let M=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ct=w[j];return ct===void 0&&(ct=new Zr,w[j]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(j){let ct=w[j];return ct===void 0&&(ct=new Zr,w[j]=ct),ct.getGripSpace()},this.getHand=function(j){let ct=w[j];return ct===void 0&&(ct=new Zr,w[j]=ct),ct.getHandSpace()};function it(j){let ct=v.indexOf(j.inputSource);if(ct===-1)return;let Ct=w[ct];Ct!==void 0&&(Ct.update(j.inputSource,j.frame,l||o),Ct.dispatchEvent({type:j.type,data:j.inputSource}))}function at(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",at),s.removeEventListener("inputsourceschange",B);for(let j=0;j<w.length;j++){let ct=v[j];ct!==null&&(v[j]=null,w[j].disconnect(ct))}M=null,A=null,t.setRenderTarget(p),g=null,f=null,d=null,s=null,u=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(z),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",at),s.addEventListener("inputsourceschange",B),_.xrCompatible!==!0&&await e.makeXRCompatible(),z=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ct={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),u=new si(g.framebufferWidth,g.framebufferHeight,{format:ni,type:Qi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let ct=null,Ct=null,Gt=null;_.depth&&(Gt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=_.stencil?br:Ss,Ct=_.stencil?ws:Yi);let Bt={colorFormat:e.RGBA8,depthFormat:Gt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),u=new si(f.textureWidth,f.textureHeight,{format:ni,type:Qi,depthTexture:new So(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let he=t.properties.get(u);he.__ignoreDepthValues=f.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function B(j){for(let ct=0;ct<j.removed.length;ct++){let Ct=j.removed[ct],Gt=v.indexOf(Ct);Gt>=0&&(v[Gt]=null,w[Gt].disconnect(Ct))}for(let ct=0;ct<j.added.length;ct++){let Ct=j.added[ct],Gt=v.indexOf(Ct);if(Gt===-1){for(let he=0;he<w.length;he++)if(he>=v.length){v.push(Ct),Gt=he;break}else if(v[he]===null){v[he]=Ct,Gt=he;break}if(Gt===-1)break}let Bt=w[Gt];Bt&&Bt.connect(Ct)}}let X=new k,nt=new k;function ot(j,ct,Ct){X.setFromMatrixPosition(ct.matrixWorld),nt.setFromMatrixPosition(Ct.matrixWorld);let Gt=X.distanceTo(nt),Bt=ct.projectionMatrix.elements,he=Ct.projectionMatrix.elements,ne=Bt[14]/(Bt[10]-1),Qt=Bt[14]/(Bt[10]+1),xe=(Bt[9]+1)/Bt[5],q=(Bt[9]-1)/Bt[5],Ne=(Bt[8]-1)/Bt[0],Zt=(he[8]+1)/he[0],ce=ne*Ne,kt=ne*Zt,Ue=Gt/(-Ne+Zt),Ht=Ue*-Ne;ct.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ht),j.translateZ(Ue),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert();let E=ne+Ue,y=Qt+Ue,Y=ce-Ht,xt=kt+(Gt-Ht),ht=xe*Qt/y*E,gt=q*Qt/y*E;j.projectionMatrix.makePerspective(Y,xt,ht,gt,E,y),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}function rt(j,ct){ct===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ct.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;b.near=U.near=F.near=j.near,b.far=U.far=F.far=j.far,(M!==b.near||A!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),M=b.near,A=b.far);let ct=j.parent,Ct=b.cameras;rt(b,ct);for(let Gt=0;Gt<Ct.length;Gt++)rt(Ct[Gt],ct);Ct.length===2?ot(b,F,U):b.projectionMatrix.copy(F.projectionMatrix),st(j,b,ct)};function st(j,ct,Ct){Ct===null?j.matrix.copy(ct.matrixWorld):(j.matrix.copy(Ct.matrixWorld),j.matrix.invert(),j.matrix.multiply(ct.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ct.projectionMatrix),j.projectionMatrixInverse.copy(ct.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=nl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&g===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=j)};let dt=null;function vt(j,ct){if(h=ct.getViewerPose(l||o),x=ct,h!==null){let Ct=h.views;g!==null&&(t.setRenderTargetFramebuffer(u,g.framebuffer),t.setRenderTarget(u));let Gt=!1;Ct.length!==b.cameras.length&&(b.cameras.length=0,Gt=!0);for(let Bt=0;Bt<Ct.length;Bt++){let he=Ct[Bt],ne=null;if(g!==null)ne=g.getViewport(he);else{let xe=d.getViewSubImage(f,he);ne=xe.viewport,Bt===0&&(t.setRenderTargetTextures(u,xe.colorTexture,f.ignoreDepthValues?void 0:xe.depthStencilTexture),t.setRenderTarget(u))}let Qt=Q[Bt];Qt===void 0&&(Qt=new En,Qt.layers.enable(Bt),Qt.viewport=new sn,Q[Bt]=Qt),Qt.matrix.fromArray(he.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(he.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(ne.x,ne.y,ne.width,ne.height),Bt===0&&(b.matrix.copy(Qt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Gt===!0&&b.cameras.push(Qt)}}for(let Ct=0;Ct<w.length;Ct++){let Gt=v[Ct],Bt=w[Ct];Gt!==null&&Bt!==void 0&&Bt.update(Gt,ct,l||o)}dt&&dt(j,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),x=null}let Lt=new ud;Lt.setAnimationLoop(vt),this.setAnimationLoop=function(j){dt=j},this.dispose=function(){}}};function Ox(i,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,hd(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,w,v,I){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),d(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),f(p,u),u.isMeshPhysicalMaterial&&g(p,u,I)):u.isMeshMatcapMaterial?(r(p,u),x(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),_(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?c(p,u,w,v):u.isSpriteMaterial?l(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===yn&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===yn&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let w=t.get(u).envMap;if(w&&(p.envMap.value=w,p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap){p.lightMap.value=u.lightMap;let v=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=u.lightMapIntensity*v,e(u.lightMap,p.lightMapTransform)}u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function c(p,u,w,v){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*w,p.scale.value=v*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function l(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),t.get(u).envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function g(p,u,w){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===yn&&p.clearcoatNormalScale.value.negate())),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,u){u.matcap&&(p.matcap.value=u.matcap)}function _(p,u){let w=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zx(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(w,v){let I=v.program;n.uniformBlockBinding(w,I)}function l(w,v){let I=s[w.id];I===void 0&&(x(w),I=h(w),s[w.id]=I,w.addEventListener("dispose",p));let z=v.program;n.updateUBOMapping(w,z);let F=t.render.frame;r[w.id]!==F&&(f(w),r[w.id]=F)}function h(w){let v=d();w.__bindingPointIndex=v;let I=i.createBuffer(),z=w.__size,F=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,z,F),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,I),I}function d(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let v=s[w.id],I=w.uniforms,z=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let F=0,U=I.length;F<U;F++){let Q=Array.isArray(I[F])?I[F]:[I[F]];for(let b=0,M=Q.length;b<M;b++){let A=Q[b];if(g(A,F,b,z)===!0){let it=A.__offset,at=Array.isArray(A.value)?A.value:[A.value],B=0;for(let X=0;X<at.length;X++){let nt=at[X],ot=_(nt);typeof nt=="number"||typeof nt=="boolean"?(A.__data[0]=nt,i.bufferSubData(i.UNIFORM_BUFFER,it+B,A.__data)):nt.isMatrix3?(A.__data[0]=nt.elements[0],A.__data[1]=nt.elements[1],A.__data[2]=nt.elements[2],A.__data[3]=0,A.__data[4]=nt.elements[3],A.__data[5]=nt.elements[4],A.__data[6]=nt.elements[5],A.__data[7]=0,A.__data[8]=nt.elements[6],A.__data[9]=nt.elements[7],A.__data[10]=nt.elements[8],A.__data[11]=0):(nt.toArray(A.__data,B),B+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,it,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(w,v,I,z){let F=w.value,U=v+"_"+I;if(z[U]===void 0)return typeof F=="number"||typeof F=="boolean"?z[U]=F:z[U]=F.clone(),!0;{let Q=z[U];if(typeof F=="number"||typeof F=="boolean"){if(Q!==F)return z[U]=F,!0}else if(Q.equals(F)===!1)return Q.copy(F),!0}return!1}function x(w){let v=w.uniforms,I=0,z=16;for(let U=0,Q=v.length;U<Q;U++){let b=Array.isArray(v[U])?v[U]:[v[U]];for(let M=0,A=b.length;M<A;M++){let it=b[M],at=Array.isArray(it.value)?it.value:[it.value];for(let B=0,X=at.length;B<X;B++){let nt=at[B],ot=_(nt),rt=I%z;rt!==0&&z-rt<ot.boundary&&(I+=z-rt),it.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=I,I+=ot.storage}}}let F=I%z;return F>0&&(I+=z-F),w.__size=I,w.__cache={},this}function _(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function p(w){let v=w.target;v.removeEventListener("dispose",p);let I=o.indexOf(v.__bindingPointIndex);o.splice(I,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function u(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var jr=class{constructor(t={}){let{canvas:e=Wf(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let g=new Uint32Array(4),x=new Int32Array(4),_=null,p=null,u=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mn,this._useLegacyLights=!1,this.toneMapping=Ki,this.toneMappingExposure=1;let v=this,I=!1,z=0,F=0,U=null,Q=-1,b=null,M=new sn,A=new sn,it=null,at=new Se(0),B=0,X=e.width,nt=e.height,ot=1,rt=null,st=null,dt=new sn(0,0,X,nt),vt=new sn(0,0,X,nt),Lt=!1,j=new bo,ct=!1,Ct=!1,Gt=null,Bt=new rn,he=new te,ne=new k,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function xe(){return U===null?ot:1}let q=n;function Ne(S,V){for(let Z=0;Z<S.length;Z++){let G=S[Z],H=e.getContext(G,V);if(H!==null)return H}return null}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",O,!1),e.addEventListener("webglcontextcreationerror",St,!1),q===null){let V=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&V.shift(),q=Ne(V,S),q===null)throw Ne(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&q instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),q.getShaderPrecisionFormat===void 0&&(q.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Zt,ce,kt,Ue,Ht,E,y,Y,xt,ht,gt,Vt,Rt,Ft,Jt,ue,ut,Re,de,ie,Wt,zt,se,Ae;function Ye(){Zt=new ig(q),ce=new Q0(q,Zt,t),Zt.init(ce),zt=new Ux(q,Zt,ce),kt=new Dx(q,Zt,ce),Ue=new ag(q),Ht=new Mx,E=new Nx(q,Zt,kt,Ht,ce,zt,Ue),y=new j0(v),Y=new ng(v),xt=new pp(q,ce),se=new J0(q,Zt,xt,ce),ht=new sg(q,xt,Ue,se),gt=new hg(q,ht,xt,Ue),de=new lg(q,ce,E),ue=new $0(Ht),Vt=new yx(v,y,Y,Zt,ce,se,ue),Rt=new Ox(v,Ht),Ft=new wx,Jt=new Rx(Zt,ce),Re=new Z0(v,y,Y,kt,gt,f,c),ut=new Lx(v,gt,ce),Ae=new zx(q,Ue,ce,kt),ie=new K0(q,Zt,Ue,ce),Wt=new rg(q,Zt,Ue,ce),Ue.programs=Vt.programs,v.capabilities=ce,v.extensions=Zt,v.properties=Ht,v.renderLists=Ft,v.shadowMap=ut,v.state=kt,v.info=Ue}Ye();let fe=new xl(v,q);this.xr=fe,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let S=Zt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Zt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(S){S!==void 0&&(ot=S,this.setSize(X,nt,!1))},this.getSize=function(S){return S.set(X,nt)},this.setSize=function(S,V,Z=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=S,nt=V,e.width=Math.floor(S*ot),e.height=Math.floor(V*ot),Z===!0&&(e.style.width=S+"px",e.style.height=V+"px"),this.setViewport(0,0,S,V)},this.getDrawingBufferSize=function(S){return S.set(X*ot,nt*ot).floor()},this.setDrawingBufferSize=function(S,V,Z){X=S,nt=V,ot=Z,e.width=Math.floor(S*Z),e.height=Math.floor(V*Z),this.setViewport(0,0,S,V)},this.getCurrentViewport=function(S){return S.copy(M)},this.getViewport=function(S){return S.copy(dt)},this.setViewport=function(S,V,Z,G){S.isVector4?dt.set(S.x,S.y,S.z,S.w):dt.set(S,V,Z,G),kt.viewport(M.copy(dt).multiplyScalar(ot).floor())},this.getScissor=function(S){return S.copy(vt)},this.setScissor=function(S,V,Z,G){S.isVector4?vt.set(S.x,S.y,S.z,S.w):vt.set(S,V,Z,G),kt.scissor(A.copy(vt).multiplyScalar(ot).floor())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(S){kt.setScissorTest(Lt=S)},this.setOpaqueSort=function(S){rt=S},this.setTransparentSort=function(S){st=S},this.getClearColor=function(S){return S.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(S=!0,V=!0,Z=!0){let G=0;if(S){let H=!1;if(U!==null){let Pt=U.texture.format;H=Pt===id||Pt===nd||Pt===ed}if(H){let Pt=U.texture.type,Dt=Pt===Qi||Pt===Yi||Pt===Ul||Pt===ws||Pt===ju||Pt===td,Kt=Re.getClearColor(),$t=Re.getClearAlpha(),re=Kt.r,le=Kt.g,jt=Kt.b;Dt?(g[0]=re,g[1]=le,g[2]=jt,g[3]=$t,q.clearBufferuiv(q.COLOR,0,g)):(x[0]=re,x[1]=le,x[2]=jt,x[3]=$t,q.clearBufferiv(q.COLOR,0,x))}else G|=q.COLOR_BUFFER_BIT}V&&(G|=q.DEPTH_BUFFER_BIT),Z&&(G|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",O,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Ft.dispose(),Jt.dispose(),Ht.dispose(),y.dispose(),Y.dispose(),gt.dispose(),se.dispose(),Ae.dispose(),Vt.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",cn),fe.removeEventListener("sessionend",Fe),Gt&&(Gt.dispose(),Gt=null),je.stop()};function bt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let S=Ue.autoReset,V=ut.enabled,Z=ut.autoUpdate,G=ut.needsUpdate,H=ut.type;Ye(),Ue.autoReset=S,ut.enabled=V,ut.autoUpdate=Z,ut.needsUpdate=G,ut.type=H}function St(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function wt(S){let V=S.target;V.removeEventListener("dispose",wt),qt(V)}function qt(S){Xt(S),Ht.remove(S)}function Xt(S){let V=Ht.get(S).programs;V!==void 0&&(V.forEach(function(Z){Vt.releaseProgram(Z)}),S.isShaderMaterial&&Vt.releaseShaderCache(S))}this.renderBufferDirect=function(S,V,Z,G,H,Pt){V===null&&(V=Qt);let Dt=H.isMesh&&H.matrixWorld.determinant()<0,Kt=Fi(S,V,Z,G,H);kt.setMaterial(G,Dt);let $t=Z.index,re=1;if(G.wireframe===!0){if($t=ht.getWireframeAttribute(Z),$t===void 0)return;re=2}let le=Z.drawRange,jt=Z.attributes.position,Je=le.start*re,ke=(le.start+le.count)*re;Pt!==null&&(Je=Math.max(Je,Pt.start*re),ke=Math.min(ke,(Pt.start+Pt.count)*re)),$t!==null?(Je=Math.max(Je,0),ke=Math.min(ke,$t.count)):jt!=null&&(Je=Math.max(Je,0),ke=Math.min(ke,jt.count));let Pe=ke-Je;if(Pe<0||Pe===1/0)return;se.setup(H,G,Kt,Z,$t);let Un,He=ie;if($t!==null&&(Un=xt.get($t),He=Wt,He.setIndex(Un)),H.isMesh)G.wireframe===!0?(kt.setLineWidth(G.wireframeLinewidth*xe()),He.setMode(q.LINES)):He.setMode(q.TRIANGLES);else if(H.isLine){let ae=G.linewidth;ae===void 0&&(ae=1),kt.setLineWidth(ae*xe()),H.isLineSegments?He.setMode(q.LINES):H.isLineLoop?He.setMode(q.LINE_LOOP):He.setMode(q.LINE_STRIP)}else H.isPoints?He.setMode(q.POINTS):H.isSprite&&He.setMode(q.TRIANGLES);if(H.isBatchedMesh)He.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else if(H.isInstancedMesh)He.renderInstances(Je,Pe,H.count);else if(Z.isInstancedBufferGeometry){let ae=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,pi=Math.min(Z.instanceCount,ae);He.renderInstances(Je,Pe,pi)}else He.render(Je,Pe)};function be(S,V,Z){S.transparent===!0&&S.side===Ke&&S.forceSinglePass===!1?(S.side=yn,S.needsUpdate=!0,Fs(S,V,Z),S.side=di,S.needsUpdate=!0,Fs(S,V,Z),S.side=Ke):Fs(S,V,Z)}this.compile=function(S,V,Z=null){Z===null&&(Z=S),p=Jt.get(Z),p.init(),w.push(p),Z.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),S!==Z&&S.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights(v._useLegacyLights);let G=new Set;return S.traverse(function(H){let Pt=H.material;if(Pt)if(Array.isArray(Pt))for(let Dt=0;Dt<Pt.length;Dt++){let Kt=Pt[Dt];be(Kt,Z,H),G.add(Kt)}else be(Pt,Z,H),G.add(Pt)}),w.pop(),p=null,G},this.compileAsync=function(S,V,Z=null){let G=this.compile(S,V,Z);return new Promise(H=>{function Pt(){if(G.forEach(function(Dt){Ht.get(Dt).currentProgram.isReady()&&G.delete(Dt)}),G.size===0){H(S);return}setTimeout(Pt,10)}Zt.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let we=null;function Le(S){we&&we(S)}function cn(){je.stop()}function Fe(){je.start()}let je=new ud;je.setAnimationLoop(Le),typeof self!="undefined"&&je.setContext(self),this.setAnimationLoop=function(S){we=S,fe.setAnimationLoop(S),S===null?je.stop():je.start()},fe.addEventListener("sessionstart",cn),fe.addEventListener("sessionend",Fe),this.render=function(S,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(V),V=fe.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,V,U),p=Jt.get(S,w.length),p.init(),w.push(p),Bt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),j.setFromProjectionMatrix(Bt),Ct=this.localClippingEnabled,ct=ue.init(this.clippingPlanes,Ct),_=Ft.get(S,u.length),_.init(),u.push(_),Mn(S,V,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(rt,st),this.info.render.frame++,ct===!0&&ue.beginShadows();let Z=p.state.shadowsArray;if(ut.render(Z,S,V),ct===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset(),Re.render(_,S),p.setupLights(v._useLegacyLights),V.isArrayCamera){let G=V.cameras;for(let H=0,Pt=G.length;H<Pt;H++){let Dt=G[H];Ui(_,S,Dt,Dt.viewport)}}else Ui(_,S,V);U!==null&&(E.updateMultisampleRenderTarget(U),E.updateRenderTargetMipmap(U)),S.isScene===!0&&S.onAfterRender(v,S,V),se.resetDefaultState(),Q=-1,b=null,w.pop(),w.length>0?p=w[w.length-1]:p=null,u.pop(),u.length>0?_=u[u.length-1]:_=null};function Mn(S,V,Z,G){if(S.visible===!1)return;if(S.layers.test(V.layers)){if(S.isGroup)Z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(V);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||j.intersectsSprite(S)){G&&ne.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Bt);let Dt=gt.update(S),Kt=S.material;Kt.visible&&_.push(S,Dt,Kt,Z,ne.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||j.intersectsObject(S))){let Dt=gt.update(S),Kt=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ne.copy(S.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),ne.copy(Dt.boundingSphere.center)),ne.applyMatrix4(S.matrixWorld).applyMatrix4(Bt)),Array.isArray(Kt)){let $t=Dt.groups;for(let re=0,le=$t.length;re<le;re++){let jt=$t[re],Je=Kt[jt.materialIndex];Je&&Je.visible&&_.push(S,Dt,Je,Z,ne.z,jt)}}else Kt.visible&&_.push(S,Dt,Kt,Z,ne.z,null)}}let Pt=S.children;for(let Dt=0,Kt=Pt.length;Dt<Kt;Dt++)Mn(Pt[Dt],V,Z,G)}function Ui(S,V,Z,G){let H=S.opaque,Pt=S.transmissive,Dt=S.transparent;p.setupLightsView(Z),ct===!0&&ue.setGlobalState(v.clippingPlanes,Z),Pt.length>0&&ra(H,Pt,V,Z),G&&kt.viewport(M.copy(G)),H.length>0&&Xn(H,V,Z),Pt.length>0&&Xn(Pt,V,Z),Dt.length>0&&Xn(Dt,V,Z),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function ra(S,V,Z,G){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;let Pt=ce.isWebGL2;Gt===null&&(Gt=new si(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")?Ii:Qi,minFilter:Kr,samples:Pt?4:0})),v.getDrawingBufferSize(he),Pt?Gt.setSize(he.x,he.y):Gt.setSize(il(he.x),il(he.y));let Dt=v.getRenderTarget();v.setRenderTarget(Gt),v.getClearColor(at),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear();let Kt=v.toneMapping;v.toneMapping=Ki,Xn(S,Z,G),E.updateMultisampleRenderTarget(Gt),E.updateRenderTargetMipmap(Gt);let $t=!1;for(let re=0,le=V.length;re<le;re++){let jt=V[re],Je=jt.object,ke=jt.geometry,Pe=jt.material,Un=jt.group;if(Pe.side===Ke&&Je.layers.test(G.layers)){let He=Pe.side;Pe.side=yn,Pe.needsUpdate=!0,Us(Je,Z,G,ke,Pe,Un),Pe.side=He,Pe.needsUpdate=!0,$t=!0}}$t===!0&&(E.updateMultisampleRenderTarget(Gt),E.updateRenderTargetMipmap(Gt)),v.setRenderTarget(Dt),v.setClearColor(at,B),v.toneMapping=Kt}function Xn(S,V,Z){let G=V.isScene===!0?V.overrideMaterial:null;for(let H=0,Pt=S.length;H<Pt;H++){let Dt=S[H],Kt=Dt.object,$t=Dt.geometry,re=G===null?Dt.material:G,le=Dt.group;Kt.layers.test(Z.layers)&&Us(Kt,V,Z,$t,re,le)}}function Us(S,V,Z,G,H,Pt){S.onBeforeRender(v,V,Z,G,H,Pt),S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(v,V,Z,G,S,Pt),H.transparent===!0&&H.side===Ke&&H.forceSinglePass===!1?(H.side=yn,H.needsUpdate=!0,v.renderBufferDirect(Z,V,G,H,S,Pt),H.side=di,H.needsUpdate=!0,v.renderBufferDirect(Z,V,G,H,S,Pt),H.side=Ke):v.renderBufferDirect(Z,V,G,H,S,Pt),S.onAfterRender(v,V,Z,G,H,Pt)}function Fs(S,V,Z){V.isScene!==!0&&(V=Qt);let G=Ht.get(S),H=p.state.lights,Pt=p.state.shadowsArray,Dt=H.state.version,Kt=Vt.getParameters(S,H.state,Pt,V,Z),$t=Vt.getProgramCacheKey(Kt),re=G.programs;G.environment=S.isMeshStandardMaterial?V.environment:null,G.fog=V.fog,G.envMap=(S.isMeshStandardMaterial?Y:y).get(S.envMap||G.environment),re===void 0&&(S.addEventListener("dispose",wt),re=new Map,G.programs=re);let le=re.get($t);if(le!==void 0){if(G.currentProgram===le&&G.lightsStateVersion===Dt)return ss(S,Kt),le}else Kt.uniforms=Vt.getUniforms(S),S.onBuild(Z,Kt,v),S.onBeforeCompile(Kt,v),le=Vt.acquireProgram(Kt,$t),re.set($t,le),G.uniforms=Kt.uniforms;let jt=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(jt.clippingPlanes=ue.uniform),ss(S,Kt),G.needsLights=fi(S),G.lightsStateVersion=Dt,G.needsLights&&(jt.ambientLightColor.value=H.state.ambient,jt.lightProbe.value=H.state.probe,jt.directionalLights.value=H.state.directional,jt.directionalLightShadows.value=H.state.directionalShadow,jt.spotLights.value=H.state.spot,jt.spotLightShadows.value=H.state.spotShadow,jt.rectAreaLights.value=H.state.rectArea,jt.ltc_1.value=H.state.rectAreaLTC1,jt.ltc_2.value=H.state.rectAreaLTC2,jt.pointLights.value=H.state.point,jt.pointLightShadows.value=H.state.pointShadow,jt.hemisphereLights.value=H.state.hemi,jt.directionalShadowMap.value=H.state.directionalShadowMap,jt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,jt.spotShadowMap.value=H.state.spotShadowMap,jt.spotLightMatrix.value=H.state.spotLightMatrix,jt.spotLightMap.value=H.state.spotLightMap,jt.pointShadowMap.value=H.state.pointShadowMap,jt.pointShadowMatrix.value=H.state.pointShadowMatrix),G.currentProgram=le,G.uniformsList=null,le}function is(S){if(S.uniformsList===null){let V=S.currentProgram.getUniforms();S.uniformsList=vr.seqWithValue(V.seq,S.uniforms)}return S.uniformsList}function ss(S,V){let Z=Ht.get(S);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function Fi(S,V,Z,G,H){V.isScene!==!0&&(V=Qt),E.resetTextureUnits();let Pt=V.fog,Dt=G.isMeshStandardMaterial?V.environment:null,Kt=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ii,$t=(G.isMeshStandardMaterial?Y:y).get(G.envMap||Dt),re=G.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,le=!!Z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),jt=!!Z.morphAttributes.position,Je=!!Z.morphAttributes.normal,ke=!!Z.morphAttributes.color,Pe=Ki;G.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Pe=v.toneMapping);let Un=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,He=Un!==void 0?Un.length:0,ae=Ht.get(G),pi=p.state.lights;if(ct===!0&&(Ct===!0||S!==b)){let An=S===b&&G.id===Q;ue.setState(G,S,An)}let We=!1;G.version===ae.__version?(ae.needsLights&&ae.lightsStateVersion!==pi.state.version||ae.outputColorSpace!==Kt||H.isBatchedMesh&&ae.batching===!1||!H.isBatchedMesh&&ae.batching===!0||H.isInstancedMesh&&ae.instancing===!1||!H.isInstancedMesh&&ae.instancing===!0||H.isSkinnedMesh&&ae.skinning===!1||!H.isSkinnedMesh&&ae.skinning===!0||H.isInstancedMesh&&ae.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ae.instancingColor===!1&&H.instanceColor!==null||ae.envMap!==$t||G.fog===!0&&ae.fog!==Pt||ae.numClippingPlanes!==void 0&&(ae.numClippingPlanes!==ue.numPlanes||ae.numIntersection!==ue.numIntersection)||ae.vertexAlphas!==re||ae.vertexTangents!==le||ae.morphTargets!==jt||ae.morphNormals!==Je||ae.morphColors!==ke||ae.toneMapping!==Pe||ce.isWebGL2===!0&&ae.morphTargetsCount!==He)&&(We=!0):(We=!0,ae.__version=G.version);let mi=ae.currentProgram;We===!0&&(mi=Fs(G,V,H));let oa=!1,rs=!1,ai=!1,tn=mi.getUniforms(),Vn=ae.uniforms;if(kt.useProgram(mi.program)&&(oa=!0,rs=!0,ai=!0),G.id!==Q&&(Q=G.id,rs=!0),oa||b!==S){tn.setValue(q,"projectionMatrix",S.projectionMatrix),tn.setValue(q,"viewMatrix",S.matrixWorldInverse);let An=tn.map.cameraPosition;An!==void 0&&An.setValue(q,ne.setFromMatrixPosition(S.matrixWorld)),ce.logarithmicDepthBuffer&&tn.setValue(q,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&tn.setValue(q,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,rs=!0,ai=!0)}if(H.isSkinnedMesh){tn.setOptional(q,H,"bindMatrix"),tn.setOptional(q,H,"bindMatrixInverse");let An=H.skeleton;An&&(ce.floatVertexTextures?(An.boneTexture===null&&An.computeBoneTexture(),tn.setValue(q,"boneTexture",An.boneTexture,E)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}H.isBatchedMesh&&(tn.setOptional(q,H,"batchingTexture"),tn.setValue(q,"batchingTexture",H._matricesTexture,E));let Pr=Z.morphAttributes;if((Pr.position!==void 0||Pr.normal!==void 0||Pr.color!==void 0&&ce.isWebGL2===!0)&&de.update(H,Z,mi),(rs||ae.receiveShadow!==H.receiveShadow)&&(ae.receiveShadow=H.receiveShadow,tn.setValue(q,"receiveShadow",H.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Vn.envMap.value=$t,Vn.flipEnvMap.value=$t.isCubeTexture&&$t.isRenderTargetTexture===!1?-1:1),rs&&(tn.setValue(q,"toneMappingExposure",v.toneMappingExposure),ae.needsLights&&aa(Vn,ai),Pt&&G.fog===!0&&Rt.refreshFogUniforms(Vn,Pt),Rt.refreshMaterialUniforms(Vn,G,ot,nt,Gt),vr.upload(q,is(ae),Vn,E)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(vr.upload(q,is(ae),Vn,E),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&tn.setValue(q,"center",H.center),tn.setValue(q,"modelViewMatrix",H.modelViewMatrix),tn.setValue(q,"normalMatrix",H.normalMatrix),tn.setValue(q,"modelMatrix",H.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let An=G.uniformsGroups;for(let Oi=0,Ir=An.length;Oi<Ir;Oi++)if(ce.isWebGL2){let as=An[Oi];Ae.update(as,mi),Ae.bind(as,mi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return mi}function aa(S,V){S.ambientLightColor.needsUpdate=V,S.lightProbe.needsUpdate=V,S.directionalLights.needsUpdate=V,S.directionalLightShadows.needsUpdate=V,S.pointLights.needsUpdate=V,S.pointLightShadows.needsUpdate=V,S.spotLights.needsUpdate=V,S.spotLightShadows.needsUpdate=V,S.rectAreaLights.needsUpdate=V,S.hemisphereLights.needsUpdate=V}function fi(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(S,V,Z){Ht.get(S.texture).__webglTexture=V,Ht.get(S.depthTexture).__webglTexture=Z;let G=Ht.get(S);G.__hasExternalTextures=!0,G.__hasExternalTextures&&(G.__autoAllocateDepthBuffer=Z===void 0,G.__autoAllocateDepthBuffer||Zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,V){let Z=Ht.get(S);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(S,V=0,Z=0){U=S,z=V,F=Z;let G=!0,H=null,Pt=!1,Dt=!1;if(S){let $t=Ht.get(S);$t.__useDefaultFramebuffer!==void 0?(kt.bindFramebuffer(q.FRAMEBUFFER,null),G=!1):$t.__webglFramebuffer===void 0?E.setupRenderTarget(S):$t.__hasExternalTextures&&E.rebindTextures(S,Ht.get(S.texture).__webglTexture,Ht.get(S.depthTexture).__webglTexture);let re=S.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Dt=!0);let le=Ht.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(le[V])?H=le[V][Z]:H=le[V],Pt=!0):ce.isWebGL2&&S.samples>0&&E.useMultisampledRTT(S)===!1?H=Ht.get(S).__webglMultisampledFramebuffer:Array.isArray(le)?H=le[Z]:H=le,M.copy(S.viewport),A.copy(S.scissor),it=S.scissorTest}else M.copy(dt).multiplyScalar(ot).floor(),A.copy(vt).multiplyScalar(ot).floor(),it=Lt;if(kt.bindFramebuffer(q.FRAMEBUFFER,H)&&ce.drawBuffers&&G&&kt.drawBuffers(S,H),kt.viewport(M),kt.scissor(A),kt.setScissorTest(it),Pt){let $t=Ht.get(S.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+V,$t.__webglTexture,Z)}else if(Dt){let $t=Ht.get(S.texture),re=V||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,$t.__webglTexture,Z||0,re)}Q=-1},this.readRenderTargetPixels=function(S,V,Z,G,H,Pt,Dt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=Ht.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Dt!==void 0&&(Kt=Kt[Dt]),Kt){kt.bindFramebuffer(q.FRAMEBUFFER,Kt);try{let $t=S.texture,re=$t.format,le=$t.type;if(re!==ni&&zt.convert(re)!==q.getParameter(q.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let jt=le===Ii&&(Zt.has("EXT_color_buffer_half_float")||ce.isWebGL2&&Zt.has("EXT_color_buffer_float"));if(le!==Qi&&zt.convert(le)!==q.getParameter(q.IMPLEMENTATION_COLOR_READ_TYPE)&&!(le===Zi&&(ce.isWebGL2||Zt.has("OES_texture_float")||Zt.has("WEBGL_color_buffer_float")))&&!jt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=S.width-G&&Z>=0&&Z<=S.height-H&&q.readPixels(V,Z,G,H,zt.convert(re),zt.convert(le),Pt)}finally{let $t=U!==null?Ht.get(U).__webglFramebuffer:null;kt.bindFramebuffer(q.FRAMEBUFFER,$t)}}},this.copyFramebufferToTexture=function(S,V,Z=0){let G=Math.pow(2,-Z),H=Math.floor(V.image.width*G),Pt=Math.floor(V.image.height*G);E.setTexture2D(V,0),q.copyTexSubImage2D(q.TEXTURE_2D,Z,0,0,S.x,S.y,H,Pt),kt.unbindTexture()},this.copyTextureToTexture=function(S,V,Z,G=0){let H=V.image.width,Pt=V.image.height,Dt=zt.convert(Z.format),Kt=zt.convert(Z.type);E.setTexture2D(Z,0),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Z.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,Z.unpackAlignment),V.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,G,S.x,S.y,H,Pt,Dt,Kt,V.image.data):V.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,G,S.x,S.y,V.mipmaps[0].width,V.mipmaps[0].height,Dt,V.mipmaps[0].data):q.texSubImage2D(q.TEXTURE_2D,G,S.x,S.y,Dt,Kt,V.image),G===0&&Z.generateMipmaps&&q.generateMipmap(q.TEXTURE_2D),kt.unbindTexture()},this.copyTextureToTexture3D=function(S,V,Z,G,H=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Pt=S.max.x-S.min.x+1,Dt=S.max.y-S.min.y+1,Kt=S.max.z-S.min.z+1,$t=zt.convert(G.format),re=zt.convert(G.type),le;if(G.isData3DTexture)E.setTexture3D(G,0),le=q.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)E.setTexture2DArray(G,0),le=q.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,G.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,G.unpackAlignment);let jt=q.getParameter(q.UNPACK_ROW_LENGTH),Je=q.getParameter(q.UNPACK_IMAGE_HEIGHT),ke=q.getParameter(q.UNPACK_SKIP_PIXELS),Pe=q.getParameter(q.UNPACK_SKIP_ROWS),Un=q.getParameter(q.UNPACK_SKIP_IMAGES),He=Z.isCompressedTexture?Z.mipmaps[H]:Z.image;q.pixelStorei(q.UNPACK_ROW_LENGTH,He.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,He.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,S.min.x),q.pixelStorei(q.UNPACK_SKIP_ROWS,S.min.y),q.pixelStorei(q.UNPACK_SKIP_IMAGES,S.min.z),Z.isDataTexture||Z.isData3DTexture?q.texSubImage3D(le,H,V.x,V.y,V.z,Pt,Dt,Kt,$t,re,He.data):Z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),q.compressedTexSubImage3D(le,H,V.x,V.y,V.z,Pt,Dt,Kt,$t,He.data)):q.texSubImage3D(le,H,V.x,V.y,V.z,Pt,Dt,Kt,$t,re,He),q.pixelStorei(q.UNPACK_ROW_LENGTH,jt),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Je),q.pixelStorei(q.UNPACK_SKIP_PIXELS,ke),q.pixelStorei(q.UNPACK_SKIP_ROWS,Pe),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Un),H===0&&G.generateMipmaps&&q.generateMipmap(le),kt.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),kt.unbindTexture()},this.resetState=function(){z=0,F=0,U=null,kt.reset(),se.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Fl?"display-p3":"srgb",e.unpackColorSpace=Be.workingColorSpace===Do?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===mn?Ts:rd}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Ts?mn:ii}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},vl=class extends jr{};vl.prototype.isWebGL1Renderer=!0;var Ps=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},_l=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=tl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},wn=new k,To=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ci(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ci(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ci(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ci(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array),r=Ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Tr=class extends Li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hr,Wr=new k,ur=new k,dr=new k,fr=new te,qr=new te,xd=new rn,$a=new k,Xr=new k,ja=new k,Bu=new te,Zc=new te,ku=new te,ta=class extends Nn{constructor(t=new Tr){if(super(),this.isSprite=!0,this.type="Sprite",hr===void 0){hr=new Ee;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _l(e,5);hr.setIndex([0,1,2,0,2,3]),hr.setAttribute("position",new To(n,3,0,!1)),hr.setAttribute("uv",new To(n,2,3,!1))}this.geometry=hr,this.material=t,this.center=new te(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ur.setFromMatrixScale(this.matrixWorld),xd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),dr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ur.multiplyScalar(-dr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;to($a.set(-.5,-.5,0),dr,o,ur,s,r),to(Xr.set(.5,-.5,0),dr,o,ur,s,r),to(ja.set(.5,.5,0),dr,o,ur,s,r),Bu.set(0,0),Zc.set(1,0),ku.set(1,1);let a=t.ray.intersectTriangle($a,Xr,ja,!1,Wr);if(a===null&&(to(Xr.set(-.5,.5,0),dr,o,ur,s,r),Zc.set(0,1),a=t.ray.intersectTriangle($a,ja,Xr,!1,Wr),a===null))return;let c=t.ray.origin.distanceTo(Wr);c<t.near||c>t.far||e.push({distance:c,point:Wr.clone(),uv:bs.getInterpolation(Wr,$a,Xr,ja,Bu,Zc,ku,new te),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function to(i,t,e,n,s,r){fr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(qr.x=r*fr.x-s*fr.y,qr.y=s*fr.x+r*fr.y):qr.copy(fr),i.copy(t),i.x+=qr.x,i.y+=qr.y,i.applyMatrix4(xd)}var ea=class extends kn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=pn,h=pn,d,f){super(null,o,a,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var na=class extends Li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Vu=new k,Hu=new k,Gu=new rn,Jc=new wr,eo=new As,yl=class extends Nn{constructor(t=new Ee,e=new na){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Vu.fromBufferAttribute(e,s-1),Hu.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Vu.distanceTo(Hu);t.setAttribute("lineDistance",new me(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,t.ray.intersectsSphere(eo)===!1)return;Gu.copy(s).invert(),Jc.copy(t.ray).applyMatrix4(Gu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new k,h=new k,d=new k,f=new k,g=this.isLineSegments?2:1,x=n.index,p=n.attributes.position;if(x!==null){let u=Math.max(0,o.start),w=Math.min(x.count,o.start+o.count);for(let v=u,I=w-1;v<I;v+=g){let z=x.getX(v),F=x.getX(v+1);if(l.fromBufferAttribute(p,z),h.fromBufferAttribute(p,F),Jc.distanceSqToSegment(l,h,f,d)>c)continue;f.applyMatrix4(this.matrixWorld);let Q=t.ray.origin.distanceTo(f);Q<t.near||Q>t.far||e.push({distance:Q,point:d.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let u=Math.max(0,o.start),w=Math.min(p.count,o.start+o.count);for(let v=u,I=w-1;v<I;v+=g){if(l.fromBufferAttribute(p,v),h.fromBufferAttribute(p,v+1),Jc.distanceSqToSegment(l,h,f,d)>c)continue;f.applyMatrix4(this.matrixWorld);let F=t.ray.origin.distanceTo(f);F<t.near||F>t.far||e.push({distance:F,point:d.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Wu=new k,qu=new k,Eo=class extends yl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Wu.fromBufferAttribute(e,s),qu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Wu.distanceTo(qu);t.setAttribute("lineDistance",new me(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ml=class extends Li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xu=new rn,bl=new wr,no=new As,io=new k,Is=class extends Nn{constructor(t=new Ee,e=new Ml){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(s),no.radius+=r,t.ray.intersectsSphere(no)===!1)return;Xu.copy(s).invert(),bl.copy(t.ray).applyMatrix4(Xu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let x=f,_=g;x<_;x++){let p=l.getX(x);io.fromBufferAttribute(d,p),Yu(io,p,c,s,t,e,this)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,_=g;x<_;x++)io.fromBufferAttribute(d,x),Yu(io,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yu(i,t,e,n,s,r,o){let a=bl.distanceSqToPoint(i);if(a<e){let c=new k;bl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var Di=class extends kn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ao=class i extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new k,h=new te;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let g=n+d/e*s;l.x=t*Math.cos(g),l.y=t*Math.sin(g),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ls=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],g=[],x=0,_=[],p=n/2,u=0;w(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new me(d,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(g,2));function w(){let I=new k,z=new k,F=0,U=(e-t)/n;for(let Q=0;Q<=r;Q++){let b=[],M=Q/r,A=M*(e-t)+t;for(let it=0;it<=s;it++){let at=it/s,B=at*c+a,X=Math.sin(B),nt=Math.cos(B);z.x=A*X,z.y=-M*n+p,z.z=A*nt,d.push(z.x,z.y,z.z),I.set(X,U,nt).normalize(),f.push(I.x,I.y,I.z),g.push(at,1-M),b.push(x++)}_.push(b)}for(let Q=0;Q<s;Q++)for(let b=0;b<r;b++){let M=_[b][Q],A=_[b+1][Q],it=_[b+1][Q+1],at=_[b][Q+1];h.push(M,A,at),h.push(A,it,at),F+=6}l.addGroup(u,F,0),u+=F}function v(I){let z=x,F=new te,U=new k,Q=0,b=I===!0?t:e,M=I===!0?1:-1;for(let it=1;it<=s;it++)d.push(0,p*M,0),f.push(0,M,0),g.push(.5,.5),x++;let A=x;for(let it=0;it<=s;it++){let B=it/s*c+a,X=Math.cos(B),nt=Math.sin(B);U.x=b*nt,U.y=p*M,U.z=b*X,d.push(U.x,U.y,U.z),f.push(0,M,0),F.x=X*.5+.5,F.y=nt*.5*M+.5,g.push(F.x,F.y),x++}for(let it=0;it<s;it++){let at=z+it,B=A+it;I===!0?h.push(B,B+1,at):h.push(B+1,B,at),Q+=3}l.addGroup(u,Q,I===!0?1:2),u+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var wl=class i extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let v=new k,I=new k,z=new k;for(let F=0;F<e.length;F+=3)g(e[F+0],v),g(e[F+1],I),g(e[F+2],z),c(v,I,z,w)}function c(w,v,I,z){let F=z+1,U=[];for(let Q=0;Q<=F;Q++){U[Q]=[];let b=w.clone().lerp(I,Q/F),M=v.clone().lerp(I,Q/F),A=F-Q;for(let it=0;it<=A;it++)it===0&&Q===F?U[Q][it]=b:U[Q][it]=b.clone().lerp(M,it/A)}for(let Q=0;Q<F;Q++)for(let b=0;b<2*(F-Q)-1;b++){let M=Math.floor(b/2);b%2===0?(f(U[Q][M+1]),f(U[Q+1][M]),f(U[Q][M])):(f(U[Q][M+1]),f(U[Q+1][M+1]),f(U[Q+1][M]))}}function l(w){let v=new k;for(let I=0;I<r.length;I+=3)v.x=r[I+0],v.y=r[I+1],v.z=r[I+2],v.normalize().multiplyScalar(w),r[I+0]=v.x,r[I+1]=v.y,r[I+2]=v.z}function h(){let w=new k;for(let v=0;v<r.length;v+=3){w.x=r[v+0],w.y=r[v+1],w.z=r[v+2];let I=p(w)/2/Math.PI+.5,z=u(w)/Math.PI+.5;o.push(I,1-z)}x(),d()}function d(){for(let w=0;w<o.length;w+=6){let v=o[w+0],I=o[w+2],z=o[w+4],F=Math.max(v,I,z),U=Math.min(v,I,z);F>.9&&U<.1&&(v<.2&&(o[w+0]+=1),I<.2&&(o[w+2]+=1),z<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function g(w,v){let I=w*3;v.x=t[I+0],v.y=t[I+1],v.z=t[I+2]}function x(){let w=new k,v=new k,I=new k,z=new k,F=new te,U=new te,Q=new te;for(let b=0,M=0;b<r.length;b+=9,M+=6){w.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),I.set(r[b+6],r[b+7],r[b+8]),F.set(o[M+0],o[M+1]),U.set(o[M+2],o[M+3]),Q.set(o[M+4],o[M+5]),z.copy(w).add(v).add(I).divideScalar(3);let A=p(z);_(F,M+0,w,A),_(U,M+2,v,A),_(Q,M+4,I,A)}}function _(w,v,I,z){z<0&&w.x===1&&(o[v]=w.x-1),I.x===0&&I.z===0&&(o[v]=z/2/Math.PI+.5)}function p(w){return Math.atan2(w.z,-w.x)}function u(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Co=class i extends wl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ro=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new k,f=new k,g=[],x=[],_=[],p=[];for(let u=0;u<=n;u++){let w=[],v=u/n,I=0;u===0&&o===0?I=.5/e:u===n&&c===Math.PI&&(I=-.5/e);for(let z=0;z<=e;z++){let F=z/e;d.x=-t*Math.cos(s+F*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(s+F*r)*Math.sin(o+v*a),x.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),p.push(F+I,1-v),w.push(l++)}h.push(w)}for(let u=0;u<n;u++)for(let w=0;w<e;w++){let v=h[u][w+1],I=h[u][w],z=h[u+1][w],F=h[u+1][w+1];(u!==0||o>0)&&g.push(v,I,F),(u!==n-1||c<Math.PI)&&g.push(I,z,F)}this.setIndex(g),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(_,3)),this.setAttribute("uv",new me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Po=class i extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new k,d=new k,f=new k;for(let g=0;g<=n;g++)for(let x=0;x<=s;x++){let _=x/s*r,p=g/n*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(x/s),l.push(g/n)}for(let g=1;g<=n;g++)for(let x=1;x<=s;x++){let _=(s+1)*g+x-1,p=(s+1)*(g-1)+x-1,u=(s+1)*(g-1)+x,w=(s+1)*g+x;o.push(_,p,w),o.push(p,u,w)}this.setIndex(o),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};function so(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Bx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Er=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sl=class extends Er{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qh:r=t,a=2*e-n;break;case $h:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qh:o=t,c=2*n-e;break;case $h:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,g=this._weightNext,x=(n-e)/(s-e),_=x*x,p=_*x,u=-f*p+2*f*_-f*x,w=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*x+1,v=(-1-g)*p+(1.5+g)*_+.5*x,I=g*p-g*_;for(let z=0;z!==a;++z)r[z]=u*o[h+z]+w*o[l+z]+v*o[c+z]+I*o[d+z];return r}},Tl=class extends Er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*h;return r}},El=class extends Er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ri=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=so(e,this.TimeBufferType),this.values=so(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:so(t.times,Array),values:so(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ao:e=this.InterpolantFactoryMethodDiscrete;break;case oo:e=this.InterpolantFactoryMethodLinear;break;case wc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ao;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return wc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Bx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,f=d-n,g=d+n;for(let x=0;x!==n;++x){let _=e[d+x];if(_!==e[f+x]||_!==e[g+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let g=0;g!==n;++g)e[f+g]=e[d+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=oo;var Ds=class extends ri{};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=ao;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends ri{};Al.prototype.ValueTypeName="color";var Cl=class extends ri{};Cl.prototype.ValueTypeName="number";var Rl=class extends Er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)es.slerpFlat(r,0,o,l-a,o,l,c);return r}},ia=class extends ri{InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.DefaultInterpolation=oo;ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends ri{};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=ao;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends ri{};Pl.prototype.ValueTypeName="vector";var Il=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let g=l[d],x=l[d+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null}}},kx=new Il,Ll=class{constructor(t){this.manager=t!==void 0?t:kx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var zl="\\[\\]\\.:\\/",Vx=new RegExp("["+zl+"]","g"),Bl="[^"+zl+"]",Hx="[^"+zl.replace("\\.","")+"]",Gx=/((?:WC+[\/:])*)/.source.replace("WC",Bl),Wx=/(WCOD+)?/.source.replace("WCOD",Hx),qx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bl),Xx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bl),Yx=new RegExp("^"+Gx+Wx+qx+Xx+"$"),Zx=["material","materials","bones","map"],Dl=class{constructor(t,e,n){let s=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vx,"")}static parseTrackName(t){let e=Yx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Dl;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jx=new Float32Array(1);var Io=class{constructor(t,e,n=0,s=1/0){this.ray=new wr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new $r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Nl(t,this,n,e),n.sort(Zu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Nl(t[s],this,n,e);return n.sort(Zu),n}};function Zu(i,t){return i.distance-t.distance}function Nl(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)Nl(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var vd="Bkg66AYpQkQPtSM4HZhIGzikX5x8qTlvkMYoNzsoTThrQTx46zdW9EAlp1FuB0hTXxGZrkoYJD+JCkq+A5YkqlARsdOdDFU+uoRDplUQDTF7F1nCJY8g8F0R5K9p2mDiuVLcJ2OL6fTf1WQ3e4gdq2cQstxmQGcxXpx7qWqCJ2wFEWsfbErM1nAT0VBaLXIrioXGrnPITrs7y3QRzTkICXUSAjqvKHUbWGLanHYvxTtK/nYWIOw3vXghlDw9/XgUB1euvHkamomWT3kmUyTpRnpYS8QZz3ol/3XSV3uSKEx32ntrHpMiRnweVlleq32g97vZwn1R6j/sP34wUbPVnX65tEZTF38oR10ysn8s5NlQr38c/RrzfoFoCUR35oEQ52Sw84G4nBZeIYKbN244HIKZwAdr5oOO0sma2oMbhZZGzISNfgFfKYQkZgypMoTG0z1A8oQXWJ52aYS7QPJSvYTJi7vdEYQ4dCE/OoUoBxYzPIWxDn65FIcxFQpaVocjYYdfuokm+FUcx4kNCWOzq4k7Kqb+JYorbGE7worO644dToouSNlBOYprMwdoUIqdZb86SYrABjuT/4sXogEfVIxOwZH2s4wXuarU34wclbM7z4yayZybvIwZpZsLxI0YqXUwUI4rVJ2BJo6J2ucLDo/A4rx+yJAXrATVw5CU535dTJAsLbej6ZEuAPbwJ5HO805T1pIgTeMCWZJC7mPEsZMajN1QMJOOLfagFZMoaCDRBZXLRbH58JUsipS/vJUW13cwHZY1oavV45YiJzun5pY9fIHdt5Ybz4IN55YdIcuB1ZcuBaOo8pgh3qcjCZidYRSYHZk5YjyKz5kc8z/sNJkgHIa63pmBQg+qVZk4Y5QqGppivZ+owpoWzDQrL5q9+3K3uZqCnIatnZoWzbr1ypsWt00+y5vKu8OU1Zyy49IYD5y/N62/+pzG7q58V5yDTXJrpJwSaIfw/ZxNojuY950TU47Ky50vYJ4w6Z03D71/Bp2dujbE+J44CbCQHp6H77d3FJ6csYJzrJ4VvrpiSp6HP6Z0xZ4SWzp64p95AbLyLJ9plAQhkp9mC7Hf158T+MTZ25+OWgKYFZ8VrFZv3Z9WzanKpZ9InylYLaBD1LkHsaC8/roRuaAacShIIqAfDYuWD6CFXOgQ6aA6HRVwqKFFqdIvQKEoFUQFIKHKXKNTnqEp9O1NqqGzsR+uxqE1Zswa4qFOfk/KC6Ie9Yl/NqIddqrc2qIWSSrnOKIUbq6a26JGm+UU+KJ72iAYTKJwX2h1o6NDT/L7KqN94EgEuKOhT4WD6KMnseuM/6SJUSrK7KXHBjwSHqUZJmjQIaV5CMG71KWKB44M36WEyr3vxqVboMu3E6UpCBfCMaY2DXdJP6aar6MpZqYu47PkyaYUlencyqYgoSf2Q6YcnEM/1aYYNEsb3qYgzIHV36atrzVTPqdeOogjn6cWCZt7Nqc7INDEJ6eVEdn66qd3z0e+I6iyom4FO6jI5cw6YKiLIcO4y6nGLl91CKqKfXP46KqjsXtgpqokAty+vKqMZD4izaqb3F9TRKo+FrVfsKrDAbhTI6ow2Z8fxKoTvmPqMKvDjWXjrqvCAbhZNKu4tkaRwqwe12V/SaxY5LZ1XawcHcid2awdfjalOqwZ45yYo6xChzPmCaxYTjYv4Ky667RVDaycMr5Ry6yfTOL9Kq2LU/xobq2PzKMxxq4R7K1U+a6JycPh+66GF+VaZK4UkUjpp64+V9fV/q4h3U9rwq+/d5YO2q+VuaAL3K/Pesp+Lq8jZihrlq/H/gbkK6+nPrly3K8VYfSA6a8vojf06LAdG21lnLAhbqTcU7CdtjC3sbAgXHBGqLAfpUICILHI2LnSr7EZwAuPvbGA6yA9N7HBvoIcUbEwfreCwrFU078a8rGL5sum2LGdOy0np7GE3XfyFbEoblOl3LKiVhSNWrIZrzmX/LIQDUhXErJUtlpaVrJ+Ms9uBLNICKRywLMVpl0hCbNs1ZAn/7MzlDshDrQYtG3GqLTC4onVBLTFmOzGUrTEwy+SFrQ6tg9lwrTCySrDEbQed5O2xLQSLqLotbSEYt3yV7SDCfJnD7QfGhQRKrVZsKplybUTl71sJ7VzU93ZobU482EjrLUVom1OIbVHxssO+bUetG0IPbYruwg5UrZjMgyF8bacwlSmtLYWwaJhL7aICB2aBLcxfJOYw7cX+GvXF7clSrJbN7eEgBJW6bdx+UpG2LfVnngRL7e0WKBxObeIy8SgvrcWS/MFt7cw3EjE0bgcPk5DH7hNf/MmXriRHNW5G7jFjfP9IriFsCcd8riEUGcSDrhcG2plsrgh5shzL7goQ8r84bibeuzRCLgxwS9HG7mNRVgQDbm8M3ux0rmH0qgf+7kkA7wa6rlC2S3vz7kdrj3s6rkyyJh/vrkWvsNwZ7lZ4tbhoblzdANz87qhRRi+trocxXj76rqX+LPvyboTkVKzIrqFpWARQ7op/ZoyK7qq4KNuzLrB4k2GF7ozitgp7rqAbBEoRbundjhE9rsdPT0T4LtYWH6CArtczIMZqruz8A5d9LuSYklNMLsyf1y8tLsXdWVzxrtNlKb917uw3LqyqbseOB7FJrweaSTXDLyBjGxu7ryNEYs/mryfdr3zo7ycQxDTFbyJvSg1IrwhtlIAyrzTXrTBw7yzrPUyPLwecH0aobw4AdzCFL1SLy46Fr2KmmWvWb1MNajvFb0vLcHDuL0eyu/5/71R8qRlKb1I36an1b0WHZaOW74jE9/erL6lxTP5B74YFV3O0L4WF9NcGr6rAvfk4b6gkwanTL4UnRSatr58xjVrOr6bC2gap76NhX3zQ76eIOdO6L5IeCMO4b/Jmr+ZKb+GYvirBL+EUDR5A78WXD/a679K81NLxr+NCKleBr83TsGaDb84f9QdCb992yWM8sCA+idLIsAe6j80TcCN4OB5PsDJ1CTXDcAgjp2xAsAo2b7iUMCeX+fwkcCNBPQ49cDL0RNN8cCakK49G8BGoOIbNsBPvWAFvcGd2L3aA8EsTzshp8FodT5O4sGKH0X/9cEdf8sU4cGN8s+SScE3OvCDR8ErWB5+T8HRCSiOPMFSvi7zGMGKODxN/MEV6FnxocGZjlyovcFrhLMIrMHEYNyhFsEiveQh4MGM6esMJMFUOEy9m8KNPU+JJ8KOEGn3U8JFLXRNrMKGpZyGE8Iszt1/8sIosCHMP8KKJHSpMMKQkXjYLMJlJSLG1sJeklHh2cIYL6b9DsJDtM3mS8KHwdd5QsKn/DCJ1MOIn292rMNImadmJcMqAvwSQsOKshXuA8MqWWNXNMMv6nqaYsPJKbDSAsMqWbxuQcMWTm8O6MO6BpUgxMMS152Wj8O32yfVo8SZ4SfrLcQqvy+zFsSHHl/BqcQegHA8DcQZTHFqu8RGxYVqmcQYV8HoKMQmcsIN4sQ8OtPvY8SBKC3aw8SUvT1gt8Q57kNz0MR+SW0YxMQt84VAY8Qcs4b3usQtCapGFsRYNsT2HsSdQsZH9MSsFwrBNsU1dDGo68WU4jqOzcWZaa1tpcWWnLDLj8WEVb/6NMWvg+4H/sUiJSioIsUihF2FvsUqGZVIwMUT/Jz098VOHKp01sUU/tNuAcVnrAHwvsWNLxRwG8UjYWn9JMWiH6KwusUlLPenv8WMXR9Y88aVn0mb3cbWjWJLA8YiiYMN/8YrrNTlMcaOFWdg/sarEXmBssYYL5D1x8afOiuFCMYr5Vly+sYn/ISQuMYV6KAWvcYaUKb36saNLK7eQcYZYrX8K8cmhM6e5sc/z+J3B8dfqQThwcc5ORA2useJ+x4KS8d0HzE7+8cTGlK+mMeP3HYhrMei4Kub4scjHcArBMcrKAxuscccAFJr8seOdFLS1sc4R13SGceUft+MOscr8hX/ZsgohUad5MiQNSzbQ8gm2T8cw8ibHWBsO8hWAWJgp8gWsM7FwMgg6c49xsgeFdjcQ8i5avlq48iU8C6fz8m7fD6tN8mZqE1an8l0dlzJzcmGEoKGtckYD6kt0Mkkb9VPmMkl3u8kwsmO7/KEIcmTeyrnMskqCubXQMmAVRUG4snDpEIT98msAG+3lslNJo80Tsk5bvgurclRb2CToco3lnn6DspSzKxT5MowbhIXSMoewTJf+8oZZUtBHcqCTE3t2coZypxAysoYAKtKU8pdMa6ruMqUpsdrmsqZjtoxK8pQUV6X2MqnfoHV3MpJmcpuFcqU9srX98qUaRgjMMsq8TX2VcuEol3nKMuNtImvrssW+MCOA8t+PNsTEMsc4P/DCctSxyxH9stJfH1JCcu+z5m+Scta8/DV/8sgnSGPRstkoFibkstROl1Yw8t/F3mTCMsidpN4FsvA/JgfysslEZy1ucsZe/Or7MvFsDQ4E8ycDVFAJszCwXna5sw+H4NZn8zIR4P6pMwXGJ36zcywQrVltMy5Lph398xbkqGbv8wYHKNgrMwx2e8UU8x2agiDIsyWMxlbnswrWhx4AMwTbSBn3sw4oknh7sy2H2bEq8wnS3X65cyU1smAPsy0DuF+58wn7OMqHMyX5Ts3Dc2HqqjNGc3KNRHjOs1eMR0DRs1ba1MNvs0YH8U2us2McswNyM2ckBxSx86NVUvE6c4dBlzdws4zJmnj6s6E+HA1kM7Gmn3+qM6Ch6avoc6cWcwYys4sfPX5tM6IXxzqns4iUC3ZRM6GbEC4Dc457YBrDM6JfdR1xM6Si9632c7L9O/Iwc7Flznl9M6GJkW/HM4dkak16M6Mht0P3M5T2vJDjM49b/wACM5bfSVmEs+XPCgPIs8jB1wdCM8oOYEcpM9L2qWZLM8bPKo6Js+j7+d5JM9Sge2vNc+5xkxN/88oirnUNM8ng/wNP88hu0AWIc971080Lc9IcKvT789WBbqe3c9E3gWAWdA1yyiEzNCFqO3u9NCKoJdk8dCsPpiMQdAxIbHczdDCVu0gUdBE5PGK2dAedJMBz9DAHcg4HdBYzjp2CNEaxlR239Fwn280NNGDurBaPNEn9/JQEdFanPS50dGHKyU/VdFSLS+1H9E21rKsdNGCl9qXWdE8s+QKo9FZUx5/NtJKVCjv3tJTJFSXu9Ib1qupy9IWeK/A5dI+sMN1ZdIfYsg/+dKVSMmPp9IZsMl6NNLGc92wK9KRGOMHONIy4Pdm99LCkQO9o9JiXlIUKdKYxoymJ9JhyZIC0dJPoJUyAtI0OazoP9IkUrLCkdKSzstKy9Jcu+eYU9L/UeghRtIcOQysetKhIRoovNIaLR1K7NIcQoM0j9Ic/4XROtJjPrClztIXsbyw7dIxKPgT89KXeA0MntNY1iucR9MnATFzDtM6MDGwOtOd9TaN89MVZFlsPdPDf4ncxtM+OZqna9O3FOjtVtNXWwwwQ9MpvRIGDdOGiyO/wtNvAiY84dMdhC3HttNHRjRaXtMnu1/dENM21LsOydOURMC3HtNRVuvqW9NOMQs5C9OHUx1iDtNHbS2mDNMjczHLEdM0LTKmINMd5YsGudMWS6Pqu9Mfy85JwNNLoN3uFtOQTfoSCdOSWC9yINRCmGapc9S9fm/R09S3MrqG1dRQttdzUNQz9OMP6NSBcOwvL9RXjfYbwtRSjiaSANRi0DhD7dQRp3HssNSOvX7Hz9Qe1aejbtQsM7Bg6NSEz+tG7NQgRPAA0tQpHPyJPdQgawpA1tQZVxoIDNQjCSjMItQdpCh/ytQkMy9/GdQt/T9VQdTSBF3VBNQVjXQzI9Qq5nvU/tSKKn5IpdQZs4X36NRP8pjPr9QweNg27tSFjlwCq9UcHpoCidWqWqQoNdVH+6tS4tV7Jdxu/tWHfSaKRNUi2zEG5NXIDztyGtX2vEL0KdWOlF287NWCo2WqINXCiYD1pdVEcYzuGNVW4ZMU0dUZg54HwtUZCLm77dUsrE+yDNW3cYllutWu/Jl2v9VTD7gr2tV9hsF0pdU/h8NKM9Wcjgb0L9Yc2wawKdZ/pAxvTtY5Sz2DotY+qkWy3tYQAFnOkdac4WIqrtbIjGbPudY5o5Ulv9Zkw6Z2w9a1C7rjBda89cd7NdY7W8jbGdY36eetGNac6u/ZQ9bQESIOHNaPqjOoDNYpOEaptNYmLkoWU9Z9vlZqntYd8V1NCNYkyYQ0KNaZK6Mg1daWD7ske9YqIMSLqNa6k808Ntam/ecI0dYjnAV2ptcitQdHrtcqpReVDNeAbyVCRNexgCtoH9eSEjQ/+NdCrzeY7dcfkD/SzdcY+0m/59ci3FbC+9eJaJZvxdcUMdEs/tcgWQBy99fL8UIGzteK/k2D3NcbXHXyw9c0jsGaHdcYSdXVzdcZb4wf+Ncn6daFbtcj9vml4te6Mfs3ytcfNBQmvtjIzigxXdjjhjt/DdgYAD/WHNhjOUSIBtg+vFVSA9ilEmw4Dti5g6D5AtiPRLR1DtgfEbn54dhPy9GeGdh29tHbGNiQh+P8s9g7LApOIdiGN1Md29gh8Fah5NgYH8pioNhdS+rKsdhG3Ui9s9iCpUwEK9imbZnPx9gWzLoiJdi3u7/vKthOL+OhMdgevPY3a9h4g/jx8tgarfi80diXWEEBFdkYvEYQ5tmaE02EwNmtM02G2tkX1Feextmdv3WzHNktRZ482NmxQah1CtlkT8DbAdkt2u5HStmO1/lJIdlmNCjK7tnIYi0e9dl62jRyTNkmHM2sN9kZzdWX2NnMktnILdmtDt1wFdlG0d3a+NnMmgIT5dnMqAjKCtm+mS2pq9mU4DF2xNlKfUPtU9kruFBK4NlcWleox9nHoVjdy9k+IZs+uNkWxM8UI9m+CBLOB9qvDx7q0dqKhTcf79oeH0I1FNoWOVzBBNqiBGBUxdpp/nAlrtrIznJ1jdoVS3jP+to9YbB54do1bs1TaNqmudB+CtqegBrcX9o3pynM+9prsjcSBNqdk2FkSdpFZ3eK39orcIHzt9oYf69evNohAPQ/0dokWh2W5dtYniNQKdvEEzVwAtuxAkWq0dsX2UVuCtsqBVX3udsW6mC/mNtlYmQ8JduiMGYHStsrbH7Bv9uof5tOKttMf5/S+dtIkuI7DttdwOvDx9uv8werRNsh0yqZp9u+WS82FttCgkhuA9uWFGx5/9slJ6Sjq9s5866B49uMBfZvBdsdhPY83tuBrhXYZNs4oDCr1duJ0kfQEtud5kyAvdtIBlS7yNsV/GsgMts7kpxaF9soJNFsR9tQROFw3NvI2OfhKNtbzvyIAts87fxR69sl+/+9otsgTDzdBdweMT4fsNyUo11Dr9wXYm5MsNwe3X3BHNxfEZPUGNxbItiPJ9ymtOHU79yFGuX84NyBJ+wW0dwtIe17ONyy3vH4PtysQgNRNNwtvQzLKtyVEz65N9yHM2XfzNy1/mbIqNwhYqf6G9wu1dWHYNyrKd0pttxEl+ZR5NwWhu+bo9wl//7GUdyf2h2YKdyXsI5Dqdwa7444pNx6upj87Nw1yqBTJtyk/sGlvtyNh85P6dwwZN3jUdxeUuWeIdzKFfBUPdwfnAV0pt032whsOt0aAkCh+92gT1FFzt0gupeoSd0/EbrE+N1Oyb1r2N1kwt3lM90gkPdERt1GkDh2L92lO0ZX390kr2VR/t0zFWbEM92DIWZQY912eJ4qG91wLKLa490hHaSVy90ZytRc2d26k/ZiDd3Eg/omEt2GqgBY590jUSW8U91ZHjaJzd2erUp6bd2w9k8TEd2oQ2nkTN0sYaYQwN0XVa6g3d10b8GH192Gc+drZd2XZ+4vQt0eBu9dRt0xfh7cMd7DcSquqN7H0D5FJ94nKWGwNt6QCXjZIN7O+pmwv94ZrLvcvd4mmd6JJt57LOHEQ97FmCa5xt6OL6/1E94oNq+n3t4/ybycZt5Tu8k1IN52Jsxoxt6TK9Q/It4joDse+d4WL2nNvd6daHLdqd7S2ozIqt4hz5MMXN7F2qxJ2N4XD7x09N41APnDId46WQd1vt+HnSfvyt+f9ChzZd8uGjpnBN8Ue1x8W9+eLmUQ/N9RJ269sd/Iknc4qt9e0KgTJd93h6n7298h48dWON86MNGc3N8gB/7+198o6S2HR98sk2tr7d8fv3Qvy9+NYJ0gGN+JgKTqyN8oXalgPN9gVs51Xd8r8wDi9+CPCgMDN+AuMBSIBOCFAiJWOOCYak/9ReAoT1XV5eAxE6aw8eCMW9siMuDHEworVOCIpyrY3eAc4jW0HuA4Ajue9eAObmE52+DHOXZvCuBJf3Y5p+CLg3vUsuAgPoiqr+AZt4niq+AZm68Y9OA6FcDA+uBP9MXTw+CL/sn6BeA43B9aHuAtaFKY1+DLGVRxueARGV229eB8zGLLyuBXFocix+Ag6JHETeDLkZ/FXeDHD6lh2+AhS6vVreBBk8Vup+AcGcl2VOCemf/BI+DGjCn/3OEabTRwDuExskCkHOFA9ZLatuGI/6YaNOEeUqd8wOFRhrOq8OFYebgJNeEsTMFsDOGHYc97AOFim9vfFOE0T/FOSeFBE/YvR+GSDx1oJ+EcrzAdFeFCJTboFeEi8z5GpuGO7E3Cy+EeIFD30+GC9VCn1+Edim8HruFXJ4BoCeE0PKv9ueGCtAzqHeGOexPN8OFJSUcTDuER40ld4+FNnU1Z2OHHB12IHuEpAGGum+EZQ3RtPeEk+oah9OGkkoeUuuGUEacPz+GI5MDv1eF1NcOK2eHLNMRL8+GFh9V4J+E6HA32IuKROCVpRuIeUC2TOeKNpjGjFuI3GEHC6uItgVcZGeJd8GFUWuJOAsDTF+KlMMVJ6+Iw4cdrOOI5a9ASY+J3OuAg0uKBsxA9VOKLbxTLn+KFIhZW1uIYxx9oOOIuWF8FteId1madBuKrtGpxC+LHjHF6LeJ6WZAa9+LJypC2ReI1SK4VkOLQqtHiKuKJtebU9OI5afI45eKwZS/tFOKKvDgHOeJneVHt2+IeQlMMveKQjVUF/uK8jnHVq+LEHIhGqeKRe+fNSOIcQ+s9r+KSkftlw+Iw+DjL4eMj2nsP8uMhe3yWzuMhQ7TBw+NUg8cg8+NMl9SZ2uNz1uFpDuNCVvT1d+O2P/tB4uMq";var Ni=()=>new Promise(i=>setTimeout(i)),kl=.16;window.boot3=async()=>{let t=new Float32Array(65536),e=0,n=6e3,s=3/n,r=m=>(m-e)*s,o=Math.PI*2,a=[{d:1.5,c:16,s:14,q:0,p:.3,w:34,m:3,f:32},{d:2,c:24,s:22,q:1,p:.6,w:60,m:5,f:15},{d:2,c:36,s:30,q:1,p:1,w:80,m:5,f:15}],c=a[TIER],l=1,h=(m,T)=>{let R=Math.min(254.999,Math.max(0,(m+1)/2*255)),N=Math.min(256-1.001,Math.max(0,(T+1)/2*255)),P=R|0,L=N|0,C=R-P,D=N-L,W=L*256+P;return r((t[W]*(1-C)+t[W+1]*C)*(1-D)+(t[W+256]*(1-C)+t[W+256+1]*C)*D)},d=new jr({canvas:$("sky"),antialias:!0,powerPreference:"high-performance"});d.outputColorSpace=ii,d.setClearColor(0,0);let f=0,g=!1,x=!1,_=performance.now(),p=new Ps,u=new En(24,1,.1,60),w=new _n;p.add(w);let v=new Uint16Array(256*256),I=new ea(v,256,256,sa,Ii);I.minFilter=I.magFilter=fn;let z=TIER?64:32,F=work("noise",{Q:z});await Ni();let U=new Qr(null,z,z,z);U.format=sa,U.minFilter=U.magFilter=fn,U.wrapS=U.wrapT=U.wrapR=Jr,U.unpackAlignment=1;let Q=F.then(({nd:m})=>{U.image.data=m,U.needsUpdate=!0}),b=()=>({value:new Se}),M=m=>({value:m}),A={ht:{value:I},nt:{value:U},sat:{value:null},vex:M(3),sun:{value:new k(0,1,0)},sc:b(),amb:b(),haze:b(),cov:M(0),base:M(.5),th:M(.2),wisp:M(0),csz:M(1),time:M(0),low:M(-.17),off:{value:new te},wv:{value:new te},glp:{value:new k(0,9,0)},gls:M(.1),glp2:{value:new k(0,9,0)},gls2:M(.1),glp3:{value:new k(0,9,0)},gls3:M(.1),glh:{value:new te(0,-1)},glh2:{value:new te(0,-1)},glh3:{value:new te(0,-1)},balp:{value:new k(0,9,0)},bals:M(.1),wDeep:{value:new k(.02,.2,.33)},wShal:{value:new k(.13,.77,.72)},wSc:M(1),cst:M(20),sst:M(16),cq:M(1),uL:M(1),night:M(0),aur:M(0),lit:{value:null},lk:M(0),hp:{value:I},satp:{value:null},mx:M(1),shd:{value:null},skyt:b(),wet:{value:null},wk:M(0),deep:M(kl),snow:M(0),dusk:M(0),seaT:{value:new k(1,1,1)},isl:M(VIEW.island?1:0),rip:{value:Array.from({length:12},()=>new sn(9,9,9,0))}},it=!!(d.extensions.get("EXT_color_buffer_float")||d.extensions.get("EXT_color_buffer_half_float")),at=(it?`#define PK(v) (v)
#define UNPK(v) (v)
`:`#define PK(v) ((v)*vec4(1.,.8,5.,5.)+vec4(0.,0.,.5,.5))
#define UNPK(v) (((v)-vec4(0.,0.,.5,.5))/vec4(1.,.8,5.,5.))
`)+`precision highp float;precision highp sampler3D;uniform sampler3D nt;uniform highp sampler2D ht;uniform sampler2D sat;uniform vec3 sun,sc,amb,haze,glp,glp2,glp3,balp,wDeep,wShal;uniform vec2 glh,glh2,glh3;uniform float cov,base,th,vex,wisp,csz,time,low,gls,gls2,gls3,bals,wSc,uL,night,aur,lk;uniform sampler2D lit;uniform highp sampler2D hp;uniform sampler2D satp,shd;uniform float mx,wk;uniform sampler2D wet;uniform vec3 skyt;uniform float deep,snow,dusk,isl;uniform vec3 seaT;uniform vec4 rip[12];
 float lum(sampler2D t){return clamp(.4/dot(textureLod(t,vec2(.5),9.).rgb,vec3(.3,.59,.11)),.62,1.8);}/* the smallest copy of a picture is its average colour */
 float Rw(vec2 p){return smoothstep(0.,.42,mx*1.43-length(p));}uniform int cst,sst,cq;uniform vec2 off,wv;
 float H(vec2 p){vec2 q=(p+1.)*.498046875+.001953125;float a=texture2D(ht,q).r;if(mx<1.){float w=Rw(p);a=mix(texture2D(hp,q).r,a,w)+w*(1.-w)*.13;}return a;}
 float Hs(vec2 p){vec2 t=(p+1.)*127.5,i=floor(t),f=t-i,o=1.-f,w0=o*o*o/6.,w1=(4.-6.*f*f+3.*f*f*f)/6.,w3=f*f*f/6.,g0=w0+w1,g1=1.-g0;vec2 a=(i+w1/g0-1.)/127.5-1.,b=(i+w3/g1+1.)/127.5-1.;return g0.y*(g0.x*H(a)+g1.x*H(vec2(b.x,a.y)))+g1.y*(g0.x*H(vec2(a.x,b.y))+g1.x*H(b));}
 float dens(vec3 p){float y=(p.y-base)/th;if(y<0.||y>1.)return 0.;vec2 q=(p.xz-off)*csz;if(wisp>.5)q=mat2(.8,.6,-.6,.8)*q*vec2(.45,1.5);vec2 qa=mat2(.921,.389,-.389,.921)*q,qb=mat2(.454,.891,-.891,.454)*q+vec2(.37,.71),qc=mat2(-.616,.788,-.788,-.616)*q+vec2(.13,.29);float n=texture(nt,vec3(qa*.237,.13+y*.05)).r*.42+texture(nt,vec3(qb*.613,.41+y*.12)).r*.34+texture(nt,vec3(qc*1.483,y*.35)).r*.24;n=.5+(n-.5)*1.24;float c=mix(.67,.3,cov);float top=.32+.72*smoothstep(.32,.66,texture(nt,vec3(qb*.341+.2,.7)).r*.6+texture(nt,vec3(qa*.887,.23)).r*.4);float e=smoothstep(c,c+mix(.17,.34,wisp),n-y*y*.16*(1.2-cov));float ed=smoothstep(mix(1.06,1.28,wisp),mix(.72,.44,wisp),length(p.xz));return e*ed*smoothstep(0.,.09,y)*smoothstep(top,top*.52,y)*mix(1.,.24,wisp);}
 float veil(vec3 w){vec3 d=w-cameraPosition;float L=length(d),iy=1./(abs(d.y)<1e-4?1e-4:d.y),a=(base+th-cameraPosition.y)*iy,b=(base-cameraPosition.y)*iy,s=clamp(min(a,b),0.,1.),e=clamp(max(a,b),0.,1.),k=0.;if(e<=s||cov<.02)return 1.;for(int i=0;i<12;i++)k+=dens(cameraPosition+d*mix(s,e,(float(i)+.5)/12.));return exp(-k/12.*(e-s)*L*16.);}`,B={...A,top:A.skyt,bot:b(),sp:{value:new k},asp:M(1),hi:M(0),bow:M(0),tw:M(0)},X=new ye(new Rs(2,2),new Ce({uniforms:B,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=position.xy;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:at+`varying vec2 u;uniform vec3 top,bot,sp;uniform float asp,hi,bow,tw;void main(){float y=u.y*.5+.5;vec3 c=mix(bot,top,smoothstep(.12,1.05,y));c+=vec3(.12,.06,.22)*tw*smoothstep(.35,1.,y)*.42;c+=vec3(.07,.12,.18)*night*exp(-pow((y-.18)*4.8,2.))*.6;vec2 q=vec2(u.x*asp,u.y),d=q-sp.xy;float r=length(d)/min(1.,max(.42,asp*.8)),a=atan(d.y,d.x);
 float ray=0.;if(cq>0)ray=texture(nt,vec3(cos(a)*.55,sin(a)*.55,time*.006)).r*texture(nt,vec3(cos(a)*1.7,sin(a)*1.7,.5-time*.004)).r;float fog=1.-cov*.75;
 float cl=texture(nt,vec3(q.x*.16+time*.0025,y*.75,.3)).r*.6+texture(nt,vec3(q.x*.5+time*.004,y*2.3,.62)).r*.4;c=mix(c,mix(vec3(1.),haze*1.12,night),smoothstep(.47,.74,cl)*smoothstep(.3,.8,y)*(.16+.5*hi)*(1.-.45*night));c+=vec3(.95,.4,.16)*tw*fog*exp(-abs(q.x-sp.x)*.75)*exp(-pow((y-.42)*3.4,2.))*.5;c+=mix(vec3(1.,.86,.68),vec3(1.,.58,.32),dusk)*exp(-pow((y-.34)*5.5,2.))*exp(-abs(q.x-sp.x)*.95)*fog*(1.-night)*.16;
 vec3 g=mix(sc/max(sc.r,.01),vec3(1.,.72,.44),dusk*.42);float k=(exp(-r*1.8)*.52+exp(-r*5.8)*.52+exp(-pow(r*12.,2.))*.82+smoothstep(.16,.5,ray)*exp(-r*1.2)*.55)*sp.z*fog*mix(.62,1.,step(1.,asp));c=1.-(1.-min(c,vec3(1.)))*(1.-min(g*k,vec3(1.)));
 float ice=max(smoothstep(.06,.32,hi),smoothstep(.08,.35,snow)*.9)*(1.-smoothstep(.45,.8,cov)),thin=max(ice,.5*smoothstep(.02,.1,cov)*(1.-smoothstep(.3,.6,cov)));float ph=mix(.5,1.,step(1.,asp));ice*=ph;thin*=ph;if(thin*sp.z>.01){vec2 e=d/min(1.,max(.5,asp*.8));float R=length(e),t=(R-.6)/.075;vec3 sp3=exp(-pow((vec3(t)-vec3(.22,.5,.8))*3.1,vec3(2.)));float w=.45+.9*cl;c+=(sp3*.75+.25*exp(-pow(t-.6,2.)*3.))*.062*ice*sp.z*w*smoothstep(-.7,.1,e.y+.5);
  for(int i=0;i<2;i++){vec2 g=e-vec2(i==0?.645:-.645,0.);float o=(i==0?g.x:-g.x)*11.;c+=exp(-pow((vec3(o)-vec3(-.55,0.,.6))*1.5,vec3(2.)))*exp(-pow(g.y*13.,2.))*.13*ice*sp.z*w;}
  vec3 ir=.5+.5*cos(6.283*(R*3.4+cl*1.7+vec3(0.,.34,.67)));c=mix(c,c*(.9+.2*ir),smoothstep(.44,.66,cl)*smoothstep(.62,.2,R)*smoothstep(.07,.17,R)*.5*thin*sp.z);}
 if(aur*night*(1.-cov*.85)>.01){float a1=texture(nt,vec3(q.x*.22+time*.012,.25,time*.008)).r,a2=texture(nt,vec3(q.x*.48-time*.016,.62,y*.18)).r;float band=smoothstep(.44,.76,a1*.62+a2*.38)*smoothstep(.34,.62,y)*smoothstep(.98,.64,y);vec3 ac=mix(vec3(.12,.92,.58),vec3(.56,.26,.88),smoothstep(.46,.88,y));c+=ac*band*aur*night*(1.-cov*.85)*.34;}
 if(bow>.01){float w=(length(q-vec2(.34*step(1.,asp),-1.15))-1.5)/.085;vec3 rb=clamp(vec3(abs(w*1.6-2.4)-.7,1.5-abs(w*3.2-1.6),1.4-abs(w*3.-.35)),0.,1.);rb.r=clamp(1.6-abs(w*2.6-2.5),0.,1.);c+=rb*smoothstep(0.,.15,w)*smoothstep(1.15,.9,w)*bow*.42*mix(1.,smoothstep(-.3,.02,u.x),step(1.,asp))*smoothstep(-.6,.4,q.y)*.3;}
 c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)/170.;gl_FragColor=vec4(c,1.);}`}));X.frustumCulled=!1,X.renderOrder=-9;let nt=new Ps;nt.add(X),await Ni();let ot=Uint8Array.from(atob(vd),m=>m.charCodeAt(0)),rt=ot.length/6|0,st=new DataView(ot.buffer),dt=new Float32Array(rt*3),vt=new Float32Array(rt*4),Lt=new Ee;for(let m=0;m<rt;m++){let T=st.getUint8(m*6+4)/36-1.6,R=st.getUint8(m*6+5)/100-.4,N=Math.max(0,Math.min(1,(R+.1)/1.5));vt.set([1-.2*(1-N),1-.12*N,1-.4*N,Math.pow(10,-.13*(T-1.2))],m*4)}Lt.setAttribute("position",new Ie(dt,3)),Lt.setAttribute("c",new Ie(vt,4));let j={asp:B.asp,time:A.time,vz:M(0),vy:M(0),al:M(0),dp:M(1),wide:M(0)},ct=new Is(Lt,new Ce({uniforms:j,transparent:!0,depthWrite:!1,blending:_r,vertexShader:"attribute vec4 c;uniform float asp,time,vz,vy,al,dp,wide;varying vec4 k;void main(){float d=mod(position.x-vz+3.14159265,6.2831853)-3.14159265,x=-d*cos(position.y)*.95/asp,y=.2+position.y*.84+vy;float tw=.82+.18*sin(time*(1.3+fract(position.x*91.)*2.)+position.x*57.);k=vec4(c.rgb,min(1.,c.a*1.05)*tw*al*smoothstep(.18,.5,y)*mix(1.,mix(.4,1.,smoothstep(-.5,-.05,x)),wide));gl_Position=position.y<.02||al<.01?vec4(2.,2.,2.,1.):vec4(x,y,.999,1.);gl_PointSize=(1.7+2.6*min(1.4,c.a))*dp;}",fragmentShader:"varying vec4 k;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(k.rgb,k.a*smoothstep(1.,.15,r));}"}));ct.frustumCulled=!1,ct.renderOrder=-8,p.add(ct);let Ct={...j,mp:{value:new te(0,-1)},ld:{value:new k(0,0,1)},ml:M(0),nt:A.nt},Gt=new Ee;Gt.setAttribute("position",new Ie(new Float32Array(3),3));let Bt=new Is(Gt,new Ce({uniforms:Ct,transparent:!0,depthWrite:!1,blending:Ar,blendSrc:Cr,blendDst:ji,vertexShader:"uniform vec2 mp;uniform float asp,vz,vy,dp;varying float hide;void main(){float d=mod(mp.x-vz+3.14159265,6.2831853)-3.14159265;hide=smoothstep(-.02,.1,mp.y);gl_Position=vec4(-d*cos(mp.y)*.95/asp,.2+mp.y*.84+vy,.9985,1.);gl_PointSize=190.*dp;}",fragmentShader:"precision highp float;precision highp sampler3D;uniform sampler3D nt;uniform vec3 ld;uniform float al,ml;varying float hide;void main(){vec2 q=(gl_PointCoord-.5)*vec2(2.,-2.);float r=length(q),R=.135;vec2 p=q/R;float z=sqrt(max(0.,1.-dot(p,p))),disc=smoothstep(R*1.03,R*.95,r);float lt=smoothstep(-.06,.22,dot(vec3(p,z),ld));float mr=smoothstep(.42,.62,texture(nt,vec3(p*.21+.3,.4)).r);vec3 c=vec3(1.,.97,.9)*(lt*(1.-.3*mr)+.035)*disc;float g=(exp(-r*r*16.)*.2+exp(-r*4.2)*.16)*smoothstep(1.,.5,r)*ml;c+=vec3(.75,.85,1.)*g*(1.-disc);float a=al*hide;gl_FragColor=vec4(c*a,disc*a);}"}));Bt.frustumCulled=!1,Bt.renderOrder=-7,p.add(Bt);let he=(m,T,R)=>{let N=Math.PI/180,P=It=>Math.sin(It*N),L=(218.316+13.176396*m+6.289*P(134.963+13.064993*m))*N,C=5.128*P(93.272+13.22935*m)*N,D=(280.459+.98564736*m+1.915*P(357.529+.98560028*m))*N,W=23.44*N,et=(It,Mt)=>[Math.atan2(Math.sin(It)*Math.cos(W)-Math.tan(Mt)*Math.sin(W),Math.cos(It)),Math.asin(Math.sin(Mt)*Math.cos(W)+Math.cos(Mt)*Math.sin(W)*Math.sin(It))],tt=([It,Mt])=>{let Ut=R-It;return[Math.atan2(-Math.cos(Mt)*Math.sin(Ut),-(Math.sin(Mt)*Math.cos(T)-Math.cos(Mt)*Math.cos(Ut)*Math.sin(T))),Math.asin(Math.sin(Mt)*Math.sin(T)+Math.cos(Mt)*Math.cos(T)*Math.cos(Ut))]},K=tt(et(L,C)),ft=tt(et(D,0)),pt=Math.acos(Math.max(-1,Math.min(1,Math.cos(C)*Math.cos(L-D)))),_t=ft[0]-K[0],yt=-Math.cos(ft[1])*Math.sin(_t),lt=Math.cos(K[1])*Math.sin(ft[1])-Math.sin(K[1])*Math.cos(ft[1])*Math.cos(_t),mt=Math.hypot(yt,lt)||1;Ct.mp.value.set(K[0],K[1]),Ct.ld.value.set(yt/mt*Math.sin(pt),lt/mt*Math.sin(pt),-Math.cos(pt)),Ct.ml.value=(1-Math.cos(pt))/2,window.moon3=()=>[K[0],K[1],(1-Math.cos(pt))/2]},ne={h:{value:new te},d:{value:new te},a:M(0),asp:B.asp},Qt=new Ee;Qt.setAttribute("position",new Ie(new Float32Array([0,-1,0,0,1,0,1,-1,0,1,1,0]),3)),Qt.setIndex([0,1,2,1,3,2]);let xe=new ye(Qt,new Ce({uniforms:ne,transparent:!0,depthWrite:!1,side:Ke,blending:_r,vertexShader:"uniform vec2 h,d;uniform float asp;varying vec2 u;void main(){u=position.xy;vec2 n=normalize(vec2(-d.y,d.x));vec2 p=h-d*(1.-position.x)+n*position.y*.0026*position.x;gl_Position=vec4(p.x/asp,p.y,.9988,1.);}",fragmentShader:"uniform float a;varying vec2 u;void main(){gl_FragColor=vec4(mix(vec3(.65,.84,1.),vec3(1.,.88,.66),u.x),a*pow(u.x,2.4)*smoothstep(1.,.94,u.x)*(1.-u.y*u.y)*1.3);}"}));xe.frustumCulled=!1,xe.renderOrder=-7,p.add(xe);let q=5,Ne=null,Zt=(m,T)=>{if(xe.visible=!1,T<.25||De)return;if(q-=m,!Ne&&q<0){let P=Math.random()<.5?-1:1,L=B.asp.value;Ne={x:(Math.random()*1.5-.45)*L*.8,y:.45+Math.random()*.5,dx:P*(.55+Math.random()*.5),dy:-(.25+Math.random()*.35),t:0,l:.55+Math.random()*.4}}if(!Ne)return;Ne.t+=m;let R=Ne.t/Ne.l;if(R>=1){Ne=null,q=7+Math.random()*13;return}let N=Math.min(.34,R*.7);ne.h.value.set(Ne.x+Ne.dx*R,Ne.y+Ne.dy*R),ne.d.value.set(Ne.dx*N,Ne.dy*N),ne.a.value=Math.sin(R*Math.PI)**.8*T,xe.visible=!0};window.meteor3=()=>{q=0};let ce=(m,T)=>{for(let R=0;R<rt;R++){let N=st.getUint16(R*6,!0)/65535*o,P=st.getInt16(R*6+2,!0)/32767*Math.PI/2,L=T-N,C=Math.sin(P),D=Math.cos(P),W=Math.sin(m),et=Math.cos(m);dt[R*3]=Math.atan2(-D*Math.sin(L),-(C*et-D*Math.cos(L)*W)),dt[R*3+1]=Math.asin(C*W+D*et*Math.cos(L))}Lt.attributes.position.needsUpdate=!0},kt="vec3 sea(vec2 p,float px){vec2 q=p*wSc,wd=wv/max(length(wv),.01);if(length(wv)<.3)wd=vec2(.8,.6);float nw1=texture(nt,vec3(q*1.05,time*.016)).r-.5,nw2=texture(nt,vec3(q*2.1+.37,time*.022)).r-.5;vec2 wp=q+vec2(nw1,nw2)*.068;float fr=13.,k=.068,h=0.,t=time*.21;vec2 g=vec2(0.);for(int i=0;i<WN;i++){float an=sin(float(i)*2.39996+.55)*(i<4?.48:1.25)+nw1*.38;vec2 d=vec2(wd.x*cos(an)-wd.y*sin(an),wd.x*sin(an)+wd.y*cos(an));float ph=dot(d,wp)*fr-t*sqrt(fr)*.86+float(i)*3.71+nw2*1.9,s0=sin(ph)*.5+.5,w=pow(s0,1.35),dw=1.35*pow(max(s0,.001),.35)*cos(ph)*.5,v=smoothstep(2.6,.45,px*fr*wSc);g+=d*dw*k*v;h+=w*k*v;wp-=d*dw*.28/fr;fr*=1.28;k*=.88;}return vec3(g*min(1.4,wSc),h);}".replace("WN",String([10,15,20][TIER]));await Ni();let Ue=[80,130,190][TIER],Ht=[240,360,540][TIER],E=new Ee,y=new Float32Array((Ue+1)*(Ht+1)*3),Y=new Uint32Array(Ue*Ht*6);for(let m=0,T=0,R=0;m<=Ue;m++)for(let N=0;N<=Ht;N++,T+=3){let P=N/Ht*Math.PI*2,L=m/Ue*.998;if(y[T]=Math.sin(P)*L,y[T+2]=Math.cos(P)*L,m<Ue&&N<Ht){let C=m*(Ht+1)+N;Y.set([C,C+Ht+1,C+1,C+1,C+Ht+1,C+Ht+2],R),R+=6}}E.setAttribute("position",new Ie(y,3)),E.setIndex(new Ie(Y,1));let xt=new Ce({uniforms:A,vertexShader:at+"varying vec3 P;void main(){vec3 q=position;float r0=length(q.xz),wvM=smoothstep(.65,.92,textureLod(wet,vec2(q.x*.985+1.,1.-q.z*.985)*.5,1.).r)*wk*step(1.,mx);vec2 wd=wv/max(length(wv),.01);if(length(wv)<.3)wd=vec2(.8,.6);float wv1=sin(dot(q.xz*wSc,wd)*18.-time*1.35)+.55*sin(dot(q.xz*wSc,vec2(-wd.y,wd.x))*11.+dot(q.xz*wSc,wd)*24.-time*1.75);float wBump=wv1*.0026*min(1.6,.6+.6/max(wSc,.35))*wvM*smoothstep(1.,.88,r0);q.y=Hs(q.xz)+wBump-.014*isl*pow(smoothstep(.945,1.,r0),2.2)*smoothstep(.3,.65,textureLod(wet,vec2(q.x*.985+1.,1.-q.z*.985)*.5,1.).r)*wk*step(1.,mx);P=q;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}",fragmentShader:at+kt+`varying vec3 P;void main(){vec2 uv=(P.xz+1.)*.5;vec4 bk=UNPK(texture2D(shd,uv));float ao=bk.g;vec3 n=normalize(vec3(bk.b,.017,bk.a)),V=normalize(cameraPosition-P);vec2 su=vec2(uv.x,1.-uv.y);vec3 raw=texture2D(sat,su).rgb;raw=clamp(raw+(raw-texture2D(sat,su,1.8).rgb)*.72,0.,1.);vec3 c=min(raw*lum(sat),vec3(1.));float rp=0.;if(mx<1.){float w=Rw(P.xz);c=mix(min(texture2D(satp,vec2(uv.x,1.-uv.y)).rgb*lum(satp),vec3(1.)),c,w);rp=w*(1.-w)*4.;}
 float sh=bk.r;
 float cs=0.;if(cov>.02){float k=(base+th*.38-P.y)/max(sun.y,.18);cs=dens(P+sun*max(k,0.))*.78;}
 float str=mix(1.,.25,smoothstep(.55,1.,cov)),dl=max(dot(n,sun),0.);
 float gy=dot(c,vec3(.3,.59,.11));c=mix(vec3(gy),c,.88);c=pow(c,vec3(.79));c.g-=.09*max(0.,c.g-max(c.r,c.b));float sss=pow(max(dot(-V,sun),0.),3.)*smoothstep(.22,.02,abs(c.g-max(c.r,c.b)*.95))*(1.-cs);c*=seaT*(amb*mix(vec3(.82,.90,1.08),vec3(1.),sh)*(.62+.3*n.y)*ao+sc*dl*sh*(1.-cs)*str*1.12)+sc*pow(1.-n.y,2.2)*dusk*(1.-cs)*.22;c+=vec3(.16,.14,.04)*sc*sss*.38*(1.-night);c+=vec3(1.,.56,.34)*dusk*smoothstep(.12,.38,P.y)*max(dot(n,sun),0.)*(1.-cs)*.22;c=mix(c,c*vec3(.92,.98,1.08)+vec3(.04,.07,.10),dusk*smoothstep(.08,0.,P.y)*smoothstep(.75,.98,n.y)*.24);
 float wat=(mx<1.||wk<.01)?0.:smoothstep(.3,.7,texture2D(wet,su).r)*wk,wsh=sh*(1.-cs);if(snow>.02&&wat<.5){float snz=texture(nt,vec3(P.xz*3.2,.4)).r*.6+texture(nt,vec3(P.xz*9.1,.7)).r*.4;float sn=smoothstep(.45,.95,n.y)*smoothstep(.25,.75,snz+snow*.45+max(0.,P.y)*1.2)*snow*(1.-wat);vec3 sc9=vec3(.92,.95,.99)*(amb*.95+sc*dl*.45);c=mix(c,sc9,clamp(sn,0.,.88));}
 if(wat>.01){float wv0=length(wv),px=length(fwidth(P.xz)),gust=texture(nt,vec3(P.xz*.31-wv*time*.0004,time*.002)).r*.6+texture(nt,vec3(mat2(.6,.8,-.8,.6)*P.xz*.83-wv*time*.0007,.4+time*.003)).r*.4;vec3 se=sea(P.xz,px);vec2 rg2=vec2(0.);float rf2=0.;for(int i=0;i<12;i++){if(rip[i].w>.01){vec2 dv=P.xz-rip[i].xy;float dd=length(dv),age=rip[i].z,rad=age*.135;float fade=pow(max(0.,1.-age/4.8),1.6);float env=exp(-pow((dd-rad)/.034,2.))*fade*rip[i].w;float wv9=cos((dd-rad)*150.);rg2+=dv/max(dd,.001)*wv9*env*.24;rf2+=max(0.,wv9)*env;}}float r0=length(P.xz),rough=(.96+.085*min(wv0,12.))*mix(.65,1.42,smoothstep(.32,.68,gust));vec3 m=normalize(vec3(-se.x*rough-rg2.x,1.,-se.y*rough-rg2.y)),Rf=reflect(-V,m);Rf.y=abs(Rf.y);
  float fr=.28+.72*pow(1.-max(dot(m,V),0.),3.4);vec3 skyCool=mix(vec3(.28,.48,.66),skyt,smoothstep(.05,.8,Rf.y));vec3 rc=mix(mix(skyCool,haze,.38),skyt*1.02,smoothstep(.1,.9,Rf.y));
  if(cov>.02&&cq>0){vec3 Rs=reflect(-V,normalize(mix(vec3(0.,1.,0.),m,.18)));Rs.y=abs(Rs.y);vec3 q0=P+Rs*((base+th*.4-P.y)/max(Rs.y,.12));float cd9=length(q0.xz)<1.15?(dens(q0+vec3(.016,.02,.012))+dens(q0-vec3(.016,-.02,.012)))*.45:0.;rc=mix(rc,amb*.88+sc*.35,smoothstep(0.,.8,cd9)*.65);}
  vec3 gl=vec3(0.);float nr=smoothstep(.995,.72,textureLod(wet,su,5.7).r);if(cq>0&&nr>.004){/* only near a shore, fading out to sea */vec3 hd=normalize(vec3(Rf.x,max(Rf.y*.8,.05),Rf.z));for(int i=1;i<=9;i++){vec3 q=P+hd*float(i)*float(i)*.0038;if(length(q.xz)>.99)break;if(night*lk>.01)gl+=textureLod(lit,vec2(q.x+1.,1.-q.z)*.5,3.5).rgb*(1.-float(i)/10.);float hw=smoothstep(.0,.02,H(q.xz)-q.y)*(1.-float(i)/10.);if(hw>.02){vec3 hc=textureLod(sat,vec2(q.x+1.,1.-q.z)*.5,3.).rgb*lum(sat);rc=mix(rc,pow(hc,vec3(.8))*(amb*.8+sc*.4),hw*.55*nr);}}gl*=nr;}
  vec2 jt=vec2(gust-.5,se.z-.2)*.008;float w3=textureLod(wet,su+jt,3.2).r,w5=textureLod(wet,su+jt,5.0).r,w6=textureLod(wet,su,6.2).r,w2=textureLod(wet,su,2.0).r;float shal=clamp((1.-smoothstep(.38,.99,w6))*.48+(1.-smoothstep(.42,.98,w5))*.38+(1.-smoothstep(.32,.92,w3))*.34+(1.-smoothstep(.42,.90,w2))*.22,0.,1.);
  vec3 deepBase=mix(wDeep,wDeep*1.42,smoothstep(.34,.68,gust));vec3 deepc=mix(deepBase,wShal,pow(shal,1.05)*.96)*(amb*.96+sc*.42*wsh);deepc*=.80+.34*smoothstep(.04,.46,se.z);deepc+=wShal*sc*wsh*smoothstep(.15,.44,se.z)*.32;/* sunlit turquoise wave crests */
  fr=clamp(.16+.64*pow(1.-max(dot(m,V),0.),3.4),0.,.80);vec3 sub=mix(deepc,c*.88,smoothstep(.88,1.,shal)*.16);c=mix(c,mix(sub,rc,fr),wat);
  float lace=texture(nt,vec3(P.xz*2.9,time*.04)).r*.5+texture(nt,vec3(mat2(.7,.71,-.71,.7)*P.xz*7.1+.3,time*.07)).r*.3+texture(nt,vec3(mat2(.9,-.43,.43,.9)*P.xz*17.3+.6,time*.1)).r*.2;float w4=textureLod(wet,su+jt*1.4,3.8).r,surf=max(smoothstep(.94,.52,w4),smoothstep(.86,.40,w2)*.7),run=.5+.5*sin(w4*18.-time*1.25+gust*5.);float fm=smoothstep(.15,.4,textureLod(wet,su,4.5).r)*surf*smoothstep(.48,.66,lace+run*.12*surf+surf*surf*.14-.04)*.78;
  fm=max(fm,smoothstep(6.,14.,wv0)*smoothstep(.28,.45,se.z*(.7+.5*gust))*smoothstep(.50,.68,lace)*.38);/* delicate white horses only in strong wind */
  float an9=atan(P.x,P.z)/6.2831853,lip=smoothstep(.945,1.,r0)*isl;float pull=texture(nt,vec3(an9*17.,r0*.9-time*.045,.2)).r*.6+texture(nt,vec3(an9*53.,r0*1.6-time*.08,.6)).r*.4;c=mix(c,mix(deepc,vec3(.16,.52,.56)*(amb*.95+sc*.38*wsh),.45),wat*lip*.32);fm=max(fm,lip*smoothstep(.54,.80,pull+lip*.08)*.28);
  vec3 foam=vec3(.92,.97,1.)*(amb*.92+sc*.38*wsh);c=mix(c,foam,clamp(fm+rf2*.34,0.,1.)*wat*.86);c+=sc*rf2*wat*(1.-night)*.16+gl*vec3(1.,.86,.64)*wat*night*lk*.48;if(night>.15){vec2 bg9=floor(P.xz*16.);float bh=fract(sin(dot(bg9,vec2(12.7,31.3)))*4375.5);vec2 bd=fract(P.xz*16.)-.5;c+=step(.982,bh)*step(.65,textureLod(wet,su,2.).r)*smoothstep(.12,.0,length(bd))*mix(vec3(1.,.64,.22),vec3(.24,.95,.62),step(.5,fract(bh*7.)))*(.5+.5*sin(time*1.6+bh*40.))*night*wat*1.2;}
  float al=max(dot(Rf,sun),0.);vec3 hzS=normalize(vec3(sun.x,0.,sun.z)+1e-4),hzP=vec3(-hzS.z,0.,hzS.x);float gs=dot(m-vec3(0.,1.,0.),hzS),gp=dot(m-vec3(0.,1.,0.),hzP),vAl=max(dot(normalize(vec3(-V.x,0.,-V.z)+1e-4),hzS),0.),glt=pow(vAl,16.)*exp(-gp*gp*240.-gs*gs*14.)*smoothstep(.68,.06,sun.y+.1);float dm=pow(al,1400.)*smoothstep(.22,.46,se.z)*2.4;c+=sc*wat*wsh*(1.-night)*(1.-.7*fm)*(pow(al,520.)*3.2+pow(al,96.)*.36+pow(al,24.)*.09+glt*.55+dm+rf2*pow(al,24.)*.55)+vec3(.68,.78,.96)*wat*night*(1.-cov*.8)*pow(max(dot(normalize(vec3(-V.x,0.,-V.z)+1e-4),hzS),0.),10.)*exp(-gp*gp*180.)*.22;}
 /* bright roofs catch the sun now and then */
 if(cq>0&&night<.5){float rf=smoothstep(.5,.72,min(raw.r,min(raw.g,raw.b)))*(1.-wat);if(rf>.01){vec2 sg=P.xz*260.,a2=floor(sg);float h=fract(sin(dot(a2,vec2(12.99,78.23)))*4375.5);c+=sc*rf*sh*(1.-cs)*step(.8,h)*pow(.5+.5*sin(time*(.7+h)+h*200.+dot(V.xz,vec2(9.,7.))),26.)*smoothstep(.45,.0,length(fract(sg)-.5))*1.3;}}
 float lift=dot(wv,-n.xz/max(n.y,.05)/vex),lk0=smoothstep(1.55,2.7,lift);float f=fract(P.y*34.-time*.28),ln=smoothstep(0.,.2,f)*smoothstep(.62,.2,f);c=mix(c,vec3(1.,.55,.17),uL*(1.-night)*lk0*(1.-wat)*(.26+.5*ln));if(night*lk>.01){vec2 cl=floor(P.xz*230.);float h=fract(sin(dot(cl,vec2(12.98,78.23)))*4375.5);vec3 L=texture2D(lit,su).rgb,g1=textureLod(lit,su,2.6).rgb,g2=textureLod(lit,su,4.6).rgb;float tk=.78+.22*sin(time*(1.4+2.6*h)+h*60.)+.35*pow(.5+.5*sin(time*(.6+h*.7)+h*300.),18.);c+=(L*(1.+L)*1.25*tk+g1*.42+g2*vec3(1.,.78,.5)*.5)*night*lk*(1.-wat*.85);}
 float gsh=0.;for(int q9=0;q9<3;q9++){vec3 gp=q9==0?glp:q9==1?glp2:glp3;vec2 gh=q9==0?glh:q9==1?glh2:glh3;float gs=q9==0?gls:q9==1?gls2:gls3;if(gs>.005&&P.y<=gp.y+.02){vec2 gd=P.xz-gp.xz+sun.xz*((gp.y-P.y)/max(sun.y,.18));if(dot(gd,gd)<gs*gs*.022){float iv=1./gs,ff=dot(gd,gh)*iv,rr=abs(gd.x*gh.y-gd.y*gh.x)*iv;float fl=clamp(ff,-.068,.032),fw=mix(.0032,.0078,smoothstep(-.068,.010,fl)*smoothstep(.036,.014,fl)),df=length(vec2(rr,ff-fl))-fw;float rw=min(rr,.118),wc=-.002-rw*.072,wh=mix(.0105,.0042,rw/.118),dw=length(vec2(max(rr-.118,0.),max(abs(ff-wc)-wh,0.)))-.0018;float rt=min(rr,.022),dt=length(vec2(max(rr-.022,0.),max(abs(ff+.065+rt*.10)-.0052,0.)))-.0012;float sd=min(min(df,dw),dt),aa=max(.0042,fwidth(sd)*1.15);gsh=max(gsh,smoothstep(aa*.9,-aa*.25,sd)*smoothstep(.02,-.03,P.y-gp.y));}}}
 gsh=max(gsh,smoothstep(bals*.11,bals*.02,length(cross(P-balp,sun)))*.88);c*=1.-mix(.34,.44,wat)*gsh;
 c+=(sc*.2+haze*.12)*rp*rp;
 float r=length(P.xz),D=distance(cameraPosition,P),cd=length(cameraPosition);c=mix(c,haze+sc*.18*pow(max(dot(-V,sun),0.),5.)*(1.-night),smoothstep(cd-.45,cd+1.1,D)*.36);
 c=c/(1.+max(c-.72,0.)*.75);gl_FragColor=vec4(c,1.);}`}),ht=(m,T,R={})=>{let N=new ye(new Rs(2,2),new Ce({uniforms:m,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:T,...R}));return N.frustumCulled=!1,N},gt=(m,T,R)=>new si(m,T,{...R,depthBuffer:!1,minFilter:fn,magFilter:fn}),Vt=TIER>1?1024:TIER?640:384,Rt=gt(Vt,Vt,it?{type:Ii}:{}),Ft=new Ps;{let m={...A};delete m.shd,Ft.add(ht(m,at.replace("satp,shd","satp")+"varying vec2 u;void main(){vec2 p=u*2.-1.;float h=Hs(p),sh=1.,sd=.4/float(sst);for(int i=1;i<=sst;i++){vec3 q=vec3(p.x,h,p.y)+sun*float(i)*sd;if(length(q.xz)>1.)break;sh=min(sh,smoothstep(-.012,.004,q.y-H(q.xz)));}float m4=(Hs(p+vec2(.032,0.))+Hs(p-vec2(.032,0.))+Hs(p+vec2(0.,.032))+Hs(p-vec2(0.,.032)))*.25,e=.0085;gl_FragColor=PK(vec4(sh,1.-clamp((m4-h)*13.,-.08,.36),Hs(p-vec2(e,0.))-Hs(p+vec2(e,0.)),Hs(p-vec2(0.,e))-Hs(p+vec2(0.,e))));}"))}A.shd.value=Rt.texture;let Jt="",ue=gt(4,4),ut=ht({t:{value:ue.texture}},"varying vec2 u;uniform sampler2D t;void main(){vec3 c=texture2D(t,u).rgb;c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)/170.;gl_FragColor=vec4(c,1.);}");ut.renderOrder=-9,p.add(ut);let Re=new ye(E,xt);Re.frustumCulled=!1,w.add(Re);let de=new ye(new Ls(.998,.998,1,Ht,4,!0),new Ce({uniforms:A,transparent:!0,depthWrite:!0,vertexShader:at+"varying vec3 P;varying float k;void main(){k=position.y+.5;float t=Hs(position.xz);P=vec3(position.x,mix(low+.032,t,k),position.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}",fragmentShader:at+"varying vec3 P;varying float k;void main(){float t=Hs(P.xz),d=t-P.y,b=P.y-(low+.032);vec3 n=normalize(vec3(P.x,0.,P.z)),V=normalize(cameraPosition-P);float gr=texture(nt,vec3(P.xz*2.8,P.y*9.)).r*.6+texture(nt,vec3(P.xz*8.,P.y*22.)).r*.4;vec3 base9=mix(vec3(.80,.76,.70),vec3(.92,.88,.82),smoothstep(0.,.14,b));base9=mix(vec3(.44,.38,.31),base9,smoothstep(.003,.024,d));vec3 c=base9*(.94+.10*(gr-.5))*(amb*.96+sc*max(dot(n,sun),0.)*.46);c*=mix(.76,1.,smoothstep(0.,.028,d))*mix(.78,1.,smoothstep(0.,.045,b));c+=haze*.16*pow(1.-max(dot(n,V),0.),2.8)+sc*.08*pow(max(dot(n,sun),0.),3.);c=mix(c,haze,.10+.34*smoothstep(.12,0.,b));c=c/(1.+max(c-.80,0.)*.85);gl_FragColor=vec4(c,(1.-isl)*smoothstep(0.,.012,b+.002));}"}));de.frustumCulled=!1,de.renderOrder=1,w.add(de);let ie=[36,58,88][TIER],Wt=(m,T)=>{let R=[],N=[];for(let L=0;L<T;L++){let C=R.length/3;for(let D=0;D<=m;D++)for(let W=0;W<=Ht;W++)R.push(W/Ht*Math.PI*2,D/m,L);for(let D=0;D<m;D++)for(let W=0;W<Ht;W++){let et=C+D*(Ht+1)+W;N.push(et,et+Ht+1,et+1,et+1,et+Ht+1,et+Ht+2)}}let P=new Ee;return P.setAttribute("position",new me(R,3)),P.setIndex(N),P},zt=`varying vec3 P;varying float k,top;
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
 c+=haze*.12*pow(1.-max(dot(n,V),0.),3.)+vec3(1.,.62,.34)*dusk*pow(1.-max(dot(n,V),0.),2.6)*smoothstep(.35,.0,k)*.24;float mst=nz(vec3(P.xz*.8+time*.012,P.y*1.2-time*.008));c=mix(c,haze+sc*(.04+.06*dusk),clamp(.06+.48*smoothstep(.35,1.,k+(mst-.5)*.45),0.,1.));c=c/(1.+max(c-.82,0.)*.85);
 gl_FragColor=vec4(c,(1.-smoothstep(.64,1.02,k+(mst-.5)*.42))*isl);}`.replace("LOW",TIER?"0":"1"),se=new ye(Wt(ie,1),new Ce({uniforms:A,side:Ke,transparent:!0,vertexShader:at+`varying vec3 P;varying float k,top;float nz(vec3 p){return texture(nt,p).r;}void main(){vec2 d=vec2(sin(position.x),cos(position.x));k=position.y;top=Hs(d*.998)-.014*smoothstep(.3,.65,textureLod(wet,vec2(d.x*.985+1.,1.-d.y*.985)*.5,1.).r)*wk*step(1.,mx);float v=k,b=pow(max(0.,1.-v*(.22+.36*v)),.68),on=smoothstep(0.,.14,v);float y=mix(top,low-deep,v);
  float big=nz(vec3(d*.45*(.5+.5*b),v*.4+.1))-.5,mid=nz(vec3(d*1.1*b,y*1.4+.4))-.5,sm=nz(vec3(d*2.7*b,y*3.2))-.5;float seaTop=smoothstep(.3,.65,textureLod(wet,vec2(d.x*.985+1.,1.-d.y*.985)*.5,1.).r)*wk*step(1.,mx);float R=.998*b+on*(-.014-seaTop*.006+b*(big*.22+mid*.14+sm*.06));R=v<.001?.998-seaTop*.003:clamp(R,0.,mix(.998,.984,on));
  float sp=max(0.,nz(vec3(d*b*1.1,.63))-.42);y-=sp*.14*smoothstep(.3,.85,v)*smoothstep(0.,.35,b);P=vec3(d.x*R,y,d.y*R);gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}`,fragmentShader:at+zt}));se.frustumCulled=!1,se.renderOrder=1.15,w.add(se);let Ae=(()=>{if(!TIER)return null;let m=[],T=[];for(let P=0;P<7;P++){let L=new Co(1,TIER>1?6:4).attributes.position,C=P*2.39996+.5,D=.55+.42*(P*.618%1),W=.1+.13*((P*.414+.2)%1),et=.012+.018*(P*.733%1)**2;for(let tt=0;tt<L.count;tt++)m.push(L.getX(tt),L.getY(tt),L.getZ(tt)),T.push(Math.sin(C)*D,-W,Math.cos(C)*D,et)}let R=new Ee;R.setAttribute("position",new me(m,3)),R.setAttribute("m",new me(T,4));let N=new ye(R,new Ce({uniforms:A,transparent:!0,vertexShader:at+"attribute vec4 m;varying vec3 P;varying float k,top;void main(){vec3 q=position;float a=time*.04*sign(m.x)+m.w*90.;q.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*q.xz;vec3 o=position*.24+m.xyz;float n=texture(nt,o).r*.65+texture(nt,o*2.7).r*.35;q*=(.4+1.1*n)*m.w;q.y*=q.y<0.?1.4:.8;P=vec3(m.x,low-deep*.55+m.y+.008*sin(time*.35+m.w*300.),m.z)+q;k=.42;top=P.y+1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}",fragmentShader:at+zt}));return N.frustumCulled=!1,N.renderOrder=1,w.add(N),N})(),Ye=(TIER>1,2),fe=new ye(Wt([16,24,32][TIER],Ye),new Ce({uniforms:A,side:Ke,transparent:!0,depthWrite:!1,vertexShader:at+"varying vec3 P;varying float k,ly,an;void main(){vec2 d=vec2(sin(position.x),cos(position.x));k=position.y;ly=position.z;an=position.x/6.2831853;float t=k,L=mix(.40,.32,step(.5,ly)),wob=texture(nt,vec3(an*9.,t*.35-time*.10,ly*.3)).r-.5;float lip=smoothstep(0.,.18,t);float o=mix(.0004,.022+.012*ly,pow(t,.92))+wob*.018*lip*(1.+ly*.5);P=vec3(d.x*(.998+o),Hs(d*.998)-.014*smoothstep(.3,.65,textureLod(wet,vec2(d.x*.985+1.,1.-d.y*.985)*.5,1.).r)-L*pow(t,1.72),d.y*(.998+o));gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}",fragmentShader:at+`varying vec3 P;varying float k,ly,an;void main(){vec2 d=normalize(P.xz);float t=k,s=ly*.37;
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
  vec3 rb9=.5+.5*cos(6.283*(t*1.6+an*4.+vec3(0.,.33,.67)));tint=mix(tint,tint+rb9*.22,smoothstep(.15,.55,t)*smoothstep(.92,.45,t)*smoothstep(.2,.6,max(dot(-V,sun),0.))*(1.-night)*isl*.55);
  tint=mix(tint,haze+sc*.04,smoothstep(.35,1.,t)*.6);
  tint=tint/(1.+max(tint-.82,0.)*.85);
  gl_FragColor=vec4(tint,a*w*isl);}`}));fe.frustumCulled=!1,fe.renderOrder=2,w.add(fe),await Ni();let bt=[];for(let m=0;m<5;m++){let T=new ye(new Rs(6,6),new Ce({uniforms:{...A,lay:M(m)},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv*6.-3.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:at+"varying vec2 u;uniform float lay;void main(){float r=length(u),a=time*(.012+lay*.004);vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*u;float n=texture(nt,vec3(q*.33,lay*.17+time*.004)).r*.6+texture(nt,vec3(q*1.05,lay*.23)).r*.4;float m=smoothstep(.4+lay*.025,.68,n)*smoothstep(2.3,.9,r)*smoothstep(.0,.35,r)*.5;vec3 c=mix(haze,vec3(1.),.62*(1.-.93*night));if(lay<.5){float s=.2*pow(max(0.,1.-r/1.1),1.6);float t=m+s*(1.-m);gl_FragColor=vec4(mix(vec3(.1,.17,.25),c,m/max(t,.001)),t);}else gl_FragColor=vec4(c,m);}"}));T.rotation.x=-Math.PI/2,T.renderOrder=m,T.material.depthTest=!1,bt.push(T),nt.add(T)}let O=(m,T)=>{let R=new ye(new Cs(2.4,1,2.4),new Ce({uniforms:m,transparent:!0,depthWrite:!1,depthTest:!1,side:yn,vertexShader:"varying vec3 W;void main(){vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:at+"varying vec3 W;void main(){vec3 cam=cameraPosition,d=normalize(W-cam),a=vec3(-1.2,base,-1.2),b=vec3(1.2,base+th,1.2),t0=(a-cam)/d,t1=(b-cam)/d,lo=min(t0,t1),hi=max(t0,t1);float s=max(max(lo.x,lo.y),max(lo.z,0.)),e=min(hi.x,min(hi.y,hi.z));if(e<=s)discard;float st=(e-s)/float(cst);float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));float T=1.,mu=max(dot(d,sun),0.),ph=.32+.48*pow(mu,4.)+1.05*pow(mu,14.);vec3 c=vec3(0.);for(int i=0;i<cst;i++){vec3 p=cam+d*(s+st*(float(i)+j));float k=dens(p);if(k>.008){if(wisp<.5&&length(p.xz)<1.&&p.y<H(p.xz))break;float sh=cq>0?dens(p+sun*.03)+dens(p+sun*.07)+dens(p+sun*.13):dens(p+sun*.06)*2.4;float y=(p.y-base)/th;float pwd=mix(1.,1.-exp(-k*7.5),.5+.5*mu);vec3 l=amb*mix(vec3(.44,.52,.66),vec3(1.06,1.03,.99),y)*mix(1.,.82,smoothstep(.55,.95,cov)*(1.-y))+sc*(exp(-sh*1.85)+.34*exp(-sh*.42))*ph*pwd+vec3(1.,.58,.28)*dusk*pow(mu,2.)*smoothstep(.25,.92,y)*.32+haze*mix(.14,.05,y);/* at night cloud thins to a veil, and glows where there are towns beneath it */if(night>.01)l=mix(l,l*.8+vec3(1.,.66,.36)*lk*dot(textureLod(lit,vec2(p.x+1.,1.-p.z)*.5,6.).rgb,vec3(1.6))*(1.-.6*y),night);l=l/(1.+max(l-vec3(1.),vec3(0.))*.45);float A=1.-exp(-k*st*24.*(1.-.74*night));c+=T*A*l;T*=1.-A;if(T<.02)break;}}gl_FragColor=vec4(c,1.-T);}",premultipliedAlpha:!0,blending:Ar,blendSrc:Cr,blendDst:ji}));R.frustumCulled=!1;let N=new Ps,P=gt(4,4),L=ht({t:{value:P.texture}},"varying vec2 u;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,u);}",{transparent:!0,premultipliedAlpha:!0,blending:Ar,blendSrc:Cr,blendDst:ji});return N.add(R),L.renderOrder=T,p.add(L),R.userData={cs:N,t:P,q:L},R},St={...A,cov:M(0),base:M(.62),th:M(.09),wisp:M(1),cst:M(12)},wt=O(A,3),qt=O(St,6);await Ni();let Xt=80,be=26,we=new Float32Array(Xt*be*6),Le=new Float32Array(Xt*be*8),cn=[];for(let m=0;m<Xt;m++)for(let T=0;T<be-1;T++){let R=(m*be+T)*2;cn.push(R,R+1,R+2,R+1,R+3,R+2)}let Fe="attribute vec4 c;varying vec4 k;varying vec3 W;void main(){k=c;W=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",je=(m,T,R)=>{let N=new Ee;return N.setAttribute("position",new Ie(m,3)),N.setAttribute("c",new Ie(T,4)),N.setIndex(R),N},Mn=je(we,Le,cn),Ui=new ye(Mn,new Ce({uniforms:A,transparent:!0,depthWrite:!1,side:Ke,vertexShader:Fe,fragmentShader:at+"varying vec4 k;varying vec3 W;void main(){gl_FragColor=vec4(k.rgb,k.a*veil(W));}"}));Ui.frustumCulled=!1,Ui.renderOrder=2,w.add(Ui);let ra=Array.from({length:Xt},()=>({x:0,z:0,a:Math.random()**1.6*.17+.014,l:1+Math.random()})),Xn=210,Us=460,Fs=0,is=Xn+Us+Fs,ss=new Float32Array(is*3),Fi=new Float32Array(is*4),aa=new Float32Array(is),fi=new Ee;fi.setAttribute("position",new Ie(ss,3)),fi.setAttribute("c",new Ie(Fi,4)),fi.setAttribute("s",new Ie(aa,1));let S=M(1),V=new Is(fi,new Ce({uniforms:{px:S},transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 c;attribute float s;uniform float px;varying vec4 k;void main(){k=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=s*px/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec4 k;void main(){float r=length(gl_PointCoord-.5)*2.;float a=(exp(-r*r*5.)*.55+smoothstep(.34,.12,r))*smoothstep(1.,.7,r)*k.a;gl_FragColor=vec4(k.rgb*a,a*.62);}",blending:Ar,blendSrc:Cr,blendDst:ji}));V.frustumCulled=!1,V.renderOrder=4,p.add(V);let Z=Array.from({length:is},()=>({x:0,y:0,z:0,l:1+Math.random(),v:.6+Math.random()*.8,p:Math.random()*6.28,o:null})),G=[],H=[],Pt=null;await Ni();let Dt=new _n,Kt=new Ce({uniforms:A,side:Ke,transparent:!0,vertexShader:"attribute vec3 c;varying vec3 W,n,k;void main(){k=c;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:at+"varying vec3 W,n,k;void main(){vec3 V=normalize(cameraPosition-W),m=normalize(n),Hv=normalize(sun+V);if(dot(m,V)<0.)m=-m;float NdV=max(dot(m,V),0.),gls2=step(k.r+k.g+k.b,.6),rim=pow(1.-NdV,mix(3.2,2.2,gls2)),diff=max(dot(m,sun),0.),coat=pow(max(dot(m,Hv),0.),96.)*.28,sp=pow(max(dot(reflect(-sun,m),V),0.),mix(28.,72.,gls2))*(.42+gls2*1.15);vec3 refCol=mix(haze,skyt,clamp(reflect(-V,m).y*.85+.35,0.,1.));vec3 l=amb*mix(.64,.96,m.y*.5+.5)+sc*diff*mix(.64,.36,gls2)+sc*(sp+coat*(1.-gls2));vec3 bnc=mix(vec3(.12,.22,.14),wShal*.55,wk)*smoothstep(.15,-.85,m.y)*.24*(1.-night);vec3 col=k*(l+bnc)+mix(haze,amb,.4)*rim*.18*(1.-gls2);col=mix(col,col*1.02+refCol*rim*.78+sc*sp*.36+sc*pow(max(dot(m,Hv),0.),140.)*.85,gls2);gl_FragColor=vec4(col/(1.+max(col-vec3(1.),vec3(0.))*.35),veil(W));}"}),$t=.01533,re=28,le=(m,T)=>{let R=[];for(let N=0;N<m.length-1;N++)for(let P=0;P<T;P++){let L=P/T,C=m[Math.max(0,N-1)],D=m[N],W=m[N+1],et=m[Math.min(m.length-1,N+2)];R.push(D.map((tt,K)=>{let ft=W[K]-D[K],pt=N?(W[K]-C[K])/2:ft,_t=N<m.length-2?(et[K]-D[K])/2:ft,yt=ft===0?0:1;return D[K]+L*(yt*pt)+L*L*(3*ft-yt*(2*pt+_t))+L*L*L*(yt*(pt+_t)-2*ft)}))}return R.push(m[m.length-1]),R},jt=[[0,0],[.02,.32],[.07,.62],[.16,.88],[.3,1],[.48,.9],[.68,.6],[.86,.26],[1,0]];function Je(m,T){let R=[],N=[],P=(mt,It,Mt,Ut)=>{for(let Et of[mt,It,Mt])R.push(...Et.map(pe=>pe*$t)),N.push(...Ut)},L=(mt,It,Mt,Ut,Et)=>{P(mt,It,Mt,Et),P(mt,Mt,Ut,Et)},C=m.paint,D=C.wing||[1,1,1],W=C.body||[1,1,1],et=m.span/2,tt=[.1,.16,.21];for(let mt of[1,-1]){let It=[];for(let Et=0;Et<m.wing.length;Et++){It.push(m.wing[Et]);let pe=m.wing[Et+1];if(pe&&m.wing[Et][0]<C.from&&pe[0]>C.from){let ee=(C.from-m.wing[Et][0])/(pe[0]-m.wing[Et][0]);It.push(m.wing[Et].map((Yt,Me)=>Yt+(pe[Me]-Yt)*ee))}}for(let Et=0;Et<It.length-1;Et++){let[pe,ee]=[It[Et],It[Et+1]],Yt=pe[0]>=C.from-.001?T||C.tip:D,Me=(oe,qe,bn)=>[mt*oe[0]*et,oe[3]+bn*oe[2]*.085,oe[1]+oe[2]*qe];for(let oe=0;oe<jt.length-1;oe++){let[qe,bn]=[jt[oe],jt[oe+1]];L(Me(pe,...qe),Me(ee,...qe),Me(ee,...bn),Me(pe,...bn),Yt)}L(Me(pe,0,0),Me(ee,0,0),Me(ee,1,0),Me(pe,1,0),Yt)}{let Et=It.at(-1),pe=T||C.tip,ee=(Yt,Me)=>[mt*Et[0]*et,Et[3]+Me*Et[2]*.085,Et[1]+Et[2]*Yt];for(let Yt=1;Yt<jt.length-1;Yt++)P(ee(...jt[0]),ee(...jt[Yt]),ee(...jt[Yt+1]),pe)}let Mt=m.tail,Ut=C.tail||[1,1,1];L([0,Mt.y,Mt.z],[mt*Mt.s,Mt.y+.02,Mt.z+.12],[mt*Mt.s,Mt.y+.02,Mt.z+.12+Mt.t],[0,Mt.y,Mt.z+Mt.c],Ut)}let K=m.fin;for(let mt=1;mt<K.length-1;mt++)P([0,K[0][1],K[0][0]],[0,K[mt][1],K[mt][0]],[0,K[mt+1][1],K[mt+1][0]],C.rudder||W);let ft=(mt,It,Mt,Ut)=>Array.from({length:re},(Et,pe)=>{let ee=pe/re*o,Yt=Math.cos(ee);return[Math.sin(ee)*It,(Mt+Ut)/2+Yt*(Mt-Ut)/2,mt]}),pt=le(m.body,6);for(let mt=0;mt<pt.length-1;mt++){let It=ft(...pt[mt]),Mt=ft(...pt[mt+1]),Ut=C.nose&&pt[mt+1][0]<C.noseTo+.2?C.nose:W;for(let Et=0;Et<re;Et++)L(It[Et],Mt[Et],Mt[(Et+1)%re],It[(Et+1)%re],Ut)}for(let[mt,It,Mt,Ut,Et]of m.can)for(let pe=0;pe<14;pe++){let ee=oe=>{let qe=Math.sin(Math.PI*Math.min(.97,Math.max(.03,oe)))**.6;return Array.from({length:15},(bn,hi)=>{let Dn=(hi/14-.5)*Math.PI;return[Math.sin(Dn)*Mt*qe,Et+Math.cos(Dn)*(Ut-Et)*qe,mt+(It-mt)*oe]})},Yt=ee(pe/14),Me=ee((pe+1)/14);for(let oe=0;oe<14;oe++)L(Yt[oe],Me[oe],Me[oe+1],Yt[oe+1],tt)}let _t=new Ee;_t.setAttribute("position",new me(R,3)),_t.setAttribute("c",new me(N,3)),_t.computeVertexNormals();let yt=new ye(_t,Kt);yt.renderOrder=5,yt.frustumCulled=!1;let lt=m.wing.at(-1);return yt.userData.tip=[et*$t,lt[3]*$t,(lt[1]+lt[2]*.6)*$t],yt}let ke={},Pe=null,Un=VIEW.glider,He=()=>{let m=VIEW.glider;ke[m]&&ke[m].userData.tc!==VIEW.tips&&(Dt.remove(ke[m]),ke[m].geometry.dispose(),ke[m]=null),ke[m]||(ke[m]=Je(GLIDERS[m],hexRGB(tipOf(m))),ke[m].userData.tc=VIEW.tips,Dt.add(ke[m]));for(let T in ke)ke[T]&&(ke[T].visible=T===m);Pe=ke[m]},ae=new _n;w.add(ae);let pi=(m,T,R,N)=>{let P=[],L=[],C=(et,tt,K,ft)=>{for(let pt of[et,tt,K])P.push(...pt),L.push(...ft)},D=(et,tt,K,ft,pt)=>{C(et,tt,K,pt),C(et,K,ft,pt)};D([-.004,.001,-.011],[.004,.001,-.011],[.003,.001,.008],[-.003,.001,.008],T),C([0,.001,.015],[.003,.001,.008],[-.003,.001,.008],T),D([-.004,.001,-.011],[-.0035,.003,-.011],[.0035,.003,-.011],[.004,.001,-.011],m),D([-.004,.001,-.011],[-.003,.001,.008],[-.003,.003,.008],[-.0035,.003,-.011],m),D([.004,.001,-.011],[.0035,.003,-.011],[.003,.003,.008],[.003,.001,.008],m),C([0,.003,.015],[0,.001,.015],[.003,.001,.008],m),C([0,.003,.015],[-.003,.001,.008],[0,.001,.015],m),C([0,.003,.015],[.003,.001,.008],[.003,.003,.008],m),C([0,.003,.015],[-.003,.003,.008],[-.003,.001,.008],m),D([-.002,.003,-.004],[.002,.003,-.004],[.0018,.0048,.002],[-.0018,.0048,.002],N),D([-5e-4,.004,.0012],[5e-4,.004,.0012],[4e-4,.029,.0012],[-4e-4,.029,.0012],T),D([0,.006,.001],[0,.0068,.001],[.0012,.0068,-.0095],[.0012,.006,-.0095],T),D([0,.0068,.001],[.0018,.013,-.003],[.0012,.006,-.0095],[.0014,.017,-.002],R),C([0,.0068,.001],[0,.0285,.001],[.0014,.017,-.002],R),C([.0014,.017,-.002],[0,.0285,.001],[.0012,.006,-.0095],R),C([0,.0052,.0028],[0,.023,.0018],[.0012,.011,.0085],R),C([.0012,.011,.0085],[0,.023,.0018],[6e-4,.005,.0138],R);let W=new Ee;return W.setAttribute("position",new me(P,3)),W.setAttribute("c",new me(L,3)),W.computeVertexNormals(),W},We=[pi([.97,.94,.88],[.28,.22,.18],[.99,.96,.9],[.82,.34,.2]),pi([.24,.36,.48],[.18,.22,.28],[.98,.95,.89],[.78,.56,.26]),pi([.58,.36,.22],[.26,.18,.12],[.86,.38,.24],[.97,.94,.88]),pi([.96,.93,.87],[.24,.28,.34],[.34,.5,.62],[.22,.32,.44]),pi([.34,.52,.5],[.2,.3,.3],[.98,.96,.9],[.82,.36,.22])],mi=new Ce({uniforms:A,side:Ke,vertexShader:"attribute vec3 c;varying vec3 k,n,W;void main(){k=c;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:at+"varying vec3 k,n,W;void main(){vec3 m=normalize(n),V=normalize(cameraPosition-W);if(dot(m,V)<0.)m=-m;vec3 l=amb*(.78+.22*m.y)+sc*(max(dot(m,sun),0.)*.65+vec3(.35,.16,.04)*dusk*.32)+haze*.08*pow(1.-max(dot(m,V),0.),2.5);gl_FragColor=vec4(min(k*l,vec3(1.06)),1.);}"}),oa=new Ce({transparent:!0,depthWrite:!1,side:Ke,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){float edge=smoothstep(0.,.18,u.x)*smoothstep(1.,.82,u.x);float side=smoothstep(.15,.48,abs(u.x-.5)*2.);float fade=(1.-u.y)*(1.-u.y)*smoothstep(0.,.15,u.y);gl_FragColor=vec4(1.,1.,1.,fade*(.24+.32*side)*edge);}"}),rs=(()=>{let m=new Ee;return m.setAttribute("position",new me([0,.0015,-.009,-.009,.0015,-.062,0,.0015,-.058,0,.0015,-.009,0,.0015,-.058,.009,.0015,-.062],3)),m.setAttribute("uv",new me([.5,0,0,1,.5,1,.5,0,.5,1,1,1],2)),m})(),ai=[],tn=()=>{for(let T of ai)ae.remove(T.m);if(ai.length=0,!ze||!wetAt)return;let m=[];for(let T=0;T<140&&m.length<5;T++){let R=T*2.39996+.2,N=.24+.62*(T*.618%1),P=Math.cos(R)*N,L=Math.sin(R)*N;if(wetAt(P,L)!==!0)continue;let C=!0;for(let D=0;D<6;D++)if(wetAt(P+Math.cos(D*1.05)*.035,L+Math.sin(D*1.05)*.035)!==!0){C=!1;break}!C||m.some(D=>Math.hypot(D[0]-P,D[1]-L)<.22)||m.push([P,L])}for(let T=0;T<m.length;T++){let R=new _n,N=new ye(We[T%We.length],mi),P=new ye(rs,oa);R.add(N),R.add(P),ae.add(R);let[L,C]=m[T];ai.push({m:R,cx:L,cz:C,r:.035+.025*(T%3),sp:.045+.02*(T%2),ph:T*1.9,dir:T%2?1:-1,sz:.65+.28*(T%3)})}},Vn=new _n;w.add(Vn);let Pr=(()=>{let m=[],T=[],R=(K,ft,pt,_t)=>{for(let yt of[K,ft,pt])m.push(...yt),T.push(..._t)},N=(K,ft,pt,_t,yt)=>{R(K,ft,pt,yt),R(K,pt,_t,yt)},P=[.1,.16,.21],L=[.24,.3,.34],C=[[.042,0,.001,.001],[-.036,.002,.008,.006]],D=[[.04,0,.002,.002],[.034,.001,.007,.005],[.022,.003,.012,.009],[.006,.004,.014,.011],[-.012,.003,.011,.009],[-.028,.001,.006,.005],[-.04,0,.0025,.0025]],W=12,et=([K,ft,pt,_t])=>Array.from({length:W},(yt,lt)=>{let mt=lt/W*o;return[Math.cos(mt)*pt,ft+Math.sin(mt)*_t,K]});for(let K=0;K<D.length-1;K++){let ft=et(D[K]),pt=et(D[K+1]);for(let _t=0;_t<W;_t++){let yt=Math.sin(_t/W*o)<0?L:P;N(ft[_t],pt[_t],pt[(_t+1)%W],ft[(_t+1)%W],yt)}}for(let K of[-1,1])N([K*.01,-.001,.014],[K*.011,-.001,.004],[K*.034,-.005,-.006],[K*.028,-.003,.002],P);R([0,.011,-.004],[0,.02,-.012],[0,.008,-.018],P),R([0,0,-.038],[-.025,.002,-.054],[-.004,0,-.048],P),R([0,0,-.038],[-.004,0,-.048],[0,.001,-.044],P),R([0,0,-.038],[0,.001,-.044],[.004,0,-.048],P),R([0,0,-.038],[.004,0,-.048],[.025,.002,-.054],P);let tt=new Ee;return tt.setAttribute("position",new me(m,3)),tt.setAttribute("c",new me(T,3)),tt.computeVertexNormals(),tt})(),An=()=>new Ce({uniforms:{sun:A.sun,amb:A.amb,sc:A.sc,wAl:{value:0}},side:Ke,transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 c;varying vec3 k,n,W;void main(){k=c;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"uniform vec3 sun,amb,sc;uniform float wAl;varying vec3 k,n,W;void main(){vec3 m=normalize(n),V=normalize(cameraPosition-W);if(dot(m,V)<0.)m=-m;float dl=max(dot(m,sun),0.),sp=pow(max(dot(reflect(-sun,m),V),0.),36.)*.65;vec3 l=k*(amb*.85+sc*dl*.55)+sc*sp*vec3(.92,.96,1.);gl_FragColor=vec4(min(l,vec3(1.05)),wAl);}"}),Oi=document.createElement("canvas");Oi.width=Oi.height=32;let Ir=Oi.getContext("2d"),as=Ir.createRadialGradient(16,16,0,16,16,16);as.addColorStop(0,"rgba(242,249,255,0.88)"),as.addColorStop(.5,"rgba(220,238,250,0.38)"),as.addColorStop(1,"rgba(220,238,250,0)"),Ir.fillStyle=as,Ir.fillRect(0,0,32,32);let _d=new Tr({map:new Di(Oi),transparent:!0,opacity:0,depthWrite:!1}),zi=[],Vl=()=>{for(let m of zi)Vn.remove(m.m,m.sp);if(zi.length=0,!(!ze||!wetAt))for(let m=0;m<160&&zi.length<2;m++){let T=m*2.39996+1.1,R=.38+.42*(m*.618%1),N=Math.cos(T)*R,P=Math.sin(T)*R;if(wetAt(N,P)!==!0)continue;let L=!0;for(let et=0;et<6;et++)if(wetAt(N+Math.cos(et*1.05)*.08,P+Math.sin(et*1.05)*.08)!==!0){L=!1;break}if(!L||zi.some(et=>Math.hypot(et.x-N,et.z-P)<.36))continue;let C=An(),D=new ye(Pr,C),W=new ta(_d.clone());W.scale.set(.024,.044,1),Vn.add(D,W),zi.push({m:D,wm:C,sp:W,x:N,z:P,ang:m*2.1+.4,t:m*9.5+3,cyc:20+m*7,rip:!1})}},Os=m=>{let T=ze&&Gn&&state==="ok"&&A.mx.value>=.99&&At.wk>.2&&n<=12e3&&zi.length>0;if(Vn.visible=T,!T){for(let P of zi)P.wm.uniforms.wAl.value=0,P.sp.material.opacity=0,P.m.visible=P.sp.visible=!1;return}let R=Math.max(.38,Math.min(.78,Ge*.62));Os.sc=Os.sc||R,Os.sc+=(R-Os.sc)*(De?1:1-Math.exp(-m*5));let N=Os.sc;for(let P of zi){P.t=(P.t+m)%P.cyc;let L=P.t/6.2;if(L<1){let C=Math.sin(L*Math.PI),D=Math.sin(L*Math.PI),W=h(P.x,P.z);P.m.visible=!0,P.m.position.set(P.x,W-.009+C*.011,P.z),P.m.rotation.set(-Math.cos(L*Math.PI)*.32,P.ang,0,"YXZ"),P.m.scale.setScalar(N),P.wm.uniforms.wAl.value=Math.min(.92,D*D*1.6)*At.wk;let et=L>.26&&L<.7?Math.sin((L-.26)/.44*Math.PI):0;P.sp.visible=et>.02,P.sp.position.set(P.x+Math.sin(P.ang)*.012*N,W+.008+et*.018*N,P.z+Math.cos(P.ang)*.012*N),P.sp.scale.set(.02+et*.018,.032+et*.028,1),P.sp.material.opacity=et*.48*At.wk,L>.24&&!P.rip&&(P.rip=!0,dc(P.x,P.z,.65))}else P.m.visible=P.sp.visible=!1,P.wm.uniforms.wAl.value=0,P.sp.material.opacity=0,P.rip=!1}},gi=new _n;w.add(gi);let Uo=(m,T)=>new Ce({uniforms:{sun:A.sun,amb:A.amb,sc:A.sc,bc:{value:new Se(m)},map:{value:T||null},hasM:{value:T?1:0}},side:T?Ke:di,vertexShader:"varying vec3 vN,vV;varying vec2 vU;void main(){vU=uv;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"uniform vec3 sun,amb,sc,bc;uniform sampler2D map;uniform float hasM;varying vec3 vN,vV;varying vec2 vU;void main(){vec3 n=normalize(vN);if(dot(n,vV)<0.)n=-n;vec3 base=hasM>.5?texture2D(map,vU).rgb:bc;float d=max(dot(n,sun),0.);vec3 l=amb*(.68+.28*n.y)+sc*d*.62;gl_FragColor=vec4(min(base*l,vec3(1.08)),1.);}"}),Fo=Uo(8161426),yd=Uo(5661292),Oo=new ye(new Ao(.0075,16),new ns({color:1779762,transparent:!0,opacity:.26,depthWrite:!1}));Oo.rotation.x=-Math.PI/2,Oo.position.y=6e-4,gi.add(Oo);let Hl=new ye(new Ls(8e-4,.0013,.044,8),yd);Hl.position.y=.022,gi.add(Hl);let Gl=new ye(new Ro(.0014,8,8),Fo);Gl.position.y=.044,gi.add(Gl);let os=new _n;os.position.y=.041,gi.add(os);let zo=new ye(new Ls(45e-5,45e-5,.007,6),Fo);zo.rotation.x=Math.PI/2,zo.position.z=.0035,os.add(zo);let Wl=new ye(new Po(.0046,45e-5,6,16),Fo);Wl.position.z=.0068,os.add(Wl);let ca=document.createElement("canvas");ca.width=32,ca.height=64;let la=ca.getContext("2d");["#d84a1e","#f4f1ea","#d84a1e","#f4f1ea","#d84a1e"].forEach((m,T)=>{let R=T*12.8;la.fillStyle=m,la.fillRect(0,R,32,13),la.fillStyle="rgba(20,30,40,.16)",la.fillRect(0,R+12.2,32,.8)});let Lr=new Ls(.0047,.0019,.031,14,7,!0);Lr.rotateX(-Math.PI/2),Lr.translate(0,0,.0223);let Bo=new Float32Array(Lr.attributes.position.array),Md=new ye(Lr,Uo(16777215,new Di(ca)));os.add(Md);let bd=(m,T)=>{let R=Lr.attributes.position,N=.0011+.0014*Math.min(1,T/8),P=4.2+T*.55;for(let L=0;L<R.count;L++){let C=Bo[L*3+2],D=Math.max(0,(C-.0068)/.031),W=-D*D*.0032*Math.exp(-T/7);R.setY(L,Bo[L*3+1]+W+Math.sin(m*P-D*4.6)*N*D),R.setX(L,Bo[L*3]+Math.cos(m*P*.7-D*3.8)*N*.35*D)}R.needsUpdate=!0},ql=4,Xl=new Float32Array(ql*18),ko=new Ee;ko.setAttribute("position",new Ie(Xl,3));let Dr=new ye(ko,new ns({color:16448767,side:Ke}));Dr.frustumCulled=!1,Dr.renderOrder=2,p.add(Dr);let Te=null,Fn=null,ha=null,zs=null,ua=null,Bs=null,da=null,Yl=0,Vo=6,Ho=!1,Zl=(m,T,R)=>{let N=Math.floor(m.sampleRate*T),P=m.createBuffer(1,N,m.sampleRate),L=P.getChannelData(0),C=0,D=0,W=0;for(let tt=0;tt<N;tt++){let K=Math.random()*2-1;R?(C=.99765*C+K*.099046,D=.963*D+K*.2965164,W=.57*W+K*1.0526913,L[tt]=(C+D+W+K*.1848)*.16):L[tt]=K*.25}let et=Math.floor(m.sampleRate*.15);for(let tt=0;tt<et;tt++){let K=tt/et;L[tt]*=K,L[N-1-tt]*=K}return P},wd=m=>{if(!Te||!Fn||Te.state!=="running")return;let T=Te.currentTime,R=1380+Math.random()*280,N=Te.createOscillator(),P=Te.createGain(),L=Te.createBiquadFilter();N.type="triangle",L.type="bandpass",L.frequency.value=R*1.1,L.Q.value=2.4,N.frequency.setValueAtTime(R*.92,T),N.frequency.exponentialRampToValueAtTime(R*1.26,T+.12),N.frequency.exponentialRampToValueAtTime(R*.86,T+.42),P.gain.setValueAtTime(0,T),P.gain.linearRampToValueAtTime((.014+Math.random()*.008)*m,T+.08),P.gain.exponentialRampToValueAtTime(1e-4,T+.46),N.connect(L).connect(P).connect(Fn),N.onended=()=>{N.disconnect(),L.disconnect(),P.disconnect()},N.start(T),N.stop(T+.48)},Go=4,Sd=(m=1)=>{if(!Te||!Fn||Te.state!=="running")return;let T=Te.currentTime,R=1+(Math.random()>.45?1:0),N=2300+Math.random()*1100;for(let P=0;P<R;P++){let L=T+P*(.11+Math.random()*.07),C=Te.createOscillator(),D=Te.createGain();C.type="sine",C.frequency.setValueAtTime(N,L),C.frequency.exponentialRampToValueAtTime(N*(1.12+Math.random()*.15),L+.035),C.frequency.exponentialRampToValueAtTime(N*.88,L+.095),D.gain.setValueAtTime(0,L),D.gain.linearRampToValueAtTime((.013+Math.random()*.006)*m,L+.015),D.gain.exponentialRampToValueAtTime(1e-4,L+.11),C.connect(D).connect(Fn),C.onended=()=>{C.disconnect(),D.disconnect()},C.start(L),C.stop(L+.12)}},Td=(m,T=.016)=>{if(!(VIEW.sound&&!document.hidden&&ze&&Gn&&state==="ok"&&!Rn)){Fn&&Te&&Fn.gain.setTargetAtTime(0,Te.currentTime,.35),Ho=!1;return}if(!Te)try{Te=new(window.AudioContext||window.webkitAudioContext);let K=Zl(Te,6,!0),ft=Zl(Te,4,!1),pt=Te.createBiquadFilter();pt.type="lowpass",pt.frequency.value=3400,Fn=Te.createGain(),Fn.gain.value=0,Fn.connect(pt).connect(Te.destination);let _t=Te.createBufferSource();_t.buffer=K,_t.loop=!0,zs=Te.createBiquadFilter(),zs.type="bandpass",zs.frequency.value=300,zs.Q.value=.75,ha=Te.createGain(),ha.gain.value=0,_t.connect(zs).connect(ha).connect(Fn);let yt=Te.createBufferSource();yt.buffer=K,yt.loop=!0,Bs=Te.createBiquadFilter(),Bs.type="bandpass",Bs.frequency.value=340,Bs.Q.value=.5,ua=Te.createGain(),ua.gain.value=0,yt.connect(Bs).connect(ua).connect(Fn);let lt=Te.createBufferSource();lt.buffer=ft,lt.loop=!0;let mt=Te.createBiquadFilter(),It=Te.createBiquadFilter();mt.type="highpass",mt.frequency.value=900,It.type="lowpass",It.frequency.value=3600,da=Te.createGain(),da.gain.value=0,lt.connect(mt).connect(It).connect(da).connect(Fn),_t.start(),yt.start(0,1.7),lt.start()}catch{return}if(Te.state==="suspended"){Ho||(Ho=!0,Te.resume().catch(()=>{}));return}let N=Te.currentTime,P=Math.max(.22,Math.min(1,(13e3-n)/9500));Fn.gain.setTargetAtTime(1,N,.4);let L=.82+.18*Math.sin(N*.38),C=(m<.4?.008:Math.min(.085,.014+m*.0055))*L*(1.05-.25*P);ha.gain.setTargetAtTime(C,N,.35),zs.frequency.setTargetAtTime(210+m*22+L*50,N,.35);let D=Ot.wk>.05||At.wk>.05||!!place.sea;Yl+=T;let W=Yl/7.8%1,et=W<.3?Math.sin(W/.3*Math.PI*.5)**1.4:Math.cos((W-.3)/.7*Math.PI*.5)**2.1;ua.gain.setTargetAtTime(D?(.038+.115*et)*P:0,N,D?.14:.65),Bs.frequency.setTargetAtTime(200+620*et,N,.18);let tt=Ot.rain>=.1&&At.snow<=.3;da.gain.setTargetAtTime(tt?Math.min(.055,.02+Ot.rain*.012)*(.6+.4*P):0,N,.8),D&&Ot.night<.35&&Ot.rain<.1&&P>.42?(Go-=T,Go<=0&&(wd(P),Go=5.5+Math.random()*9)):!D&&Ot.night<.25&&Ot.rain<.1&&Ot.sun>260&&Ot.fly>.5&&P>.38&&(Vo-=T,Vo<=0&&(Sd(P),Vo=6.5+Math.random()*11))},ks=(m,T=.016)=>{if(!ai.length){ae.visible=!1;return}if(ae.visible=ze&&Gn&&state==="ok"&&A.mx.value>=.99&&At.wk>.2,!ae.visible)return;let R=Math.max(.82,Math.min(1.75,Ge*1.4))*Math.min(1,(At.wk-.2)*2.5);ks.sc=ks.sc||R,ks.sc+=(R-ks.sc)*(De?1:1-Math.exp(-T*5));let N=ks.sc;for(let P of ai){let L=m*P.sp*P.dir+P.ph,C=P.cx+Math.cos(L)*P.r,D=P.cz+Math.sin(L)*P.r,W=-Math.sin(L)*P.dir,et=Math.cos(L)*P.dir,tt=h(C,D)+.001;P.m.position.set(C,tt+.001*Math.sin(m*1.1+P.ph),D),P.m.rotation.set(Math.sin(m*.9+P.ph)*.05,Math.atan2(W,et),Math.cos(m*.7+P.ph)*.07,"YXZ"),P.m.scale.setScalar(P.sz*N)}},Cn=new _n;p.add(Cn);let Ed=(()=>{let m=[],T=[],R=[],N=(Mt,Ut,Et,pe,ee=[0,0],Yt=[0,0],Me=[0,0])=>{for(let[oe,qe]of[[Mt,ee],[Ut,Yt],[Et,Me]])m.push(...oe),T.push(...pe),R.push(...qe)},P=(Mt,Ut,Et,pe,ee,Yt=0,Me=0,oe=1,qe=1)=>{N(Mt,Ut,Et,ee,[Yt,Me],[oe,Me],[oe,qe]),N(Mt,Et,pe,ee,[Yt,Me],[oe,qe],[Yt,qe])},L=[[.98,.95,.89],[.85,.36,.2],[.98,.95,.89],[.3,.45,.58]],C=28,D=[[.011,.002],[.015,.01],[.022,.022],[.03,.036],[.037,.05],[.041,.064],[.042,.076],[.04,.086],[.035,.095],[.027,.102],[.016,.107],[.006,.109],[0,.11]],W=(Mt,Ut)=>{let[Et,pe]=D[Math.min(D.length-1,Mt)],ee=Ut/C*o,Yt=1+.028*Math.abs(Math.sin(Ut/C*Math.PI*14));return[Math.cos(ee)*Et*Yt,pe-.022,Math.sin(ee)*Et*Yt]};for(let Mt=0;Mt<D.length-1;Mt++)for(let Ut=0;Ut<C;Ut++){let Et=L[Math.floor(Ut/2)%4];P(W(Mt,Ut),W(Mt,Ut+1),W(Mt+1,Ut+1),W(Mt+1,Ut),Et,Ut/C,Mt/(D.length-1),(Ut+1)/C,(Mt+1)/(D.length-1))}let et=[.22,.2,.19];for(let Mt=0;Mt<C;Mt++){let Ut=Mt/C*o,Et=(Mt+1)/C*o;P([Math.cos(Ut)*.011,-.02,Math.sin(Ut)*.011],[Math.cos(Et)*.011,-.02,Math.sin(Et)*.011],[Math.cos(Et)*.012,-.014,Math.sin(Et)*.012],[Math.cos(Ut)*.012,-.014,Math.sin(Ut)*.012],et)}let tt=.0085,K=.0085,ft=-.048,pt=-.034,_t=[.48,.33,.19],yt=[.3,.2,.11];P([-tt,ft,-K],[tt,ft,-K],[tt,pt,-K],[-tt,pt,-K],_t),P([tt,ft,-K],[tt,ft,K],[tt,pt,K],[tt,pt,-K],_t),P([tt,ft,K],[-tt,ft,K],[-tt,pt,K],[tt,pt,K],_t),P([-tt,ft,K],[-tt,ft,-K],[-tt,pt,-K],[-tt,pt,K],_t),P([-tt,ft,-K],[-tt,ft,K],[tt,ft,K],[tt,ft,-K],yt),P([-tt-.001,pt-.002,-K-.001],[tt+.001,pt-.002,-K-.001],[tt+.001,pt+.001,-K-.001],[-tt-.001,pt+.001,-K-.001],yt),P([tt+.001,pt-.002,-K-.001],[tt+.001,pt-.002,K+.001],[tt+.001,pt+.001,K+.001],[tt+.001,pt+.001,-K-.001],yt),P([tt+.001,pt-.002,K+.001],[-tt-.001,pt-.002,K+.001],[-tt-.001,pt+.001,K+.001],[tt+.001,pt+.001,K+.001],yt),P([-tt-.001,pt-.002,K+.001],[-tt-.001,pt-.002,-K-.001],[-tt-.001,pt+.001,-K-.001],[-tt-.001,pt+.001,K+.001],yt);let lt=[.22,.21,.2];for(let[Mt,Ut]of[[-1,-1],[1,-1],[1,1],[-1,1]])P([Mt*tt,pt,Ut*K],[Mt*tt+7e-4,pt,Ut*K],[Mt*.0105,-.02,Ut*.0105+7e-4],[Mt*.0105,-.02,Ut*.0105],lt);let mt=new Ee;mt.setAttribute("position",new me(m,3)),mt.setAttribute("c",new me(T,3)),mt.setAttribute("uv",new me(R,2)),mt.computeVertexNormals();let It=new ye(mt,new Ce({uniforms:A,side:Ke,transparent:!0,vertexShader:"attribute vec3 c;varying vec3 k,n,W;varying vec2 u9;void main(){k=c;u9=uv;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:at+"varying vec3 k,n,W;varying vec2 u9;void main(){vec3 m=normalize(n),V=normalize(cameraPosition-W);if(dot(m,V)<0.)m=-m;float dl=max(dot(m,sun),0.),bk=pow(max(dot(-V,sun),0.),2.5)*(1.-abs(dot(m,V)))*.35;float seam=1.-.08*smoothstep(.92,1.,abs(sin(u9.y*3.14159*6.)));vec3 l=amb*(.78+.22*m.y)+sc*(dl*.62+bk)+haze*.12*pow(1.-max(dot(m,V),0.),2.5)+vec3(1.,.64,.26)*(night*.55+dusk*.28)*smoothstep(.55,.05,u9.y)*.42;gl_FragColor=vec4(min(k*l*seam,vec3(1.06)),veil(W));}"}));return It.renderOrder=4.8,It.frustumCulled=!1,It})();Cn.add(Ed);let fa=document.createElement("canvas");fa.width=fa.height=64;let Wo=fa.getContext("2d"),pa=Wo.createRadialGradient(32,32,0,32,32,32);pa.addColorStop(0,"rgba(255,214,140,1)"),pa.addColorStop(.4,"rgba(255,148,68,.55)"),pa.addColorStop(1,"rgba(255,120,40,0)"),Wo.fillStyle=pa,Wo.fillRect(0,0,64,64);let Jl=new Tr({map:new Di(fa),transparent:!0,opacity:0,depthWrite:!1,blending:_r}),qo=new ta(Jl);qo.position.set(0,.018,0),qo.scale.set(.056,.056,1),Cn.add(qo);let xi=0,Ad=(m,T,R)=>{let N=ze&&Gn&&state==="ok"&&VIEW.balloon&&Ot.bal>.5;if(xi+=((N?1:0)-xi)*(De?1:1-Math.exp(-m*1.8)),Cn.visible=xi>.02,!Cn.visible)return;let P=T*.022+1.2,L=.88+.03*Math.sin(T*.04),C=Math.cos(P)*L,D=Math.sin(P)*L,W=At.cov>.12?Math.max(.26,A.base.value-.08):.46,et=Math.max(h(C,D)+.16,Math.min(W,.28+.05*Math.sin(T*.12+.5)));Cn.position.set(C,et*R,D),Cn.rotation.set(Math.sin(T*.25)*.025,T*.035,Math.cos(T*.21)*.025),Cn.scale.setScalar(1.22*Ge*xi);let tt=.5+.5*Math.sin(T*1.1)**6;Jl.opacity=(At.tw*.45+At.night*.65)*(.35+.65*tt)*xi};He(),p.add(Dt);let vi=90,Kl=(m,T,R,N,P,L,C)=>{let D=new _n,W=new Float32Array(vi*12),et=new Float32Array(vi*16),tt=[];for(let pt=0;pt<2;pt++)for(let _t=0;_t<vi-1;_t++){let yt=(pt*vi+_t)*2;tt.push(yt,yt+1,yt+2,yt+1,yt+3,yt+2)}let K=je(W,et,tt),ft=new ye(K,Ql);return ft.frustumCulled=!1,ft.renderOrder=4.5,D.visible=ft.visible=!1,p.add(D,ft),{g:D,mesh:null,tp:W,tc:et,tg:K,tr:ft,hist:[],hacc:0,cpAcc:0,mode:m,ph:T,rm:R,vm:N,lo:P,hi:L,sm:C,F:{r:0,v:0,p:0,x:Math.cos(T)*.3,y:(P+L)*.5,z:Math.sin(T)*.3,a:T+1.5,b:0,vy:0,up:m==="high",c:[Math.cos(T)*.24,Math.sin(T)*.24],top:L,s:0,t:T,ang:T+.7,sm:C}}},Ql=new Ce({uniforms:A,transparent:!0,depthWrite:!1,side:Ke,vertexShader:Fe,fragmentShader:at+"varying vec4 k;varying vec3 W;void main(){gl_FragColor=vec4(k.rgb,k.a*veil(W));}"}),Bi=[Kl("high",2.1,1.55,.88,.6,.86,.88),Kl("fig8",4.2,.78,1.08,.09,.24,.82)],$l=()=>{for(let m of Bi)m.mesh&&m.mesh.geometry!==Pe.geometry&&(m.g.remove(m.mesh),m.mesh=null),!m.mesh&&Pe&&(m.mesh=new ye(Pe.geometry,Kt),m.mesh.renderOrder=5,m.mesh.frustumCulled=!1,m.g.add(m.mesh))},ki=96,cs=new Float32Array(ki*3),ma=new Float32Array(ki),Xo=new Float32Array(ki),Vs=Array.from({length:ki},()=>[0,0,0]),Nr=new Float32Array(ki),ga=new Float32Array(ki);Nr.fill(99),ga.fill(1);let Cd=0,Yo=0,ls=new Ee;ls.setAttribute("position",new Ie(cs,3)),ls.setAttribute("al",new Ie(ma,1)),ls.setAttribute("sz",new Ie(Xo,1));let Rd=new Ce({uniforms:{px:S},transparent:!0,depthWrite:!1,vertexShader:"attribute float al,sz;uniform float px;varying float vA;void main(){vA=al;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=max(0.,sz*px/max(-mv.z,.2));gl_Position=projectionMatrix*mv;}",fragmentShader:"varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,d);a=a*a*vA;if(a<.005)discard;gl_FragColor=vec4(.98,.99,1.,a);}"}),xa=new Is(ls,Rd);xa.frustumCulled=!1,xa.renderOrder=4.6,p.add(xa);let Zo=(m,T,R,N,P)=>{let L=Cd++%ki;cs[L*3]=m.x,cs[L*3+1]=m.y,cs[L*3+2]=m.z,Vs[L][0]=T+(Math.random()-.5)*.012,Vs[L][1]=R+.006+Math.random()*.008,Vs[L][2]=N+(Math.random()-.5)*.012,Nr[L]=0,ga[L]=1.2+Math.random()*.8,Xo[L]=P,ma[L]=0};$l();let Pd=[[[.02,.2,.33],[.13,.77,.72]],[[.04,.26,.35],[.18,.82,.76]],[[.04,.16,.36],[.12,.51,.73]],[[.09,.23,.28],[.26,.61,.58]],[[.09,.18,.3],[.23,.55,.56]]],Jo=()=>{let m=Pd[Math.max(0,Math.min(4,VIEW.pal||0))];A.wDeep.value.set(...m[0]),A.wShal.value.set(...m[1])};window.pal3=m=>{VIEW.pal=m,Jo(),gn=!0},Jo(),window.view3=()=>{let m=Un;if(Un=VIEW.glider,m!==Un){ln=[];for(let T of Bi)T.hist=[]}He(),$l(),Jo(),rc=VIEW.spin,gn=!0};let jl=7,th=new Float32Array(jl*18),Ko=new Ee;Ko.setAttribute("position",new Ie(th,3));let Ur=new ye(Ko,new ns({color:8016436,side:Ke}));Ur.frustumCulled=!1,Ur.renderOrder=2,p.add(Ur);function Id(m,T){if(Ur.visible=ze&&Gn&&state==="ok"&&Ot.night<.3&&(G.length>8||H.length>0)&&Ot.rain<.1,!!Ur.visible){if(!Pt){Pt=[];for(let R=0;R<3;R++)Pt.push(H.length?H[R%H.length]:G[(R*.31+.2)*G.length|0])}for(let R=0;R<jl;R++){let N=Pt[R%3],P=(.028+.01*(R%4))*Ge,L=m*(.55+.07*(R%5))*(R%2?1:-1)+R*2.4,C=R%2?1:-1,D=N[0]+Math.cos(L)*P,W=N[1]+Math.sin(L)*P,et=(h(N[0],N[1])+.085+.03*(R%3)+.014*Math.sin(m*.3+R))*T,tt=.0105*Ge*(Rn?.45:1),K=-Math.sin(L)*C,ft=Math.cos(L)*C,pt=-ft,_t=K,yt=.25+.35*Math.max(0,Math.sin(m*.7+R*1.7))*Math.sin(m*9+R);for(let lt=0;lt<2;lt++){let mt=lt?1:-1;th.set([D+K*tt*.32,et,W+ft*tt*.32,D-K*tt*.4,et,W-ft*tt*.4,D+pt*mt*tt-K*tt*.12,et+tt*yt,W+_t*mt*tt-ft*tt*.12],R*18+lt*9)}}Ko.attributes.position.needsUpdate=!0}}let _i=150,hs=new Float32Array(_i*12),oi=new Float32Array(_i*16),eh=[];for(let m=0;m<2;m++)for(let T=0;T<_i-1;T++){let R=(m*_i+T)*2;eh.push(R,R+1,R+2,R+1,R+3,R+2)}let Qo=je(hs,oi,eh),Fr=new ye(Qo,Ql);Fr.frustumCulled=!1,Fr.renderOrder=4.5,p.add(Fr);let ln=[],$o=0,Rn=!1,Oe={st:0,s:0,sp:1,v:0,t:0,ca:0,done:!1,k:0},J={r:0,v:0,p:0,x:.25,y:.16,z:.15,a:0,b:0,vy:0,up:!0,c:[.12,-.05],top:.5,s:0},jo=TIER>1?320:140,va=new Ee,tc=new Float32Array(jo*6);va.setAttribute("position",new Ie(tc,3));let us=new Eo(va,new na({color:15003381,transparent:!0,opacity:.42}));us.frustumCulled=!1,us.renderOrder=2,p.add(us);let ec=()=>{let m=Math.random()*6.28,T=Math.sqrt(Math.random())*.96;return[Math.cos(m)*T,Math.sin(m)*T]},Ld=Array.from({length:jo},()=>{let[m,T]=ec();return[m,Math.random(),T]}),nc=!0,Ot={cov:0,hi:0,bm:300,wx:0,wz:0,rain:0,snow:0,fly:0,sun:0,night:0,bow:0,tw:0,lk:0,wk:0,up:1,st:0,s:new k(.4,.6,.4),sc:[1.4,1.3,1.1],am:[.7,.76,.84],hz:[.8,.88,.92],top:[.45,.7,.88],bot:[.94,.95,.92]},At={cov:0,hi:0,bm:300,wx:0,wz:0,snow:0,night:0,bow:0,tw:0,lk:0,wk:0,up:1,st:0},ic=!0,Hs=.24,Kx=0,yi=-.17,Hn=-1.98,Yn=.44,gn=!0,sc=!0,Zn=0,ze=!1,nh=1,Ge=1,ih=1,en={lift:1,clouds:1,wind:1,dust:1,on:0},De=matchMedia("(prefers-reduced-motion:reduce)").matches,rc=VIEW.spin,ci=[0,1].map(m=>{let T=document.createElement("canvas");T.width=T.height=TIER>1?2048:1024;let R=T.getContext("2d");R.scale(T.width/1024,T.width/1024),R.fillStyle="#8d9a96",R.fillRect(0,0,1024,1024);let N=new Di(T);N.anisotropy=16;let P=m?new Uint16Array(256*256):v,L=m?new ea(P,256,256,sa,Ii):I;return L.minFilter=L.magFilter=fn,{c:T,x:R,t:N,a:P,h:L}}),Vi=0;A.sat.value=ci[0].t,A.satp.value=ci[1].t,A.hp.value=ci[1].h;let sh=()=>{if(G=[],Pt=null,!ze)return;let m=2*n/255;for(let T=8;T<248;T+=3)for(let R=8;R<248;R+=3){let N=R/127.5-1,P=T/127.5-1;if(N*N+P*P>.85)continue;let L=T*256+R;t[L]<=1||(Ot.wx*(t[L+2]-t[L-2])+Ot.wz*(t[L+2*256]-t[L-2*256]))/(4*m)>1.6&&G.push([N,P])}},ac=.016,Gn=!1,oc=0,cc=0,_a=0,lc=0,Pn=VIEW.island?1:0;window.land3=(m,T,R,N)=>{if(!m){Gn=!1,Ot.lk=Ot.wk=0,Ot.cov=Ot.hi=0,Ot.rain=0,Ot.bow=0,m==="gone"&&(ze=!1,A.mx.value=1),gn=!0;return}if(N){if(lc&&ze&&!De&&g){let L=ci[Vi];Vi^=1;let C=ci[Vi];A.sat.value=C.t,A.satp.value=L.t,A.ht.value=C.h,A.hp.value=L.h,A.mx.value=0}else A.mx.value=1,Zn=0;At.lk=Ot.lk=0,At.wk=Ot.wk=0,ic=!0,tn(),Vl(),Ot.cov=0,ln=[],J.s=0,J.x=.25,J.z=.15,J.y=.14,J.up=!0,ra.forEach(L=>L.l=1+Math.random()),Z.forEach(L=>L.l=1+Math.random())}ze=Gn=!0,lc=1,f++,n=T,Ge=Math.max(.28,Math.min(1.32,Math.pow(6e3/T,.82))),A.wSc.value=Math.max(.42,Math.min(2.2,Math.pow(T/6e3,.7))),A.csz.value=nh=Math.pow(T/6e3,.45);{for(let W=0;W<256*256;W++)t[W]=m[W]<0?0:m[W];e=(t[127*256+127]+t[128*256+128])/2;let P=1e9,L=-1e9;for(let W=0;W<256;W+=3)for(let et=0;et<256;et+=3)if((et-127)**2+(W-127)**2<16e3){let tt=t[W*256+et];P=Math.min(P,tt),L=Math.max(L,tt)}let C=Math.max(1,Math.min(3*Math.max(1,Math.pow(T/6e3,.7)),.4*n/Math.max(1,L-P)));s=C/n,A.vex.value=C,window.VEX=C<1.8?Math.round(C*10)/10:Math.round(C),yi=r(P)-.13,Hs=Math.max(.24,r(L));let D=ci[Vi];R(D.x),D.t.needsUpdate=!0}for(let P=0;P<256*256;P++)ci[Vi].a[P]=ld.toHalfFloat(r(t[P]));if(ci[Vi].h.needsUpdate=!0,A.mx.value>=1&&(A.low.value=yi),sh(),ah(),ch(),gn=!0,!_a){_a=1;let P=ci[Vi];setTimeout(()=>{d.initTexture(P.t),d.initTexture(P.h),setTimeout(()=>{d.initTexture(Or),_a=2})})}};let rh=()=>{let m=[];for(let T=0;T<60&&m.length<4;T++){let R=T*2.39996+.45,N=.3+.32*(T*.618%1),P=Math.cos(R)*N,L=Math.sin(R)*N,C=0;for(let et=0;et<9;et++)wetAt(P+Math.cos(et)*.05,L+Math.sin(et*1.7)*.05)&&C++;let D=wetAt(P,L)!==null,W=Math.abs(h(P+.02,L)-h(P-.02,L))+Math.abs(h(P,L+.02)-h(P,L-.02));C||!D&&W<1e-5||m.some(et=>Math.hypot(et[0]-P,et[1]-L)<.38)||m.push([P,L])}return m},ah=()=>{Rn||(H=Ot.sun>350&&Ot.fly?rh():[])};window.scene3=(m,T,R)=>{let N=Math.floor((Date.parse(T)-Date.parse(T.slice(0,4)+"-01-01"))/864e5),P=-.4093*Math.cos(2*Math.PI*(N+10)/365),L=(m.h-raw.utc_offset_seconds/3600+place.lo/15-12)*Math.PI/12,C=place.la*Math.PI/180,D=Math.sin(C)*Math.sin(P)+Math.cos(C)*Math.cos(P)*Math.cos(L),W=-Math.cos(P)*Math.sin(L),et=Math.cos(C)*Math.sin(P)-Math.sin(C)*Math.cos(P)*Math.cos(L);if(Ot.s.set(W,Math.max(D,.025),-et).normalize(),ic){ic=!1;let ee=Math.atan2(W,-et)-Math.PI+.62;sc?Hn=ee:(li=Math.atan2(Math.sin(ee-Hn),Math.cos(ee-Hn)),Jn=0)}Ot.cov=m.lc<4?0:m.lc/100,Ot.hi=(m.hi||0)/100,Ot.bm=m.base*.3048;let tt=(m.dir+180)*Math.PI/180;Ot.wx=Math.sin(tt)*m.wind*.514,Ot.wz=-Math.cos(tt)*m.wind*.514,Ot.rain=m.rain,Ot.snow=m.snow&&m.rain>=.05?.85:m.snow?.22:0,Ot.fly=R?1:0,Ot.sun=m.sun,ih=D,Ot.night=Math.max(0,Math.min(1,-D/.1)),Ot.tw=Math.max(0,Math.min(1,(D+.2)/.17))*(1-Math.max(0,Math.min(1,D/.08))),Ot.bow=m.rain>=.1&&m.lc<80&&m.sun>90&&D>.02&&D<.67?1:0,Ot.bal=!place.sea&&m.wind<=14&&m.gust<=22&&m.rain<.1&&D>-.05?1:0,Pt=null,H=m.sun>350&&R?rh():[];let K=Ot.cov,ft=(ee,Yt,Me)=>ee.map((oe,qe)=>oe+(Yt[qe]-oe)*Me),pt=Math.max(0,D),_t=Math.max(0,1-pt/.54)**1.15,yt=Math.max(0,1-Math.abs(D-.03)/.18)**1.1,lt=ee=>ee.map(Yt=>Yt/255),mt=D<-.1,It=Math.max(0,Math.min(1,(D+.02)/.05)),Mt=mt?ft([14,24,48],[24,30,42],K):ft(ft(ft([104,174,226],[118,162,212],_t),[126,112,172],yt),[164,180,192],K*.82),Ut=mt?ft([38,52,84],[44,52,66],K):ft(ft(ft([238,244,240],[255,218,178],_t),[255,172,126],yt),[226,229,228],K*.82);A.dusk.value=yt,A.aur.value=Math.max(0,Math.min(1,(Math.abs(place.la)-55)/10)),Od(T);let Et=new Date(T+"T12:00Z").getUTCMonth();A.seaT.value.set(...Et>=8&&Et<=10?[1.04,.99,.92]:Et<=1||Et===11?[.95,.98,1.04]:Et>=2&&Et<=4?[.98,1.02,.98]:[1.02,1.01,.97]),Ot.top=lt(Mt),Ot.bot=lt(Ut),Ot.hz=lt(mt?[46,62,96]:ft(ft(Ut,Mt,.42),[255,255,255],.25)),$("app").classList.toggle("night",mt),$("app").style.background=`rgb(${ft(Ut,Mt,.3).map(Math.round)})`;let pe=document.querySelector('meta[name="theme-color"]');if(pe&&(pe.content=`rgb(${Mt.map(Math.round)})`),Ot.sc=ft(ft([1.42,1.34,1.18],[1.85,1.26,.76],_t),[1.85,.78,.42],yt).map((ee,Yt)=>ee*(1-K*.32)*It+[.1,.12,.18][Yt]*(1-It)),Ot.am=ft(ft(ft([.62,.72,.86],[.72,.76,.88],_t),[.8,.84,.88],K),[.27,.33,.5],Math.min(1,Ot.night*1+(1-It)*.35)),Ot.up=It,Ot.st=Math.max(0,Math.min(1,(-D-.07)/.13)),Ot.st>0){let ee=Date.parse(T+"T00:00Z")/864e5+(m.h-raw.utc_offset_seconds/3600)/24-10957.5,Yt=(280.46062+360.98564737*ee+place.lo)%360*Math.PI/180;ce(C,Yt),he(ee,C,Yt)}sh(),gn=!0};let Gs=document.createElement("canvas");Gs.width=Gs.height=TIER?1024:512;let ya=Gs.getContext("2d");ya.fillStyle="#000",ya.fillRect(0,0,Gs.width,Gs.height),TIER||ya.scale(.5,.5);let Or=new Di(Gs);Or.anisotropy=4,A.lit.value=Or;let Ma=document.createElement("canvas");Ma.width=Ma.height=1024;let oh=Ma.getContext("2d");oh.fillRect(0,0,1024,1024);let ba=new Di(Ma);ba.anisotropy=8,A.wet.value=ba,window.wet3=(m,T)=>{m(oh),ba.needsUpdate=!0,Ot.wk=T?1:0,ah(),tn(),Vl(),gn=!0},window.night3=(m,T)=>{m(ya),Or.needsUpdate=!0,Ot.lk=T?1:0,gn=!0};let hc=m=>{let T=Math.sin(m),R=Math.cos(m),N=Pn*(kl+.06),P=T+R*Math.min(Hs,.4),L=Math.max(T-R*yi,R*(N-yi));return[(P+L)/2,(P-L)/2/R]},hn,In;function ch(){if(!hn)return;u.fov=24;let m=$("app").getBoundingClientRect(),T=$("stage").getBoundingClientRect(),R=In/2/Math.tan(u.fov*Math.PI/360),N=Math.max(105,Math.min(T.width*.445,T.height*.485/hc(.44)[0]));if(u.userData.r=Math.max(2.6,Math.sqrt((R/N)**2+1)),u.userData.v=N/(T.height*.47),Rn){u.fov=innerWidth<innerHeight?68:52,u.clearViewOffset(),u.updateProjectionMatrix(),S.value=In*u.fov/60;return}u.setViewOffset(hn,In,-(T.left+T.width/2-m.left-hn/2),-(T.top+T.height*.5-m.top-In/2),hn,In),gn=!0}let uc="";function Ws(){let m=$("app").getBoundingClientRect(),T=Math.min(devicePixelRatio,c.d,Math.sqrt(8e6/Math.max(1,m.width*m.height)))*l;if(!m.width||!m.height)return;if(m.width!==hn||m.height!==In){hn=m.width,In=m.height,uc="",d.setPixelRatio(T),d.setSize(hn,In,!1),j.dp.value=Math.max(1,T),j.wide.value=hn>860?1:0;let N=T>1.3?TIER>1?.55:.45:.8,P=T>1.3?.6:.9;ue.setSize(Math.max(2,hn*T*P|0),Math.max(2,In*T*P|0));for(let L of[wt,qt])L.userData.t.setSize(Math.max(2,hn*T*N|0),Math.max(2,In*T*N|0));u.aspect=B.asp.value=hn/In}S.value=In*T/2/Math.tan(.2094),ch();let R=u.view?[hn,In,T,u.view.offsetX|0,u.view.offsetY|0].join():"";R!==uc&&(uc=R,nc=!0,g&&(Ta=performance.now()-16,Aa(performance.now(),1)))}window.resize3=Ws,window.fly9=()=>[J.x,J.y,J.z,J.a,J.b],window.turn3=()=>[Hn,Jn,Yn],window.rip3=(m,T)=>{dc(m,T,1),gn=!0},window.bal3=()=>({vis:xi,ok:Ot.bal,on:VIEW.balloon}),window.boats3=()=>ai.length,window.refreshTex3=()=>{if(gc){location.reload();return}let m=ci[Vi];m.t.needsUpdate=!0,m.h.needsUpdate=!0,Or.needsUpdate=!0,ba.needsUpdate=!0,Jt="",gn=!0,resize3()},window.step3=()=>{Ta=0,Aa(performance.now(),1)};let lh=new ResizeObserver(Ws);lh.observe($("app")),lh.observe($("stage"));let On=null,Jn=0,hh=1,Mi=[],li=0,ds=$("drag"),uh=m=>Math.min(1.15,Math.max(.2,m)),dh=new Io,fh=new ti(new k(0,1,0),0),fs=new k,qs=null,Qx=0;$("north")&&($("north").onclick=m=>{m.stopPropagation();let T=Math.PI;li=Math.atan2(Math.sin(T-Hn),Math.cos(T-Hn)),Jn=0,gn=!0});let dc=(m,T,R=1)=>{let N=A.rip.value,P=N.findIndex(L=>L.w<.01);if(P<0){P=0;for(let L=1;L<N.length;L++)N[L].z>N[P].z&&(P=L)}N[P].set(m,T,0,R)},Dd=(m,T)=>{if(!ze||!wetAt)return;let R=d.domElement.getBoundingClientRect(),N=(m-R.left)/R.width*2-1,P=-((T-R.top)/R.height)*2+1;dh.setFromCamera({x:N,y:P},u),fh.constant=-h(0,0),dh.ray.intersectPlane(fh,fs)&&Math.hypot(fs.x,fs.z)<.98&&wetAt(fs.x,fs.z)===!0&&(dc(fs.x,fs.z,1),gn=!0)};ds.ondragstart=m=>m.preventDefault(),ds.onpointerdown=m=>{if(!(On||m.button)){m.preventDefault(),Jn=li=0,On={id:m.pointerId,x:m.clientX,y:m.clientY},qs={x:m.clientX,y:m.clientY,t:m.timeStamp},Mi=[[m.timeStamp,m.clientX]];try{ds.setPointerCapture(m.pointerId)}catch{}}},ds.onpointermove=m=>{if(!On||m.pointerId!==On.id)return;Hn-=(m.clientX-On.x)*.006;let T=(m.clientY-On.y)*.004,R=Yn>1.15&&T>0||Yn<.2&&T<0;for(Yn=Math.min(1.25,Math.max(.12,Yn+T*(R?.25:1))),On.x=m.clientX,On.y=m.clientY,Mi.push([m.timeStamp,m.clientX]);Mi.length>2&&m.timeStamp-Mi[0][0]>90;)Mi.shift();gn=!0},ds.onpointerup=ds.onpointercancel=ds.onlostpointercapture=m=>{if(!On||m.pointerId!==On.id)return;On=null,m.type==="pointerup"&&qs&&Math.hypot(m.clientX-qs.x,m.clientY-qs.y)<6&&m.timeStamp-qs.t<380&&Dd(m.clientX,m.clientY),qs=null;let T=Mi[0],R=Mi[Mi.length-1];Jn=De||m.type==="pointercancel"||Mi.length<2||m.timeStamp-R[0]>60?0:Math.max(-2.4,Math.min(2.4,-(R[1]-T[1])*.006/Math.max(.016,(R[0]-T[0])/1e3))),Math.abs(Jn)>.15&&(hh=Math.sign(Jn)),De&&(Yn=uh(Yn)),gn=!0};let wa=new k,Sa=new k,Ln=new k,ph=(m,T,R,N,P=0,L=0)=>{wa.set(T,R,N).project(u),$(m).style.transform=`translate(${(wa.x+1)/2*hn+P}px,${(1-wa.y)/2*In+L}px)`},Ta=0,zr=0;function Nd(m){let T=Math.hypot(At.wx,At.wz),R=At.wx/(T||1),N=At.wz/(T||1),P=.013+T*.0012;ra.forEach((L,C)=>{if(C>=c.w)return;if(L.x+=At.wx*m*.026,L.z+=At.wz*m*.026,L.l+=m*.2,L.l>1||L.x*L.x+L.z*L.z>1){let W=L.x===0;[L.x,L.z]=ec(),L.l=De||W?Math.random():0}let D=Math.sin(L.l*Math.PI)*.75*en.wind*en.on*(1-.6*At.night);for(let W=0;W<be;W++){let et=L.x-R*P*W,tt=L.z-N*P*W,K=Math.sqrt(et*et+tt*tt),ft=C*be+W,pt=ft*6,_t=ft*8;if(K>=1){if(Le[_t+3]=Le[_t+7]=0,W)for(let oe=0;oe<6;oe++)we[pt+oe]=we[pt-6+oe];continue}let yt=h(et,tt),lt=h(et+R*.055,tt+N*.055),mt=h(et-R*.055,tt-N*.055),It=(yt*2+lt+mt+h(et-N*.05,tt+R*.05)+h(et+N*.05,tt-R*.05))/6,Mt=Math.max(yt+.024,It)+L.a,Ut=.0022*(1-W/be*.65),Et=Math.max(0,Math.min(1,(T*(lt-mt)/.11/A.vex.value-1.45)/1.2)),pe=Math.min(1,W/4),ee=1-W/be,Yt=Math.max(0,Math.min(1,(1-K)*3.8)),Me=pe*pe*ee*D*Yt*Yt;we[pt]=et-N*Ut,we[pt+1]=we[pt+4]=Mt,we[pt+2]=tt+R*Ut,we[pt+3]=et+N*Ut,we[pt+5]=tt-R*Ut,Le[_t]=Le[_t+4]=1,Le[_t+1]=Le[_t+5]=1-.38*Et,Le[_t+2]=Le[_t+6]=1-.72*Et,Le[_t+3]=Le[_t+7]=Me}}),Mn.attributes.position.needsUpdate=Mn.attributes.c.needsUpdate=!0}let mh=[1,.97,.88],Ud=[1,.62,.2],Fd=[1,.95,.84],Od=m=>{let T=new Date((m||"2026-06-01")+"T12:00Z").getUTCMonth();mh.splice(0,3,...T<=1||T===11?[.92,.96,1]:T>=2&&T<=4?[.95,1,.94]:T>=8&&T<=10?[1,.86,.64]:[1,.96,.84])};function zd(m,T,R){let N=ze?en.on*Math.min(1,Zn*1.5):0,P=N*en.dust*(.25+.75*At.up),L=N*en.lift*At.up,C=state==="ok";Z.forEach((D,W)=>{if(W*.618%1>c.p){Fi[W*4+3]=0;return}let et=0,tt=mh,K=.007;D.l+=m*(W<Xn?.13:W<Xn+Us?.24:.2)*D.v;let ft=D.l>1;if(W<Xn){if(ft){let yt=D.l>=1&&D.x===0&&D.z===0;[D.x,D.z]=ec(),D.y=h(D.x,D.z)+.03+Math.random()**1.5*.5,D.l=yt?Math.random():0}D.x+=At.wx*m*.012+Math.sin(T*.6+D.p)*m*.012,D.z+=At.wz*m*.012+Math.cos(T*.5+D.p)*m*.012,D.y+=Math.sin(T*.4+D.p)*m*.01,et=Math.sin(D.l*Math.PI)*(.45+.45*Math.sin(T*2.2*D.v+D.p))*Ea(1.05,.85,Math.hypot(D.x,D.z)),K=.01+.009*D.v}else if(W<Xn+Us){if(ft){if(D.l=Math.random()*.15,D.o=null,G.length&&(!H.length||W%2)){let yt=G[Math.random()*G.length|0];D.o="h",D.x=yt[0]+(Math.random()-.5)*.03,D.z=yt[1]+(Math.random()-.5)*.03,D.y=h(D.x,D.z)+.005}else if(H.length){let yt=H[Math.random()*H.length|0];D.o=yt,D.y=0}}if(D.o==="h")D.x+=At.wx*m*.009,D.z+=At.wz*m*.009,D.y+=m*.085*D.v,et=Math.sin(D.l*Math.PI)*.95;else if(D.o){let yt=D.p+D.l*9,lt=(.035+.05*D.l)*Ge;D.x=D.o[0]+Math.cos(yt)*lt+At.wx*D.l*.006,D.z=D.o[1]+Math.sin(yt)*lt+At.wz*D.l*.006,D.y=h(D.o[0],D.o[1])+D.l*Math.min(.6,Math.max(.25,A.base.value)),et=Math.sin(D.l*Math.PI)*.8}tt=Ud,K=.0155}else{if(ft){let yt=Math.random()*6.28,lt=D.x===0&&D.z===0;D.x=Math.cos(yt)*.998,D.z=Math.sin(yt)*.998,D.y=h(D.x,D.z)-Math.random()*.05,D.l=lt?Math.random():0}D.y-=m*.035*D.v,D.x*=1+m*.012,D.z*=1+m*.012,et=Math.sin(D.l*Math.PI)*.75,tt=Fd,K=.009+.006*D.v}let pt=W*3,_t=W*4;ss[pt]=D.x,ss[pt+1]=D.y*R,ss[pt+2]=D.z,Fi[_t]=tt[0],Fi[_t+1]=tt[1],Fi[_t+2]=tt[2],Fi[_t+3]=et*(W<Xn?P:L),aa[W]=Rn?K*.3:K}),fi.attributes.position.needsUpdate=fi.attributes.c.needsUpdate=fi.attributes.s.needsUpdate=!0}let Ea=(m,T,R)=>{let N=Math.max(0,Math.min(1,(R-m)/(T-m)));return N*N*(3-2*N)};function gh(m,T,R,N){let P=0,L=(Pe?Pe.userData.tip[0]:.12)*1.35*Ge,C=L*(m.sm||1);for(let D of T){if(D===m)continue;let W=L*(D.sm||1),et=Math.max(.22,1.1*(C+W)),tt=m.x-D.x,K=m.z-D.z,ft=Math.hypot(tt,K),pt=m.y-D.y,_t=Math.abs(pt);if(ft<et&&_t<.13){let yt=(et-ft)/et*2.6;R+=tt/(ft||.001)*yt,N+=K/(ft||.001)*yt,P+=(pt>=0?1:-1)*(.13-_t)/.13*.09}}if(xi>.05&&Cn.visible){let D=m.x-Cn.position.x,W=m.z-Cn.position.z,et=Math.hypot(D,W),tt=.09*Ge+C;if(et<tt&&Math.abs(m.y-Cn.position.y)<.16){let K=(tt-et)/tt*2.8;R+=D/(et||.001)*K,N+=W/(et||.001)*K}}return[R,N,P]}function Bd(m,T,R,N,P,L){let C=m.F;if(C.s+=((N?1:0)-C.s)*(De?1:1-Math.exp(-T*2.2)),m.g.visible=m.tr.visible=C.s>.03,!m.g.visible){m.hist=[];return}let D=m.mode==="high",W=G.length>8||H.length,et=.135*Math.sqrt(Ge)*m.vm,tt=(.055+.055*Ge)*m.rm,K=(Pe?Pe.userData.tip[0]:.12)*1.35*m.sm*Ge,ft=et/(tt*.85),pt=.68,_t,yt,lt=0;if(D){ft*=.62,pt=.42;let Nt=At.cov>.1?Math.max(.68,A.base.value+A.th.value*.65):.78;if(C.up){let ve=C.x-C.c[0],nn=C.z-C.c[1],un=Math.hypot(ve,nn)||.001,ps=Math.max(-1,Math.min(1,(un-tt)/tt*1.1));_t=nn/un-ve/un*ps,yt=-ve/un-nn/un*ps,lt=W?.032:.024,C.y>=Math.min(m.hi,Nt)&&(C.up=!1,C.c=Xs(L,m.ph))}else _t=C.c[0]-C.x,yt=C.c[1]-C.z,lt=-.012,Math.hypot(_t,yt)<tt*1.15&&(C.y<=m.lo+.045?(C.up=!0,C.top=Math.min(m.hi,Nt)):C.c=Xs(L,Math.atan2(C.c[1],C.c[0])+2.1))}else{pt=.7,C.t+=T*(.48+.12*Math.min(1.5,Ge));let Nt=Math.atan2(-J.c[1],-J.c[0]),ve=[Math.cos(Nt)*.24,Math.sin(Nt)*.24];Math.hypot(C.c[0]-ve[0],C.c[1]-ve[1])>.22&&L.every(Qe=>Math.hypot(Qe[0]-ve[0],Qe[1]-ve[1])>=.26)?C.c=ve:L.some(Qe=>Math.hypot(Qe[0]-C.c[0],Qe[1]-C.c[1])<.26)&&(C.c=Xs(L,Nt)),C.ang=Nt+Math.PI*.5;let nn=Math.max(.11,tt*1.9),un=Math.cos(C.ang),ps=Math.sin(C.ang),Kn=Math.sin(C.t)*nn,Ra=Math.sin(2*C.t)*nn*.52;_t=C.c[0]+Kn*un-Ra*ps-C.x,yt=C.c[1]+Kn*ps+Ra*un-C.z,lt=(m.lo+(m.hi-m.lo)*.5+.03*Math.sin(C.t*2)-C.y)*1.2}C.vy+=(lt-C.vy)*(1-Math.exp(-T*1.5));let mt=Math.hypot(C.x,C.z);if(mt>.36){let Nt=Ea(.36,.48,mt)*2.6,ve=Math.hypot(_t,yt)||1;_t=_t/ve-C.x/mt*Nt,yt=yt/ve-C.z/mt*Nt}let It;[_t,yt,It]=gh(C,P,_t,yt);let Ut=Math.atan2(-_t,-yt)-C.a;Ut=Math.atan2(Math.sin(Ut),Math.cos(Ut));let Et=ft*Math.tanh(Ut*2.2/ft*.9);C.r+=(Et-C.r)*(1-Math.exp(-T*(D?2.2:3.8))),C.a+=C.r*T,C.b+=(Math.max(-pt,Math.min(pt,C.r/ft*.62))-C.b)*(1-Math.exp(-T*2.4)),C.x-=Math.sin(C.a)*et*T,C.z-=Math.cos(C.a)*et*T;let pe=-Math.sin(C.a),ee=-Math.cos(C.a),Yt=h(C.x,C.z);for(let Nt of[.03,.08,.14])Yt=Math.max(Yt,h(C.x+pe*Nt,C.z+ee*Nt));let Me=K*Math.sin(Math.abs(C.b))+.045,oe=Math.max(Yt+.035,m.lo),qe=Math.max(oe,m.hi),bn=C.y<oe+.025?(oe+.025-C.y)*4.5:C.y>qe-.025?(qe-.025-C.y)*4.5:0,hi=C.vy+It+bn+Math.max(0,Yt+Math.max(D?.12:.09,Me)-C.y)*2.8;C.v+=(hi-C.v)*(1-Math.exp(-T*3)),C.y=Math.max(Math.max(h(C.x,C.z)+.04+K*.45,m.lo),Math.min(Math.max(h(C.x,C.z)+.04+K*.45,m.hi),C.y+C.v*T)),C.p+=(C.v*2.1-C.p)*(1-Math.exp(-T*2.4));let Dn=1.35*m.sm*Ge*C.s;if(m.g.position.set(C.x,C.y*R,C.z),m.g.rotation.set(C.p,C.a,C.b,"YXZ"),m.g.scale.setScalar(Dn),m.g.updateMatrixWorld(),C.s<.97)m.hist=[];else if(!De){m.hacc+=T;let Nt=Pe.userData.tip,ve=[1,-1].map(nn=>new k(nn*Nt[0],Nt[1],Nt[2]).applyMatrix4(m.g.matrixWorld));!m.hist.length||m.hacc>.036?(m.hacc=0,m.hist.unshift(ve),m.hist.length>vi&&m.hist.pop()):m.hist[0]=ve}for(let Nt=0;Nt<2;Nt++)for(let ve=0;ve<vi;ve++){let nn=Nt*vi+ve,un=m.hist[Math.min(ve,m.hist.length-1)],ps=m.hist[Math.min(ve+1,m.hist.length-1)];if(!un){m.tc.fill(0);break}let Kn=un[Nt];Sa.subVectors(Kn,ps[Nt]),Ln.subVectors(u.position,Kn).cross(Sa).normalize().multiplyScalar(.0011+.0028*ve/vi*Math.sqrt(Ge));{let Qe=nn*6;m.tp[Qe]=Kn.x+Ln.x,m.tp[Qe+1]=Kn.y+Ln.y,m.tp[Qe+2]=Kn.z+Ln.z,m.tp[Qe+3]=Kn.x-Ln.x,m.tp[Qe+4]=Kn.y-Ln.y,m.tp[Qe+5]=Kn.z-Ln.z}let Ra=ve<m.hist.length-1?(1-ve/vi)**1.5*.72*C.s:0;{let Qe=nn*8;m.tc[Qe]=m.tc[Qe+1]=m.tc[Qe+2]=m.tc[Qe+4]=m.tc[Qe+5]=m.tc[Qe+6]=1,m.tc[Qe+3]=m.tc[Qe+7]=Ra}}m.tg.attributes.position.needsUpdate=m.tg.attributes.c.needsUpdate=!0,m.cpAcc+=T,At.cov*en.clouds>.12&&C.y>A.base.value-.035&&C.y<A.base.value+A.th.value*.9&&m.hist.length&&m.cpAcc>.16&&(m.cpAcc=0,Zo(m.hist[0][Math.random()<.5?0:1],At.wx*.004,0,At.wz*.004,.022+.028*Ge))}function fc(m){let T=!1;for(let R=0;R<ki;R++){if(Nr[R]>=ga[R]){ma[R]=0;continue}T=!0,Nr[R]+=m;let N=Nr[R]/ga[R];cs[R*3]+=Vs[R][0]*m,cs[R*3+1]+=Vs[R][1]*m,cs[R*3+2]+=Vs[R][2]*m,Xo[R]+=.035*m,ma[R]=Math.sin(N*Math.PI)*.24}xa.visible=T,T&&(ls.attributes.position.needsUpdate=ls.attributes.al.needsUpdate=ls.attributes.sz.needsUpdate=!0)}function kd(m,T){if(Rn){for(let Nt of Bi)Nt.g.visible=Nt.tr.visible=!1,Nt.hist=[];return fc(m),Hd(m)}let R=ze&&Gn&&state==="ok"&&Ot.fly>.5;if(J.s+=((R?1:0)-J.s)*(De?1:1-Math.exp(-m*2.5)),Dt.visible=Fr.visible=J.s>.03,!Dt.visible){ln=[],A.glp.value.set(0,9,0);for(let Nt of Bi)Nt.g.visible=Nt.tr.visible=!1,Nt.hist=[];fc(m);return}let N=Math.max(1,Math.min(3,VIEW.gliders||1)),P=Bi.filter((Nt,ve)=>ve<N-1),L=[J,...P.map(Nt=>Nt.F)],C=P.map(Nt=>Nt.F.c),D=N>1?.33:0,W=N>1?.5:.86,et=G.length>8||H.length,tt=.135*Math.sqrt(Ge),K=.055+.055*Ge,ft=tt/(K*.85),pt=(Pe?Pe.userData.tip[0]:.12)*1.35*Ge,_t,yt;if(J.up){let Nt=J.x-J.c[0],ve=J.z-J.c[1],nn=Math.hypot(Nt,ve)||.001,un=Math.max(-1,Math.min(1,(nn-K)/K*1.3));_t=-ve/nn-Nt/nn*un,yt=Nt/nn-ve/nn*un,J.vy+=((et?.052:.038)-J.vy)*(1-Math.exp(-m*1.5)),J.y>Math.min(W,J.top)&&(J.up=!1,J.c=Xs(C))}else if(_t=J.c[0]-J.x,yt=J.c[1]-J.z,J.vy+=(-.02-J.vy)*(1-Math.exp(-m*1.5)),Math.hypot(_t,yt)<K*1.4)if(J.y<(N>1?D+.04:.34+Hs*.3)){J.up=!0;let Nt=At.cov>.1?A.base.value+A.th.value*(.35+Math.random()*.5):.5+Math.random()*.22;J.top=Math.min(W,Math.max(h(J.x,J.z)+.22,Nt))}else J.c=Xs(C);let lt=Math.hypot(J.x,J.z);if(lt>.36){let Nt=Ea(.36,.48,lt)*2.6,ve=Math.hypot(_t,yt)||1;_t=_t/ve-J.x/lt*Nt,yt=yt/ve-J.z/lt*Nt}let mt=0;(N>1||xi>.05)&&([_t,yt,mt]=gh(J,L,_t,yt));let Mt=Math.atan2(-_t,-yt)-J.a;Mt=Math.atan2(Math.sin(Mt),Math.cos(Mt));let Ut=ft*Math.tanh(Mt*2.2/ft*.9);J.r+=(Ut-J.r)*(1-Math.exp(-m*3.2)),J.a+=J.r*m,J.b+=(Math.max(-.68,Math.min(.68,J.r/ft*.62))-J.b)*(1-Math.exp(-m*2.4)),J.x-=Math.sin(J.a)*tt*m,J.z-=Math.cos(J.a)*tt*m;let Et=-Math.sin(J.a),pe=-Math.cos(J.a),ee=h(J.x,J.z);for(let Nt of[.03,.08,.14])ee=Math.max(ee,h(J.x+Et*Nt,J.z+pe*Nt));let Yt=pt*Math.sin(Math.abs(J.b))+.045,Me=Math.max(ee+Math.max(.09,Yt),D),oe=N>1?J.y<D+.025?(D+.025-J.y)*4:J.y>W-.025?(W-.025-J.y)*4:0:0,qe=J.vy+mt+oe+Math.max(0,Me-J.y)*2.8;J.v+=(qe-J.v)*(1-Math.exp(-m*3));let bn=Math.max(h(J.x,J.z)+.025,D),hi=Math.max(bn,W);J.y=Math.max(bn,Math.min(hi,J.y+J.v*m)),J.p+=(J.v*2.1-J.p)*(1-Math.exp(-m*2.4));let Dn=1.35*Ge*J.s;Dt.position.set(J.x,J.y*T,J.z),Dt.rotation.set(J.p,J.a,J.b,"YXZ"),Dt.scale.setScalar(Dn),xh(m,Dn),Yo+=m,At.cov*en.clouds>.12&&J.y>A.base.value-.035&&J.y<A.base.value+A.th.value*.9&&ln.length&&Yo>.12&&(Yo=0,Zo(ln[0][0],At.wx*.004,0,At.wz*.004,.026+.032*Ge),Zo(ln[0][1],At.wx*.004,0,At.wz*.004,.026+.032*Ge)),Bi.forEach((Nt,ve)=>{let nn=L.filter(un=>un!==Nt.F).map(un=>un.c);Bd(Nt,m,T,R&&ve<N-1,L,nn)}),fc(m)}function xh(m,T){if(Dt.updateMatrixWorld(),A.glp.value.copy(Dt.position),A.gls.value=T,A.glh.value.set(-Math.sin(J.a),-Math.cos(J.a)),J.s<.97&&!Rn)ln=[];else if(!De){$o+=m;let R=Pe.userData.tip,N=[1,-1].map(P=>new k(P*R[0],R[1],R[2]).applyMatrix4(Dt.matrixWorld));!ln.length||$o>.03?($o=0,ln.unshift(N),ln.length>_i&&ln.pop()):ln[0]=N}for(let R=0;R<2;R++)for(let N=0;N<_i;N++){let P=R*_i+N,L=ln[Math.min(N,ln.length-1)],C=ln[Math.min(N+1,ln.length-1)];if(!L){oi.fill(0);break}let D=L[R];Sa.subVectors(D,C[R]),Ln.subVectors(u.position,D).cross(Sa).normalize().multiplyScalar((.0012+.0032*N/_i*Math.sqrt(Ge))*(Rn?.16:1));{let et=P*6;hs[et]=D.x+Ln.x,hs[et+1]=D.y+Ln.y,hs[et+2]=D.z+Ln.z,hs[et+3]=D.x-Ln.x,hs[et+4]=D.y-Ln.y,hs[et+5]=D.z-Ln.z}let W=N<ln.length-1?(1-N/_i)**1.5*.8*J.s:0;{let et=P*8;oi[et]=oi[et+1]=oi[et+2]=oi[et+4]=oi[et+5]=oi[et+6]=1,oi[et+3]=oi[et+7]=W}}Qo.attributes.position.needsUpdate=Qo.attributes.c.needsUpdate=!0}let Vd=(m,T,R)=>{let P=A.vex.value,L=(At.wx*(h(m+.02,T)-h(m-.02,T))+At.wz*(h(m,T+.02)-h(m,T-.02)))/(2*.02*P),C=R-h(m,T),D=Math.max(-2.2,Math.min(4.5,L*1.7))*Math.exp(-C/.17);for(let W of H)D+=3.4*Math.exp(-(((m-W[0])**2+(T-W[1])**2)/.0052))*Math.max(0,Math.min(1,(A.base.value+.03-R)/.05));return D};window.fly3=m=>{if(m&&!ze)return!1;if(Rn=m,ln=[],$("app").classList.toggle("flying",m),m){Object.assign(Oe,{st:0,s:0,sp:1,v:0,t:0,done:!1}),J.x=J.z=0;let R=null,N=9;for(let P of H.length?H:G){let L=Math.hypot(...P);L>.07&&L<N&&(N=L,R=P)}J.y=(R&&!H.length?400:610)*s,J.a=Oe.ca=R?Math.atan2(-R[0],-R[1]):Math.atan2(At.wx,At.wz),J.b=0,u.near=.006,u.far=14}else J.s=0,J.y=Math.max(J.y,.2),J.up=!0,J.c=Xs(),u.near=.1,u.far=60,u.up.set(0,1,0);return hn=0,Ws(),!0},window.stick3=(m,T)=>{m!==null&&(Oe.st=Math.max(-1,Math.min(1,m))),T&&(Oe.sp=T)};function Hd(m){Dt.visible=Fr.visible=!0,J.s=1;let T=.05*Math.min(1,Math.sqrt(6e3/n))*Oe.sp,R=Math.hypot(J.x,J.z),N=Oe.st,P=R>.88;if(P){let C=Math.atan2(J.x,J.z)-J.a;C=Math.atan2(Math.sin(C),Math.cos(C)),N=-Math.max(-1,Math.min(1,C*1.6))}if(!Oe.done){Oe.t+=m,Oe.s+=(N-Oe.s)*Math.min(1,m*3.4);let C=-Oe.s*.95;J.a+=C*m,J.b+=(C*.85-J.b)*Math.min(1,m*3.6),J.x-=Math.sin(J.a)*T*m,J.z-=Math.cos(J.a)*T*m;let D=Vd(J.x,J.z,J.y)-.6-(Oe.sp-1)*(Oe.sp-1)*1.6-Math.abs(J.b)*.35;Oe.v+=(D-Oe.v)*Math.min(1,m*2.2),J.y+=Oe.v*T/38/.6*A.vex.value*m;let W=h(J.x,J.z);J.y<W+.0045&&(J.y=W+.0045,Oe.done=!0,J.b=0)}let L=.3;Dt.position.set(J.x,J.y,J.z),Dt.rotation.set((1-Oe.sp)*.25+Oe.v*.02,J.a,J.b,"YXZ"),Dt.scale.setScalar(L),xh(Oe.done?0:m,L),(++Oe.k%5===0||Oe.done)&&hud3({ft:(J.y-h(0,0))/s*3.281,agl:(J.y-h(J.x,J.z))/s*3.281,kt:Oe.done?0:Oe.v*1.944,t:Oe.t,done:Oe.done,home:R<.09,out:P,lift:(G.length>8||H.length>0)&&VIEW.lift})}let Xs=(m=[],T=null)=>{let R=L=>m.every(C=>Math.hypot(L[0]-C[0],L[1]-C[1])>=.26);if(H.length&&Math.random()<.6){let L=H.filter(C=>Math.hypot(...C)<.44&&R(C));if(L.length)return L[Math.random()*L.length|0]}for(let L=0;L<12&&G.length>8;L++){let C=G[Math.random()*G.length|0];if(Math.hypot(...C)<.42&&R(C))return C}for(let L=0;L<16;L++){let C=T===null?Math.random()*6.28:T+(Math.random()-.5)*1.4,D=.16+Math.random()*.24,W=[Math.cos(C)*D,Math.sin(C)*D];if(R(W))return W}let N=[.3,0],P=-1;for(let L=0;L<12;L++){let C=L*6.28318/12+(T||0),D=[Math.cos(C)*.3,Math.sin(C)*.3],W=m.length?Math.min(...m.map(et=>Math.hypot(D[0]-et[0],D[1]-et[1]))):1;W>P&&(P=W,N=D)}return N};(()=>{c=a[TIER],A.cst.value=c.c,A.sst.value=c.s,A.cq.value=c.q})();let Gd=coarse?.6:.8,Ys=[],pc=0,Br=0,mc=!1,vh=2;function Wd(m){if(mc||m>250||Zn<1&&ze||A.mx.value<1||!document.hasFocus()){Ys=[];return}if(Ys.push(m),Ys.length<80)return;Ys.sort((N,P)=>N-P);let T=Ys[40];if(Ys=[],vh-- >0)return;let R=c.f>20?46:25;if(Br){if(T>Br*.88){l=Math.min(1,l/.88),mc=!0,hn=0,Ws(),Br=0;return}Br=0}if(T<=R){pc=0;return}if(!(++pc<2)){if(pc=0,l*.88<Gd){mc=!0;return}Br=T,l*=.88,vh=1,hn=0,Ws()}}let gc=!1;d.domElement.addEventListener("webglcontextlost",()=>{gc=!0,$("app").classList.remove("night"),window.scene3=window.view3=window.night3=window.wet3=null,setTimeout(()=>flat3(),50)},{once:!0}),d.getContext().isContextLost()&&d.domElement.dispatchEvent(new Event("webglcontextlost"));function Aa(m,T){if(gc)return;T||requestAnimationFrame(Aa);let R=m-Ta;if(!T&&R<(TIER>1&&(On||Math.abs(Jn)>.12||li||A.mx.value<1||Zn<1)?5:c.f-2.5))return;ac+=(Math.min(.05,R/1e3||.016)-ac)*(T?0:.18);let N=ac;if(Ta=m,!x||!g&&!(ze&&_a===2&&state==="ok")&&m-_<5e3||document.hidden||De&&!rc&&!gn&&!Rn&&Zn>=1||$("dlg").open||$("pick").open||!hn)return;let P=sc||De?1:1-Math.exp(-N*4),L=(lt,mt)=>{let It=lt.value;It.r+=(mt[0]-It.r)*P,It.g+=(mt[1]-It.g)*P,It.b+=(mt[2]-It.b)*P};for(let lt of["cov","hi","bm","wx","wz","snow","night","bow","tw","lk","wk","up","st"])At[lt]+=(Ot[lt]-At[lt])*P;A.snow.value=At.snow;for(let lt in en)en[lt]+=((lt==="on"?ze&&Gn&&state==="ok":VIEW[lt])?1:0)*P-en[lt]*P;A.uL.value=en.lift*At.up*en.on,A.night.value=At.night,B.bow.value=At.bow,B.tw.value=At.tw,A.lk.value=At.lk,A.mx.value<1&&(At.wk=0),A.wk.value=At.wk,A.sun.value.lerp(Ot.s,P).normalize(),L(A.sc,Ot.sc),L(A.amb,Ot.am),L(A.haze,Ot.hz),L(B.top,Ot.top),L(B.bot,Ot.bot),B.hi.value=At.hi,sc=!1,A.mx.value<1&&(A.mx.value=Math.min(1,A.mx.value+N/1.5),A.low.value+=(yi-A.low.value)*(1-Math.exp(-N*4)),A.mx.value>=1&&(A.low.value=yi)),Zn=ze?De?1:Math.min(1,Zn+N/2.4):Math.max(0,Zn-(De?1:N/.5));let C=1-(1-Zn)**4,D=De?20:m/1e3;if(A.time.value=D,w.scale.y=Math.max(.02,C),w.visible=ze||Zn>.01||!lc,Wd(R),!On){let lt=rc?hh*(.055+(ze?.5*(1-C):0)):0,mt=Math.exp(-N/.42);Hn+=lt*N+(Jn-lt)*.42*(1-mt),Jn=lt+(Jn-lt)*mt,De||(Yn+=(uh(Yn)-Yn)*(1-Math.exp(-N*12)))}if(li){let lt=De?li:li*(1-Math.exp(-N*3.2));Hn+=lt,li-=lt,Math.abs(li)<.001&&(li=0)}Pn+=((VIEW.island?1:0)-Pn)*(De?1:1-Math.exp(-N*4.2)),A.isl.value=Pn,de.material.depthWrite=Pn<.02,de.visible=Pn<.985,se.visible=fe.visible=Pn>.015,Ae&&(Ae.visible=Pn>.005),A.cov.value=At.cov*en.clouds,A.base.value=Math.min(.8,Math.max(.09,At.bm*s)),A.th.value=(.15+.13*(1-Math.abs(At.cov-.5)))/Math.sqrt(nh),wt.visible=ze&&A.cov.value>.03,wt.scale.y=A.th.value,wt.position.y=A.base.value+A.th.value/2,A.wv.value.set(At.wx,At.wz),De||(A.off.value.x+=At.wx*N*.0035,A.off.value.y+=At.wz*N*.0035),St.cov.value=At.hi*.8*en.clouds,St.base.value=Math.max(.56,Hs+.14,A.base.value+A.th.value*(At.cov>.08?1.22:0)),qt.visible=ze&&c.q>0&&At.hi*en.clouds>.04,qt.scale.y=St.th.value,qt.position.y=St.base.value+St.th.value/2,bt.forEach((lt,mt)=>{lt.visible=mt<c.m&&(mt>0||ze||Zn>.01),lt.position.y=(yi-(.05+(kl-.02)*Pn))*C+mt*(.021+.015*Pn)});let W=Yn+.3*(1-C),et=u.userData.r*Math.max(1,u.userData.v*((Math.sin(W)+Math.cos(W)*(Hs-yi)/2)*(1-Pn)+hc(W)[0]*Pn)),tt=nc||De?1:1-Math.exp(-N*4.5);nc=!1,oc+=(et-oc)*tt,cc+=((Hs+yi)/2*(1-Pn)+hc(W)[1]*Pn-cc)*tt;let K=oc*(1+.45*(1-C));u.position.set(Math.sin(Hn)*Math.cos(W)*K,Math.sin(W)*K,Math.cos(Hn)*Math.cos(W)*K),u.lookAt(0,cc,0);let ft=Hn;if(Rn){let lt=J.a-Oe.ca;lt=Math.atan2(Math.sin(lt),Math.cos(lt)),Oe.ca+=lt*Math.min(1,N*3),ft=Oe.ca;let mt=Math.sin(ft),It=Math.cos(ft),Mt=.105*Math.max(1,Math.min(1.75,1.05/B.asp.value));u.position.set(J.x+mt*Mt,0,J.z+It*Mt),u.position.y=Math.max(J.y+Mt*.42,h(u.position.x,u.position.z)+.012),u.lookAt(J.x-mt*.2,J.y-.034,J.z-It*.2),u.rotateZ(J.b*.28)}u.updateMatrixWorld();let pt=Math.atan2(A.sun.value.x,A.sun.value.z)-(ft+Math.PI),_t=Math.cos(pt);B.sp.value.set(-Math.sin(pt)*B.asp.value*.92+(hn>860&&!Rn?.22:0),Math.max(-.12,Math.min(.94,ih*1.15+.28+(W-.44)*.9)),Ea(-.35,.35,_t)*(Ot.rain>=.1?.3:1)*Math.max(.45*At.tw,At.up)),Ui.visible=ze&&en.wind*en.on>.02,Mn.setDrawRange(0,c.w*(be-1)*6),zr=Math.min(.1,zr+N),Ui.visible&&(zr>.03||De)&&(Nd(De?0:zr),zr=0),zd(De?0:N,D,C),Id(D,C);{let lt=Math.hypot(At.wx,At.wz),mt=A.mx.value>=.99,It=Math.max(-.45,Math.min(.45,180/n)),Mt=Math.max(-.45,Math.min(.45,-140/n)),Ut=!wetAt||wetAt(It,Mt)!==!0;if(gi.visible=VIEW.sock&&ze&&Gn&&state==="ok"&&mt&&!place.sea&&Ut,gi.visible){let Et=h(It,Mt);gi.position.set(It,Et,Mt),os.rotation.y=Math.atan2(At.wx,At.wz),os.rotation.x=.42*Math.exp(-lt/6)+Math.sin(D*(3.8+lt*.45))*.038*Math.min(1,lt/3),bd(D,lt),gi.scale.setScalar(Math.max(.52,Math.min(1.22,Ge)))}if(Dr.visible=ze&&Gn&&state==="ok"&&mt&&At.wk>.25&&Ot.rain<.1&&Ot.night<.4,Dr.visible){for(let Et=0;Et<ql;Et++){let pe=D*(.16+Et*.03)+Et*1.6,ee=.48+Et*.08,Yt=Math.cos(pe)*ee,Me=Math.sin(pe)*ee,oe=-Math.sin(pe),qe=Math.cos(pe),bn=-qe,hi=oe,Dn=(h(Yt,Me)+.11+.025*Et)*C,Nt=.0085*Ge,ve=Math.sin(D*4.2+Et*2)*.35;Xl.set([Yt+oe*Nt*.35,Dn,Me+qe*Nt*.35,Yt+bn*Nt,Dn+ve*Nt,Me+hi*Nt,Yt-bn*Nt,Dn+ve*Nt,Me-hi*Nt,Yt,Dn,Me,Yt-oe*Nt*.8+bn*Nt*.35,Dn,Me-qe*Nt*.8+hi*Nt*.35,Yt-oe*Nt*.8-bn*Nt*.35,Dn,Me-qe*Nt*.8-hi*Nt*.35],Et*18)}ko.attributes.position.needsUpdate=!0}Td(lt,De?0:N)}ks(D,De?0:N),Os(De?0:N),Ad(De?0:N,D,C),Cn.visible?(A.balp.value.copy(Cn.position),A.bals.value=1.22*Ge*xi):(A.balp.value.set(0,9,0),A.bals.value=0);for(let lt of A.rip.value)lt.w>.01&&(lt.z+=N,lt.z>4.9&&(lt.w=0));kd(De&&!Rn?0:N,C);{let lt=Bi[0],mt=Bi[1];lt&&lt.g.visible?(A.glp2.value.copy(lt.g.position),A.gls2.value=lt.g.scale.x,A.glh2.value.set(-Math.sin(lt.F.a),-Math.cos(lt.F.a))):(A.glp2.value.set(0,9,0),A.gls2.value=0),mt&&mt.g.visible?(A.glp3.value.copy(mt.g.position),A.gls3.value=mt.g.scale.x,A.glh3.value.set(-Math.sin(mt.F.a),-Math.cos(mt.F.a))):(A.glp3.value.set(0,9,0),A.gls3.value=0)}if(us.visible=ze&&Gn&&state==="ok"&&Ot.rain>=.1,us.visible){let lt=At.snow>.3,mt=1-.55*At.night;us.material.color.setRGB((lt?1:.89)*mt,(lt?1:.93)*mt,(lt?1:.96)*mt),us.material.opacity=(lt?.68:.38)*en.on,va.setDrawRange(0,2*Math.round(jo*Math.min(1,.35+Ot.rain*.5))),Ld.forEach((It,Mt)=>{It[1]-=N*(lt?.28:1.4),It[1]<0&&(It[1]=1);let Ut=h(It[0],It[2])+It[1]*Math.max(.1,A.base.value),Et=lt?Math.sin(D*1.2+Mt)*.012:0;lt?tc.set([It[0]+Et,Ut,It[2],It[0]+Et+.006,Ut+.012,It[2]+.004],Mt*6):tc.set([It[0],Ut,It[2],It[0]-At.wx*.004,Ut+.06,It[2]-At.wz*.004],Mt*6)}),va.attributes.position.needsUpdate=!0}let yt=[A.sun.value.x.toFixed(3),A.sun.value.y.toFixed(3),A.sun.value.z.toFixed(3),n,A.mx.value,f,A.sst.value].join();yt!==Jt&&(Jt=yt,d.setRenderTarget(Rt),d.render(Ft,u)),d.setRenderTarget(ue),d.render(nt,u);for(let lt of[wt,qt]){let mt=lt.userData;mt.q.visible=lt.visible,lt.visible&&(d.setRenderTarget(mt.t),d.clear(),d.render(mt.cs,u))}d.setRenderTarget(null),j.vz.value=ft+Math.PI,j.vy.value=(W-.44)*.95,j.al.value=At.st*(1-.97*A.cov.value)*(1-.6*At.hi*en.clouds),ct.visible=j.al.value>.01,Bt.visible=ct.visible&&Ct.mp.value.y>0,Zt(N,j.al.value),d.render(p,u),!g&&(ze||m-_>4e3)&&(g=!0,d.domElement.classList.add("on")),ph("pin",0,0,0,0,-44),$("pin").style.visibility=!VIEW.pin||wa.z>1?"hidden":"",Rn||ph("north",0,h(0,-.99)*C,-1.05),gn=!1}await Ni(),Ws(),wt.visible=qt.visible=!0;let Ca=()=>{x=!0};try{let m=[p,nt,Ft,wt.userData.cs,qt.userData.cs];Q.then(async()=>{let T=[];for(let R of m)for(let N of R===p?[...p.children]:[R])T.push(d.compileAsync(N,u,R===p?p:null)),await Ni();await Promise.all(T),d.initTexture(U),await Ni()}).then(Ca,Ca),setTimeout(Ca,6e3)}catch{Ca()}requestAnimationFrame(Aa)};})();
