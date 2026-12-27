/* Includes three.js, (c) 2010-2023 three.js authors, MIT licence: threejs.org/license. Star data: d3-celestial, (c) 2015 Olaf Frohn, BSD-3-Clause */
(()=>{var Hu=0,Sl=1,Gu=2;var jh=1,Wu=2,ui=3,Di=0,un=1,We=2;var Pi=0,qs=1,Js=2,wl=3,Tl=4,rr=5,ts=100,Xu=101,qu=102,El=103,Al=104,Yu=200,ar=201,Zu=202,Ju=203,ac=204,Ui=205,Ku=206,Qu=207,$u=208,ju=209,td=210,ed=211,nd=212,id=213,sd=214,rd=0,ad=1,od=2,Ra=3,cd=4,ld=5,hd=6,ud=7,tu=0,dd=1,fd=2,Ii=0,pd=1,md=2,gd=3,xd=4,vd=5,_d=6;var eu=300,Ks=301,Qs=302,oc=303,cc=304,$a=306,Rr=1e3,Hn=1001,lc=1002,an=1003,Rl=1004;var Ao=1005;var nn=1006,yd=1007;var Cr=1008;var Li=1009,Md=1010,bd=1011,Xc=1012,nu=1013,Ri=1014,Ci=1015,mi=1016,iu=1017,su=1018,is=1020,Sd=1021,Gn=1023,wd=1024,Td=1025,ss=1026,$s=1027,Or=1028,ru=1029,Ed=1030,au=1031,ou=1033,Ro=33776,Co=33777,Po=33778,Io=33779,Cl=35840,Pl=35841,Il=35842,Ll=35843,cu=36196,Nl=37492,Dl=37496,Ul=37808,Fl=37809,Ol=37810,zl=37811,Bl=37812,kl=37813,Vl=37814,Hl=37815,Gl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,Zl=37821,Lo=36492,Jl=36494,Kl=36495,Ad=36283,Ql=36284,$l=36285,jl=36286;var Ca=2300,Pa=2301,No=2302,th=2400,eh=2401,nh=2402;var lu=3e3,rs=3001,Rd=3200,Cd=3201,Pd=0,Id=1,Dn="",on="srgb",Wn="srgb-linear",qc="display-p3",ja="display-p3-linear",Ia="linear",Oe="srgb",La="rec709",Na="p3";var ws=7680;var ih=519,Ld=512,Nd=513,Dd=514,hu=515,Ud=516,Fd=517,Od=518,zd=519,hc=35044;var sh="300 es",uc=1035,pi=2e3,Da=2001,Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Do=Math.PI/180,dc=180/Math.PI;function Ni(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function vn(i,t,e){return Math.max(t,Math.min(e,i))}function Bd(i,t){return(i%t+t)%t}function Uo(i,t,e){return(1-e)*i+e*t}function rh(i){return(i&i-1)===0&&i!==0}function fc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function di(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ie=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(vn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pe=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],m=n[5],x=n[8],y=s[0],p=s[3],u=s[6],w=s[1],v=s[4],E=s[7],F=s[2],I=s[5],R=s[8];return r[0]=o*y+a*w+c*F,r[3]=o*p+a*v+c*I,r[6]=o*u+a*E+c*R,r[1]=l*y+h*w+d*F,r[4]=l*p+h*v+d*I,r[7]=l*u+h*E+d*R,r[2]=f*y+m*w+x*F,r[5]=f*p+m*v+x*I,r[8]=f*u+m*E+x*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,f=a*c-h*r,m=l*r-o*c,x=e*d+n*f+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=d*y,t[1]=(s*l-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=f*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=m*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fo.makeScale(t,e)),this}rotate(t){return this.premultiply(Fo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fo=new pe;function uu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kd(){let i=Ua("canvas");return i.style.display="block",i}var ah={};function Er(i){i in ah||(ah[i]=!0,console.warn(i))}var oh=new pe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ch=new pe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),jr={[Wn]:{transfer:Ia,primaries:La,toReference:i=>i,fromReference:i=>i},[on]:{transfer:Oe,primaries:La,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ja]:{transfer:Ia,primaries:Na,toReference:i=>i.applyMatrix3(ch),fromReference:i=>i.applyMatrix3(oh)},[qc]:{transfer:Oe,primaries:Na,toReference:i=>i.convertSRGBToLinear().applyMatrix3(ch),fromReference:i=>i.applyMatrix3(oh).convertLinearToSRGB()}},Vd=new Set([Wn,ja]),Le={enabled:!0,_workingColorSpace:Wn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Vd.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=jr[t].toReference,s=jr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return jr[i].primaries},getTransfer:function(i){return i===Dn?Ia:jr[i].transfer}};function Ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ts,Fa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ts===void 0&&(Ts=Ua("canvas")),Ts.width=t.width,Ts.height=t.height;let n=Ts.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ua("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ys(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ys(e[n]/255)*255):e[n]=Ys(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hd=0,Oa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Ni(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zo(s[o].image)):r.push(zo(s[o]))}else r=zo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function zo(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gd=0,Pn=class i extends Fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=nn,o=Cr,a=Gn,c=Li,l=i.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Ni(),this.name="",this.source=new Oa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Er("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===rs?on:Dn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rr:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case lc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rr:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case lc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Er("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===on?rs:lu}set encoding(t){Er("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===rs?on:Dn}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=eu;Pn.DEFAULT_ANISOTROPY=1;var Ze=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],m=c[5],x=c[9],y=c[2],p=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(x+p)<.1&&Math.abs(l+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,E=(m+1)/2,F=(u+1)/2,I=(h+f)/4,R=(d+y)/4,Y=(x+p)/4;return v>E&&v>F?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=I/n,r=R/n):E>F?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=I/s,r=Y/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=R/r,s=Y/r),this.set(n,s,r,e),this}let w=Math.sqrt((p-x)*(p-x)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(p-x)/w,this.y=(d-y)/w,this.z=(f-h)/w,this.w=Math.acos((l+m+u-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pc=class extends Fi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Er("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===rs?on:Dn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Pn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Oa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends pc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},za=class extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pr=class extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],m=r[o+1],x=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=x,t[e+3]=y;return}if(d!==y||c!==f||l!==m||h!==x){let p=1-a,u=c*f+l*m+h*x+d*y,w=u>=0?1:-1,v=1-u*u;if(v>Number.EPSILON){let F=Math.sqrt(v),I=Math.atan2(F,u*w);p=Math.sin(p*I)/F,a=Math.sin(a*I)/F}let E=a*w;if(c=c*p+f*E,l=l*p+m*E,h=h*p+x*E,d=d*p+y*E,p===1-a){let F=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=F,l*=F,h*=F,d*=F}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],f=r[o+1],m=r[o+2],x=r[o+3];return t[e]=a*x+h*d+c*m-l*f,t[e+1]=c*x+h*f+l*d-a*m,t[e+2]=l*x+h*m+a*f-c*d,t[e+3]=h*x-a*d-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),f=c(n/2),m=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=f*h*d+l*m*x,this._y=l*m*d-f*h*x,this._z=l*h*x+f*m*d,this._w=l*h*d-f*m*x;break;case"YXZ":this._x=f*h*d+l*m*x,this._y=l*m*d-f*h*x,this._z=l*h*x-f*m*d,this._w=l*h*d+f*m*x;break;case"ZXY":this._x=f*h*d-l*m*x,this._y=l*m*d+f*h*x,this._z=l*h*x+f*m*d,this._w=l*h*d-f*m*x;break;case"ZYX":this._x=f*h*d-l*m*x,this._y=l*m*d+f*h*x,this._z=l*h*x-f*m*d,this._w=l*h*d+f*m*x;break;case"YZX":this._x=f*h*d+l*m*x,this._y=l*m*d+f*h*x,this._z=l*h*x-f*m*d,this._w=l*h*d-f*m*x;break;case"XZY":this._x=f*h*d-l*m*x,this._y=l*m*d-f*h*x,this._z=l*h*x+f*m*d,this._w=l*h*d+f*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(vn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bo.copy(this).projectOnVector(t),this.sub(Bo)}reflect(t){return this.sub(Bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(vn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bo=new z,lh=new Oi,as=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ta.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(t.matrixWorld),this.union(ta)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),ea.subVectors(this.max,_r),Es.subVectors(t.a,_r),As.subVectors(t.b,_r),Rs.subVectors(t.c,_r),Si.subVectors(As,Es),wi.subVectors(Rs,As),Ji.subVectors(Es,Rs);let e=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-Ji.z,Ji.y,Si.z,0,-Si.x,wi.z,0,-wi.x,Ji.z,0,-Ji.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-Ji.y,Ji.x,0];return!ko(e,Es,As,Rs,ea)||(e=[1,0,0,0,1,0,0,0,1],!ko(e,Es,As,Rs,ea))?!1:(na.crossVectors(Si,wi),e=[na.x,na.y,na.z],ko(e,Es,As,Rs,ea))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ai=[new z,new z,new z,new z,new z,new z,new z,new z],zn=new z,ta=new as,Es=new z,As=new z,Rs=new z,Si=new z,wi=new z,Ji=new z,_r=new z,ea=new z,na=new z,Ki=new z;function ko(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ki.fromArray(i,r);let a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),c=t.dot(Ki),l=e.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Wd=new as,yr=new z,Vo=new z,os=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(Vo)),this.expandByPoint(yr.copy(t.center).sub(Vo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},oi=new z,Ho=new z,ia=new z,Ti=new z,Go=new z,sa=new z,Wo=new z,js=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ho.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(Ho);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ia),a=Ti.dot(this.direction),c=-Ti.dot(ia),l=Ti.lengthSq(),h=Math.abs(1-o*o),d,f,m,x;if(h>0)if(d=o*c-a,f=o*a-c,x=r*h,d>=0)if(f>=-x)if(f<=x){let y=1/h;d*=y,f*=y,m=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*c)+l;else f<=-x?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l):f<=x?(d=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ho).addScaledVector(ia,f),m}intersectSphere(t,e){oi.subVectors(t.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,s,r){Go.subVectors(e,t),sa.subVectors(n,t),Wo.crossVectors(Go,sa);let o=this.direction.dot(Wo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,t);let c=a*this.direction.dot(sa.crossVectors(Ti,sa));if(c<0)return null;let l=a*this.direction.dot(Go.cross(Ti));if(l<0||c+l>o)return null;let h=-a*Ti.dot(Wo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class i{constructor(t,e,n,s,r,o,a,c,l,h,d,f,m,x,y,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,f,m,x,y,p)}set(t,e,n,s,r,o,a,c,l,h,d,f,m,x,y,p){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=m,u[7]=x,u[11]=y,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),o=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,m=o*d,x=a*h,y=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=m+x*l,e[5]=f-y*l,e[9]=-a*c,e[2]=y-f*l,e[6]=x+m*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,m=c*d,x=l*h,y=l*d;e[0]=f+y*a,e[4]=x*a-m,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=m*a-x,e[6]=y+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,m=c*d,x=l*h,y=l*d;e[0]=f-y*a,e[4]=-o*d,e[8]=x+m*a,e[1]=m+x*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,m=o*d,x=a*h,y=a*d;e[0]=c*h,e[4]=x*l-m,e[8]=f*l+y,e[1]=c*d,e[5]=y*l+f,e[9]=m*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,m=o*l,x=a*c,y=a*l;e[0]=c*h,e[4]=y-f*d,e[8]=x*d+m,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*d+x,e[10]=f-y*d}else if(t.order==="XZY"){let f=o*c,m=o*l,x=a*c,y=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+y,e[5]=o*h,e[9]=m*d-x,e[2]=x*d-m,e[6]=a*h,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xd,t,qd)}lookAt(t,e,n){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ei.crossVectors(n,Rn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ei.crossVectors(n,Rn)),Ei.normalize(),ra.crossVectors(Rn,Ei),s[0]=Ei.x,s[4]=ra.x,s[8]=Rn.x,s[1]=Ei.y,s[5]=ra.y,s[9]=Rn.y,s[2]=Ei.z,s[6]=ra.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],m=n[13],x=n[2],y=n[6],p=n[10],u=n[14],w=n[3],v=n[7],E=n[11],F=n[15],I=s[0],R=s[4],Y=s[8],M=s[12],b=s[1],A=s[5],j=s[9],st=s[13],U=s[2],W=s[6],Q=s[10],rt=s[14],it=s[3],et=s[7],ut=s[11],gt=s[15];return r[0]=o*I+a*b+c*U+l*it,r[4]=o*R+a*A+c*W+l*et,r[8]=o*Y+a*j+c*Q+l*ut,r[12]=o*M+a*st+c*rt+l*gt,r[1]=h*I+d*b+f*U+m*it,r[5]=h*R+d*A+f*W+m*et,r[9]=h*Y+d*j+f*Q+m*ut,r[13]=h*M+d*st+f*rt+m*gt,r[2]=x*I+y*b+p*U+u*it,r[6]=x*R+y*A+p*W+u*et,r[10]=x*Y+y*j+p*Q+u*ut,r[14]=x*M+y*st+p*rt+u*gt,r[3]=w*I+v*b+E*U+F*it,r[7]=w*R+v*A+E*W+F*et,r[11]=w*Y+v*j+E*Q+F*ut,r[15]=w*M+v*st+E*rt+F*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],m=t[14],x=t[3],y=t[7],p=t[11],u=t[15];return x*(+r*c*d-s*l*d-r*a*f+n*l*f+s*a*m-n*c*m)+y*(+e*c*m-e*l*f+r*o*f-s*o*m+s*l*h-r*c*h)+p*(+e*l*d-e*a*m-r*o*d+n*o*m+r*a*h-n*l*h)+u*(-s*a*h-e*c*d+e*a*f+s*o*d-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],m=t[11],x=t[12],y=t[13],p=t[14],u=t[15],w=d*p*l-y*f*l+y*c*m-a*p*m-d*c*u+a*f*u,v=x*f*l-h*p*l-x*c*m+o*p*m+h*c*u-o*f*u,E=h*y*l-x*d*l+x*a*m-o*y*m-h*a*u+o*d*u,F=x*d*c-h*y*c-x*a*f+o*y*f+h*a*p-o*d*p,I=e*w+n*v+s*E+r*F;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/I;return t[0]=w*R,t[1]=(y*f*r-d*p*r-y*s*m+n*p*m+d*s*u-n*f*u)*R,t[2]=(a*p*r-y*c*r+y*s*l-n*p*l-a*s*u+n*c*u)*R,t[3]=(d*c*r-a*f*r-d*s*l+n*f*l+a*s*m-n*c*m)*R,t[4]=v*R,t[5]=(h*p*r-x*f*r+x*s*m-e*p*m-h*s*u+e*f*u)*R,t[6]=(x*c*r-o*p*r-x*s*l+e*p*l+o*s*u-e*c*u)*R,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*m+e*c*m)*R,t[8]=E*R,t[9]=(x*d*r-h*y*r-x*n*m+e*y*m+h*n*u-e*d*u)*R,t[10]=(o*y*r-x*a*r+x*n*l-e*y*l-o*n*u+e*a*u)*R,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*m-e*a*m)*R,t[12]=F*R,t[13]=(h*y*s-x*d*s+x*n*f-e*y*f-h*n*p+e*d*p)*R,t[14]=(x*a*s-o*y*s-x*n*c+e*y*c+o*n*p-e*a*p)*R,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*f+e*a*f)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,f=r*l,m=r*h,x=r*d,y=o*h,p=o*d,u=a*d,w=c*l,v=c*h,E=c*d,F=n.x,I=n.y,R=n.z;return s[0]=(1-(y+u))*F,s[1]=(m+E)*F,s[2]=(x-v)*F,s[3]=0,s[4]=(m-E)*I,s[5]=(1-(f+u))*I,s[6]=(p+w)*I,s[7]=0,s[8]=(x+v)*R,s[9]=(p-w)*R,s[10]=(1-(f+y))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Cs.set(s[0],s[1],s[2]).length(),o=Cs.set(s[4],s[5],s[6]).length(),a=Cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Bn.copy(this);let l=1/r,h=1/o,d=1/a;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,e.setFromRotationMatrix(Bn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=pi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(a===pi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Da)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=pi){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(o-r),f=(e+t)*l,m=(n+s)*h,x,y;if(a===pi)x=(o+r)*d,y=-2*d;else if(a===Da)x=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=y,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Cs=new z,Bn=new Je,Xd=new z(0,0,0),qd=new z(1,1,1),Ei=new z,ra=new z,Rn=new z,hh=new Je,uh=new Oi,Ba=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(vn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-vn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(vn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-vn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uh.setFromEuler(this),this.setFromQuaternion(uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ba.DEFAULT_ORDER="XYZ";var Ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yd=0,dh=new z,Ps=new Oi,ci=new Je,aa=new z,Mr=new z,Zd=new z,Jd=new Oi,fh=new z(1,0,0),ph=new z(0,1,0),mh=new z(0,0,1),Kd={type:"added"},Qd={type:"removed"},Sn=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Ba,n=new Oi,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new pe}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(fh,t)}rotateY(t){return this.rotateOnAxis(ph,t)}rotateZ(t){return this.rotateOnAxis(mh,t)}translateOnAxis(t,e){return dh.copy(t).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fh,t)}translateY(t){return this.translateOnAxis(ph,t)}translateZ(t){return this.translateOnAxis(mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?aa.copy(t):aa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Mr,aa,this.up):ci.lookAt(aa,Mr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(ci),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Kd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qd)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,Zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Jd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),m=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Sn.DEFAULT_UP=new z(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new z,li=new z,Xo=new z,hi=new z,Is=new z,Ls=new z,gh=new z,qo=new z,Yo=new z,Zo=new z,oa=!1,ns=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),li.subVectors(n,e),Xo.subVectors(t,e);let o=kn.dot(kn),a=kn.dot(li),c=kn.dot(Xo),l=li.dot(li),h=li.dot(Xo),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(l*c-a*h)*f,x=(o*h-a*c)*f;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getUV(t,e,n,s,r,o,a,c){return oa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),oa=!0),this.getInterpolation(t,e,n,s,r,o,a,c)}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(o,hi.y),c.addScaledVector(a,hi.z),c)}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),li.subVectors(t,e),kn.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),kn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return oa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),oa=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Is.subVectors(s,n),Ls.subVectors(r,n),qo.subVectors(t,n);let c=Is.dot(qo),l=Ls.dot(qo);if(c<=0&&l<=0)return e.copy(n);Yo.subVectors(t,s);let h=Is.dot(Yo),d=Ls.dot(Yo);if(h>=0&&d<=h)return e.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Is,o);Zo.subVectors(t,r);let m=Is.dot(Zo),x=Ls.dot(Zo);if(x>=0&&m<=x)return e.copy(r);let y=m*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(Ls,a);let p=h*x-m*d;if(p<=0&&d-h>=0&&m-x>=0)return gh.subVectors(r,s),a=(d-h)/(d-h+(m-x)),e.copy(s).addScaledVector(gh,a);let u=1/(p+y+f);return o=y*u,a=f*u,e.copy(n).addScaledVector(Is,o).addScaledVector(Ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},ca={h:0,s:0,l:0};function Jo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=n,Le.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Le.workingColorSpace){if(t=Bd(t,1),e=vn(e,0,1),n=vn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Jo(o,r,t+1/3),this.g=Jo(o,r,t),this.b=Jo(o,r,t-1/3)}return Le.toWorkingColorSpace(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=du[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}copyLinearToSRGB(t){return this.r=Oo(t.r),this.g=Oo(t.g),this.b=Oo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return Le.fromWorkingColorSpace(hn.copy(this),t),Math.round(vn(hn.r*255,0,255))*65536+Math.round(vn(hn.g*255,0,255))*256+Math.round(vn(hn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.fromWorkingColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Le.workingColorSpace){return Le.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=on){Le.fromWorkingColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(ca);let n=Uo(Ai.h,ca.h,e),s=Uo(Ai.s,ca.s,e),r=Uo(Ai.l,ca.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new xe;xe.NAMES=du;var $d=0,gi=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=qs,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=Ui,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ac&&(n.blendSrc=this.blendSrc),this.blendDst!==Ui&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ra&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ih&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$n=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fi=jd();function jd(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function tf(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=vn(i,-65504,65504),fi.floatView[0]=i;let t=fi.uint32View[0],e=t>>23&511;return fi.baseTable[e]+((t&8388607)>>fi.shiftTable[e])}function ef(i){let t=i>>10;return fi.uint32View[0]=fi.mantissaTable[fi.offsetTable[t]+(i&1023)]+fi.exponentTable[t],fi.floatView[0]}var fu={toHalfFloat:tf,fromHalfFloat:ef},Ye=new z,la=new ie,Ne=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)la.fromBufferAttribute(this,e),la.applyMatrix3(t),this.setXY(e,la.x,la.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=di(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=di(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=di(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hc&&(t.usage=this.usage),t}};var ka=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Va=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}};var nf=0,Nn=new Je,Ko=new Sn,Ns=new z,Cn=new as,br=new as,en=new z,Ie=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uu(t)?Va:ka)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return Ko.lookAt(t),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new be(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Cn.min,br.min),Cn.expandByPoint(en),en.addVectors(Cn.max,br.max),Cn.expandByPoint(en)):(Cn.expandByPoint(br.min),Cn.expandByPoint(br.max))}Cn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)en.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(en));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)en.fromBufferAttribute(a,l),c&&(Ns.fromBufferAttribute(t,l),en.add(Ns)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ne(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let b=0;b<a;b++)l[b]=new z,h[b]=new z;let d=new z,f=new z,m=new z,x=new ie,y=new ie,p=new ie,u=new z,w=new z;function v(b,A,j){d.fromArray(s,b*3),f.fromArray(s,A*3),m.fromArray(s,j*3),x.fromArray(o,b*2),y.fromArray(o,A*2),p.fromArray(o,j*2),f.sub(d),m.sub(d),y.sub(x),p.sub(x);let st=1/(y.x*p.y-p.x*y.y);isFinite(st)&&(u.copy(f).multiplyScalar(p.y).addScaledVector(m,-y.y).multiplyScalar(st),w.copy(m).multiplyScalar(y.x).addScaledVector(f,-p.x).multiplyScalar(st),l[b].add(u),l[A].add(u),l[j].add(u),h[b].add(w),h[A].add(w),h[j].add(w))}let E=this.groups;E.length===0&&(E=[{start:0,count:n.length}]);for(let b=0,A=E.length;b<A;++b){let j=E[b],st=j.start,U=j.count;for(let W=st,Q=st+U;W<Q;W+=3)v(n[W+0],n[W+1],n[W+2])}let F=new z,I=new z,R=new z,Y=new z;function M(b){R.fromArray(r,b*3),Y.copy(R);let A=l[b];F.copy(A),F.sub(R.multiplyScalar(R.dot(A))).normalize(),I.crossVectors(Y,A);let st=I.dot(h[b])<0?-1:1;c[b*4]=F.x,c[b*4+1]=F.y,c[b*4+2]=F.z,c[b*4+3]=st}for(let b=0,A=E.length;b<A;++b){let j=E[b],st=j.start,U=j.count;for(let W=st,Q=st+U;W<Q;W+=3)M(n[W+0]),M(n[W+1]),M(n[W+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,d=new z;if(t)for(let f=0,m=t.count;f<m;f+=3){let x=t.getX(f+0),y=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h),m=0,x=0;for(let y=0,p=c.length;y<p;y++){a.isInterleavedBufferAttribute?m=c[y]*a.data.stride+a.offset:m=c[y]*h;for(let u=0;u<h;u++)f[x++]=l[m++]}return new Ne(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let f=l[h],m=t(f,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let m=l[d];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xh=new Je,Qi=new js,ha=new os,vh=new z,Ds=new z,Us=new z,Fs=new z,Qo=new z,ua=new z,da=new ie,fa=new ie,pa=new ie,_h=new z,yh=new z,Mh=new z,ma=new z,ga=new z,Me=class extends Sn{constructor(t=new Ie,e=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ua.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Qo.fromBufferAttribute(d,t),o?ua.addScaledVector(Qo,h):ua.addScaledVector(Qo.sub(e),h))}e.add(ua)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),Qi.copy(t.ray).recast(t.near),!(ha.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(ha,vh)===null||Qi.origin.distanceToSquared(vh)>(t.far-t.near)**2))&&(xh.copy(r).invert(),Qi.copy(t.ray).applyMatrix4(xh),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=f.length;x<y;x++){let p=f[x],u=o[p.materialIndex],w=Math.max(p.start,m.start),v=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let E=w,F=v;E<F;E+=3){let I=a.getX(E),R=a.getX(E+1),Y=a.getX(E+2);s=xa(this,u,t,n,l,h,d,I,R,Y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let p=x,u=y;p<u;p+=3){let w=a.getX(p),v=a.getX(p+1),E=a.getX(p+2);s=xa(this,o,t,n,l,h,d,w,v,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,y=f.length;x<y;x++){let p=f[x],u=o[p.materialIndex],w=Math.max(p.start,m.start),v=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let E=w,F=v;E<F;E+=3){let I=E,R=E+1,Y=E+2;s=xa(this,u,t,n,l,h,d,I,R,Y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),y=Math.min(c.count,m.start+m.count);for(let p=x,u=y;p<u;p+=3){let w=p,v=p+1,E=p+2;s=xa(this,o,t,n,l,h,d,w,v,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function sf(i,t,e,n,s,r,o,a){let c;if(t.side===un?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Di,a),c===null)return null;ga.copy(a),ga.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ga);return l<e.near||l>e.far?null:{distance:l,point:ga.clone(),object:i}}function xa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ds),i.getVertexPosition(c,Us),i.getVertexPosition(l,Fs);let h=sf(i,t,e,n,Ds,Us,Fs,ma);if(h){s&&(da.fromBufferAttribute(s,a),fa.fromBufferAttribute(s,c),pa.fromBufferAttribute(s,l),h.uv=ns.getInterpolation(ma,Ds,Us,Fs,da,fa,pa,new ie)),r&&(da.fromBufferAttribute(r,a),fa.fromBufferAttribute(r,c),pa.fromBufferAttribute(r,l),h.uv1=ns.getInterpolation(ma,Ds,Us,Fs,da,fa,pa,new ie),h.uv2=h.uv1),o&&(_h.fromBufferAttribute(o,a),yh.fromBufferAttribute(o,c),Mh.fromBufferAttribute(o,l),h.normal=ns.getInterpolation(ma,Ds,Us,Fs,_h,yh,Mh,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new z,materialIndex:0};ns.getNormal(Ds,Us,Fs,d.normal),h.face=d}return h}var xi=class i extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],f=0,m=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(d,2));function x(y,p,u,w,v,E,F,I,R,Y,M){let b=E/R,A=F/Y,j=E/2,st=F/2,U=I/2,W=R+1,Q=Y+1,rt=0,it=0,et=new z;for(let ut=0;ut<Q;ut++){let gt=ut*A-st;for(let At=0;At<W;At++){let Z=At*b-j;et[y]=Z*w,et[p]=gt*v,et[u]=U,l.push(et.x,et.y,et.z),et[y]=0,et[p]=0,et[u]=I>0?1:-1,h.push(et.x,et.y,et.z),d.push(At/R),d.push(1-ut/Y),rt+=1}}for(let ut=0;ut<Y;ut++)for(let gt=0;gt<R;gt++){let At=f+gt+W*ut,Z=f+gt+W*(ut+1),at=f+(gt+1)+W*(ut+1),wt=f+(gt+1)+W*ut;c.push(At,Z,wt),c.push(Z,at,wt),it+=6}a.addGroup(m,it,M),m+=it,f+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function tr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=tr(i[e]);for(let s in n)t[s]=n[s]}return t}function rf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function pu(i){return i.getRenderTarget()===null?i.outputColorSpace:Le.workingColorSpace}var af={clone:tr,merge:xn},of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Te=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=of,this.fragmentShader=cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=rf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ha=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_n=class extends Ha{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=dc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return dc*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Do*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Os=-90,zs=1,mc=class extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(Os,zs,t,e);s.layers=this.layers,this.add(s);let r=new _n(Os,zs,t,e);r.layers=this.layers,this.add(r);let o=new _n(Os,zs,t,e);o.layers=this.layers,this.add(o);let a=new _n(Os,zs,t,e);a.layers=this.layers,this.add(a);let c=new _n(Os,zs,t,e);c.layers=this.layers,this.add(c);let l=new _n(Os,zs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Da)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ga=class extends Pn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ks,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gc=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Er("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===rs?on:Dn),this.texture=new Ga(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:nn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xi(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Pi});r.uniforms.tEquirect.value=e;let o=new Me(s,r),a=e.minFilter;return e.minFilter===Cr&&(e.minFilter=nn),new mc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},$o=new z,lf=new z,hf=new pe,Vn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$o.subVectors(n,e).cross(lf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta($o),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hf.getNormalMatrix(t),s=this.coplanarPoint($o).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$i=new os,va=new z,Wa=class{constructor(t=new Vn,e=new Vn,n=new Vn,s=new Vn,r=new Vn,o=new Vn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],m=s[8],x=s[9],y=s[10],p=s[11],u=s[12],w=s[13],v=s[14],E=s[15];if(n[0].setComponents(c-r,f-l,p-m,E-u).normalize(),n[1].setComponents(c+r,f+l,p+m,E+u).normalize(),n[2].setComponents(c+o,f+h,p+x,E+w).normalize(),n[3].setComponents(c-o,f-h,p-x,E-w).normalize(),n[4].setComponents(c-a,f-d,p-y,E-v).normalize(),e===pi)n[5].setComponents(c+a,f+d,p+y,E+v).normalize();else if(e===Da)n[5].setComponents(a,d,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){return $i.center.set(0,0,0),$i.radius=.7071067811865476,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(va.x=s.normal.x>0?t.max.x:t.min.x,va.y=s.normal.y>0?t.max.y:t.min.y,va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function mu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function uf(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let d=l.array,f=l.usage,m=d.byteLength,x=i.createBuffer();i.bindBuffer(h,x),i.bufferData(h,d,f),l.onUploadCallback();let y;if(d instanceof Float32Array)y=i.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)y=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)y=i.SHORT;else if(d instanceof Uint32Array)y=i.UNSIGNED_INT;else if(d instanceof Int32Array)y=i.INT;else if(d instanceof Int8Array)y=i.BYTE;else if(d instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:y,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,h,d){let f=h.array,m=h._updateRange,x=h.updateRanges;if(i.bindBuffer(d,l),m.count===-1&&x.length===0&&i.bufferSubData(d,0,f),x.length!==0){for(let y=0,p=x.length;y<p;y++){let u=x[y];e?i.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f,u.start,u.count):i.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f.subarray(u.start,u.start+u.count))}h.clearUpdateRanges()}m.count!==-1&&(e?i.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):i.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=n.get(l);if(d===void 0)n.set(l,s(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,l,h),d.version=l.version}}return{get:o,remove:a,update:c}}var cs=class i extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,f=e/c,m=[],x=[],y=[],p=[];for(let u=0;u<h;u++){let w=u*f-o;for(let v=0;v<l;v++){let E=v*d-r;x.push(E,-w,0),y.push(0,0,1),p.push(v/a),p.push(1-u/c)}}for(let u=0;u<c;u++)for(let w=0;w<a;w++){let v=w+l*u,E=w+l*(u+1),F=w+1+l*(u+1),I=w+1+l*u;m.push(v,E,I),m.push(E,F,I)}this.setIndex(m),this.setAttribute("position",new be(x,3)),this.setAttribute("normal",new be(y,3)),this.setAttribute("uv",new be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ff=`#ifdef USE_ALPHAHASH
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
#endif`,pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vf=`#ifdef USE_AOMAP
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
#endif`,_f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yf=`#ifdef USE_BATCHING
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
#endif`,Mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ef=`#ifdef USE_BUMPMAP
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Uf=`#define PI 3.141592653589793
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
} // validated`,Ff=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Of=`vec3 transformedNormal = objectNormal;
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
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gf=`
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
}`,Wf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$f=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jf=`#ifdef USE_GRADIENTMAP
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
}`,tp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sp=`uniform bool receiveShadow;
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
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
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
#endif`,up=`struct PhysicalMaterial {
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
}`,dp=`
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,vp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,_p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bp=`#if defined( USE_POINTS_UV )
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
#endif`,Sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ep=`#ifdef USE_MORPHNORMALS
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
#endif`,Ap=`#ifdef USE_MORPHTARGETS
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
#endif`,Rp=`#ifdef USE_MORPHTARGETS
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
#endif`,Cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dp=`#ifdef USE_NORMALMAP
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
#endif`,Up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kp=`float getShadowMask() {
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
}`,Qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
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
}`,vm=`#if DEPTH_PACKING == 3200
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
}`,_m=`#define DISTANCE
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
}`,ym=`#define DISTANCE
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,Em=`uniform vec3 diffuse;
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
}`,Am=`#define LAMBERT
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
}`,Rm=`#define LAMBERT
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
}`,Cm=`#define MATCAP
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
}`,Pm=`#define MATCAP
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
}`,Im=`#define NORMAL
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
}`,Lm=`#define NORMAL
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
}`,Nm=`#define PHONG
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
}`,Dm=`#define PHONG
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
}`,Um=`#define STANDARD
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
}`,Fm=`#define STANDARD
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
}`,Om=`#define TOON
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
}`,zm=`#define TOON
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
}`,Bm=`uniform float size;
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
}`,km=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Hm=`uniform vec3 color;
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
}`,Gm=`uniform float rotation;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:df,alphahash_pars_fragment:ff,alphamap_fragment:pf,alphamap_pars_fragment:mf,alphatest_fragment:gf,alphatest_pars_fragment:xf,aomap_fragment:vf,aomap_pars_fragment:_f,batching_pars_vertex:yf,batching_vertex:Mf,begin_vertex:bf,beginnormal_vertex:Sf,bsdfs:wf,iridescence_fragment:Tf,bumpmap_pars_fragment:Ef,clipping_planes_fragment:Af,clipping_planes_pars_fragment:Rf,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Pf,color_fragment:If,color_pars_fragment:Lf,color_pars_vertex:Nf,color_vertex:Df,common:Uf,cube_uv_reflection_fragment:Ff,defaultnormal_vertex:Of,displacementmap_pars_vertex:zf,displacementmap_vertex:Bf,emissivemap_fragment:kf,emissivemap_pars_fragment:Vf,colorspace_fragment:Hf,colorspace_pars_fragment:Gf,envmap_fragment:Wf,envmap_common_pars_fragment:Xf,envmap_pars_fragment:qf,envmap_pars_vertex:Yf,envmap_physical_pars_fragment:rp,envmap_vertex:Zf,fog_vertex:Jf,fog_pars_vertex:Kf,fog_fragment:Qf,fog_pars_fragment:$f,gradientmap_pars_fragment:jf,lightmap_fragment:tp,lightmap_pars_fragment:ep,lights_lambert_fragment:np,lights_lambert_pars_fragment:ip,lights_pars_begin:sp,lights_toon_fragment:ap,lights_toon_pars_fragment:op,lights_phong_fragment:cp,lights_phong_pars_fragment:lp,lights_physical_fragment:hp,lights_physical_pars_fragment:up,lights_fragment_begin:dp,lights_fragment_maps:fp,lights_fragment_end:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:xp,logdepthbuf_vertex:vp,map_fragment:_p,map_pars_fragment:yp,map_particle_fragment:Mp,map_particle_pars_fragment:bp,metalnessmap_fragment:Sp,metalnessmap_pars_fragment:wp,morphcolor_vertex:Tp,morphnormal_vertex:Ep,morphtarget_pars_vertex:Ap,morphtarget_vertex:Rp,normal_fragment_begin:Cp,normal_fragment_maps:Pp,normal_pars_fragment:Ip,normal_pars_vertex:Lp,normal_vertex:Np,normalmap_pars_fragment:Dp,clearcoat_normal_fragment_begin:Up,clearcoat_normal_fragment_maps:Fp,clearcoat_pars_fragment:Op,iridescence_pars_fragment:zp,opaque_fragment:Bp,packing:kp,premultiplied_alpha_fragment:Vp,project_vertex:Hp,dithering_fragment:Gp,dithering_pars_fragment:Wp,roughnessmap_fragment:Xp,roughnessmap_pars_fragment:qp,shadowmap_pars_fragment:Yp,shadowmap_pars_vertex:Zp,shadowmap_vertex:Jp,shadowmask_pars_fragment:Kp,skinbase_vertex:Qp,skinning_pars_vertex:$p,skinning_vertex:jp,skinnormal_vertex:tm,specularmap_fragment:em,specularmap_pars_fragment:nm,tonemapping_fragment:im,tonemapping_pars_fragment:sm,transmission_fragment:rm,transmission_pars_fragment:am,uv_pars_fragment:om,uv_pars_vertex:cm,uv_vertex:lm,worldpos_vertex:hm,background_vert:um,background_frag:dm,backgroundCube_vert:fm,backgroundCube_frag:pm,cube_vert:mm,cube_frag:gm,depth_vert:xm,depth_frag:vm,distanceRGBA_vert:_m,distanceRGBA_frag:ym,equirect_vert:Mm,equirect_frag:bm,linedashed_vert:Sm,linedashed_frag:wm,meshbasic_vert:Tm,meshbasic_frag:Em,meshlambert_vert:Am,meshlambert_frag:Rm,meshmatcap_vert:Cm,meshmatcap_frag:Pm,meshnormal_vert:Im,meshnormal_frag:Lm,meshphong_vert:Nm,meshphong_frag:Dm,meshphysical_vert:Um,meshphysical_frag:Fm,meshtoon_vert:Om,meshtoon_frag:zm,points_vert:Bm,points_frag:km,shadow_vert:Vm,shadow_frag:Hm,sprite_vert:Gm,sprite_frag:Wm},_t={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Qn={basic:{uniforms:xn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:xn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new xe(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:xn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:xn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:xn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new xe(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:xn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:xn([_t.points,_t.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:xn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:xn([_t.common,_t.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:xn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:xn([_t.sprite,_t.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:xn([_t.common,_t.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:xn([_t.lights,_t.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Qn.physical={uniforms:xn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var _a={r:0,b:0,g:0};function Xm(i,t,e,n,s,r,o){let a=new xe(0),c=r===!0?0:1,l,h,d=null,f=0,m=null;function x(p,u){let w=!1,v=u.isScene===!0?u.background:null;v&&v.isTexture&&(v=(u.backgroundBlurriness>0?e:t).get(v)),v===null?y(a,c):v&&v.isColor&&(y(v,1),w=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===$a)?(h===void 0&&(h=new Me(new xi(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:tr(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(F,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=Le.getTransfer(v.colorSpace)!==Oe,(d!==v||f!==v.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=v,f=v.version,m=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Me(new cs(2,2),new Te({name:"BackgroundMaterial",uniforms:tr(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,l.material.toneMapped=Le.getTransfer(v.colorSpace)!==Oe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||f!==v.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,d=v,f=v.version,m=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function y(p,u){p.getRGB(_a,pu(i)),n.buffers.color.setClear(_a.r,_a.g,_a.b,u,o)}return{getClearColor:function(){return a},setClearColor:function(p,u=1){a.set(p),c=u,y(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,y(a,c)},render:x}}function qm(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=p(null),l=c,h=!1;function d(U,W,Q,rt,it){let et=!1;if(o){let ut=y(rt,Q,W);l!==ut&&(l=ut,m(l.object)),et=u(U,rt,Q,it),et&&w(U,rt,Q,it)}else{let ut=W.wireframe===!0;(l.geometry!==rt.id||l.program!==Q.id||l.wireframe!==ut)&&(l.geometry=rt.id,l.program=Q.id,l.wireframe=ut,et=!0)}it!==null&&e.update(it,i.ELEMENT_ARRAY_BUFFER),(et||h)&&(h=!1,Y(U,W,Q,rt),it!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(it).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function x(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function y(U,W,Q){let rt=Q.wireframe===!0,it=a[U.id];it===void 0&&(it={},a[U.id]=it);let et=it[W.id];et===void 0&&(et={},it[W.id]=et);let ut=et[rt];return ut===void 0&&(ut=p(f()),et[rt]=ut),ut}function p(U){let W=[],Q=[],rt=[];for(let it=0;it<s;it++)W[it]=0,Q[it]=0,rt[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:Q,attributeDivisors:rt,object:U,attributes:{},index:null}}function u(U,W,Q,rt){let it=l.attributes,et=W.attributes,ut=0,gt=Q.getAttributes();for(let At in gt)if(gt[At].location>=0){let at=it[At],wt=et[At];if(wt===void 0&&(At==="instanceMatrix"&&U.instanceMatrix&&(wt=U.instanceMatrix),At==="instanceColor"&&U.instanceColor&&(wt=U.instanceColor)),at===void 0||at.attribute!==wt||wt&&at.data!==wt.data)return!0;ut++}return l.attributesNum!==ut||l.index!==rt}function w(U,W,Q,rt){let it={},et=W.attributes,ut=0,gt=Q.getAttributes();for(let At in gt)if(gt[At].location>=0){let at=et[At];at===void 0&&(At==="instanceMatrix"&&U.instanceMatrix&&(at=U.instanceMatrix),At==="instanceColor"&&U.instanceColor&&(at=U.instanceColor));let wt={};wt.attribute=at,at&&at.data&&(wt.data=at.data),it[At]=wt,ut++}l.attributes=it,l.attributesNum=ut,l.index=rt}function v(){let U=l.newAttributes;for(let W=0,Q=U.length;W<Q;W++)U[W]=0}function E(U){F(U,0)}function F(U,W){let Q=l.newAttributes,rt=l.enabledAttributes,it=l.attributeDivisors;Q[U]=1,rt[U]===0&&(i.enableVertexAttribArray(U),rt[U]=1),it[U]!==W&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,W),it[U]=W)}function I(){let U=l.newAttributes,W=l.enabledAttributes;for(let Q=0,rt=W.length;Q<rt;Q++)W[Q]!==U[Q]&&(i.disableVertexAttribArray(Q),W[Q]=0)}function R(U,W,Q,rt,it,et,ut){ut===!0?i.vertexAttribIPointer(U,W,Q,it,et):i.vertexAttribPointer(U,W,Q,rt,it,et)}function Y(U,W,Q,rt){if(n.isWebGL2===!1&&(U.isInstancedMesh||rt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let it=rt.attributes,et=Q.getAttributes(),ut=W.defaultAttributeValues;for(let gt in et){let At=et[gt];if(At.location>=0){let Z=it[gt];if(Z===void 0&&(gt==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),gt==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor)),Z!==void 0){let at=Z.normalized,wt=Z.itemSize,Bt=e.get(Z);if(Bt===void 0)continue;let Nt=Bt.buffer,le=Bt.type,$t=Bt.bytesPerElement,Zt=n.isWebGL2===!0&&(le===i.INT||le===i.UNSIGNED_INT||Z.gpuType===nu);if(Z.isInterleavedBufferAttribute){let fe=Z.data,G=fe.stride,Ee=Z.offset;if(fe.isInstancedInterleavedBuffer){for(let qt=0;qt<At.locationSize;qt++)F(At.location+qt,fe.meshPerAttribute);U.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let qt=0;qt<At.locationSize;qt++)E(At.location+qt);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let qt=0;qt<At.locationSize;qt++)R(At.location+qt,wt/At.locationSize,le,at,G*$t,(Ee+wt/At.locationSize*qt)*$t,Zt)}else{if(Z.isInstancedBufferAttribute){for(let fe=0;fe<At.locationSize;fe++)F(At.location+fe,Z.meshPerAttribute);U.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let fe=0;fe<At.locationSize;fe++)E(At.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let fe=0;fe<At.locationSize;fe++)R(At.location+fe,wt/At.locationSize,le,at,wt*$t,wt/At.locationSize*fe*$t,Zt)}}else if(ut!==void 0){let at=ut[gt];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(At.location,at);break;case 3:i.vertexAttrib3fv(At.location,at);break;case 4:i.vertexAttrib4fv(At.location,at);break;default:i.vertexAttrib1fv(At.location,at)}}}}I()}function M(){j();for(let U in a){let W=a[U];for(let Q in W){let rt=W[Q];for(let it in rt)x(rt[it].object),delete rt[it];delete W[Q]}delete a[U]}}function b(U){if(a[U.id]===void 0)return;let W=a[U.id];for(let Q in W){let rt=W[Q];for(let it in rt)x(rt[it].object),delete rt[it];delete W[Q]}delete a[U.id]}function A(U){for(let W in a){let Q=a[W];if(Q[U.id]===void 0)continue;let rt=Q[U.id];for(let it in rt)x(rt[it].object),delete rt[it];delete Q[U.id]}}function j(){st(),h=!0,l!==c&&(l=c,m(l.object))}function st(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:j,resetDefaultState:st,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:E,disableUnusedAttributes:I}}function Ym(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,d){i.drawArrays(r,h,d),e.update(d,r,1)}function c(h,d,f){if(f===0)return;let m,x;if(s)m=i,x="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[x](r,h,d,f),e.update(d,r,f)}function l(h,d,f){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<f;x++)this.render(h[x],d[x]);else{m.multiDrawArraysWEBGL(r,h,0,d,0,f);let x=0;for(let y=0;y<f;y++)x+=d[y];e.update(x,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Zm(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),u=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,E=o||t.has("OES_texture_float"),F=v&&E,I=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:p,maxVaryings:u,maxFragmentUniforms:w,vertexTextures:v,floatFragmentTextures:E,floatVertexTextures:F,maxSamples:I}}function Jm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Vn,a=new pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,m){let x=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,u=i.get(d);if(!s||x===null||x.length===0||r&&!p)r?h(null):l();else{let w=r?0:n,v=w*4,E=u.clippingState||null;c.value=E,E=h(x,f,v,m);for(let F=0;F!==v;++F)E[F]=e[F];u.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,m,x){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=c.value,x!==!0||p===null){let u=m+y*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<u)&&(p=new Float32Array(u));for(let v=0,E=m;v!==y;++v,E+=4)o.copy(d[v]).applyMatrix4(w,a),o.normal.toArray(p,E),p[E+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}function Km(i){let t=new WeakMap;function e(o,a){return a===oc?o.mapping=Ks:a===cc&&(o.mapping=Qs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===oc||a===cc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new gc(c.height/2);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var xc=class extends Ha{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ws=4,bh=[.125,.215,.35,.446,.526,.582],es=20,jo=new xc,Sh=new xe,tc=null,ec=0,nc=0,ji=(1+Math.sqrt(5))/2,Bs=1/ji,wh=[new z(1,1,1),new z(-1,1,1),new z(1,1,-1),new z(-1,1,-1),new z(0,ji,Bs),new z(0,ji,-Bs),new z(Bs,0,ji),new z(-Bs,0,ji),new z(ji,Bs,0),new z(-ji,Bs,0)],Xa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(tc,ec,nc),t.scissorTest=!1,ya(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ks||t.mapping===Qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:mi,format:Gn,colorSpace:Wn,depthBuffer:!1},s=Th(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Th(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qm(r)),this._blurMaterial=$m(r,t,e)}return s}_compileMaterial(t){let e=new Me(this._lodPlanes[0],t);this._renderer.compile(e,jo)}_sceneToCubeUV(t,e,n,s){let a=new _n(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Sh),h.toneMapping=Ii,h.autoClear=!1;let m=new $n({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),x=new Me(new xi,m),y=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,y=!0):(m.color.copy(Sh),y=!0);for(let u=0;u<6;u++){let w=u%3;w===0?(a.up.set(0,c[u],0),a.lookAt(l[u],0,0)):w===1?(a.up.set(0,0,c[u]),a.lookAt(0,l[u],0)):(a.up.set(0,c[u],0),a.lookAt(0,0,l[u]));let v=this._cubeSize;ya(s,w*v,u>2?v:0,v,v),h.setRenderTarget(s),y&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ks||t.mapping===Qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ya(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,jo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=wh[(s-1)%wh.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Me(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*es-1),y=r/x,p=isFinite(r)?1+Math.floor(h*y):es;p>es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${es}`);let u=[],w=0;for(let R=0;R<es;++R){let Y=R/y,M=Math.exp(-Y*Y/2);u.push(M),R===0?w+=M:R<p&&(w+=2*M)}for(let R=0;R<u.length;R++)u[R]=u[R]/w;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=x,f.mipInt.value=v-n;let E=this._sizeLods[s],F=3*E*(s>v-Ws?s-v+Ws:0),I=4*(this._cubeSize-E);ya(e,F,I,3*E,2*E),c.setRenderTarget(e),c.render(d,jo)}};function Qm(i){let t=[],e=[],n=[],s=i,r=i-Ws+1+bh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ws?c=bh[o-i+Ws-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,x=6,y=3,p=2,u=1,w=new Float32Array(y*x*m),v=new Float32Array(p*x*m),E=new Float32Array(u*x*m);for(let I=0;I<m;I++){let R=I%3*2/3-1,Y=I>2?0:-1,M=[R,Y,0,R+2/3,Y,0,R+2/3,Y+1,0,R,Y,0,R+2/3,Y+1,0,R,Y+1,0];w.set(M,y*x*I),v.set(f,p*x*I);let b=[I,I,I,I,I,I];E.set(b,u*x*I)}let F=new Ie;F.setAttribute("position",new Ne(w,y)),F.setAttribute("uv",new Ne(v,p)),F.setAttribute("faceIndex",new Ne(E,u)),t.push(F),s>Ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Th(i,t,e){let n=new Xn(i,t,e);return n.texture.mapping=$a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ya(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function $m(i,t,e){let n=new Float32Array(es),s=new z(0,1,0);return new Te({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Eh(){return new Te({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Ah(){return new Te({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Yc(){return`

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
	`}function jm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===oc||c===cc,h=c===Ks||c===Qs;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=t.get(a);return e===null&&(e=new Xa(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),t.set(a,d),d.texture}else{if(t.has(a))return t.get(a).texture;{let d=a.image;if(l&&d&&d.height>0||h&&d&&s(d)){e===null&&(e=new Xa(i));let f=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function t0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function e0(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);for(let x in f.morphAttributes){let y=f.morphAttributes[x];for(let p=0,u=y.length;p<u;p++)t.remove(y[p])}f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let x in f)t.update(f[x],i.ARRAY_BUFFER);let m=d.morphAttributes;for(let x in m){let y=m[x];for(let p=0,u=y.length;p<u;p++)t.update(y[p],i.ARRAY_BUFFER)}}function l(d){let f=[],m=d.index,x=d.attributes.position,y=0;if(m!==null){let w=m.array;y=m.version;for(let v=0,E=w.length;v<E;v+=3){let F=w[v+0],I=w[v+1],R=w[v+2];f.push(F,I,I,R,R,F)}}else if(x!==void 0){let w=x.array;y=x.version;for(let v=0,E=w.length/3-1;v<E;v+=3){let F=v+0,I=v+1,R=v+2;f.push(F,I,I,R,R,F)}}else return;let p=new(uu(f)?Va:ka)(f,1);p.version=y;let u=r.get(d);u&&t.remove(u),r.set(d,p)}function h(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function n0(i,t,e,n){let s=n.isWebGL2,r;function o(m){r=m}let a,c;function l(m){a=m.type,c=m.bytesPerElement}function h(m,x){i.drawElements(r,x,a,m*c),e.update(x,r,1)}function d(m,x,y){if(y===0)return;let p,u;if(s)p=i,u="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[u](r,x,a,m*c,y),e.update(x,r,y)}function f(m,x,y){if(y===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<y;u++)this.render(m[u]/c,x[u]);else{p.multiDrawElementsWEBGL(r,x,0,a,m,0,y);let u=0;for(let w=0;w<y;w++)u+=x[w];e.update(u,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=d,this.renderMultiDraw=f}function i0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function s0(i,t){return i[0]-t[0]}function r0(i,t){return Math.abs(t[1])-Math.abs(i[1])}function a0(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Ze,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,d){let f=l.morphTargetInfluences;if(t.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=m!==void 0?m.length:0,y=r.get(h);if(y===void 0||y.count!==x){let U=function(){j.dispose(),r.delete(h),h.removeEventListener("dispose",U)};y!==void 0&&y.texture.dispose();let w=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,E=h.morphAttributes.color!==void 0,F=h.morphAttributes.position||[],I=h.morphAttributes.normal||[],R=h.morphAttributes.color||[],Y=0;w===!0&&(Y=1),v===!0&&(Y=2),E===!0&&(Y=3);let M=h.attributes.position.count*Y,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*b*4*x),j=new za(A,M,b,x);j.type=Ci,j.needsUpdate=!0;let st=Y*4;for(let W=0;W<x;W++){let Q=F[W],rt=I[W],it=R[W],et=M*b*4*W;for(let ut=0;ut<Q.count;ut++){let gt=ut*st;w===!0&&(o.fromBufferAttribute(Q,ut),A[et+gt+0]=o.x,A[et+gt+1]=o.y,A[et+gt+2]=o.z,A[et+gt+3]=0),v===!0&&(o.fromBufferAttribute(rt,ut),A[et+gt+4]=o.x,A[et+gt+5]=o.y,A[et+gt+6]=o.z,A[et+gt+7]=0),E===!0&&(o.fromBufferAttribute(it,ut),A[et+gt+8]=o.x,A[et+gt+9]=o.y,A[et+gt+10]=o.z,A[et+gt+11]=it.itemSize===4?o.w:1)}}y={count:x,texture:j,size:new ie(M,b)},r.set(h,y),h.addEventListener("dispose",U)}let p=0;for(let w=0;w<f.length;w++)p+=f[w];let u=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(i,"morphTargetBaseInfluence",u),d.getUniforms().setValue(i,"morphTargetInfluences",f),d.getUniforms().setValue(i,"morphTargetsTexture",y.texture,e),d.getUniforms().setValue(i,"morphTargetsTextureSize",y.size)}else{let m=f===void 0?0:f.length,x=n[h.id];if(x===void 0||x.length!==m){x=[];for(let v=0;v<m;v++)x[v]=[v,0];n[h.id]=x}for(let v=0;v<m;v++){let E=x[v];E[0]=v,E[1]=f[v]}x.sort(r0);for(let v=0;v<8;v++)v<m&&x[v][1]?(a[v][0]=x[v][0],a[v][1]=x[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(s0);let y=h.morphAttributes.position,p=h.morphAttributes.normal,u=0;for(let v=0;v<8;v++){let E=a[v],F=E[0],I=E[1];F!==Number.MAX_SAFE_INTEGER&&I?(y&&h.getAttribute("morphTarget"+v)!==y[F]&&h.setAttribute("morphTarget"+v,y[F]),p&&h.getAttribute("morphNormal"+v)!==p[F]&&h.setAttribute("morphNormal"+v,p[F]),s[v]=I,u+=I):(y&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),p&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let w=h.morphTargetsRelative?1:1-u;d.getUniforms().setValue(i,"morphTargetBaseInfluence",w),d.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function o0(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var qa=class extends Pn{constructor(t,e,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:ss,h!==ss&&h!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ss&&(n=Ri),n===void 0&&h===$s&&(n=is),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:an,this.minFilter=c!==void 0?c:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},gu=new Pn,xu=new qa(1,1);xu.compareFunction=hu;var vu=new za,_u=new Pr,yu=new Ga,Rh=[],Ch=[],Ph=new Float32Array(16),Ih=new Float32Array(9),Lh=new Float32Array(4);function or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Rh[s];if(r===void 0&&(r=new Float32Array(s),Rh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function to(i,t){let e=Ch[t];e===void 0&&(e=new Int32Array(t),Ch[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function c0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function l0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function h0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function u0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function d0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,n))return;Lh.set(n),i.uniformMatrix2fv(this.addr,!1,Lh),Qe(e,n)}}function f0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,n))return;Ih.set(n),i.uniformMatrix3fv(this.addr,!1,Ih),Qe(e,n)}}function p0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,n))return;Ph.set(n),i.uniformMatrix4fv(this.addr,!1,Ph),Qe(e,n)}}function m0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function g0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function x0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function v0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function _0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function M0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function b0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function S0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?xu:gu;e.setTexture2D(t||r,s)}function w0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_u,s)}function T0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||yu,s)}function E0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vu,s)}function A0(i){switch(i){case 5126:return c0;case 35664:return l0;case 35665:return h0;case 35666:return u0;case 35674:return d0;case 35675:return f0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return x0;case 35669:case 35673:return v0;case 5125:return _0;case 36294:return y0;case 36295:return M0;case 36296:return b0;case 35678:case 36198:case 36298:case 36306:case 35682:return S0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return E0}}function R0(i,t){i.uniform1fv(this.addr,t)}function C0(i,t){let e=or(t,this.size,2);i.uniform2fv(this.addr,e)}function P0(i,t){let e=or(t,this.size,3);i.uniform3fv(this.addr,e)}function I0(i,t){let e=or(t,this.size,4);i.uniform4fv(this.addr,e)}function L0(i,t){let e=or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function N0(i,t){let e=or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function D0(i,t){let e=or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function U0(i,t){i.uniform1iv(this.addr,t)}function F0(i,t){i.uniform2iv(this.addr,t)}function O0(i,t){i.uniform3iv(this.addr,t)}function z0(i,t){i.uniform4iv(this.addr,t)}function B0(i,t){i.uniform1uiv(this.addr,t)}function k0(i,t){i.uniform2uiv(this.addr,t)}function V0(i,t){i.uniform3uiv(this.addr,t)}function H0(i,t){i.uniform4uiv(this.addr,t)}function G0(i,t,e){let n=this.cache,s=t.length,r=to(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||gu,r[o])}function W0(i,t,e){let n=this.cache,s=t.length,r=to(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||_u,r[o])}function X0(i,t,e){let n=this.cache,s=t.length,r=to(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||yu,r[o])}function q0(i,t,e){let n=this.cache,s=t.length,r=to(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||vu,r[o])}function Y0(i){switch(i){case 5126:return R0;case 35664:return C0;case 35665:return P0;case 35666:return I0;case 35674:return L0;case 35675:return N0;case 35676:return D0;case 5124:case 35670:return U0;case 35667:case 35671:return F0;case 35668:case 35672:return O0;case 35669:case 35673:return z0;case 5125:return B0;case 36294:return k0;case 36295:return V0;case 36296:return H0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return X0;case 36289:case 36303:case 36311:case 36292:return q0}}var vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=A0(e.type)}},_c=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y0(e.type)}},yc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ic=/(\w+)(\])?(\[|\.)?/g;function Nh(i,t){i.seq.push(t),i.map[t.id]=t}function Z0(i,t,e){let n=i.name,s=n.length;for(ic.lastIndex=0;;){let r=ic.exec(n),o=ic.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Nh(e,l===void 0?new vc(a,i,t):new _c(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new yc(a),Nh(e,d)),e=d}}}var Zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Z0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Dh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var J0=37297,K0=0;function Q0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function $0(i){let t=Le.getPrimaries(Le.workingColorSpace),e=Le.getPrimaries(i),n;switch(t===e?n="":t===Na&&e===La?n="LinearDisplayP3ToLinearSRGB":t===La&&e===Na&&(n="LinearSRGBToLinearDisplayP3"),i){case Wn:case ja:return[n,"LinearTransferOETF"];case on:case qc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Uh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Q0(i.getShaderSource(t),o)}else return s}function j0(i,t){let e=$0(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function tg(i,t){let e;switch(t){case pd:e="Linear";break;case md:e="Reinhard";break;case gd:e="OptimizedCineon";break;case xd:e="ACESFilmic";break;case _d:e="AgX";break;case vd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function eg(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Xs).join(`
`)}function ng(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Xs).join(`
`)}function ig(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Xs(i){return i!==""}function Fh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Oh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(i){return i.replace(rg,og)}var ag=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function og(i,t){let e=de[t];if(e===void 0){let n=ag.get(t);if(n!==void 0)e=de[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Mc(e)}var cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zh(i){return i.replace(cg,lg)}function lg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bh(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function hg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===jh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function ug(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ks:case Qs:t="ENVMAP_TYPE_CUBE";break;case $a:t="ENVMAP_TYPE_CUBE_UV";break}return t}function dg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Qs:t="ENVMAP_MODE_REFRACTION";break}return t}function fg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tu:t="ENVMAP_BLENDING_MULTIPLY";break;case dd:t="ENVMAP_BLENDING_MIX";break;case fd:t="ENVMAP_BLENDING_ADD";break}return t}function pg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function mg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=hg(e),l=ug(e),h=dg(e),d=fg(e),f=pg(e),m=e.isWebGL2?"":eg(e),x=ng(e),y=ig(r),p=s.createProgram(),u,w,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Xs).join(`
`),u.length>0&&(u+=`
`),w=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Xs).join(`
`),w.length>0&&(w+=`
`)):(u=[Bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),w=[m,Bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?de.tonemapping_pars_fragment:"",e.toneMapping!==Ii?tg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,j0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xs).join(`
`)),o=Mc(o),o=Fh(o,e),o=Oh(o,e),a=Mc(a),a=Fh(a,e),a=Oh(a,e),o=zh(o),a=zh(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,u=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,w=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+w);let E=v+u+o,F=v+w+a,I=Dh(s,s.VERTEX_SHADER,E),R=Dh(s,s.FRAGMENT_SHADER,F);s.attachShader(p,I),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function Y(j){if(i.debug.checkShaderErrors){let st=s.getProgramInfoLog(p).trim(),U=s.getShaderInfoLog(I).trim(),W=s.getShaderInfoLog(R).trim(),Q=!0,rt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,I,R);else{let it=Uh(s,I,"vertex"),et=Uh(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+st+`
`+it+`
`+et)}else st!==""?console.warn("THREE.WebGLProgram: Program Info Log:",st):(U===""||W==="")&&(rt=!1);rt&&(j.diagnostics={runnable:Q,programLog:st,vertexShader:{log:U,prefix:u},fragmentShader:{log:W,prefix:w}})}s.deleteShader(I),s.deleteShader(R),M=new Zs(s,p),b=sg(s,p)}let M;this.getUniforms=function(){return M===void 0&&Y(this),M};let b;this.getAttributes=function(){return b===void 0&&Y(this),b};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,J0)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K0++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=I,this.fragmentShader=R,this}var gg=0,bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sc(t),e.set(t,n)),n}},Sc=class{constructor(t){this.id=gg++,this.code=t,this.usedTimes=0}};function xg(i,t,e,n,s,r,o){let a=new Ir,c=new bc,l=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return M===0?"uv":`uv${M}`}function p(M,b,A,j,st){let U=j.fog,W=st.geometry,Q=M.isMeshStandardMaterial?j.environment:null,rt=(M.isMeshStandardMaterial?e:t).get(M.envMap||Q),it=rt&&rt.mapping===$a?rt.image.height:null,et=x[M.type];M.precision!==null&&(m=s.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let ut=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,gt=ut!==void 0?ut.length:0,At=0;W.morphAttributes.position!==void 0&&(At=1),W.morphAttributes.normal!==void 0&&(At=2),W.morphAttributes.color!==void 0&&(At=3);let Z,at,wt,Bt;if(et){let $e=Qn[et];Z=$e.vertexShader,at=$e.fragmentShader}else Z=M.vertexShader,at=M.fragmentShader,c.update(M),wt=c.getVertexShaderID(M),Bt=c.getFragmentShaderID(M);let Nt=i.getRenderTarget(),le=st.isInstancedMesh===!0,$t=st.isBatchedMesh===!0,Zt=!!M.map,fe=!!M.matcap,G=!!rt,Ee=!!M.aoMap,qt=!!M.lightMap,se=!!M.bumpMap,Ut=!!M.normalMap,Ae=!!M.displacementMap,Ot=!!M.emissiveMap,T=!!M.metalnessMap,_=!!M.roughnessMap,X=M.anisotropy>0,mt=M.clearcoat>0,ct=M.iridescence>0,ft=M.sheen>0,Ft=M.transmission>0,Tt=X&&!!M.anisotropyMap,It=mt&&!!M.clearcoatMap,Yt=mt&&!!M.clearcoatNormalMap,he=mt&&!!M.clearcoatRoughnessMap,lt=ct&&!!M.iridescenceMap,Se=ct&&!!M.iridescenceThicknessMap,re=ft&&!!M.sheenColorMap,jt=ft&&!!M.sheenRoughnessMap,Gt=!!M.specularMap,Lt=!!M.specularColorMap,Qt=!!M.specularIntensityMap,ve=Ft&&!!M.transmissionMap,ze=Ft&&!!M.thicknessMap,ae=!!M.gradientMap,xt=!!M.alphaMap,N=M.alphaTest>0,yt=!!M.alphaHash,vt=!!M.extensions,Wt=!!W.attributes.uv1,Xt=!!W.attributes.uv2,me=!!W.attributes.uv3,ge=Ii;return M.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(ge=i.toneMapping),{isWebGL2:h,shaderID:et,shaderType:M.type,shaderName:M.name,vertexShader:Z,fragmentShader:at,defines:M.defines,customVertexShaderID:wt,customFragmentShaderID:Bt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:$t,instancing:le,instancingColor:le&&st.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Nt===null?i.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:Wn,map:Zt,matcap:fe,envMap:G,envMapMode:G&&rt.mapping,envMapCubeUVHeight:it,aoMap:Ee,lightMap:qt,bumpMap:se,normalMap:Ut,displacementMap:f&&Ae,emissiveMap:Ot,normalMapObjectSpace:Ut&&M.normalMapType===Id,normalMapTangentSpace:Ut&&M.normalMapType===Pd,metalnessMap:T,roughnessMap:_,anisotropy:X,anisotropyMap:Tt,clearcoat:mt,clearcoatMap:It,clearcoatNormalMap:Yt,clearcoatRoughnessMap:he,iridescence:ct,iridescenceMap:lt,iridescenceThicknessMap:Se,sheen:ft,sheenColorMap:re,sheenRoughnessMap:jt,specularMap:Gt,specularColorMap:Lt,specularIntensityMap:Qt,transmission:Ft,transmissionMap:ve,thicknessMap:ze,gradientMap:ae,opaque:M.transparent===!1&&M.blending===qs,alphaMap:xt,alphaTest:N,alphaHash:yt,combine:M.combine,mapUv:Zt&&y(M.map.channel),aoMapUv:Ee&&y(M.aoMap.channel),lightMapUv:qt&&y(M.lightMap.channel),bumpMapUv:se&&y(M.bumpMap.channel),normalMapUv:Ut&&y(M.normalMap.channel),displacementMapUv:Ae&&y(M.displacementMap.channel),emissiveMapUv:Ot&&y(M.emissiveMap.channel),metalnessMapUv:T&&y(M.metalnessMap.channel),roughnessMapUv:_&&y(M.roughnessMap.channel),anisotropyMapUv:Tt&&y(M.anisotropyMap.channel),clearcoatMapUv:It&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:re&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:jt&&y(M.sheenRoughnessMap.channel),specularMapUv:Gt&&y(M.specularMap.channel),specularColorMapUv:Lt&&y(M.specularColorMap.channel),specularIntensityMapUv:Qt&&y(M.specularIntensityMap.channel),transmissionMapUv:ve&&y(M.transmissionMap.channel),thicknessMapUv:ze&&y(M.thicknessMap.channel),alphaMapUv:xt&&y(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ut||X),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,vertexUv1s:Wt,vertexUv2s:Xt,vertexUv3s:me,pointsUvs:st.isPoints===!0&&!!W.attributes.uv&&(Zt||xt),fog:!!U,useFog:M.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:st.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:At,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Zt&&M.map.isVideoTexture===!0&&Le.getTransfer(M.map.colorSpace)===Oe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===We,flipSided:M.side===un,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:vt&&M.extensions.derivatives===!0,extensionFragDepth:vt&&M.extensions.fragDepth===!0,extensionDrawBuffers:vt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:vt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:vt&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function u(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)b.push(A),b.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(w(b,M),v(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function w(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function E(M){let b=x[M.type],A;if(b){let j=Qn[b];A=af.clone(j.uniforms)}else A=M.uniforms;return A}function F(M,b){let A;for(let j=0,st=l.length;j<st;j++){let U=l[j];if(U.cacheKey===b){A=U,++A.usedTimes;break}}return A===void 0&&(A=new mg(i,b,M,r),l.push(A)),A}function I(M){if(--M.usedTimes===0){let b=l.indexOf(M);l[b]=l[l.length-1],l.pop(),M.destroy()}}function R(M){c.remove(M)}function Y(){c.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:E,acquireProgram:F,releaseProgram:I,releaseShaderCache:R,programs:l,dispose:Y}}function vg(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function _g(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function kh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,m,x,y,p){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:m,groupOrder:x,renderOrder:d.renderOrder,z:y,group:p},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=m,u.groupOrder=x,u.renderOrder=d.renderOrder,u.z=y,u.group=p),t++,u}function a(d,f,m,x,y,p){let u=o(d,f,m,x,y,p);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):e.push(u)}function c(d,f,m,x,y,p){let u=o(d,f,m,x,y,p);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function l(d,f){e.length>1&&e.sort(d||_g),n.length>1&&n.sort(f||kh),s.length>1&&s.sort(f||kh)}function h(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function yg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Vh,i.set(n,[o])):s>=r.length?(o=new Vh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Mg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new xe};break;case"SpotLight":e={position:new z,direction:new z,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new xe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":e={color:new xe,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function bg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Sg=0;function wg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Tg(i,t){let e=new Mg,n=bg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new z);let r=new z,o=new Je,a=new Je;function c(h,d){let f=0,m=0,x=0;for(let j=0;j<9;j++)s.probe[j].set(0,0,0);let y=0,p=0,u=0,w=0,v=0,E=0,F=0,I=0,R=0,Y=0,M=0;h.sort(wg);let b=d===!0?Math.PI:1;for(let j=0,st=h.length;j<st;j++){let U=h[j],W=U.color,Q=U.intensity,rt=U.distance,it=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)f+=W.r*Q*b,m+=W.g*Q*b,x+=W.b*Q*b;else if(U.isLightProbe){for(let et=0;et<9;et++)s.probe[et].addScaledVector(U.sh.coefficients[et],Q);M++}else if(U.isDirectionalLight){let et=e.get(U);if(et.color.copy(U.color).multiplyScalar(U.intensity*b),U.castShadow){let ut=U.shadow,gt=n.get(U);gt.shadowBias=ut.bias,gt.shadowNormalBias=ut.normalBias,gt.shadowRadius=ut.radius,gt.shadowMapSize=ut.mapSize,s.directionalShadow[y]=gt,s.directionalShadowMap[y]=it,s.directionalShadowMatrix[y]=U.shadow.matrix,E++}s.directional[y]=et,y++}else if(U.isSpotLight){let et=e.get(U);et.position.setFromMatrixPosition(U.matrixWorld),et.color.copy(W).multiplyScalar(Q*b),et.distance=rt,et.coneCos=Math.cos(U.angle),et.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),et.decay=U.decay,s.spot[u]=et;let ut=U.shadow;if(U.map&&(s.spotLightMap[R]=U.map,R++,ut.updateMatrices(U),U.castShadow&&Y++),s.spotLightMatrix[u]=ut.matrix,U.castShadow){let gt=n.get(U);gt.shadowBias=ut.bias,gt.shadowNormalBias=ut.normalBias,gt.shadowRadius=ut.radius,gt.shadowMapSize=ut.mapSize,s.spotShadow[u]=gt,s.spotShadowMap[u]=it,I++}u++}else if(U.isRectAreaLight){let et=e.get(U);et.color.copy(W).multiplyScalar(Q),et.halfWidth.set(U.width*.5,0,0),et.halfHeight.set(0,U.height*.5,0),s.rectArea[w]=et,w++}else if(U.isPointLight){let et=e.get(U);if(et.color.copy(U.color).multiplyScalar(U.intensity*b),et.distance=U.distance,et.decay=U.decay,U.castShadow){let ut=U.shadow,gt=n.get(U);gt.shadowBias=ut.bias,gt.shadowNormalBias=ut.normalBias,gt.shadowRadius=ut.radius,gt.shadowMapSize=ut.mapSize,gt.shadowCameraNear=ut.camera.near,gt.shadowCameraFar=ut.camera.far,s.pointShadow[p]=gt,s.pointShadowMap[p]=it,s.pointShadowMatrix[p]=U.shadow.matrix,F++}s.point[p]=et,p++}else if(U.isHemisphereLight){let et=e.get(U);et.skyColor.copy(U.color).multiplyScalar(Q*b),et.groundColor.copy(U.groundColor).multiplyScalar(Q*b),s.hemi[v]=et,v++}}w>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=_t.LTC_FLOAT_1,s.rectAreaLTC2=_t.LTC_FLOAT_2):(s.rectAreaLTC1=_t.LTC_HALF_1,s.rectAreaLTC2=_t.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=_t.LTC_FLOAT_1,s.rectAreaLTC2=_t.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=_t.LTC_HALF_1,s.rectAreaLTC2=_t.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=x;let A=s.hash;(A.directionalLength!==y||A.pointLength!==p||A.spotLength!==u||A.rectAreaLength!==w||A.hemiLength!==v||A.numDirectionalShadows!==E||A.numPointShadows!==F||A.numSpotShadows!==I||A.numSpotMaps!==R||A.numLightProbes!==M)&&(s.directional.length=y,s.spot.length=u,s.rectArea.length=w,s.point.length=p,s.hemi.length=v,s.directionalShadow.length=E,s.directionalShadowMap.length=E,s.pointShadow.length=F,s.pointShadowMap.length=F,s.spotShadow.length=I,s.spotShadowMap.length=I,s.directionalShadowMatrix.length=E,s.pointShadowMatrix.length=F,s.spotLightMatrix.length=I+R-Y,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=Y,s.numLightProbes=M,A.directionalLength=y,A.pointLength=p,A.spotLength=u,A.rectAreaLength=w,A.hemiLength=v,A.numDirectionalShadows=E,A.numPointShadows=F,A.numSpotShadows=I,A.numSpotMaps=R,A.numLightProbes=M,s.version=Sg++)}function l(h,d){let f=0,m=0,x=0,y=0,p=0,u=d.matrixWorldInverse;for(let w=0,v=h.length;w<v;w++){let E=h[w];if(E.isDirectionalLight){let F=s.directional[f];F.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),F.direction.sub(r),F.direction.transformDirection(u),f++}else if(E.isSpotLight){let F=s.spot[x];F.position.setFromMatrixPosition(E.matrixWorld),F.position.applyMatrix4(u),F.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),F.direction.sub(r),F.direction.transformDirection(u),x++}else if(E.isRectAreaLight){let F=s.rectArea[y];F.position.setFromMatrixPosition(E.matrixWorld),F.position.applyMatrix4(u),a.identity(),o.copy(E.matrixWorld),o.premultiply(u),a.extractRotation(o),F.halfWidth.set(E.width*.5,0,0),F.halfHeight.set(0,E.height*.5,0),F.halfWidth.applyMatrix4(a),F.halfHeight.applyMatrix4(a),y++}else if(E.isPointLight){let F=s.point[m];F.position.setFromMatrixPosition(E.matrixWorld),F.position.applyMatrix4(u),m++}else if(E.isHemisphereLight){let F=s.hemi[p];F.direction.setFromMatrixPosition(E.matrixWorld),F.direction.transformDirection(u),p++}}}return{setup:c,setupView:l,state:s}}function Hh(i,t){let e=new Tg(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(d){n.push(d)}function a(d){s.push(d)}function c(d){e.setup(n,d)}function l(d){e.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Eg(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Hh(i,t),e.set(r,[c])):o>=a.length?(c=new Hh(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var wc=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tc=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rg=`uniform sampler2D shadow_pass;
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
}`;function Cg(i,t,e){let n=new Wa,s=new ie,r=new ie,o=new Ze,a=new wc({depthPacking:Cd}),c=new Tc,l={},h=e.maxTextureSize,d={[Di]:un,[un]:Di,[We]:We},f=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Ag,fragmentShader:Rg}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let x=new Ie;x.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Me(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jh;let u=this.type;this.render=function(I,R,Y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||I.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),j=i.state;j.setBlending(Pi),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let st=u!==ui&&this.type===ui,U=u===ui&&this.type!==ui;for(let W=0,Q=I.length;W<Q;W++){let rt=I[W],it=rt.shadow;if(it===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;s.copy(it.mapSize);let et=it.getFrameExtents();if(s.multiply(et),r.copy(it.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,it.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,it.mapSize.y=r.y)),it.map===null||st===!0||U===!0){let gt=this.type!==ui?{minFilter:an,magFilter:an}:{};it.map!==null&&it.map.dispose(),it.map=new Xn(s.x,s.y,gt),it.map.texture.name=rt.name+".shadowMap",it.camera.updateProjectionMatrix()}i.setRenderTarget(it.map),i.clear();let ut=it.getViewportCount();for(let gt=0;gt<ut;gt++){let At=it.getViewport(gt);o.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),j.viewport(o),it.updateMatrices(rt,gt),n=it.getFrustum(),E(R,Y,it.camera,rt,this.type)}it.isPointLightShadow!==!0&&this.type===ui&&w(it,Y),it.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(M,b,A)};function w(I,R){let Y=t.update(y);f.defines.VSM_SAMPLES!==I.blurSamples&&(f.defines.VSM_SAMPLES=I.blurSamples,m.defines.VSM_SAMPLES=I.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Xn(s.x,s.y)),f.uniforms.shadow_pass.value=I.map.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(R,null,Y,f,y,null),m.uniforms.shadow_pass.value=I.mapPass.texture,m.uniforms.resolution.value=I.mapSize,m.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(R,null,Y,m,y,null)}function v(I,R,Y,M){let b=null,A=Y.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(A!==void 0)b=A;else if(b=Y.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let j=b.uuid,st=R.uuid,U=l[j];U===void 0&&(U={},l[j]=U);let W=U[st];W===void 0&&(W=b.clone(),U[st]=W,R.addEventListener("dispose",F)),b=W}if(b.visible=R.visible,b.wireframe=R.wireframe,M===ui?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:d[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,Y.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let j=i.properties.get(b);j.light=Y}return b}function E(I,R,Y,M,b){if(I.visible===!1)return;if(I.layers.test(R.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&b===ui)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,I.matrixWorld);let st=t.update(I),U=I.material;if(Array.isArray(U)){let W=st.groups;for(let Q=0,rt=W.length;Q<rt;Q++){let it=W[Q],et=U[it.materialIndex];if(et&&et.visible){let ut=v(I,et,M,b);I.onBeforeShadow(i,I,R,Y,st,ut,it),i.renderBufferDirect(Y,null,st,ut,I,it),I.onAfterShadow(i,I,R,Y,st,ut,it)}}}else if(U.visible){let W=v(I,U,M,b);I.onBeforeShadow(i,I,R,Y,st,W,null),i.renderBufferDirect(Y,null,st,W,I,null),I.onAfterShadow(i,I,R,Y,st,W,null)}}let j=I.children;for(let st=0,U=j.length;st<U;st++)E(j[st],R,Y,M,b)}function F(I){I.target.removeEventListener("dispose",F);for(let Y in l){let M=l[Y],b=I.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function Pg(i,t,e){let n=e.isWebGL2;function s(){let N=!1,yt=new Ze,vt=null,Wt=new Ze(0,0,0,0);return{setMask:function(Xt){vt!==Xt&&!N&&(i.colorMask(Xt,Xt,Xt,Xt),vt=Xt)},setLocked:function(Xt){N=Xt},setClear:function(Xt,me,ge,we,$e){$e===!0&&(Xt*=we,me*=we,ge*=we),yt.set(Xt,me,ge,we),Wt.equals(yt)===!1&&(i.clearColor(Xt,me,ge,we),Wt.copy(yt))},reset:function(){N=!1,vt=null,Wt.set(-1,0,0,0)}}}function r(){let N=!1,yt=null,vt=null,Wt=null;return{setTest:function(Xt){Xt?$t(i.DEPTH_TEST):Zt(i.DEPTH_TEST)},setMask:function(Xt){yt!==Xt&&!N&&(i.depthMask(Xt),yt=Xt)},setFunc:function(Xt){if(vt!==Xt){switch(Xt){case rd:i.depthFunc(i.NEVER);break;case ad:i.depthFunc(i.ALWAYS);break;case od:i.depthFunc(i.LESS);break;case Ra:i.depthFunc(i.LEQUAL);break;case cd:i.depthFunc(i.EQUAL);break;case ld:i.depthFunc(i.GEQUAL);break;case hd:i.depthFunc(i.GREATER);break;case ud:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Xt}},setLocked:function(Xt){N=Xt},setClear:function(Xt){Wt!==Xt&&(i.clearDepth(Xt),Wt=Xt)},reset:function(){N=!1,yt=null,vt=null,Wt=null}}}function o(){let N=!1,yt=null,vt=null,Wt=null,Xt=null,me=null,ge=null,we=null,$e=null;return{setTest:function(Re){N||(Re?$t(i.STENCIL_TEST):Zt(i.STENCIL_TEST))},setMask:function(Re){yt!==Re&&!N&&(i.stencilMask(Re),yt=Re)},setFunc:function(Re,je,dn){(vt!==Re||Wt!==je||Xt!==dn)&&(i.stencilFunc(Re,je,dn),vt=Re,Wt=je,Xt=dn)},setOp:function(Re,je,dn){(me!==Re||ge!==je||we!==dn)&&(i.stencilOp(Re,je,dn),me=Re,ge=je,we=dn)},setLocked:function(Re){N=Re},setClear:function(Re){$e!==Re&&(i.clearStencil(Re),$e=Re)},reset:function(){N=!1,yt=null,vt=null,Wt=null,Xt=null,me=null,ge=null,we=null,$e=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,d=new WeakMap,f={},m={},x=new WeakMap,y=[],p=null,u=!1,w=null,v=null,E=null,F=null,I=null,R=null,Y=null,M=new xe(0,0,0),b=0,A=!1,j=null,st=null,U=null,W=null,Q=null,rt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),it=!1,et=0,ut=i.getParameter(i.VERSION);ut.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(ut)[1]),it=et>=1):ut.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(ut)[1]),it=et>=2);let gt=null,At={},Z=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),wt=new Ze().fromArray(Z),Bt=new Ze().fromArray(at);function Nt(N,yt,vt,Wt){let Xt=new Uint8Array(4),me=i.createTexture();i.bindTexture(N,me),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<vt;ge++)n&&(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)?i.texImage3D(yt,0,i.RGBA,1,1,Wt,0,i.RGBA,i.UNSIGNED_BYTE,Xt):i.texImage2D(yt+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Xt);return me}let le={};le[i.TEXTURE_2D]=Nt(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=Nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(le[i.TEXTURE_2D_ARRAY]=Nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=Nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),$t(i.DEPTH_TEST),c.setFunc(Ra),Ot(!1),T(Sl),$t(i.CULL_FACE),Ut(Pi);function $t(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function Zt(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function fe(N,yt){return m[N]!==yt?(i.bindFramebuffer(N,yt),m[N]=yt,n&&(N===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=yt),N===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=yt)),!0):!1}function G(N,yt){let vt=y,Wt=!1;if(N)if(vt=x.get(yt),vt===void 0&&(vt=[],x.set(yt,vt)),N.isWebGLMultipleRenderTargets){let Xt=N.texture;if(vt.length!==Xt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let me=0,ge=Xt.length;me<ge;me++)vt[me]=i.COLOR_ATTACHMENT0+me;vt.length=Xt.length,Wt=!0}}else vt[0]!==i.COLOR_ATTACHMENT0&&(vt[0]=i.COLOR_ATTACHMENT0,Wt=!0);else vt[0]!==i.BACK&&(vt[0]=i.BACK,Wt=!0);Wt&&(e.isWebGL2?i.drawBuffers(vt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(vt))}function Ee(N){return p!==N?(i.useProgram(N),p=N,!0):!1}let qt={[ts]:i.FUNC_ADD,[Xu]:i.FUNC_SUBTRACT,[qu]:i.FUNC_REVERSE_SUBTRACT};if(n)qt[El]=i.MIN,qt[Al]=i.MAX;else{let N=t.get("EXT_blend_minmax");N!==null&&(qt[El]=N.MIN_EXT,qt[Al]=N.MAX_EXT)}let se={[Yu]:i.ZERO,[ar]:i.ONE,[Zu]:i.SRC_COLOR,[ac]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[$u]:i.DST_COLOR,[Ku]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[Ui]:i.ONE_MINUS_SRC_ALPHA,[ju]:i.ONE_MINUS_DST_COLOR,[Qu]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ut(N,yt,vt,Wt,Xt,me,ge,we,$e,Re){if(N===Pi){u===!0&&(Zt(i.BLEND),u=!1);return}if(u===!1&&($t(i.BLEND),u=!0),N!==rr){if(N!==w||Re!==A){if((v!==ts||I!==ts)&&(i.blendEquation(i.FUNC_ADD),v=ts,I=ts),Re)switch(N){case qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Js:i.blendFunc(i.ONE,i.ONE);break;case wl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Js:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}E=null,F=null,R=null,Y=null,M.set(0,0,0),b=0,w=N,A=Re}return}Xt=Xt||yt,me=me||vt,ge=ge||Wt,(yt!==v||Xt!==I)&&(i.blendEquationSeparate(qt[yt],qt[Xt]),v=yt,I=Xt),(vt!==E||Wt!==F||me!==R||ge!==Y)&&(i.blendFuncSeparate(se[vt],se[Wt],se[me],se[ge]),E=vt,F=Wt,R=me,Y=ge),(we.equals(M)===!1||$e!==b)&&(i.blendColor(we.r,we.g,we.b,$e),M.copy(we),b=$e),w=N,A=!1}function Ae(N,yt){N.side===We?Zt(i.CULL_FACE):$t(i.CULL_FACE);let vt=N.side===un;yt&&(vt=!vt),Ot(vt),N.blending===qs&&N.transparent===!1?Ut(Pi):Ut(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),c.setFunc(N.depthFunc),c.setTest(N.depthTest),c.setMask(N.depthWrite),a.setMask(N.colorWrite);let Wt=N.stencilWrite;l.setTest(Wt),Wt&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),X(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?$t(i.SAMPLE_ALPHA_TO_COVERAGE):Zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(N){j!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),j=N)}function T(N){N!==Hu?($t(i.CULL_FACE),N!==st&&(N===Sl?i.cullFace(i.BACK):N===Gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Zt(i.CULL_FACE),st=N}function _(N){N!==U&&(it&&i.lineWidth(N),U=N)}function X(N,yt,vt){N?($t(i.POLYGON_OFFSET_FILL),(W!==yt||Q!==vt)&&(i.polygonOffset(yt,vt),W=yt,Q=vt)):Zt(i.POLYGON_OFFSET_FILL)}function mt(N){N?$t(i.SCISSOR_TEST):Zt(i.SCISSOR_TEST)}function ct(N){N===void 0&&(N=i.TEXTURE0+rt-1),gt!==N&&(i.activeTexture(N),gt=N)}function ft(N,yt,vt){vt===void 0&&(gt===null?vt=i.TEXTURE0+rt-1:vt=gt);let Wt=At[vt];Wt===void 0&&(Wt={type:void 0,texture:void 0},At[vt]=Wt),(Wt.type!==N||Wt.texture!==yt)&&(gt!==vt&&(i.activeTexture(vt),gt=vt),i.bindTexture(N,yt||le[N]),Wt.type=N,Wt.texture=yt)}function Ft(){let N=At[gt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function It(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Yt(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function he(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Se(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function jt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Gt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Qt(N){wt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),wt.copy(N))}function ve(N){Bt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Bt.copy(N))}function ze(N,yt){let vt=d.get(yt);vt===void 0&&(vt=new WeakMap,d.set(yt,vt));let Wt=vt.get(N);Wt===void 0&&(Wt=i.getUniformBlockIndex(yt,N.name),vt.set(N,Wt))}function ae(N,yt){let Wt=d.get(yt).get(N);h.get(yt)!==Wt&&(i.uniformBlockBinding(yt,Wt,N.__bindingPointIndex),h.set(yt,Wt))}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},gt=null,At={},m={},x=new WeakMap,y=[],p=null,u=!1,w=null,v=null,E=null,F=null,I=null,R=null,Y=null,M=new xe(0,0,0),b=0,A=!1,j=null,st=null,U=null,W=null,Q=null,wt.set(0,0,i.canvas.width,i.canvas.height),Bt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:$t,disable:Zt,bindFramebuffer:fe,drawBuffers:G,useProgram:Ee,setBlending:Ut,setMaterial:Ae,setFlipSided:Ot,setCullFace:T,setLineWidth:_,setPolygonOffset:X,setScissorTest:mt,activeTexture:ct,bindTexture:ft,unbindTexture:Ft,compressedTexImage2D:Tt,compressedTexImage3D:It,texImage2D:Gt,texImage3D:Lt,updateUBOMapping:ze,uniformBlockBinding:ae,texStorage2D:re,texStorage3D:jt,texSubImage2D:Yt,texSubImage3D:he,compressedTexSubImage2D:lt,compressedTexSubImage3D:Se,scissor:Qt,viewport:ve,reset:xt}}function Ig(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,_){return m?new OffscreenCanvas(T,_):Ua("canvas")}function y(T,_,X,mt){let ct=1;if((T.width>mt||T.height>mt)&&(ct=mt/Math.max(T.width,T.height)),ct<1||_===!0)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap){let ft=_?fc:Math.floor,Ft=ft(ct*T.width),Tt=ft(ct*T.height);d===void 0&&(d=x(Ft,Tt));let It=X?x(Ft,Tt):d;return It.width=Ft,It.height=Tt,It.getContext("2d").drawImage(T,0,0,Ft,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Ft+"x"+Tt+")."),It}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function p(T){return rh(T.width)&&rh(T.height)}function u(T){return a?!1:T.wrapS!==Hn||T.wrapT!==Hn||T.minFilter!==an&&T.minFilter!==nn}function w(T,_){return T.generateMipmaps&&_&&T.minFilter!==an&&T.minFilter!==nn}function v(T){i.generateMipmap(T)}function E(T,_,X,mt,ct=!1){if(a===!1)return _;if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ft=_;if(_===i.RED&&(X===i.FLOAT&&(ft=i.R32F),X===i.HALF_FLOAT&&(ft=i.R16F),X===i.UNSIGNED_BYTE&&(ft=i.R8)),_===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ft=i.R8UI),X===i.UNSIGNED_SHORT&&(ft=i.R16UI),X===i.UNSIGNED_INT&&(ft=i.R32UI),X===i.BYTE&&(ft=i.R8I),X===i.SHORT&&(ft=i.R16I),X===i.INT&&(ft=i.R32I)),_===i.RG&&(X===i.FLOAT&&(ft=i.RG32F),X===i.HALF_FLOAT&&(ft=i.RG16F),X===i.UNSIGNED_BYTE&&(ft=i.RG8)),_===i.RGBA){let Ft=ct?Ia:Le.getTransfer(mt);X===i.FLOAT&&(ft=i.RGBA32F),X===i.HALF_FLOAT&&(ft=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ft=Ft===Oe?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function F(T,_,X){return w(T,X)===!0||T.isFramebufferTexture&&T.minFilter!==an&&T.minFilter!==nn?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function I(T){return T===an||T===Rl||T===Ao?i.NEAREST:i.LINEAR}function R(T){let _=T.target;_.removeEventListener("dispose",R),M(_),_.isVideoTexture&&h.delete(_)}function Y(T){let _=T.target;_.removeEventListener("dispose",Y),A(_)}function M(T){let _=n.get(T);if(_.__webglInit===void 0)return;let X=T.source,mt=f.get(X);if(mt){let ct=mt[_.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&b(T),Object.keys(mt).length===0&&f.delete(X)}n.remove(T)}function b(T){let _=n.get(T);i.deleteTexture(_.__webglTexture);let X=T.source,mt=f.get(X);delete mt[_.__cacheKey],o.memory.textures--}function A(T){let _=T.texture,X=n.get(T),mt=n.get(_);if(mt.__webglTexture!==void 0&&(i.deleteTexture(mt.__webglTexture),o.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(X.__webglFramebuffer[ct]))for(let ft=0;ft<X.__webglFramebuffer[ct].length;ft++)i.deleteFramebuffer(X.__webglFramebuffer[ct][ft]);else i.deleteFramebuffer(X.__webglFramebuffer[ct]);X.__webglDepthbuffer&&i.deleteRenderbuffer(X.__webglDepthbuffer[ct])}else{if(Array.isArray(X.__webglFramebuffer))for(let ct=0;ct<X.__webglFramebuffer.length;ct++)i.deleteFramebuffer(X.__webglFramebuffer[ct]);else i.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&i.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&i.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let ct=0;ct<X.__webglColorRenderbuffer.length;ct++)X.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(X.__webglColorRenderbuffer[ct]);X.__webglDepthRenderbuffer&&i.deleteRenderbuffer(X.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let ct=0,ft=_.length;ct<ft;ct++){let Ft=n.get(_[ct]);Ft.__webglTexture&&(i.deleteTexture(Ft.__webglTexture),o.memory.textures--),n.remove(_[ct])}n.remove(_),n.remove(T)}let j=0;function st(){j=0}function U(){let T=j;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),j+=1,T}function W(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function Q(T,_){let X=n.get(T);if(T.isVideoTexture&&Ae(T),T.isRenderTargetTexture===!1&&T.version>0&&X.__version!==T.version){let mt=T.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{wt(X,T,_);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+_)}function rt(T,_){let X=n.get(T);if(T.version>0&&X.__version!==T.version){wt(X,T,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+_)}function it(T,_){let X=n.get(T);if(T.version>0&&X.__version!==T.version){wt(X,T,_);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+_)}function et(T,_){let X=n.get(T);if(T.version>0&&X.__version!==T.version){Bt(X,T,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+_)}let ut={[Rr]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[lc]:i.MIRRORED_REPEAT},gt={[an]:i.NEAREST,[Rl]:i.NEAREST_MIPMAP_NEAREST,[Ao]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[yd]:i.LINEAR_MIPMAP_NEAREST,[Cr]:i.LINEAR_MIPMAP_LINEAR},At={[Ld]:i.NEVER,[zd]:i.ALWAYS,[Nd]:i.LESS,[hu]:i.LEQUAL,[Dd]:i.EQUAL,[Od]:i.GEQUAL,[Ud]:i.GREATER,[Fd]:i.NOTEQUAL};function Z(T,_,X){if(X?(i.texParameteri(T,i.TEXTURE_WRAP_S,ut[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ut[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ut[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,gt[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,gt[_.minFilter])):(i.texParameteri(T,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(T,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(_.wrapS!==Hn||_.wrapT!==Hn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(T,i.TEXTURE_MAG_FILTER,I(_.magFilter)),i.texParameteri(T,i.TEXTURE_MIN_FILTER,I(_.minFilter)),_.minFilter!==an&&_.minFilter!==nn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,At[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let mt=t.get("EXT_texture_filter_anisotropic");if(_.magFilter===an||_.minFilter!==Ao&&_.minFilter!==Cr||_.type===Ci&&t.has("OES_texture_float_linear")===!1||a===!1&&_.type===mi&&t.has("OES_texture_half_float_linear")===!1)return;(_.anisotropy>1||n.get(_).__currentAnisotropy)&&(i.texParameterf(T,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy)}}function at(T,_){let X=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",R));let mt=_.source,ct=f.get(mt);ct===void 0&&(ct={},f.set(mt,ct));let ft=W(_);if(ft!==T.__cacheKey){ct[ft]===void 0&&(ct[ft]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ct[ft].usedTimes++;let Ft=ct[T.__cacheKey];Ft!==void 0&&(ct[T.__cacheKey].usedTimes--,Ft.usedTimes===0&&b(_)),T.__cacheKey=ft,T.__webglTexture=ct[ft].texture}return X}function wt(T,_,X){let mt=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(mt=i.TEXTURE_3D);let ct=at(T,_),ft=_.source;e.bindTexture(mt,T.__webglTexture,i.TEXTURE0+X);let Ft=n.get(ft);if(ft.version!==Ft.__version||ct===!0){e.activeTexture(i.TEXTURE0+X);let Tt=Le.getPrimaries(Le.workingColorSpace),It=_.colorSpace===Dn?null:Le.getPrimaries(_.colorSpace),Yt=_.colorSpace===Dn||Tt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let he=u(_)&&p(_.image)===!1,lt=y(_.image,he,!1,s.maxTextureSize);lt=Ot(_,lt);let Se=p(lt)||a,re=r.convert(_.format,_.colorSpace),jt=r.convert(_.type),Gt=E(_.internalFormat,re,jt,_.colorSpace,_.isVideoTexture);Z(mt,_,Se);let Lt,Qt=_.mipmaps,ve=a&&_.isVideoTexture!==!0&&Gt!==cu,ze=Ft.__version===void 0||ct===!0,ae=F(_,lt,Se);if(_.isDepthTexture)Gt=i.DEPTH_COMPONENT,a?_.type===Ci?Gt=i.DEPTH_COMPONENT32F:_.type===Ri?Gt=i.DEPTH_COMPONENT24:_.type===is?Gt=i.DEPTH24_STENCIL8:Gt=i.DEPTH_COMPONENT16:_.type===Ci&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),_.format===ss&&Gt===i.DEPTH_COMPONENT&&_.type!==Xc&&_.type!==Ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),_.type=Ri,jt=r.convert(_.type)),_.format===$s&&Gt===i.DEPTH_COMPONENT&&(Gt=i.DEPTH_STENCIL,_.type!==is&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),_.type=is,jt=r.convert(_.type))),ze&&(ve?e.texStorage2D(i.TEXTURE_2D,1,Gt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Gt,lt.width,lt.height,0,re,jt,null));else if(_.isDataTexture)if(Qt.length>0&&Se){ve&&ze&&e.texStorage2D(i.TEXTURE_2D,ae,Gt,Qt[0].width,Qt[0].height);for(let xt=0,N=Qt.length;xt<N;xt++)Lt=Qt[xt],ve?e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Lt.width,Lt.height,re,jt,Lt.data):e.texImage2D(i.TEXTURE_2D,xt,Gt,Lt.width,Lt.height,0,re,jt,Lt.data);_.generateMipmaps=!1}else ve?(ze&&e.texStorage2D(i.TEXTURE_2D,ae,Gt,lt.width,lt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,re,jt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,lt.width,lt.height,0,re,jt,lt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ve&&ze&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Gt,Qt[0].width,Qt[0].height,lt.depth);for(let xt=0,N=Qt.length;xt<N;xt++)Lt=Qt[xt],_.format!==Gn?re!==null?ve?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Lt.width,Lt.height,lt.depth,re,Lt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,Gt,Lt.width,Lt.height,lt.depth,0,Lt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Lt.width,Lt.height,lt.depth,re,jt,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,Gt,Lt.width,Lt.height,lt.depth,0,re,jt,Lt.data)}else{ve&&ze&&e.texStorage2D(i.TEXTURE_2D,ae,Gt,Qt[0].width,Qt[0].height);for(let xt=0,N=Qt.length;xt<N;xt++)Lt=Qt[xt],_.format!==Gn?re!==null?ve?e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,Lt.width,Lt.height,re,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,Gt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Lt.width,Lt.height,re,jt,Lt.data):e.texImage2D(i.TEXTURE_2D,xt,Gt,Lt.width,Lt.height,0,re,jt,Lt.data)}else if(_.isDataArrayTexture)ve?(ze&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Gt,lt.width,lt.height,lt.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,re,jt,lt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,lt.width,lt.height,lt.depth,0,re,jt,lt.data);else if(_.isData3DTexture)ve?(ze&&e.texStorage3D(i.TEXTURE_3D,ae,Gt,lt.width,lt.height,lt.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,re,jt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,lt.width,lt.height,lt.depth,0,re,jt,lt.data);else if(_.isFramebufferTexture){if(ze)if(ve)e.texStorage2D(i.TEXTURE_2D,ae,Gt,lt.width,lt.height);else{let xt=lt.width,N=lt.height;for(let yt=0;yt<ae;yt++)e.texImage2D(i.TEXTURE_2D,yt,Gt,xt,N,0,re,jt,null),xt>>=1,N>>=1}}else if(Qt.length>0&&Se){ve&&ze&&e.texStorage2D(i.TEXTURE_2D,ae,Gt,Qt[0].width,Qt[0].height);for(let xt=0,N=Qt.length;xt<N;xt++)Lt=Qt[xt],ve?e.texSubImage2D(i.TEXTURE_2D,xt,0,0,re,jt,Lt):e.texImage2D(i.TEXTURE_2D,xt,Gt,re,jt,Lt);_.generateMipmaps=!1}else ve?(ze&&e.texStorage2D(i.TEXTURE_2D,ae,Gt,lt.width,lt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,re,jt,lt)):e.texImage2D(i.TEXTURE_2D,0,Gt,re,jt,lt);w(_,Se)&&v(mt),Ft.__version=ft.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Bt(T,_,X){if(_.image.length!==6)return;let mt=at(T,_),ct=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+X);let ft=n.get(ct);if(ct.version!==ft.__version||mt===!0){e.activeTexture(i.TEXTURE0+X);let Ft=Le.getPrimaries(Le.workingColorSpace),Tt=_.colorSpace===Dn?null:Le.getPrimaries(_.colorSpace),It=_.colorSpace===Dn||Ft===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Yt=_.isCompressedTexture||_.image[0].isCompressedTexture,he=_.image[0]&&_.image[0].isDataTexture,lt=[];for(let xt=0;xt<6;xt++)!Yt&&!he?lt[xt]=y(_.image[xt],!1,!0,s.maxCubemapSize):lt[xt]=he?_.image[xt].image:_.image[xt],lt[xt]=Ot(_,lt[xt]);let Se=lt[0],re=p(Se)||a,jt=r.convert(_.format,_.colorSpace),Gt=r.convert(_.type),Lt=E(_.internalFormat,jt,Gt,_.colorSpace),Qt=a&&_.isVideoTexture!==!0,ve=ft.__version===void 0||mt===!0,ze=F(_,Se,re);Z(i.TEXTURE_CUBE_MAP,_,re);let ae;if(Yt){Qt&&ve&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ze,Lt,Se.width,Se.height);for(let xt=0;xt<6;xt++){ae=lt[xt].mipmaps;for(let N=0;N<ae.length;N++){let yt=ae[N];_.format!==Gn?jt!==null?Qt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,N,0,0,yt.width,yt.height,jt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,N,Lt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,N,0,0,yt.width,yt.height,jt,Gt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,N,Lt,yt.width,yt.height,0,jt,Gt,yt.data)}}}else{ae=_.mipmaps,Qt&&ve&&(ae.length>0&&ze++,e.texStorage2D(i.TEXTURE_CUBE_MAP,ze,Lt,lt[0].width,lt[0].height));for(let xt=0;xt<6;xt++)if(he){Qt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,lt[xt].width,lt[xt].height,jt,Gt,lt[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Lt,lt[xt].width,lt[xt].height,0,jt,Gt,lt[xt].data);for(let N=0;N<ae.length;N++){let vt=ae[N].image[xt].image;Qt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,N+1,0,0,vt.width,vt.height,jt,Gt,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,N+1,Lt,vt.width,vt.height,0,jt,Gt,vt.data)}}else{Qt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,jt,Gt,lt[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Lt,jt,Gt,lt[xt]);for(let N=0;N<ae.length;N++){let yt=ae[N];Qt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,N+1,0,0,jt,Gt,yt.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,N+1,Lt,jt,Gt,yt.image[xt])}}}w(_,re)&&v(i.TEXTURE_CUBE_MAP),ft.__version=ct.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Nt(T,_,X,mt,ct,ft){let Ft=r.convert(X.format,X.colorSpace),Tt=r.convert(X.type),It=E(X.internalFormat,Ft,Tt,X.colorSpace);if(!n.get(_).__hasExternalTextures){let he=Math.max(1,_.width>>ft),lt=Math.max(1,_.height>>ft);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,ft,It,he,lt,_.depth,0,Ft,Tt,null):e.texImage2D(ct,ft,It,he,lt,0,Ft,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Ut(_)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ct,n.get(X).__webglTexture,0,se(_)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,ct,n.get(X).__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(T,_,X){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer&&!_.stencilBuffer){let mt=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(X||Ut(_)){let ct=_.depthTexture;ct&&ct.isDepthTexture&&(ct.type===Ci?mt=i.DEPTH_COMPONENT32F:ct.type===Ri&&(mt=i.DEPTH_COMPONENT24));let ft=se(_);Ut(_)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,mt,_.width,_.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,mt,_.width,_.height)}else i.renderbufferStorage(i.RENDERBUFFER,mt,_.width,_.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,T)}else if(_.depthBuffer&&_.stencilBuffer){let mt=se(_);X&&Ut(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,i.DEPTH24_STENCIL8,_.width,_.height):Ut(_)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,i.DEPTH24_STENCIL8,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,T)}else{let mt=_.isWebGLMultipleRenderTargets===!0?_.texture:[_.texture];for(let ct=0;ct<mt.length;ct++){let ft=mt[ct],Ft=r.convert(ft.format,ft.colorSpace),Tt=r.convert(ft.type),It=E(ft.internalFormat,Ft,Tt,ft.colorSpace),Yt=se(_);X&&Ut(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,It,_.width,_.height):Ut(_)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt,It,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,It,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $t(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(_.depthTexture).__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Q(_.depthTexture,0);let mt=n.get(_.depthTexture).__webglTexture,ct=se(_);if(_.depthTexture.format===ss)Ut(_)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(_.depthTexture.format===$s)Ut(_)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function Zt(T){let _=n.get(T),X=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");$t(_.__webglFramebuffer,T)}else if(X){_.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[mt]),_.__webglDepthbuffer[mt]=i.createRenderbuffer(),le(_.__webglDepthbuffer[mt],T,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer=i.createRenderbuffer(),le(_.__webglDepthbuffer,T,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(T,_,X){let mt=n.get(T);_!==void 0&&Nt(mt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Zt(T)}function G(T){let _=T.texture,X=n.get(T),mt=n.get(_);T.addEventListener("dispose",Y),T.isWebGLMultipleRenderTargets!==!0&&(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=_.version,o.memory.textures++);let ct=T.isWebGLCubeRenderTarget===!0,ft=T.isWebGLMultipleRenderTargets===!0,Ft=p(T)||a;if(ct){X.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(a&&_.mipmaps&&_.mipmaps.length>0){X.__webglFramebuffer[Tt]=[];for(let It=0;It<_.mipmaps.length;It++)X.__webglFramebuffer[Tt][It]=i.createFramebuffer()}else X.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(a&&_.mipmaps&&_.mipmaps.length>0){X.__webglFramebuffer=[];for(let Tt=0;Tt<_.mipmaps.length;Tt++)X.__webglFramebuffer[Tt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ft)if(s.drawBuffers){let Tt=T.texture;for(let It=0,Yt=Tt.length;It<Yt;It++){let he=n.get(Tt[It]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&T.samples>0&&Ut(T)===!1){let Tt=ft?_:[_];X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let It=0;It<Tt.length;It++){let Yt=Tt[It];X.__webglColorRenderbuffer[It]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[It]);let he=r.convert(Yt.format,Yt.colorSpace),lt=r.convert(Yt.type),Se=E(Yt.internalFormat,he,lt,Yt.colorSpace,T.isXRRenderTarget===!0),re=se(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,Se,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,X.__webglColorRenderbuffer[It])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),le(X.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),Z(i.TEXTURE_CUBE_MAP,_,Ft);for(let Tt=0;Tt<6;Tt++)if(a&&_.mipmaps&&_.mipmaps.length>0)for(let It=0;It<_.mipmaps.length;It++)Nt(X.__webglFramebuffer[Tt][It],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It);else Nt(X.__webglFramebuffer[Tt],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);w(_,Ft)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){let Tt=T.texture;for(let It=0,Yt=Tt.length;It<Yt;It++){let he=Tt[It],lt=n.get(he);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),Z(i.TEXTURE_2D,he,Ft),Nt(X.__webglFramebuffer,T,he,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,0),w(he,Ft)&&v(i.TEXTURE_2D)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(a?Tt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Tt,mt.__webglTexture),Z(Tt,_,Ft),a&&_.mipmaps&&_.mipmaps.length>0)for(let It=0;It<_.mipmaps.length;It++)Nt(X.__webglFramebuffer[It],T,_,i.COLOR_ATTACHMENT0,Tt,It);else Nt(X.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,Tt,0);w(_,Ft)&&v(Tt),e.unbindTexture()}T.depthBuffer&&Zt(T)}function Ee(T){let _=p(T)||a,X=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let mt=0,ct=X.length;mt<ct;mt++){let ft=X[mt];if(w(ft,_)){let Ft=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Tt=n.get(ft).__webglTexture;e.bindTexture(Ft,Tt),v(Ft),e.unbindTexture()}}}function qt(T){if(a&&T.samples>0&&Ut(T)===!1){let _=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],X=T.width,mt=T.height,ct=i.COLOR_BUFFER_BIT,ft=[],Ft=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(T),It=T.isWebGLMultipleRenderTargets===!0;if(It)for(let Yt=0;Yt<_.length;Yt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Yt=0;Yt<_.length;Yt++){ft.push(i.COLOR_ATTACHMENT0+Yt),T.depthBuffer&&ft.push(Ft);let he=Tt.__ignoreDepthValues!==void 0?Tt.__ignoreDepthValues:!1;if(he===!1&&(T.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),It&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Yt]),he===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ft]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ft])),It){let lt=n.get(_[Yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,X,mt,0,0,X,mt,ct,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ft)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),It)for(let Yt=0;Yt<_.length;Yt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Yt]);let he=n.get(_[Yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,he,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}}function se(T){return Math.min(s.maxSamples,T.samples)}function Ut(T){let _=n.get(T);return a&&T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ae(T){let _=o.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function Ot(T,_){let X=T.colorSpace,mt=T.format,ct=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===uc||X!==Wn&&X!==Dn&&(Le.getTransfer(X)===Oe?a===!1?t.has("EXT_sRGB")===!0&&mt===Gn?(T.format=uc,T.minFilter=nn,T.generateMipmaps=!1):_=Fa.sRGBToLinear(_):(mt!==Gn||ct!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),_}this.allocateTextureUnit=U,this.resetTextureUnits=st,this.setTexture2D=Q,this.setTexture2DArray=rt,this.setTexture3D=it,this.setTextureCube=et,this.rebindTextures=fe,this.setupRenderTarget=G,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=Ut}function Lg(i,t,e){let n=e.isWebGL2;function s(r,o=Dn){let a,c=Le.getTransfer(o);if(r===Li)return i.UNSIGNED_BYTE;if(r===iu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===su)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Md)return i.BYTE;if(r===bd)return i.SHORT;if(r===Xc)return i.UNSIGNED_SHORT;if(r===nu)return i.INT;if(r===Ri)return i.UNSIGNED_INT;if(r===Ci)return i.FLOAT;if(r===mi)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Sd)return i.ALPHA;if(r===Gn)return i.RGBA;if(r===wd)return i.LUMINANCE;if(r===Td)return i.LUMINANCE_ALPHA;if(r===ss)return i.DEPTH_COMPONENT;if(r===$s)return i.DEPTH_STENCIL;if(r===uc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Or)return i.RED;if(r===ru)return i.RED_INTEGER;if(r===Ed)return i.RG;if(r===au)return i.RG_INTEGER;if(r===ou)return i.RGBA_INTEGER;if(r===Ro||r===Co||r===Po||r===Io)if(c===Oe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Ro)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Co)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Po)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Io)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Ro)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Co)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Po)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Io)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Cl||r===Pl||r===Il||r===Ll)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Cl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Pl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Il)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ll)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===cu)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Nl||r===Dl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Nl)return c===Oe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Dl)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ul||r===Fl||r===Ol||r===zl||r===Bl||r===kl||r===Vl||r===Hl||r===Gl||r===Wl||r===Xl||r===ql||r===Yl||r===Zl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Ul)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Fl)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ol)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===zl)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Bl)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===kl)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Vl)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Hl)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Gl)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Wl)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Xl)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ql)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Yl)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Zl)return c===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Lo||r===Jl||r===Kl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Lo)return c===Oe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Jl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Kl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ad||r===Ql||r===$l||r===jl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Lo)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Ql)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===$l)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===jl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===is?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Ec=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},cn=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ng={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),u=this._getHandJoint(l,y);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,x=.005;l.inputState.pinching&&f>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ac=class extends Fi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,m=null,x=null,y=e.getContextAttributes(),p=null,u=null,w=[],v=[],E=new ie,F=null,I=new _n;I.layers.enable(1),I.viewport=new Ze;let R=new _n;R.layers.enable(2),R.viewport=new Ze;let Y=[I,R],M=new Ec;M.layers.enable(1),M.layers.enable(2);let b=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let at=w[Z];return at===void 0&&(at=new Ar,w[Z]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Z){let at=w[Z];return at===void 0&&(at=new Ar,w[Z]=at),at.getGripSpace()},this.getHand=function(Z){let at=w[Z];return at===void 0&&(at=new Ar,w[Z]=at),at.getHandSpace()};function j(Z){let at=v.indexOf(Z.inputSource);if(at===-1)return;let wt=w[at];wt!==void 0&&(wt.update(Z.inputSource,Z.frame,l||o),wt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function st(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",st),s.removeEventListener("inputsourceschange",U);for(let Z=0;Z<w.length;Z++){let at=v[Z];at!==null&&(v[Z]=null,w[Z].disconnect(at))}b=null,A=null,t.setRenderTarget(p),m=null,f=null,d=null,s=null,u=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(F),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",st),s.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let at={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),u=new Xn(m.framebufferWidth,m.framebufferHeight,{format:Gn,type:Li,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let at=null,wt=null,Bt=null;y.depth&&(Bt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=y.stencil?$s:ss,wt=y.stencil?is:Ri);let Nt={colorFormat:e.RGBA8,depthFormat:Bt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),u=new Xn(f.textureWidth,f.textureHeight,{format:Gn,type:Li,depthTexture:new qa(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0});let le=t.properties.get(u);le.__ignoreDepthValues=f.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(Z){for(let at=0;at<Z.removed.length;at++){let wt=Z.removed[at],Bt=v.indexOf(wt);Bt>=0&&(v[Bt]=null,w[Bt].disconnect(wt))}for(let at=0;at<Z.added.length;at++){let wt=Z.added[at],Bt=v.indexOf(wt);if(Bt===-1){for(let le=0;le<w.length;le++)if(le>=v.length){v.push(wt),Bt=le;break}else if(v[le]===null){v[le]=wt,Bt=le;break}if(Bt===-1)break}let Nt=w[Bt];Nt&&Nt.connect(wt)}}let W=new z,Q=new z;function rt(Z,at,wt){W.setFromMatrixPosition(at.matrixWorld),Q.setFromMatrixPosition(wt.matrixWorld);let Bt=W.distanceTo(Q),Nt=at.projectionMatrix.elements,le=wt.projectionMatrix.elements,$t=Nt[14]/(Nt[10]-1),Zt=Nt[14]/(Nt[10]+1),fe=(Nt[9]+1)/Nt[5],G=(Nt[9]-1)/Nt[5],Ee=(Nt[8]-1)/Nt[0],qt=(le[8]+1)/le[0],se=$t*Ee,Ut=$t*qt,Ae=Bt/(-Ee+qt),Ot=Ae*-Ee;at.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ot),Z.translateZ(Ae),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert();let T=$t+Ae,_=Zt+Ae,X=se-Ot,mt=Ut+(Bt-Ot),ct=fe*Zt/_*T,ft=G*Zt/_*T;Z.projectionMatrix.makePerspective(X,mt,ct,ft,T,_),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}function it(Z,at){at===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(at.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;M.near=R.near=I.near=Z.near,M.far=R.far=I.far=Z.far,(b!==M.near||A!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),b=M.near,A=M.far);let at=Z.parent,wt=M.cameras;it(M,at);for(let Bt=0;Bt<wt.length;Bt++)it(wt[Bt],at);wt.length===2?rt(M,I,R):M.projectionMatrix.copy(I.projectionMatrix),et(Z,M,at)};function et(Z,at,wt){wt===null?Z.matrix.copy(at.matrixWorld):(Z.matrix.copy(wt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(at.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(at.projectionMatrix),Z.projectionMatrixInverse.copy(at.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=dc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)};let ut=null;function gt(Z,at){if(h=at.getViewerPose(l||o),x=at,h!==null){let wt=h.views;m!==null&&(t.setRenderTargetFramebuffer(u,m.framebuffer),t.setRenderTarget(u));let Bt=!1;wt.length!==M.cameras.length&&(M.cameras.length=0,Bt=!0);for(let Nt=0;Nt<wt.length;Nt++){let le=wt[Nt],$t=null;if(m!==null)$t=m.getViewport(le);else{let fe=d.getViewSubImage(f,le);$t=fe.viewport,Nt===0&&(t.setRenderTargetTextures(u,fe.colorTexture,f.ignoreDepthValues?void 0:fe.depthStencilTexture),t.setRenderTarget(u))}let Zt=Y[Nt];Zt===void 0&&(Zt=new _n,Zt.layers.enable(Nt),Zt.viewport=new Ze,Y[Nt]=Zt),Zt.matrix.fromArray(le.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(le.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set($t.x,$t.y,$t.width,$t.height),Nt===0&&(M.matrix.copy(Zt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Bt===!0&&M.cameras.push(Zt)}}for(let wt=0;wt<w.length;wt++){let Bt=v[wt],Nt=w[wt];Bt!==null&&Nt!==void 0&&Nt.update(Bt,at,l||o)}ut&&ut(Z,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),x=null}let At=new mu;At.setAnimationLoop(gt),this.setAnimationLoop=function(Z){ut=Z},this.dispose=function(){}}};function Dg(i,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,pu(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,w,v,E){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),d(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),f(p,u),u.isMeshPhysicalMaterial&&m(p,u,E)):u.isMeshMatcapMaterial?(r(p,u),x(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),y(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?c(p,u,w,v):u.isSpriteMaterial?l(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===un&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===un&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let w=t.get(u).envMap;if(w&&(p.envMap.value=w,p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap){p.lightMap.value=u.lightMap;let v=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=u.lightMapIntensity*v,e(u.lightMap,p.lightMapTransform)}u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function c(p,u,w,v){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*w,p.scale.value=v*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function l(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),t.get(u).envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,w){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===un&&p.clearcoatNormalScale.value.negate())),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,u){u.matcap&&(p.matcap.value=u.matcap)}function y(p,u){let w=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ug(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(w,v){let E=v.program;n.uniformBlockBinding(w,E)}function l(w,v){let E=s[w.id];E===void 0&&(x(w),E=h(w),s[w.id]=E,w.addEventListener("dispose",p));let F=v.program;n.updateUBOMapping(w,F);let I=t.render.frame;r[w.id]!==I&&(f(w),r[w.id]=I)}function h(w){let v=d();w.__bindingPointIndex=v;let E=i.createBuffer(),F=w.__size,I=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,F,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,E),E}function d(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let v=s[w.id],E=w.uniforms,F=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let I=0,R=E.length;I<R;I++){let Y=Array.isArray(E[I])?E[I]:[E[I]];for(let M=0,b=Y.length;M<b;M++){let A=Y[M];if(m(A,I,M,F)===!0){let j=A.__offset,st=Array.isArray(A.value)?A.value:[A.value],U=0;for(let W=0;W<st.length;W++){let Q=st[W],rt=y(Q);typeof Q=="number"||typeof Q=="boolean"?(A.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,j+U,A.__data)):Q.isMatrix3?(A.__data[0]=Q.elements[0],A.__data[1]=Q.elements[1],A.__data[2]=Q.elements[2],A.__data[3]=0,A.__data[4]=Q.elements[3],A.__data[5]=Q.elements[4],A.__data[6]=Q.elements[5],A.__data[7]=0,A.__data[8]=Q.elements[6],A.__data[9]=Q.elements[7],A.__data[10]=Q.elements[8],A.__data[11]=0):(Q.toArray(A.__data,U),U+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,j,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(w,v,E,F){let I=w.value,R=v+"_"+E;if(F[R]===void 0)return typeof I=="number"||typeof I=="boolean"?F[R]=I:F[R]=I.clone(),!0;{let Y=F[R];if(typeof I=="number"||typeof I=="boolean"){if(Y!==I)return F[R]=I,!0}else if(Y.equals(I)===!1)return Y.copy(I),!0}return!1}function x(w){let v=w.uniforms,E=0,F=16;for(let R=0,Y=v.length;R<Y;R++){let M=Array.isArray(v[R])?v[R]:[v[R]];for(let b=0,A=M.length;b<A;b++){let j=M[b],st=Array.isArray(j.value)?j.value:[j.value];for(let U=0,W=st.length;U<W;U++){let Q=st[U],rt=y(Q),it=E%F;it!==0&&F-it<rt.boundary&&(E+=F-it),j.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=E,E+=rt.storage}}}let I=E%F;return I>0&&(E+=F-I),w.__size=E,w.__cache={},this}function y(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function p(w){let v=w.target;v.removeEventListener("dispose",p);let E=o.indexOf(v.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function u(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var Lr=class{constructor(t={}){let{canvas:e=kd(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let m=new Uint32Array(4),x=new Int32Array(4),y=null,p=null,u=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=on,this._useLegacyLights=!1,this.toneMapping=Ii,this.toneMappingExposure=1;let v=this,E=!1,F=0,I=0,R=null,Y=-1,M=null,b=new Ze,A=new Ze,j=null,st=new xe(0),U=0,W=e.width,Q=e.height,rt=1,it=null,et=null,ut=new Ze(0,0,W,Q),gt=new Ze(0,0,W,Q),At=!1,Z=new Wa,at=!1,wt=!1,Bt=null,Nt=new Je,le=new ie,$t=new z,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function fe(){return R===null?rt:1}let G=n;function Ee(S,k){for(let q=0;q<S.length;q++){let H=S[q],V=e.getContext(H,k);if(V!==null)return V}return null}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",yt,!1),G===null){let k=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&k.shift(),G=Ee(k,S),G===null)throw Ee(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&G instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),G.getShaderPrecisionFormat===void 0&&(G.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let qt,se,Ut,Ae,Ot,T,_,X,mt,ct,ft,Ft,Tt,It,Yt,he,lt,Se,re,jt,Gt,Lt,Qt,ve;function ze(){qt=new t0(G),se=new Zm(G,qt,t),qt.init(se),Lt=new Lg(G,qt,se),Ut=new Pg(G,qt,se),Ae=new i0(G),Ot=new vg,T=new Ig(G,qt,Ut,Ot,se,Lt,Ae),_=new Km(v),X=new jm(v),mt=new uf(G,se),Qt=new qm(G,qt,mt,se),ct=new e0(G,mt,Ae,Qt),ft=new o0(G,ct,mt,Ae),re=new a0(G,se,T),he=new Jm(Ot),Ft=new xg(v,_,X,qt,se,Qt,he),Tt=new Dg(v,Ot),It=new yg,Yt=new Eg(qt,se),Se=new Xm(v,_,X,Ut,ft,f,c),lt=new Cg(v,ft,se),ve=new Ug(G,Ae,se,Ut),jt=new Ym(G,qt,Ae,se),Gt=new n0(G,qt,Ae,se),Ae.programs=Ft.programs,v.capabilities=se,v.extensions=qt,v.properties=Ot,v.renderLists=It,v.shadowMap=lt,v.state=Ut,v.info=Ae}ze();let ae=new Ac(v,G);this.xr=ae,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let S=qt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=qt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(S){S!==void 0&&(rt=S,this.setSize(W,Q,!1))},this.getSize=function(S){return S.set(W,Q)},this.setSize=function(S,k,q=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=S,Q=k,e.width=Math.floor(S*rt),e.height=Math.floor(k*rt),q===!0&&(e.style.width=S+"px",e.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(W*rt,Q*rt).floor()},this.setDrawingBufferSize=function(S,k,q){W=S,Q=k,rt=q,e.width=Math.floor(S*q),e.height=Math.floor(k*q),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(b)},this.getViewport=function(S){return S.copy(ut)},this.setViewport=function(S,k,q,H){S.isVector4?ut.set(S.x,S.y,S.z,S.w):ut.set(S,k,q,H),Ut.viewport(b.copy(ut).multiplyScalar(rt).floor())},this.getScissor=function(S){return S.copy(gt)},this.setScissor=function(S,k,q,H){S.isVector4?gt.set(S.x,S.y,S.z,S.w):gt.set(S,k,q,H),Ut.scissor(A.copy(gt).multiplyScalar(rt).floor())},this.getScissorTest=function(){return At},this.setScissorTest=function(S){Ut.setScissorTest(At=S)},this.setOpaqueSort=function(S){it=S},this.setTransparentSort=function(S){et=S},this.getClearColor=function(S){return S.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor.apply(Se,arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha.apply(Se,arguments)},this.clear=function(S=!0,k=!0,q=!0){let H=0;if(S){let V=!1;if(R!==null){let Et=R.texture.format;V=Et===ou||Et===au||Et===ru}if(V){let Et=R.texture.type,Rt=Et===Li||Et===Ri||Et===Xc||Et===is||Et===iu||Et===su,Jt=Se.getClearColor(),Kt=Se.getClearAlpha(),te=Jt.r,oe=Jt.g,ee=Jt.b;Rt?(m[0]=te,m[1]=oe,m[2]=ee,m[3]=Kt,G.clearBufferuiv(G.COLOR,0,m)):(x[0]=te,x[1]=oe,x[2]=ee,x[3]=Kt,G.clearBufferiv(G.COLOR,0,x))}else H|=G.COLOR_BUFFER_BIT}k&&(H|=G.DEPTH_BUFFER_BIT),q&&(H|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),It.dispose(),Yt.dispose(),Ot.dispose(),_.dispose(),X.dispose(),ft.dispose(),Qt.dispose(),ve.dispose(),Ft.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",$e),ae.removeEventListener("sessionend",Re),Bt&&(Bt.dispose(),Bt=null),je.stop()};function xt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let S=Ae.autoReset,k=lt.enabled,q=lt.autoUpdate,H=lt.needsUpdate,V=lt.type;ze(),Ae.autoReset=S,lt.enabled=k,lt.autoUpdate=q,lt.needsUpdate=H,lt.type=V}function yt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function vt(S){let k=S.target;k.removeEventListener("dispose",vt),Wt(k)}function Wt(S){Xt(S),Ot.remove(S)}function Xt(S){let k=Ot.get(S).programs;k!==void 0&&(k.forEach(function(q){Ft.releaseProgram(q)}),S.isShaderMaterial&&Ft.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,q,H,V,Et){k===null&&(k=Zt);let Rt=V.isMesh&&V.matrixWorld.determinant()<0,Jt=yi(S,k,q,H,V);Ut.setMaterial(H,Rt);let Kt=q.index,te=1;if(H.wireframe===!0){if(Kt=ct.getWireframeAttribute(q),Kt===void 0)return;te=2}let oe=q.drawRange,ee=q.attributes.position,He=oe.start*te,De=(oe.start+oe.count)*te;Et!==null&&(He=Math.max(He,Et.start*te),De=Math.min(De,(Et.start+Et.count)*te)),Kt!==null?(He=Math.max(He,0),De=Math.min(De,Kt.count)):ee!=null&&(He=Math.max(He,0),De=Math.min(De,ee.count));let Xe=De-He;if(Xe<0||Xe===1/0)return;Qt.setup(V,H,Jt,q,Kt);let wn,Fe=jt;if(Kt!==null&&(wn=mt.get(Kt),Fe=Gt,Fe.setIndex(wn)),V.isMesh)H.wireframe===!0?(Ut.setLineWidth(H.wireframeLinewidth*fe()),Fe.setMode(G.LINES)):Fe.setMode(G.TRIANGLES);else if(V.isLine){let ne=H.linewidth;ne===void 0&&(ne=1),Ut.setLineWidth(ne*fe()),V.isLineSegments?Fe.setMode(G.LINES):V.isLineLoop?Fe.setMode(G.LINE_LOOP):Fe.setMode(G.LINE_STRIP)}else V.isPoints?Fe.setMode(G.POINTS):V.isSprite&&Fe.setMode(G.TRIANGLES);if(V.isBatchedMesh)Fe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)Fe.renderInstances(He,Xe,V.count);else if(q.isInstancedBufferGeometry){let ne=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,cr=Math.min(q.instanceCount,ne);Fe.renderInstances(He,Xe,cr)}else Fe.render(He,Xe)};function me(S,k,q){S.transparent===!0&&S.side===We&&S.forceSinglePass===!1?(S.side=un,S.needsUpdate=!0,fs(S,k,q),S.side=Di,S.needsUpdate=!0,fs(S,k,q),S.side=We):fs(S,k,q)}this.compile=function(S,k,q=null){q===null&&(q=S),p=Yt.get(q),p.init(),w.push(p),q.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),S!==q&&S.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights(v._useLegacyLights);let H=new Set;return S.traverse(function(V){let Et=V.material;if(Et)if(Array.isArray(Et))for(let Rt=0;Rt<Et.length;Rt++){let Jt=Et[Rt];me(Jt,q,V),H.add(Jt)}else me(Et,q,V),H.add(Et)}),w.pop(),p=null,H},this.compileAsync=function(S,k,q=null){let H=this.compile(S,k,q);return new Promise(V=>{function Et(){if(H.forEach(function(Rt){Ot.get(Rt).currentProgram.isReady()&&H.delete(Rt)}),H.size===0){V(S);return}setTimeout(Et,10)}qt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let ge=null;function we(S){ge&&ge(S)}function $e(){je.stop()}function Re(){je.start()}let je=new mu;je.setAnimationLoop(we),typeof self!="undefined"&&je.setContext(self),this.setAnimationLoop=function(S){ge=S,ae.setAnimationLoop(S),S===null?je.stop():je.start()},ae.addEventListener("sessionstart",$e),ae.addEventListener("sessionend",Re),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(k),k=ae.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,k,R),p=Yt.get(S,w.length),p.init(),w.push(p),Nt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Z.setFromProjectionMatrix(Nt),wt=this.localClippingEnabled,at=he.init(this.clippingPlanes,wt),y=It.get(S,u.length),y.init(),u.push(y),dn(S,k,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(it,et),this.info.render.frame++,at===!0&&he.beginShadows();let q=p.state.shadowsArray;if(lt.render(q,S,k),at===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset(),Se.render(y,S),p.setupLights(v._useLegacyLights),k.isArrayCamera){let H=k.cameras;for(let V=0,Et=H.length;V<Et;V++){let Rt=H[V];_i(y,S,Rt,Rt.viewport)}}else _i(y,S,k);R!==null&&(T.updateMultisampleRenderTarget(R),T.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(v,S,k),Qt.resetDefaultState(),Y=-1,M=null,w.pop(),w.length>0?p=w[w.length-1]:p=null,u.pop(),u.length>0?y=u[u.length-1]:y=null};function dn(S,k,q,H){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Z.intersectsSprite(S)){H&&$t.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Nt);let Rt=ft.update(S),Jt=S.material;Jt.visible&&y.push(S,Rt,Jt,q,$t.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Z.intersectsObject(S))){let Rt=ft.update(S),Jt=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),$t.copy(S.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),$t.copy(Rt.boundingSphere.center)),$t.applyMatrix4(S.matrixWorld).applyMatrix4(Nt)),Array.isArray(Jt)){let Kt=Rt.groups;for(let te=0,oe=Kt.length;te<oe;te++){let ee=Kt[te],He=Jt[ee.materialIndex];He&&He.visible&&y.push(S,Rt,He,q,$t.z,ee)}}else Jt.visible&&y.push(S,Rt,Jt,q,$t.z,null)}}let Et=S.children;for(let Rt=0,Jt=Et.length;Rt<Jt;Rt++)dn(Et[Rt],k,q,H)}function _i(S,k,q,H){let V=S.opaque,Et=S.transmissive,Rt=S.transparent;p.setupLightsView(q),at===!0&&he.setGlobalState(v.clippingPlanes,q),Et.length>0&&zr(V,Et,k,q),H&&Ut.viewport(b.copy(H)),V.length>0&&Un(V,k,q),Et.length>0&&Un(Et,k,q),Rt.length>0&&Un(Rt,k,q),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function zr(S,k,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;let Et=se.isWebGL2;Bt===null&&(Bt=new Xn(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")?mi:Li,minFilter:Cr,samples:Et?4:0})),v.getDrawingBufferSize(le),Et?Bt.setSize(le.x,le.y):Bt.setSize(fc(le.x),fc(le.y));let Rt=v.getRenderTarget();v.setRenderTarget(Bt),v.getClearColor(st),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear();let Jt=v.toneMapping;v.toneMapping=Ii,Un(S,q,H),T.updateMultisampleRenderTarget(Bt),T.updateRenderTargetMipmap(Bt);let Kt=!1;for(let te=0,oe=k.length;te<oe;te++){let ee=k[te],He=ee.object,De=ee.geometry,Xe=ee.material,wn=ee.group;if(Xe.side===We&&He.layers.test(H.layers)){let Fe=Xe.side;Xe.side=un,Xe.needsUpdate=!0,ds(He,q,H,De,Xe,wn),Xe.side=Fe,Xe.needsUpdate=!0,Kt=!0}}Kt===!0&&(T.updateMultisampleRenderTarget(Bt),T.updateRenderTargetMipmap(Bt)),v.setRenderTarget(Rt),v.setClearColor(st,U),v.toneMapping=Jt}function Un(S,k,q){let H=k.isScene===!0?k.overrideMaterial:null;for(let V=0,Et=S.length;V<Et;V++){let Rt=S[V],Jt=Rt.object,Kt=Rt.geometry,te=H===null?Rt.material:H,oe=Rt.group;Jt.layers.test(q.layers)&&ds(Jt,k,q,Kt,te,oe)}}function ds(S,k,q,H,V,Et){S.onBeforeRender(v,k,q,H,V,Et),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(v,k,q,H,S,Et),V.transparent===!0&&V.side===We&&V.forceSinglePass===!1?(V.side=un,V.needsUpdate=!0,v.renderBufferDirect(q,k,H,V,S,Et),V.side=Di,V.needsUpdate=!0,v.renderBufferDirect(q,k,H,V,S,Et),V.side=We):v.renderBufferDirect(q,k,H,V,S,Et),S.onAfterRender(v,k,q,H,V,Et)}function fs(S,k,q){k.isScene!==!0&&(k=Zt);let H=Ot.get(S),V=p.state.lights,Et=p.state.shadowsArray,Rt=V.state.version,Jt=Ft.getParameters(S,V.state,Et,k,q),Kt=Ft.getProgramCacheKey(Jt),te=H.programs;H.environment=S.isMeshStandardMaterial?k.environment:null,H.fog=k.fog,H.envMap=(S.isMeshStandardMaterial?X:_).get(S.envMap||H.environment),te===void 0&&(S.addEventListener("dispose",vt),te=new Map,H.programs=te);let oe=te.get(Kt);if(oe!==void 0){if(H.currentProgram===oe&&H.lightsStateVersion===Rt)return ki(S,Jt),oe}else Jt.uniforms=Ft.getUniforms(S),S.onBuild(q,Jt,v),S.onBeforeCompile(Jt,v),oe=Ft.acquireProgram(Jt,Kt),te.set(Kt,oe),H.uniforms=Jt.uniforms;let ee=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ee.clippingPlanes=he.uniform),ki(S,Jt),H.needsLights=jn(S),H.lightsStateVersion=Rt,H.needsLights&&(ee.ambientLightColor.value=V.state.ambient,ee.lightProbe.value=V.state.probe,ee.directionalLights.value=V.state.directional,ee.directionalLightShadows.value=V.state.directionalShadow,ee.spotLights.value=V.state.spot,ee.spotLightShadows.value=V.state.spotShadow,ee.rectAreaLights.value=V.state.rectArea,ee.ltc_1.value=V.state.rectAreaLTC1,ee.ltc_2.value=V.state.rectAreaLTC2,ee.pointLights.value=V.state.point,ee.pointLightShadows.value=V.state.pointShadow,ee.hemisphereLights.value=V.state.hemi,ee.directionalShadowMap.value=V.state.directionalShadowMap,ee.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ee.spotShadowMap.value=V.state.spotShadowMap,ee.spotLightMatrix.value=V.state.spotLightMatrix,ee.spotLightMap.value=V.state.spotLightMap,ee.pointShadowMap.value=V.state.pointShadowMap,ee.pointShadowMatrix.value=V.state.pointShadowMatrix),H.currentProgram=oe,H.uniformsList=null,oe}function Bi(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=Zs.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function ki(S,k){let q=Ot.get(S);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function yi(S,k,q,H,V){k.isScene!==!0&&(k=Zt),T.resetTextureUnits();let Et=k.fog,Rt=H.isMeshStandardMaterial?k.environment:null,Jt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Wn,Kt=(H.isMeshStandardMaterial?X:_).get(H.envMap||Rt),te=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,oe=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ee=!!q.morphAttributes.position,He=!!q.morphAttributes.normal,De=!!q.morphAttributes.color,Xe=Ii;H.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Xe=v.toneMapping);let wn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Fe=wn!==void 0?wn.length:0,ne=Ot.get(H),cr=p.state.lights;if(at===!0&&(wt===!0||S!==M)){let sn=S===M&&H.id===Y;he.setState(H,S,sn)}let Be=!1;H.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==cr.state.version||ne.outputColorSpace!==Jt||V.isBatchedMesh&&ne.batching===!1||!V.isBatchedMesh&&ne.batching===!0||V.isInstancedMesh&&ne.instancing===!1||!V.isInstancedMesh&&ne.instancing===!0||V.isSkinnedMesh&&ne.skinning===!1||!V.isSkinnedMesh&&ne.skinning===!0||V.isInstancedMesh&&ne.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&ne.instancingColor===!1&&V.instanceColor!==null||ne.envMap!==Kt||H.fog===!0&&ne.fog!==Et||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==he.numPlanes||ne.numIntersection!==he.numIntersection)||ne.vertexAlphas!==te||ne.vertexTangents!==oe||ne.morphTargets!==ee||ne.morphNormals!==He||ne.morphColors!==De||ne.toneMapping!==Xe||se.isWebGL2===!0&&ne.morphTargetsCount!==Fe)&&(Be=!0):(Be=!0,ne.__version=H.version);let ti=ne.currentProgram;Be===!0&&(ti=fs(H,k,V));let kr=!1,In=!1,ps=!1,qe=ti.getUniforms(),ei=ne.uniforms;if(Ut.useProgram(ti.program)&&(kr=!0,In=!0,ps=!0),H.id!==Y&&(Y=H.id,In=!0),kr||M!==S){qe.setValue(G,"projectionMatrix",S.projectionMatrix),qe.setValue(G,"viewMatrix",S.matrixWorldInverse);let sn=qe.map.cameraPosition;sn!==void 0&&sn.setValue(G,$t.setFromMatrixPosition(S.matrixWorld)),se.logarithmicDepthBuffer&&qe.setValue(G,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&qe.setValue(G,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,In=!0,ps=!0)}if(V.isSkinnedMesh){qe.setOptional(G,V,"bindMatrix"),qe.setOptional(G,V,"bindMatrixInverse");let sn=V.skeleton;sn&&(se.floatVertexTextures?(sn.boneTexture===null&&sn.computeBoneTexture(),qe.setValue(G,"boneTexture",sn.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}V.isBatchedMesh&&(qe.setOptional(G,V,"batchingTexture"),qe.setValue(G,"batchingTexture",V._matricesTexture,T));let lr=q.morphAttributes;if((lr.position!==void 0||lr.normal!==void 0||lr.color!==void 0&&se.isWebGL2===!0)&&re.update(V,q,ti),(In||ne.receiveShadow!==V.receiveShadow)&&(ne.receiveShadow=V.receiveShadow,qe.setValue(G,"receiveShadow",V.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(ei.envMap.value=Kt,ei.flipEnvMap.value=Kt.isCubeTexture&&Kt.isRenderTargetTexture===!1?-1:1),In&&(qe.setValue(G,"toneMappingExposure",v.toneMappingExposure),ne.needsLights&&Br(ei,ps),Et&&H.fog===!0&&Tt.refreshFogUniforms(ei,Et),Tt.refreshMaterialUniforms(ei,H,rt,Q,Bt),Zs.upload(G,Bi(ne),ei,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Zs.upload(G,Bi(ne),ei,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&qe.setValue(G,"center",V.center),qe.setValue(G,"modelViewMatrix",V.modelViewMatrix),qe.setValue(G,"normalMatrix",V.normalMatrix),qe.setValue(G,"modelMatrix",V.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let sn=H.uniformsGroups;for(let Vi=0,ms=sn.length;Vi<ms;Vi++)if(se.isWebGL2){let Vr=sn[Vi];ve.update(Vr,ti),ve.bind(Vr,ti)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ti}function Br(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function jn(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,k,q){Ot.get(S.texture).__webglTexture=k,Ot.get(S.depthTexture).__webglTexture=q;let H=Ot.get(S);H.__hasExternalTextures=!0,H.__hasExternalTextures&&(H.__autoAllocateDepthBuffer=q===void 0,H.__autoAllocateDepthBuffer||qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,k){let q=Ot.get(S);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,q=0){R=S,F=k,I=q;let H=!0,V=null,Et=!1,Rt=!1;if(S){let Kt=Ot.get(S);Kt.__useDefaultFramebuffer!==void 0?(Ut.bindFramebuffer(G.FRAMEBUFFER,null),H=!1):Kt.__webglFramebuffer===void 0?T.setupRenderTarget(S):Kt.__hasExternalTextures&&T.rebindTextures(S,Ot.get(S.texture).__webglTexture,Ot.get(S.depthTexture).__webglTexture);let te=S.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Rt=!0);let oe=Ot.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(oe[k])?V=oe[k][q]:V=oe[k],Et=!0):se.isWebGL2&&S.samples>0&&T.useMultisampledRTT(S)===!1?V=Ot.get(S).__webglMultisampledFramebuffer:Array.isArray(oe)?V=oe[q]:V=oe,b.copy(S.viewport),A.copy(S.scissor),j=S.scissorTest}else b.copy(ut).multiplyScalar(rt).floor(),A.copy(gt).multiplyScalar(rt).floor(),j=At;if(Ut.bindFramebuffer(G.FRAMEBUFFER,V)&&se.drawBuffers&&H&&Ut.drawBuffers(S,V),Ut.viewport(b),Ut.scissor(A),Ut.setScissorTest(j),Et){let Kt=Ot.get(S.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+k,Kt.__webglTexture,q)}else if(Rt){let Kt=Ot.get(S.texture),te=k||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Kt.__webglTexture,q||0,te)}Y=-1},this.readRenderTargetPixels=function(S,k,q,H,V,Et,Rt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=Ot.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Rt!==void 0&&(Jt=Jt[Rt]),Jt){Ut.bindFramebuffer(G.FRAMEBUFFER,Jt);try{let Kt=S.texture,te=Kt.format,oe=Kt.type;if(te!==Gn&&Lt.convert(te)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ee=oe===mi&&(qt.has("EXT_color_buffer_half_float")||se.isWebGL2&&qt.has("EXT_color_buffer_float"));if(oe!==Li&&Lt.convert(oe)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_TYPE)&&!(oe===Ci&&(se.isWebGL2||qt.has("OES_texture_float")||qt.has("WEBGL_color_buffer_float")))&&!ee){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-H&&q>=0&&q<=S.height-V&&G.readPixels(k,q,H,V,Lt.convert(te),Lt.convert(oe),Et)}finally{let Kt=R!==null?Ot.get(R).__webglFramebuffer:null;Ut.bindFramebuffer(G.FRAMEBUFFER,Kt)}}},this.copyFramebufferToTexture=function(S,k,q=0){let H=Math.pow(2,-q),V=Math.floor(k.image.width*H),Et=Math.floor(k.image.height*H);T.setTexture2D(k,0),G.copyTexSubImage2D(G.TEXTURE_2D,q,0,0,S.x,S.y,V,Et),Ut.unbindTexture()},this.copyTextureToTexture=function(S,k,q,H=0){let V=k.image.width,Et=k.image.height,Rt=Lt.convert(q.format),Jt=Lt.convert(q.type);T.setTexture2D(q,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,q.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,q.unpackAlignment),k.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,H,S.x,S.y,V,Et,Rt,Jt,k.image.data):k.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,H,S.x,S.y,k.mipmaps[0].width,k.mipmaps[0].height,Rt,k.mipmaps[0].data):G.texSubImage2D(G.TEXTURE_2D,H,S.x,S.y,Rt,Jt,k.image),H===0&&q.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),Ut.unbindTexture()},this.copyTextureToTexture3D=function(S,k,q,H,V=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Et=S.max.x-S.min.x+1,Rt=S.max.y-S.min.y+1,Jt=S.max.z-S.min.z+1,Kt=Lt.convert(H.format),te=Lt.convert(H.type),oe;if(H.isData3DTexture)T.setTexture3D(H,0),oe=G.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)T.setTexture2DArray(H,0),oe=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let ee=G.getParameter(G.UNPACK_ROW_LENGTH),He=G.getParameter(G.UNPACK_IMAGE_HEIGHT),De=G.getParameter(G.UNPACK_SKIP_PIXELS),Xe=G.getParameter(G.UNPACK_SKIP_ROWS),wn=G.getParameter(G.UNPACK_SKIP_IMAGES),Fe=q.isCompressedTexture?q.mipmaps[V]:q.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,Fe.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Fe.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,S.min.x),G.pixelStorei(G.UNPACK_SKIP_ROWS,S.min.y),G.pixelStorei(G.UNPACK_SKIP_IMAGES,S.min.z),q.isDataTexture||q.isData3DTexture?G.texSubImage3D(oe,V,k.x,k.y,k.z,Et,Rt,Jt,Kt,te,Fe.data):q.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),G.compressedTexSubImage3D(oe,V,k.x,k.y,k.z,Et,Rt,Jt,Kt,Fe.data)):G.texSubImage3D(oe,V,k.x,k.y,k.z,Et,Rt,Jt,Kt,te,Fe),G.pixelStorei(G.UNPACK_ROW_LENGTH,ee),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,He),G.pixelStorei(G.UNPACK_SKIP_PIXELS,De),G.pixelStorei(G.UNPACK_SKIP_ROWS,Xe),G.pixelStorei(G.UNPACK_SKIP_IMAGES,wn),V===0&&H.generateMipmaps&&G.generateMipmap(oe),Ut.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),Ut.unbindTexture()},this.resetState=function(){F=0,I=0,R=null,Ut.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===qc?"display-p3":"srgb",e.unpackColorSpace=Le.workingColorSpace===ja?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===on?rs:lu}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===rs?on:Wn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Rc=class extends Lr{};Rc.prototype.isWebGL1Renderer=!0;var ls=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Cc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=hc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new z,Ya=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=di(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=di(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=di(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=di(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},er=class extends gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ks,Sr=new z,Vs=new z,Hs=new z,Gs=new ie,wr=new ie,Mu=new Je,Ma=new z,Tr=new z,ba=new z,Gh=new ie,sc=new ie,Wh=new ie,Nr=class extends Sn{constructor(t=new er){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new Ie;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Cc(e,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new Ya(n,3,0,!1)),ks.setAttribute("uv",new Ya(n,2,3,!1))}this.geometry=ks,this.material=t,this.center=new ie(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),Mu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Hs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Sa(Ma.set(-.5,-.5,0),Hs,o,Vs,s,r),Sa(Tr.set(.5,-.5,0),Hs,o,Vs,s,r),Sa(ba.set(.5,.5,0),Hs,o,Vs,s,r),Gh.set(0,0),sc.set(1,0),Wh.set(1,1);let a=t.ray.intersectTriangle(Ma,Tr,ba,!1,Sr);if(a===null&&(Sa(Tr.set(-.5,.5,0),Hs,o,Vs,s,r),sc.set(0,1),a=t.ray.intersectTriangle(Ma,ba,Tr,!1,Sr),a===null))return;let c=t.ray.origin.distanceTo(Sr);c<t.near||c>t.far||e.push({distance:c,point:Sr.clone(),uv:ns.getInterpolation(Sr,Ma,Tr,ba,Gh,sc,Wh,new ie),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Sa(i,t,e,n,s,r){Gs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(wr.x=r*Gs.x-s*Gs.y,wr.y=s*Gs.x+r*Gs.y):wr.copy(Gs),i.copy(t),i.x+=wr.x,i.y+=wr.y,i.applyMatrix4(Mu)}var Dr=class extends Pn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=an,h=an,d,f){super(null,o,a,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ur=class extends gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Xh=new z,qh=new z,Yh=new Je,rc=new js,wa=new os,Pc=class extends Sn{constructor(t=new Ie,e=new Ur){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Xh.fromBufferAttribute(e,s-1),qh.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Xh.distanceTo(qh);t.setAttribute("lineDistance",new be(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,t.ray.intersectsSphere(wa)===!1)return;Yh.copy(s).invert(),rc.copy(t.ray).applyMatrix4(Yh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new z,h=new z,d=new z,f=new z,m=this.isLineSegments?2:1,x=n.index,p=n.attributes.position;if(x!==null){let u=Math.max(0,o.start),w=Math.min(x.count,o.start+o.count);for(let v=u,E=w-1;v<E;v+=m){let F=x.getX(v),I=x.getX(v+1);if(l.fromBufferAttribute(p,F),h.fromBufferAttribute(p,I),rc.distanceSqToSegment(l,h,f,d)>c)continue;f.applyMatrix4(this.matrixWorld);let Y=t.ray.origin.distanceTo(f);Y<t.near||Y>t.far||e.push({distance:Y,point:d.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let u=Math.max(0,o.start),w=Math.min(p.count,o.start+o.count);for(let v=u,E=w-1;v<E;v+=m){if(l.fromBufferAttribute(p,v),h.fromBufferAttribute(p,v+1),rc.distanceSqToSegment(l,h,f,d)>c)continue;f.applyMatrix4(this.matrixWorld);let I=t.ray.origin.distanceTo(f);I<t.near||I>t.far||e.push({distance:I,point:d.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Zh=new z,Jh=new z,Za=class extends Pc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Zh.fromBufferAttribute(e,s),Jh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zh.distanceTo(Jh);t.setAttribute("lineDistance",new be(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ic=class extends gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Kh=new Je,Lc=new js,Ta=new os,Ea=new z,nr=class extends Sn{constructor(t=new Ie,e=new Ic){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,t.ray.intersectsSphere(Ta)===!1)return;Kh.copy(s).invert(),Lc.copy(t.ray).applyMatrix4(Kh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let x=f,y=m;x<y;x++){let p=l.getX(x);Ea.fromBufferAttribute(d,p),Qh(Ea,p,c,s,t,e,this)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,y=m;x<y;x++)Ea.fromBufferAttribute(d,x),Qh(Ea,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qh(i,t,e,n,s,r,o){let a=Lc.distanceSqToPoint(i);if(a<e){let c=new z;Lc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var zi=class extends Pn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ir=class i extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],m=[],x=0,y=[],p=n/2,u=0;w(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(f,3)),this.setAttribute("uv",new be(m,2));function w(){let E=new z,F=new z,I=0,R=(e-t)/n;for(let Y=0;Y<=r;Y++){let M=[],b=Y/r,A=b*(e-t)+t;for(let j=0;j<=s;j++){let st=j/s,U=st*c+a,W=Math.sin(U),Q=Math.cos(U);F.x=A*W,F.y=-b*n+p,F.z=A*Q,d.push(F.x,F.y,F.z),E.set(W,R,Q).normalize(),f.push(E.x,E.y,E.z),m.push(st,1-b),M.push(x++)}y.push(M)}for(let Y=0;Y<s;Y++)for(let M=0;M<r;M++){let b=y[M][Y],A=y[M+1][Y],j=y[M+1][Y+1],st=y[M][Y+1];h.push(b,A,st),h.push(A,j,st),I+=6}l.addGroup(u,I,0),u+=I}function v(E){let F=x,I=new ie,R=new z,Y=0,M=E===!0?t:e,b=E===!0?1:-1;for(let j=1;j<=s;j++)d.push(0,p*b,0),f.push(0,b,0),m.push(.5,.5),x++;let A=x;for(let j=0;j<=s;j++){let U=j/s*c+a,W=Math.cos(U),Q=Math.sin(U);R.x=M*Q,R.y=p*b,R.z=M*W,d.push(R.x,R.y,R.z),f.push(0,b,0),I.x=W*.5+.5,I.y=Q*.5*b+.5,m.push(I.x,I.y),x++}for(let j=0;j<s;j++){let st=F+j,U=A+j;E===!0?h.push(U,U+1,st):h.push(U+1,U,st),Y+=3}l.addGroup(u,Y,E===!0?1:2),u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ja=class i extends ir{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Nc=class i extends Ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new be(r,3)),this.setAttribute("normal",new be(r.slice(),3)),this.setAttribute("uv",new be(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let v=new z,E=new z,F=new z;for(let I=0;I<e.length;I+=3)m(e[I+0],v),m(e[I+1],E),m(e[I+2],F),c(v,E,F,w)}function c(w,v,E,F){let I=F+1,R=[];for(let Y=0;Y<=I;Y++){R[Y]=[];let M=w.clone().lerp(E,Y/I),b=v.clone().lerp(E,Y/I),A=I-Y;for(let j=0;j<=A;j++)j===0&&Y===I?R[Y][j]=M:R[Y][j]=M.clone().lerp(b,j/A)}for(let Y=0;Y<I;Y++)for(let M=0;M<2*(I-Y)-1;M++){let b=Math.floor(M/2);M%2===0?(f(R[Y][b+1]),f(R[Y+1][b]),f(R[Y][b])):(f(R[Y][b+1]),f(R[Y+1][b+1]),f(R[Y+1][b]))}}function l(w){let v=new z;for(let E=0;E<r.length;E+=3)v.x=r[E+0],v.y=r[E+1],v.z=r[E+2],v.normalize().multiplyScalar(w),r[E+0]=v.x,r[E+1]=v.y,r[E+2]=v.z}function h(){let w=new z;for(let v=0;v<r.length;v+=3){w.x=r[v+0],w.y=r[v+1],w.z=r[v+2];let E=p(w)/2/Math.PI+.5,F=u(w)/Math.PI+.5;o.push(E,1-F)}x(),d()}function d(){for(let w=0;w<o.length;w+=6){let v=o[w+0],E=o[w+2],F=o[w+4],I=Math.max(v,E,F),R=Math.min(v,E,F);I>.9&&R<.1&&(v<.2&&(o[w+0]+=1),E<.2&&(o[w+2]+=1),F<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function m(w,v){let E=w*3;v.x=t[E+0],v.y=t[E+1],v.z=t[E+2]}function x(){let w=new z,v=new z,E=new z,F=new z,I=new ie,R=new ie,Y=new ie;for(let M=0,b=0;M<r.length;M+=9,b+=6){w.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),E.set(r[M+6],r[M+7],r[M+8]),I.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),Y.set(o[b+4],o[b+5]),F.copy(w).add(v).add(E).divideScalar(3);let A=p(F);y(I,b+0,w,A),y(R,b+2,v,A),y(Y,b+4,E,A)}}function y(w,v,E,F){F<0&&w.x===1&&(o[v]=w.x-1),E.x===0&&E.z===0&&(o[v]=F/2/Math.PI+.5)}function p(w){return Math.atan2(w.z,-w.x)}function u(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Ka=class i extends Nc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};function Aa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var sr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dc=class extends sr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:th,endingEnd:th}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case eh:r=t,a=2*e-n;break;case nh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case eh:o=t,c=2*n-e;break;case nh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),y=x*x,p=y*x,u=-f*p+2*f*y-f*x,w=(1+f)*p+(-1.5-2*f)*y+(-.5+f)*x+1,v=(-1-m)*p+(1.5+m)*y+.5*x,E=m*p-m*y;for(let F=0;F!==a;++F)r[F]=u*o[h+F]+w*o[l+F]+v*o[c+F]+E*o[d+F];return r}},Uc=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*h;return r}},Fc=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Aa(e,this.TimeBufferType),this.values=Aa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Aa(t.times,Array),values:Aa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ca:e=this.InterpolantFactoryMethodDiscrete;break;case Pa:e=this.InterpolantFactoryMethodLinear;break;case No:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return Pa;case this.InterpolantFactoryMethodSmooth:return No}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Fg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===No,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,f=d-n,m=d+n;for(let x=0;x!==n;++x){let y=e[d+x];if(y!==e[f+x]||y!==e[m+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let m=0;m!==n;++m)e[f+m]=e[d+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Pa;var hs=class extends qn{};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Ca;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends qn{};Oc.prototype.ValueTypeName="color";var zc=class extends qn{};zc.prototype.ValueTypeName="number";var Bc=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Oi.slerpFlat(r,0,o,l-a,o,l,c);return r}},Fr=class extends qn{InterpolantFactoryMethodLinear(t){return new Bc(this.times,this.values,this.getValueSize(),t)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.DefaultInterpolation=Pa;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends qn{};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Ca;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends qn{};kc.prototype.ValueTypeName="vector";var Vc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let m=l[d],x=l[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null}}},Og=new Vc,Hc=class{constructor(t){this.manager=t!==void 0?t:Og,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zc="\\[\\]\\.:\\/",zg=new RegExp("["+Zc+"]","g"),Jc="[^"+Zc+"]",Bg="[^"+Zc.replace("\\.","")+"]",kg=/((?:WC+[\/:])*)/.source.replace("WC",Jc),Vg=/(WCOD+)?/.source.replace("WCOD",Bg),Hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),Gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),Wg=new RegExp("^"+kg+Vg+Hg+Gg+"$"),Xg=["material","materials","bones","map"],Gc=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zg,"")}static parseTrackName(t){let e=Wg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Gc;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kg=new Float32Array(1);var Qa=class{constructor(t,e,n=0,s=1/0){this.ray=new js(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Wc(t,this,n,e),n.sort($h),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Wc(t[s],this,n,e);return n.sort($h),n}};function $h(i,t){return i.distance-t.distance}function Wc(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)Wc(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var bu="Bkg66AYpQkQPtSM4HZhIGzikX5x8qTlvkMYoNzsoTThrQTx46zdW9EAlp1FuB0hTXxGZrkoYJD+JCkq+A5YkqlARsdOdDFU+uoRDplUQDTF7F1nCJY8g8F0R5K9p2mDiuVLcJ2OL6fTf1WQ3e4gdq2cQstxmQGcxXpx7qWqCJ2wFEWsfbErM1nAT0VBaLXIrioXGrnPITrs7y3QRzTkICXUSAjqvKHUbWGLanHYvxTtK/nYWIOw3vXghlDw9/XgUB1euvHkamomWT3kmUyTpRnpYS8QZz3ol/3XSV3uSKEx32ntrHpMiRnweVlleq32g97vZwn1R6j/sP34wUbPVnX65tEZTF38oR10ysn8s5NlQr38c/RrzfoFoCUR35oEQ52Sw84G4nBZeIYKbN244HIKZwAdr5oOO0sma2oMbhZZGzISNfgFfKYQkZgypMoTG0z1A8oQXWJ52aYS7QPJSvYTJi7vdEYQ4dCE/OoUoBxYzPIWxDn65FIcxFQpaVocjYYdfuokm+FUcx4kNCWOzq4k7Kqb+JYorbGE7worO644dToouSNlBOYprMwdoUIqdZb86SYrABjuT/4sXogEfVIxOwZH2s4wXuarU34wclbM7z4yayZybvIwZpZsLxI0YqXUwUI4rVJ2BJo6J2ucLDo/A4rx+yJAXrATVw5CU535dTJAsLbej6ZEuAPbwJ5HO805T1pIgTeMCWZJC7mPEsZMajN1QMJOOLfagFZMoaCDRBZXLRbH58JUsipS/vJUW13cwHZY1oavV45YiJzun5pY9fIHdt5Ybz4IN55YdIcuB1ZcuBaOo8pgh3qcjCZidYRSYHZk5YjyKz5kc8z/sNJkgHIa63pmBQg+qVZk4Y5QqGppivZ+owpoWzDQrL5q9+3K3uZqCnIatnZoWzbr1ypsWt00+y5vKu8OU1Zyy49IYD5y/N62/+pzG7q58V5yDTXJrpJwSaIfw/ZxNojuY950TU47Ky50vYJ4w6Z03D71/Bp2dujbE+J44CbCQHp6H77d3FJ6csYJzrJ4VvrpiSp6HP6Z0xZ4SWzp64p95AbLyLJ9plAQhkp9mC7Hf158T+MTZ25+OWgKYFZ8VrFZv3Z9WzanKpZ9InylYLaBD1LkHsaC8/roRuaAacShIIqAfDYuWD6CFXOgQ6aA6HRVwqKFFqdIvQKEoFUQFIKHKXKNTnqEp9O1NqqGzsR+uxqE1Zswa4qFOfk/KC6Ie9Yl/NqIddqrc2qIWSSrnOKIUbq6a26JGm+UU+KJ72iAYTKJwX2h1o6NDT/L7KqN94EgEuKOhT4WD6KMnseuM/6SJUSrK7KXHBjwSHqUZJmjQIaV5CMG71KWKB44M36WEyr3vxqVboMu3E6UpCBfCMaY2DXdJP6aar6MpZqYu47PkyaYUlencyqYgoSf2Q6YcnEM/1aYYNEsb3qYgzIHV36atrzVTPqdeOogjn6cWCZt7Nqc7INDEJ6eVEdn66qd3z0e+I6iyom4FO6jI5cw6YKiLIcO4y6nGLl91CKqKfXP46KqjsXtgpqokAty+vKqMZD4izaqb3F9TRKo+FrVfsKrDAbhTI6ow2Z8fxKoTvmPqMKvDjWXjrqvCAbhZNKu4tkaRwqwe12V/SaxY5LZ1XawcHcid2awdfjalOqwZ45yYo6xChzPmCaxYTjYv4Ky667RVDaycMr5Ry6yfTOL9Kq2LU/xobq2PzKMxxq4R7K1U+a6JycPh+66GF+VaZK4UkUjpp64+V9fV/q4h3U9rwq+/d5YO2q+VuaAL3K/Pesp+Lq8jZihrlq/H/gbkK6+nPrly3K8VYfSA6a8vojf06LAdG21lnLAhbqTcU7CdtjC3sbAgXHBGqLAfpUICILHI2LnSr7EZwAuPvbGA6yA9N7HBvoIcUbEwfreCwrFU078a8rGL5sum2LGdOy0np7GE3XfyFbEoblOl3LKiVhSNWrIZrzmX/LIQDUhXErJUtlpaVrJ+Ms9uBLNICKRywLMVpl0hCbNs1ZAn/7MzlDshDrQYtG3GqLTC4onVBLTFmOzGUrTEwy+SFrQ6tg9lwrTCySrDEbQed5O2xLQSLqLotbSEYt3yV7SDCfJnD7QfGhQRKrVZsKplybUTl71sJ7VzU93ZobU482EjrLUVom1OIbVHxssO+bUetG0IPbYruwg5UrZjMgyF8bacwlSmtLYWwaJhL7aICB2aBLcxfJOYw7cX+GvXF7clSrJbN7eEgBJW6bdx+UpG2LfVnngRL7e0WKBxObeIy8SgvrcWS/MFt7cw3EjE0bgcPk5DH7hNf/MmXriRHNW5G7jFjfP9IriFsCcd8riEUGcSDrhcG2plsrgh5shzL7goQ8r84bibeuzRCLgxwS9HG7mNRVgQDbm8M3ux0rmH0qgf+7kkA7wa6rlC2S3vz7kdrj3s6rkyyJh/vrkWvsNwZ7lZ4tbhoblzdANz87qhRRi+trocxXj76rqX+LPvyboTkVKzIrqFpWARQ7op/ZoyK7qq4KNuzLrB4k2GF7ozitgp7rqAbBEoRbundjhE9rsdPT0T4LtYWH6CArtczIMZqruz8A5d9LuSYklNMLsyf1y8tLsXdWVzxrtNlKb917uw3LqyqbseOB7FJrweaSTXDLyBjGxu7ryNEYs/mryfdr3zo7ycQxDTFbyJvSg1IrwhtlIAyrzTXrTBw7yzrPUyPLwecH0aobw4AdzCFL1SLy46Fr2KmmWvWb1MNajvFb0vLcHDuL0eyu/5/71R8qRlKb1I36an1b0WHZaOW74jE9/erL6lxTP5B74YFV3O0L4WF9NcGr6rAvfk4b6gkwanTL4UnRSatr58xjVrOr6bC2gap76NhX3zQ76eIOdO6L5IeCMO4b/Jmr+ZKb+GYvirBL+EUDR5A78WXD/a679K81NLxr+NCKleBr83TsGaDb84f9QdCb992yWM8sCA+idLIsAe6j80TcCN4OB5PsDJ1CTXDcAgjp2xAsAo2b7iUMCeX+fwkcCNBPQ49cDL0RNN8cCakK49G8BGoOIbNsBPvWAFvcGd2L3aA8EsTzshp8FodT5O4sGKH0X/9cEdf8sU4cGN8s+SScE3OvCDR8ErWB5+T8HRCSiOPMFSvi7zGMGKODxN/MEV6FnxocGZjlyovcFrhLMIrMHEYNyhFsEiveQh4MGM6esMJMFUOEy9m8KNPU+JJ8KOEGn3U8JFLXRNrMKGpZyGE8Iszt1/8sIosCHMP8KKJHSpMMKQkXjYLMJlJSLG1sJeklHh2cIYL6b9DsJDtM3mS8KHwdd5QsKn/DCJ1MOIn292rMNImadmJcMqAvwSQsOKshXuA8MqWWNXNMMv6nqaYsPJKbDSAsMqWbxuQcMWTm8O6MO6BpUgxMMS152Wj8O32yfVo8SZ4SfrLcQqvy+zFsSHHl/BqcQegHA8DcQZTHFqu8RGxYVqmcQYV8HoKMQmcsIN4sQ8OtPvY8SBKC3aw8SUvT1gt8Q57kNz0MR+SW0YxMQt84VAY8Qcs4b3usQtCapGFsRYNsT2HsSdQsZH9MSsFwrBNsU1dDGo68WU4jqOzcWZaa1tpcWWnLDLj8WEVb/6NMWvg+4H/sUiJSioIsUihF2FvsUqGZVIwMUT/Jz098VOHKp01sUU/tNuAcVnrAHwvsWNLxRwG8UjYWn9JMWiH6KwusUlLPenv8WMXR9Y88aVn0mb3cbWjWJLA8YiiYMN/8YrrNTlMcaOFWdg/sarEXmBssYYL5D1x8afOiuFCMYr5Vly+sYn/ISQuMYV6KAWvcYaUKb36saNLK7eQcYZYrX8K8cmhM6e5sc/z+J3B8dfqQThwcc5ORA2useJ+x4KS8d0HzE7+8cTGlK+mMeP3HYhrMei4Kub4scjHcArBMcrKAxuscccAFJr8seOdFLS1sc4R13SGceUft+MOscr8hX/ZsgohUad5MiQNSzbQ8gm2T8cw8ibHWBsO8hWAWJgp8gWsM7FwMgg6c49xsgeFdjcQ8i5avlq48iU8C6fz8m7fD6tN8mZqE1an8l0dlzJzcmGEoKGtckYD6kt0Mkkb9VPmMkl3u8kwsmO7/KEIcmTeyrnMskqCubXQMmAVRUG4snDpEIT98msAG+3lslNJo80Tsk5bvgurclRb2CToco3lnn6DspSzKxT5MowbhIXSMoewTJf+8oZZUtBHcqCTE3t2coZypxAysoYAKtKU8pdMa6ruMqUpsdrmsqZjtoxK8pQUV6X2MqnfoHV3MpJmcpuFcqU9srX98qUaRgjMMsq8TX2VcuEol3nKMuNtImvrssW+MCOA8t+PNsTEMsc4P/DCctSxyxH9stJfH1JCcu+z5m+Scta8/DV/8sgnSGPRstkoFibkstROl1Yw8t/F3mTCMsidpN4FsvA/JgfysslEZy1ucsZe/Or7MvFsDQ4E8ycDVFAJszCwXna5sw+H4NZn8zIR4P6pMwXGJ36zcywQrVltMy5Lph398xbkqGbv8wYHKNgrMwx2e8UU8x2agiDIsyWMxlbnswrWhx4AMwTbSBn3sw4oknh7sy2H2bEq8wnS3X65cyU1smAPsy0DuF+58wn7OMqHMyX5Ts3Dc2HqqjNGc3KNRHjOs1eMR0DRs1ba1MNvs0YH8U2us2McswNyM2ckBxSx86NVUvE6c4dBlzdws4zJmnj6s6E+HA1kM7Gmn3+qM6Ch6avoc6cWcwYys4sfPX5tM6IXxzqns4iUC3ZRM6GbEC4Dc457YBrDM6JfdR1xM6Si9632c7L9O/Iwc7Flznl9M6GJkW/HM4dkak16M6Mht0P3M5T2vJDjM49b/wACM5bfSVmEs+XPCgPIs8jB1wdCM8oOYEcpM9L2qWZLM8bPKo6Js+j7+d5JM9Sge2vNc+5xkxN/88oirnUNM8ng/wNP88hu0AWIc971080Lc9IcKvT789WBbqe3c9E3gWAWdA1yyiEzNCFqO3u9NCKoJdk8dCsPpiMQdAxIbHczdDCVu0gUdBE5PGK2dAedJMBz9DAHcg4HdBYzjp2CNEaxlR239Fwn280NNGDurBaPNEn9/JQEdFanPS50dGHKyU/VdFSLS+1H9E21rKsdNGCl9qXWdE8s+QKo9FZUx5/NtJKVCjv3tJTJFSXu9Ib1qupy9IWeK/A5dI+sMN1ZdIfYsg/+dKVSMmPp9IZsMl6NNLGc92wK9KRGOMHONIy4Pdm99LCkQO9o9JiXlIUKdKYxoymJ9JhyZIC0dJPoJUyAtI0OazoP9IkUrLCkdKSzstKy9Jcu+eYU9L/UeghRtIcOQysetKhIRoovNIaLR1K7NIcQoM0j9Ic/4XROtJjPrClztIXsbyw7dIxKPgT89KXeA0MntNY1iucR9MnATFzDtM6MDGwOtOd9TaN89MVZFlsPdPDf4ncxtM+OZqna9O3FOjtVtNXWwwwQ9MpvRIGDdOGiyO/wtNvAiY84dMdhC3HttNHRjRaXtMnu1/dENM21LsOydOURMC3HtNRVuvqW9NOMQs5C9OHUx1iDtNHbS2mDNMjczHLEdM0LTKmINMd5YsGudMWS6Pqu9Mfy85JwNNLoN3uFtOQTfoSCdOSWC9yINRCmGapc9S9fm/R09S3MrqG1dRQttdzUNQz9OMP6NSBcOwvL9RXjfYbwtRSjiaSANRi0DhD7dQRp3HssNSOvX7Hz9Qe1aejbtQsM7Bg6NSEz+tG7NQgRPAA0tQpHPyJPdQgawpA1tQZVxoIDNQjCSjMItQdpCh/ytQkMy9/GdQt/T9VQdTSBF3VBNQVjXQzI9Qq5nvU/tSKKn5IpdQZs4X36NRP8pjPr9QweNg27tSFjlwCq9UcHpoCidWqWqQoNdVH+6tS4tV7Jdxu/tWHfSaKRNUi2zEG5NXIDztyGtX2vEL0KdWOlF287NWCo2WqINXCiYD1pdVEcYzuGNVW4ZMU0dUZg54HwtUZCLm77dUsrE+yDNW3cYllutWu/Jl2v9VTD7gr2tV9hsF0pdU/h8NKM9Wcjgb0L9Yc2wawKdZ/pAxvTtY5Sz2DotY+qkWy3tYQAFnOkdac4WIqrtbIjGbPudY5o5Ulv9Zkw6Z2w9a1C7rjBda89cd7NdY7W8jbGdY36eetGNac6u/ZQ9bQESIOHNaPqjOoDNYpOEaptNYmLkoWU9Z9vlZqntYd8V1NCNYkyYQ0KNaZK6Mg1daWD7ske9YqIMSLqNa6k808Ntam/ecI0dYjnAV2ptcitQdHrtcqpReVDNeAbyVCRNexgCtoH9eSEjQ/+NdCrzeY7dcfkD/SzdcY+0m/59ci3FbC+9eJaJZvxdcUMdEs/tcgWQBy99fL8UIGzteK/k2D3NcbXHXyw9c0jsGaHdcYSdXVzdcZb4wf+Ncn6daFbtcj9vml4te6Mfs3ytcfNBQmvtjIzigxXdjjhjt/DdgYAD/WHNhjOUSIBtg+vFVSA9ilEmw4Dti5g6D5AtiPRLR1DtgfEbn54dhPy9GeGdh29tHbGNiQh+P8s9g7LApOIdiGN1Md29gh8Fah5NgYH8pioNhdS+rKsdhG3Ui9s9iCpUwEK9imbZnPx9gWzLoiJdi3u7/vKthOL+OhMdgevPY3a9h4g/jx8tgarfi80diXWEEBFdkYvEYQ5tmaE02EwNmtM02G2tkX1Feextmdv3WzHNktRZ482NmxQah1CtlkT8DbAdkt2u5HStmO1/lJIdlmNCjK7tnIYi0e9dl62jRyTNkmHM2sN9kZzdWX2NnMktnILdmtDt1wFdlG0d3a+NnMmgIT5dnMqAjKCtm+mS2pq9mU4DF2xNlKfUPtU9kruFBK4NlcWleox9nHoVjdy9k+IZs+uNkWxM8UI9m+CBLOB9qvDx7q0dqKhTcf79oeH0I1FNoWOVzBBNqiBGBUxdpp/nAlrtrIznJ1jdoVS3jP+to9YbB54do1bs1TaNqmudB+CtqegBrcX9o3pynM+9prsjcSBNqdk2FkSdpFZ3eK39orcIHzt9oYf69evNohAPQ/0dokWh2W5dtYniNQKdvEEzVwAtuxAkWq0dsX2UVuCtsqBVX3udsW6mC/mNtlYmQ8JduiMGYHStsrbH7Bv9uof5tOKttMf5/S+dtIkuI7DttdwOvDx9uv8werRNsh0yqZp9u+WS82FttCgkhuA9uWFGx5/9slJ6Sjq9s5866B49uMBfZvBdsdhPY83tuBrhXYZNs4oDCr1duJ0kfQEtud5kyAvdtIBlS7yNsV/GsgMts7kpxaF9soJNFsR9tQROFw3NvI2OfhKNtbzvyIAts87fxR69sl+/+9otsgTDzdBdweMT4fsNyUo11Dr9wXYm5MsNwe3X3BHNxfEZPUGNxbItiPJ9ymtOHU79yFGuX84NyBJ+wW0dwtIe17ONyy3vH4PtysQgNRNNwtvQzLKtyVEz65N9yHM2XfzNy1/mbIqNwhYqf6G9wu1dWHYNyrKd0pttxEl+ZR5NwWhu+bo9wl//7GUdyf2h2YKdyXsI5Dqdwa7444pNx6upj87Nw1yqBTJtyk/sGlvtyNh85P6dwwZN3jUdxeUuWeIdzKFfBUPdwfnAV0pt032whsOt0aAkCh+92gT1FFzt0gupeoSd0/EbrE+N1Oyb1r2N1kwt3lM90gkPdERt1GkDh2L92lO0ZX390kr2VR/t0zFWbEM92DIWZQY912eJ4qG91wLKLa490hHaSVy90ZytRc2d26k/ZiDd3Eg/omEt2GqgBY590jUSW8U91ZHjaJzd2erUp6bd2w9k8TEd2oQ2nkTN0sYaYQwN0XVa6g3d10b8GH192Gc+drZd2XZ+4vQt0eBu9dRt0xfh7cMd7DcSquqN7H0D5FJ94nKWGwNt6QCXjZIN7O+pmwv94ZrLvcvd4mmd6JJt57LOHEQ97FmCa5xt6OL6/1E94oNq+n3t4/ybycZt5Tu8k1IN52Jsxoxt6TK9Q/It4joDse+d4WL2nNvd6daHLdqd7S2ozIqt4hz5MMXN7F2qxJ2N4XD7x09N41APnDId46WQd1vt+HnSfvyt+f9ChzZd8uGjpnBN8Ue1x8W9+eLmUQ/N9RJ269sd/Iknc4qt9e0KgTJd93h6n7298h48dWON86MNGc3N8gB/7+198o6S2HR98sk2tr7d8fv3Qvy9+NYJ0gGN+JgKTqyN8oXalgPN9gVs51Xd8r8wDi9+CPCgMDN+AuMBSIBOCFAiJWOOCYak/9ReAoT1XV5eAxE6aw8eCMW9siMuDHEworVOCIpyrY3eAc4jW0HuA4Ajue9eAObmE52+DHOXZvCuBJf3Y5p+CLg3vUsuAgPoiqr+AZt4niq+AZm68Y9OA6FcDA+uBP9MXTw+CL/sn6BeA43B9aHuAtaFKY1+DLGVRxueARGV229eB8zGLLyuBXFocix+Ag6JHETeDLkZ/FXeDHD6lh2+AhS6vVreBBk8Vup+AcGcl2VOCemf/BI+DGjCn/3OEabTRwDuExskCkHOFA9ZLatuGI/6YaNOEeUqd8wOFRhrOq8OFYebgJNeEsTMFsDOGHYc97AOFim9vfFOE0T/FOSeFBE/YvR+GSDx1oJ+EcrzAdFeFCJTboFeEi8z5GpuGO7E3Cy+EeIFD30+GC9VCn1+Edim8HruFXJ4BoCeE0PKv9ueGCtAzqHeGOexPN8OFJSUcTDuER40ld4+FNnU1Z2OHHB12IHuEpAGGum+EZQ3RtPeEk+oah9OGkkoeUuuGUEacPz+GI5MDv1eF1NcOK2eHLNMRL8+GFh9V4J+E6HA32IuKROCVpRuIeUC2TOeKNpjGjFuI3GEHC6uItgVcZGeJd8GFUWuJOAsDTF+KlMMVJ6+Iw4cdrOOI5a9ASY+J3OuAg0uKBsxA9VOKLbxTLn+KFIhZW1uIYxx9oOOIuWF8FteId1madBuKrtGpxC+LHjHF6LeJ6WZAa9+LJypC2ReI1SK4VkOLQqtHiKuKJtebU9OI5afI45eKwZS/tFOKKvDgHOeJneVHt2+IeQlMMveKQjVUF/uK8jnHVq+LEHIhGqeKRe+fNSOIcQ+s9r+KSkftlw+Iw+DjL4eMj2nsP8uMhe3yWzuMhQ7TBw+NUg8cg8+NMl9SZ2uNz1uFpDuNCVvT1d+O2P/tB4uMq";var vi=()=>new Promise(i=>setTimeout(i)),Kc=.16;window.boot3=async()=>{let t=new Float32Array(65536),e=0,n=6e3,s=3/n,r=g=>(g-e)*s,o=Math.PI*2,a=[{d:1.5,c:16,s:14,q:0,p:.3,w:34,m:3,f:32},{d:2,c:24,s:22,q:1,p:.6,w:60,m:5,f:15},{d:2,c:36,s:30,q:1,p:1,w:80,m:5,f:15}],c=a[TIER],l=1,h=(g,C)=>{let P=Math.min(254.999,Math.max(0,(g+1)/2*255)),L=Math.min(256-1.001,Math.max(0,(C+1)/2*255)),D=P|0,B=L|0,J=P-D,O=L-B,tt=B*256+D;return r((t[tt]*(1-J)+t[tt+1]*J)*(1-O)+(t[tt+256]*(1-J)+t[tt+256+1]*J)*O)},d=new Lr({canvas:$("sky"),antialias:!0,powerPreference:"high-performance"});d.outputColorSpace=Wn,d.setClearColor(0,0);let f=0,m=!1,x=!1,y=performance.now(),p=new ls,u=new _n(24,1,.1,60),w=new cn;p.add(w);let v=new Uint16Array(256*256),E=new Dr(v,256,256,Or,mi);E.minFilter=E.magFilter=nn;let F=TIER?64:32,I=work("noise",{Q:F});await vi();let R=new Pr(null,F,F,F);R.format=Or,R.minFilter=R.magFilter=nn,R.wrapS=R.wrapT=R.wrapR=Rr,R.unpackAlignment=1;let Y=I.then(({nd:g})=>{R.image.data=g,R.needsUpdate=!0}),M=()=>({value:new xe}),b=g=>({value:g}),A={ht:{value:E},nt:{value:R},sat:{value:null},vex:b(3),sun:{value:new z(0,1,0)},sc:M(),amb:M(),haze:M(),cov:b(0),base:b(.5),th:b(.2),wisp:b(0),csz:b(1),time:b(0),low:b(-.17),off:{value:new ie},wv:{value:new ie},glp:{value:new z(0,9,0)},gls:b(.1),cst:b(20),sst:b(16),cq:b(1),uL:b(1),night:b(0),lit:{value:null},lk:b(0),hp:{value:E},satp:{value:null},mx:b(1),shd:{value:null},skyt:M(),wet:{value:null},wk:b(0),deep:b(Kc),snow:b(0),dusk:b(0),seaT:{value:new z(1,1,1)},isl:b(VIEW.island?1:0),rip:{value:Array.from({length:12},()=>new Ze(9,9,9,0))}},j=!!(d.extensions.get("EXT_color_buffer_float")||d.extensions.get("EXT_color_buffer_half_float")),st=(j?`#define PK(v) (v)
#define UNPK(v) (v)
`:`#define PK(v) ((v)*vec4(1.,.8,5.,5.)+vec4(0.,0.,.5,.5))
#define UNPK(v) (((v)-vec4(0.,0.,.5,.5))/vec4(1.,.8,5.,5.))
`)+`precision highp float;precision highp sampler3D;uniform sampler3D nt;uniform highp sampler2D ht;uniform sampler2D sat;uniform vec3 sun,sc,amb,haze,glp;uniform float cov,base,th,vex,wisp,csz,time,low,gls,uL,night,lk;uniform sampler2D lit;uniform highp sampler2D hp;uniform sampler2D satp,shd;uniform float mx,wk;uniform sampler2D wet;uniform vec3 skyt;uniform float deep,snow,dusk,isl;uniform vec3 seaT;uniform vec4 rip[12];
 float lum(sampler2D t){return clamp(.4/dot(textureLod(t,vec2(.5),9.).rgb,vec3(.3,.59,.11)),.62,1.8);}/* the smallest copy of a picture is its average colour */
 float Rw(vec2 p){return smoothstep(0.,.42,mx*1.43-length(p));}uniform int cst,sst,cq;uniform vec2 off,wv;
 float H(vec2 p){vec2 q=(p+1.)*.498046875+.001953125;float a=texture2D(ht,q).r;if(mx<1.){float w=Rw(p);a=mix(texture2D(hp,q).r,a,w)+w*(1.-w)*.13;}return a;}
 float Hs(vec2 p){vec2 t=(p+1.)*127.5,i=floor(t),f=t-i,o=1.-f,w0=o*o*o/6.,w1=(4.-6.*f*f+3.*f*f*f)/6.,w3=f*f*f/6.,g0=w0+w1,g1=1.-g0;vec2 a=(i+w1/g0-1.)/127.5-1.,b=(i+w3/g1+1.)/127.5-1.;return g0.y*(g0.x*H(a)+g1.x*H(vec2(b.x,a.y)))+g1.y*(g0.x*H(vec2(a.x,b.y))+g1.x*H(b));}
 float dens(vec3 p){float y=(p.y-base)/th;if(y<0.||y>1.)return 0.;vec2 q=(p.xz-off)*csz;if(wisp>.5)q=mat2(.8,.6,-.6,.8)*q*vec2(.45,1.5);vec2 qa=mat2(.921,.389,-.389,.921)*q,qb=mat2(.454,.891,-.891,.454)*q+vec2(.37,.71),qc=mat2(-.616,.788,-.788,-.616)*q+vec2(.13,.29);float n=texture(nt,vec3(qa*.237,.13+y*.05)).r*.42+texture(nt,vec3(qb*.613,.41+y*.12)).r*.34+texture(nt,vec3(qc*1.483,y*.35)).r*.24;n=.5+(n-.5)*1.22;float c=mix(.67,.3,cov);float top=.3+.75*smoothstep(.34,.66,texture(nt,vec3(qb*.341+.2,.7)).r*.6+texture(nt,vec3(qa*.887,.23)).r*.4);float e=smoothstep(c,c+mix(.13,.3,wisp),n-y*y*.17*(1.2-cov));float ed=smoothstep(mix(1.06,1.28,wisp),mix(.74,.44,wisp),length(p.xz));return e*ed*smoothstep(0.,.07,y)*smoothstep(top,top*.6,y)*mix(1.,.22,wisp);}
 float veil(vec3 w){vec3 d=w-cameraPosition;float L=length(d),iy=1./(abs(d.y)<1e-4?1e-4:d.y),a=(base+th-cameraPosition.y)*iy,b=(base-cameraPosition.y)*iy,s=clamp(min(a,b),0.,1.),e=clamp(max(a,b),0.,1.),k=0.;if(e<=s||cov<.02)return 1.;for(int i=0;i<12;i++)k+=dens(cameraPosition+d*mix(s,e,(float(i)+.5)/12.));return exp(-k/12.*(e-s)*L*16.);}`,U={...A,top:A.skyt,bot:M(),sp:{value:new z},asp:b(1),hi:b(0),bow:b(0),tw:b(0)},W=new Me(new cs(2,2),new Te({uniforms:U,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=position.xy;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:st+`varying vec2 u;uniform vec3 top,bot,sp;uniform float asp,hi,bow,tw;void main(){float y=u.y*.5+.5;vec3 c=mix(bot,top,smoothstep(.12,1.05,y));vec2 q=vec2(u.x*asp,u.y),d=q-sp.xy;float r=length(d)/min(1.,max(.42,asp*.8)),a=atan(d.y,d.x);
 float ray=0.;if(cq>0)ray=texture(nt,vec3(cos(a)*.55,sin(a)*.55,time*.006)).r*texture(nt,vec3(cos(a)*1.7,sin(a)*1.7,.5-time*.004)).r;float fog=1.-cov*.75;
 float cl=texture(nt,vec3(q.x*.16+time*.0025,y*.75,.3)).r*.6+texture(nt,vec3(q.x*.5+time*.004,y*2.3,.62)).r*.4;c=mix(c,mix(vec3(1.),haze*1.12,night),smoothstep(.47,.74,cl)*smoothstep(.3,.8,y)*(.16+.5*hi)*(1.-.45*night));c+=vec3(.95,.4,.16)*tw*fog*exp(-abs(q.x-sp.x)*.75)*exp(-pow((y-.42)*3.4,2.))*.5;
 vec3 g=sc/max(sc.r,.01);float k=(exp(-r*2.)*.5+exp(-r*6.)*.5+exp(-pow(r*13.,2.))*.8+smoothstep(.16,.5,ray)*exp(-r*1.2)*.55)*sp.z*fog*mix(.62,1.,step(1.,asp));c=1.-(1.-min(c,vec3(1.)))*(1.-min(g*k,vec3(1.)));
 float ice=smoothstep(.06,.32,hi)*(1.-smoothstep(.45,.8,cov)),thin=max(ice,.5*smoothstep(.02,.1,cov)*(1.-smoothstep(.3,.6,cov)));float ph=mix(.5,1.,step(1.,asp));ice*=ph;thin*=ph;if(thin*sp.z>.01){vec2 e=d/min(1.,max(.5,asp*.8));float R=length(e),t=(R-.6)/.075;vec3 sp3=exp(-pow((vec3(t)-vec3(.22,.5,.8))*3.1,vec3(2.)));float w=.45+.9*cl;c+=(sp3*.75+.25*exp(-pow(t-.6,2.)*3.))*.062*ice*sp.z*w*smoothstep(-.7,.1,e.y+.5);
  for(int i=0;i<2;i++){vec2 g=e-vec2(i==0?.645:-.645,0.);float o=(i==0?g.x:-g.x)*11.;c+=exp(-pow((vec3(o)-vec3(-.55,0.,.6))*1.5,vec3(2.)))*exp(-pow(g.y*13.,2.))*.13*ice*sp.z*w;}
  vec3 ir=.5+.5*cos(6.283*(R*3.4+cl*1.7+vec3(0.,.34,.67)));c=mix(c,c*(.9+.2*ir),smoothstep(.44,.66,cl)*smoothstep(.62,.2,R)*smoothstep(.07,.17,R)*.5*thin*sp.z);}
 if(bow>.01){float w=(length(q-vec2(.34*step(1.,asp),-1.15))-1.5)/.085;vec3 rb=clamp(vec3(abs(w*1.6-2.4)-.7,1.5-abs(w*3.2-1.6),1.4-abs(w*3.-.35)),0.,1.);rb.r=clamp(1.6-abs(w*2.6-2.5),0.,1.);c+=rb*smoothstep(0.,.15,w)*smoothstep(1.15,.9,w)*bow*.42*mix(1.,smoothstep(-.3,.02,u.x),step(1.,asp))*smoothstep(-.6,.4,q.y)*.3;}
 c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)/170.;gl_FragColor=vec4(c,1.);}`}));W.frustumCulled=!1,W.renderOrder=-9;let Q=new ls;Q.add(W),await vi();let rt=Uint8Array.from(atob(bu),g=>g.charCodeAt(0)),it=rt.length/6|0,et=new DataView(rt.buffer),ut=new Float32Array(it*3),gt=new Float32Array(it*4),At=new Ie;for(let g=0;g<it;g++){let C=et.getUint8(g*6+4)/36-1.6,P=et.getUint8(g*6+5)/100-.4,L=Math.max(0,Math.min(1,(P+.1)/1.5));gt.set([1-.12*(1-L),1-.1*L,1-.32*L,Math.pow(10,-.13*(C-1.2))],g*4)}At.setAttribute("position",new Ne(ut,3)),At.setAttribute("c",new Ne(gt,4));let Z={asp:U.asp,time:A.time,vz:b(0),vy:b(0),al:b(0),dp:b(1),wide:b(0)},at=new nr(At,new Te({uniforms:Z,transparent:!0,depthWrite:!1,blending:Js,vertexShader:"attribute vec4 c;uniform float asp,time,vz,vy,al,dp,wide;varying vec4 k;void main(){float d=mod(position.x-vz+3.14159265,6.2831853)-3.14159265,x=-d*cos(position.y)*.95/asp,y=.2+position.y*.84+vy;float tw=.82+.18*sin(time*(1.3+fract(position.x*91.)*2.)+position.x*57.);k=vec4(c.rgb,min(1.,c.a*1.05)*tw*al*smoothstep(.18,.5,y)*mix(1.,mix(.4,1.,smoothstep(-.5,-.05,x)),wide));gl_Position=position.y<.02||al<.01?vec4(2.,2.,2.,1.):vec4(x,y,.999,1.);gl_PointSize=(1.7+2.6*min(1.4,c.a))*dp;}",fragmentShader:"varying vec4 k;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(k.rgb,k.a*smoothstep(1.,.15,r));}"}));at.frustumCulled=!1,at.renderOrder=-8,p.add(at);let wt={...Z,mp:{value:new ie(0,-1)},ld:{value:new z(0,0,1)},ml:b(0),nt:A.nt},Bt=new Ie;Bt.setAttribute("position",new Ne(new Float32Array(3),3));let Nt=new nr(Bt,new Te({uniforms:wt,transparent:!0,depthWrite:!1,blending:rr,blendSrc:ar,blendDst:Ui,vertexShader:"uniform vec2 mp;uniform float asp,vz,vy,dp;varying float hide;void main(){float d=mod(mp.x-vz+3.14159265,6.2831853)-3.14159265;hide=smoothstep(-.02,.1,mp.y);gl_Position=vec4(-d*cos(mp.y)*.95/asp,.2+mp.y*.84+vy,.9985,1.);gl_PointSize=190.*dp;}",fragmentShader:"precision highp float;precision highp sampler3D;uniform sampler3D nt;uniform vec3 ld;uniform float al,ml;varying float hide;void main(){vec2 q=(gl_PointCoord-.5)*vec2(2.,-2.);float r=length(q),R=.135;vec2 p=q/R;float z=sqrt(max(0.,1.-dot(p,p))),disc=smoothstep(R*1.03,R*.95,r);float lt=smoothstep(-.06,.22,dot(vec3(p,z),ld));float mr=smoothstep(.42,.62,texture(nt,vec3(p*.21+.3,.4)).r);vec3 c=vec3(1.,.97,.9)*(lt*(1.-.3*mr)+.035)*disc;float g=(exp(-r*r*16.)*.2+exp(-r*4.2)*.16)*smoothstep(1.,.5,r)*ml;c+=vec3(.75,.85,1.)*g*(1.-disc);float a=al*hide;gl_FragColor=vec4(c*a,disc*a);}"}));Nt.frustumCulled=!1,Nt.renderOrder=-7,p.add(Nt);let le=(g,C,P)=>{let L=Math.PI/180,D=Ht=>Math.sin(Ht*L),B=(218.316+13.176396*g+6.289*D(134.963+13.064993*g))*L,J=5.128*D(93.272+13.22935*g)*L,O=(280.459+.98564736*g+1.915*D(357.529+.98560028*g))*L,tt=23.44*L,ot=(Ht,pt)=>[Math.atan2(Math.sin(Ht)*Math.cos(tt)-Math.tan(pt)*Math.sin(tt),Math.cos(Ht)),Math.asin(Math.sin(pt)*Math.cos(tt)+Math.cos(pt)*Math.sin(tt)*Math.sin(Ht))],ht=([Ht,pt])=>{let Ct=P-Ht;return[Math.atan2(-Math.cos(pt)*Math.sin(Ct),-(Math.sin(pt)*Math.cos(C)-Math.cos(pt)*Math.cos(Ct)*Math.sin(C))),Math.asin(Math.sin(pt)*Math.sin(C)+Math.cos(pt)*Math.cos(C)*Math.cos(Ct))]},nt=ht(ot(B,J)),bt=ht(ot(O,0)),Mt=Math.acos(Math.max(-1,Math.min(1,Math.cos(J)*Math.cos(B-O)))),kt=bt[0]-nt[0],Vt=-Math.cos(bt[1])*Math.sin(kt),St=Math.cos(nt[1])*Math.sin(bt[1])-Math.sin(nt[1])*Math.cos(bt[1])*Math.cos(kt),dt=Math.hypot(Vt,St)||1;wt.mp.value.set(nt[0],nt[1]),wt.ld.value.set(Vt/dt*Math.sin(Mt),St/dt*Math.sin(Mt),-Math.cos(Mt)),wt.ml.value=(1-Math.cos(Mt))/2,window.moon3=()=>[nt[0],nt[1],(1-Math.cos(Mt))/2]},$t={h:{value:new ie},d:{value:new ie},a:b(0),asp:U.asp},Zt=new Ie;Zt.setAttribute("position",new Ne(new Float32Array([0,-1,0,0,1,0,1,-1,0,1,1,0]),3)),Zt.setIndex([0,1,2,1,3,2]);let fe=new Me(Zt,new Te({uniforms:$t,transparent:!0,depthWrite:!1,side:We,blending:Js,vertexShader:"uniform vec2 h,d;uniform float asp;varying vec2 u;void main(){u=position.xy;vec2 n=normalize(vec2(-d.y,d.x));vec2 p=h-d*(1.-position.x)+n*position.y*.0026*position.x;gl_Position=vec4(p.x/asp,p.y,.9988,1.);}",fragmentShader:"uniform float a;varying vec2 u;void main(){gl_FragColor=vec4(mix(vec3(.7,.85,1.),vec3(1.),u.x),a*pow(u.x,2.4)*smoothstep(1.,.94,u.x)*(1.-u.y*u.y)*1.3);}"}));fe.frustumCulled=!1,fe.renderOrder=-7,p.add(fe);let G=5,Ee=null,qt=(g,C)=>{if(fe.visible=!1,C<.25||ke)return;if(G-=g,!Ee&&G<0){let D=Math.random()<.5?-1:1,B=U.asp.value;Ee={x:(Math.random()*1.5-.45)*B*.8,y:.45+Math.random()*.5,dx:D*(.55+Math.random()*.5),dy:-(.25+Math.random()*.35),t:0,l:.55+Math.random()*.4}}if(!Ee)return;Ee.t+=g;let P=Ee.t/Ee.l;if(P>=1){Ee=null,G=7+Math.random()*13;return}let L=Math.min(.34,P*.7);$t.h.value.set(Ee.x+Ee.dx*P,Ee.y+Ee.dy*P),$t.d.value.set(Ee.dx*L,Ee.dy*L),$t.a.value=Math.sin(P*Math.PI)**.8*C,fe.visible=!0};window.meteor3=()=>{G=0};let se=(g,C)=>{for(let P=0;P<it;P++){let L=et.getUint16(P*6,!0)/65535*o,D=et.getInt16(P*6+2,!0)/32767*Math.PI/2,B=C-L,J=Math.sin(D),O=Math.cos(D),tt=Math.sin(g),ot=Math.cos(g);ut[P*3]=Math.atan2(-O*Math.sin(B),-(J*ot-O*Math.cos(B)*tt)),ut[P*3+1]=Math.asin(J*tt+O*ot*Math.cos(B))}At.attributes.position.needsUpdate=!0},Ut="vec3 sea(vec2 p,float px){vec2 wd=wv/max(length(wv),.01);if(length(wv)<.3)wd=vec2(.8,.6);float fr=19.,k=.052,h=0.,t=time*.17;vec2 g=vec2(0.);for(int i=0;i<WN;i++){float an=sin(float(i)*2.39996+.6)*(.95+.04*float(i));vec2 d=vec2(wd.x*cos(an)-wd.y*sin(an),wd.x*sin(an)+wd.y*cos(an));float ph=dot(d,p)*fr-t*sqrt(fr)*.95+float(i)*4.13,w=exp(sin(ph)-1.),dw=w*cos(ph),v=smoothstep(2.4,.5,px*fr);g+=d*dw*k*v;h+=w*k*v;p-=d*dw*.38/fr;fr*=1.26;k*=.93;}return vec3(g,h);}".replace("WN",String([10,15,20][TIER]));await vi();let Ae=[80,130,190][TIER],Ot=[240,360,540][TIER],T=new Ie,_=new Float32Array((Ae+1)*(Ot+1)*3),X=new Uint32Array(Ae*Ot*6);for(let g=0,C=0,P=0;g<=Ae;g++)for(let L=0;L<=Ot;L++,C+=3){let D=L/Ot*Math.PI*2,B=g/Ae*.998;if(_[C]=Math.sin(D)*B,_[C+2]=Math.cos(D)*B,g<Ae&&L<Ot){let J=g*(Ot+1)+L;X.set([J,J+Ot+1,J+1,J+1,J+Ot+1,J+Ot+2],P),P+=6}}T.setAttribute("position",new Ne(_,3)),T.setIndex(new Ne(X,1));let mt=new Te({uniforms:A,vertexShader:st+"varying vec3 P;void main(){vec3 q=position;q.y=Hs(q.xz)-.014*isl*pow(smoothstep(.945,1.,length(q.xz)),2.2)*smoothstep(.3,.65,textureLod(wet,vec2(q.x*.985+1.,1.-q.z*.985)*.5,1.).r)*wk*step(1.,mx);P=q;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}",fragmentShader:st+Ut+`varying vec3 P;void main(){vec2 uv=(P.xz+1.)*.5;vec4 bk=UNPK(texture2D(shd,uv));float ao=bk.g;vec3 n=normalize(vec3(bk.b,.017,bk.a)),V=normalize(cameraPosition-P);vec2 su=vec2(uv.x,1.-uv.y);vec3 raw=texture2D(sat,su).rgb;raw=clamp(raw+(raw-texture2D(sat,su,1.8).rgb)*.72,0.,1.);vec3 c=min(raw*lum(sat),vec3(1.));float rp=0.;if(mx<1.){float w=Rw(P.xz);c=mix(min(texture2D(satp,vec2(uv.x,1.-uv.y)).rgb*lum(satp),vec3(1.)),c,w);rp=w*(1.-w)*4.;}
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
 c=c/(1.+max(c-.72,0.)*.75);gl_FragColor=vec4(c,1.);}`}),ct=(g,C,P={})=>{let L=new Me(new cs(2,2),new Te({uniforms:g,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:C,...P}));return L.frustumCulled=!1,L},ft=(g,C,P)=>new Xn(g,C,{...P,depthBuffer:!1,minFilter:nn,magFilter:nn}),Ft=TIER>1?1024:TIER?640:384,Tt=ft(Ft,Ft,j?{type:mi}:{}),It=new ls;{let g={...A};delete g.shd,It.add(ct(g,st.replace("satp,shd","satp")+"varying vec2 u;void main(){vec2 p=u*2.-1.;float h=Hs(p),sh=1.,sd=.4/float(sst);for(int i=1;i<=sst;i++){vec3 q=vec3(p.x,h,p.y)+sun*float(i)*sd;if(length(q.xz)>1.)break;sh=min(sh,smoothstep(-.012,.004,q.y-H(q.xz)));}float m4=(Hs(p+vec2(.032,0.))+Hs(p-vec2(.032,0.))+Hs(p+vec2(0.,.032))+Hs(p-vec2(0.,.032)))*.25,e=.0085;gl_FragColor=PK(vec4(sh,1.-clamp((m4-h)*13.,-.08,.36),Hs(p-vec2(e,0.))-Hs(p+vec2(e,0.)),Hs(p-vec2(0.,e))-Hs(p+vec2(0.,e))));}"))}A.shd.value=Tt.texture;let Yt="",he=ft(4,4),lt=ct({t:{value:he.texture}},"varying vec2 u;uniform sampler2D t;void main(){vec3 c=texture2D(t,u).rgb;c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)/170.;gl_FragColor=vec4(c,1.);}");lt.renderOrder=-9,p.add(lt);let Se=new Me(T,mt);Se.frustumCulled=!1,w.add(Se);let re=new Me(new ir(.998,.998,1,Ot,4,!0),new Te({uniforms:A,transparent:!0,depthWrite:!0,vertexShader:st+"varying vec3 P;varying float k;void main(){k=position.y+.5;float t=Hs(position.xz);P=vec3(position.x,mix(low+.032,t,k),position.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}",fragmentShader:st+"varying vec3 P;varying float k;void main(){float t=Hs(P.xz),d=t-P.y,b=P.y-(low+.032);vec3 n=normalize(vec3(P.x,0.,P.z)),V=normalize(cameraPosition-P);float gr=texture(nt,vec3(P.xz*2.8,P.y*9.)).r*.6+texture(nt,vec3(P.xz*8.,P.y*22.)).r*.4;vec3 base9=mix(vec3(.80,.76,.70),vec3(.92,.88,.82),smoothstep(0.,.14,b));base9=mix(vec3(.44,.38,.31),base9,smoothstep(.003,.024,d));vec3 c=base9*(.94+.10*(gr-.5))*(amb*.96+sc*max(dot(n,sun),0.)*.46);c*=mix(.76,1.,smoothstep(0.,.028,d))*mix(.78,1.,smoothstep(0.,.045,b));c+=haze*.16*pow(1.-max(dot(n,V),0.),2.8)+sc*.08*pow(max(dot(n,sun),0.),3.);c=mix(c,haze,.10+.34*smoothstep(.12,0.,b));c=c/(1.+max(c-.80,0.)*.85);gl_FragColor=vec4(c,(1.-isl)*smoothstep(0.,.012,b+.002));}"}));re.frustumCulled=!1,re.renderOrder=1,w.add(re);let jt=[36,58,88][TIER],Gt=(g,C)=>{let P=[],L=[];for(let B=0;B<C;B++){let J=P.length/3;for(let O=0;O<=g;O++)for(let tt=0;tt<=Ot;tt++)P.push(tt/Ot*Math.PI*2,O/g,B);for(let O=0;O<g;O++)for(let tt=0;tt<Ot;tt++){let ot=J+O*(Ot+1)+tt;L.push(ot,ot+Ot+1,ot+1,ot+1,ot+Ot+1,ot+Ot+2)}}let D=new Ie;return D.setAttribute("position",new be(P,3)),D.setIndex(L),D},Lt=`varying vec3 P;varying float k,top;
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
 gl_FragColor=vec4(c,(1.-smoothstep(.64,1.02,k+(mst-.5)*.42))*isl);}`.replace("LOW",TIER?"0":"1"),Qt=new Me(Gt(jt,1),new Te({uniforms:A,side:We,transparent:!0,vertexShader:st+`varying vec3 P;varying float k,top;float nz(vec3 p){return texture(nt,p).r;}void main(){vec2 d=vec2(sin(position.x),cos(position.x));k=position.y;top=Hs(d*.998)-.014*smoothstep(.3,.65,textureLod(wet,vec2(d.x*.985+1.,1.-d.y*.985)*.5,1.).r)*wk*step(1.,mx);float v=k,b=pow(max(0.,1.-v*(.22+.36*v)),.68),on=smoothstep(0.,.14,v);float y=mix(top,low-deep,v);
  float big=nz(vec3(d*.45*(.5+.5*b),v*.4+.1))-.5,mid=nz(vec3(d*1.1*b,y*1.4+.4))-.5,sm=nz(vec3(d*2.7*b,y*3.2))-.5;float seaTop=smoothstep(.3,.65,textureLod(wet,vec2(d.x*.985+1.,1.-d.y*.985)*.5,1.).r)*wk*step(1.,mx);float R=.998*b+on*(-.014-seaTop*.006+b*(big*.22+mid*.14+sm*.06));R=v<.001?.998-seaTop*.003:clamp(R,0.,mix(.998,.984,on));
  float sp=max(0.,nz(vec3(d*b*1.1,.63))-.42);y-=sp*.14*smoothstep(.3,.85,v)*smoothstep(0.,.35,b);P=vec3(d.x*R,y,d.y*R);gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}`,fragmentShader:st+Lt}));Qt.frustumCulled=!1,Qt.renderOrder=1.15,w.add(Qt);let ve=(()=>{if(!TIER)return null;let g=[],C=[];for(let D=0;D<7;D++){let B=new Ka(1,TIER>1?6:4).attributes.position,J=D*2.39996+.5,O=.55+.42*(D*.618%1),tt=.1+.13*((D*.414+.2)%1),ot=.012+.018*(D*.733%1)**2;for(let ht=0;ht<B.count;ht++)g.push(B.getX(ht),B.getY(ht),B.getZ(ht)),C.push(Math.sin(J)*O,-tt,Math.cos(J)*O,ot)}let P=new Ie;P.setAttribute("position",new be(g,3)),P.setAttribute("m",new be(C,4));let L=new Me(P,new Te({uniforms:A,transparent:!0,vertexShader:st+"attribute vec4 m;varying vec3 P;varying float k,top;void main(){vec3 q=position;float a=time*.04*sign(m.x)+m.w*90.;q.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*q.xz;vec3 o=position*.24+m.xyz;float n=texture(nt,o).r*.65+texture(nt,o*2.7).r*.35;q*=(.4+1.1*n)*m.w;q.y*=q.y<0.?1.4:.8;P=vec3(m.x,low-deep*.55+m.y+.008*sin(time*.35+m.w*300.),m.z)+q;k=.42;top=P.y+1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}",fragmentShader:st+Lt}));return L.frustumCulled=!1,L.renderOrder=1,w.add(L),L})(),ze=(TIER>1,2),ae=new Me(Gt([16,24,32][TIER],ze),new Te({uniforms:A,side:We,transparent:!0,depthWrite:!1,vertexShader:st+"varying vec3 P;varying float k,ly,an;void main(){vec2 d=vec2(sin(position.x),cos(position.x));k=position.y;ly=position.z;an=position.x/6.2831853;float t=k,L=mix(.40,.32,step(.5,ly)),wob=texture(nt,vec3(an*9.,t*.35-time*.10,ly*.3)).r-.5;float lip=smoothstep(0.,.18,t);float o=mix(.0004,.022+.012*ly,pow(t,.92))+wob*.018*lip*(1.+ly*.5);P=vec3(d.x*(.998+o),Hs(d*.998)-.014*smoothstep(.3,.65,textureLod(wet,vec2(d.x*.985+1.,1.-d.y*.985)*.5,1.).r)-L*pow(t,1.72),d.y*(.998+o));gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}",fragmentShader:st+`varying vec3 P;varying float k,ly,an;void main(){vec2 d=normalize(P.xz);float t=k,s=ly*.37;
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
  gl_FragColor=vec4(tint,a*w*isl);}`}));ae.frustumCulled=!1,ae.renderOrder=2,w.add(ae),await vi();let xt=[];for(let g=0;g<5;g++){let C=new Me(new cs(6,6),new Te({uniforms:{...A,lay:b(g)},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv*6.-3.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:st+"varying vec2 u;uniform float lay;void main(){float r=length(u),a=time*(.012+lay*.004);vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*u;float n=texture(nt,vec3(q*.33,lay*.17+time*.004)).r*.6+texture(nt,vec3(q*1.05,lay*.23)).r*.4;float m=smoothstep(.4+lay*.025,.68,n)*smoothstep(2.3,.9,r)*smoothstep(.0,.35,r)*.5;vec3 c=mix(haze,vec3(1.),.62*(1.-.93*night));if(lay<.5){float s=.2*pow(max(0.,1.-r/1.1),1.6);float t=m+s*(1.-m);gl_FragColor=vec4(mix(vec3(.1,.17,.25),c,m/max(t,.001)),t);}else gl_FragColor=vec4(c,m);}"}));C.rotation.x=-Math.PI/2,C.renderOrder=g,C.material.depthTest=!1,xt.push(C),Q.add(C)}let N=(g,C)=>{let P=new Me(new xi(2.4,1,2.4),new Te({uniforms:g,transparent:!0,depthWrite:!1,depthTest:!1,side:un,vertexShader:"varying vec3 W;void main(){vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:st+"varying vec3 W;void main(){vec3 cam=cameraPosition,d=normalize(W-cam),a=vec3(-1.2,base,-1.2),b=vec3(1.2,base+th,1.2),t0=(a-cam)/d,t1=(b-cam)/d,lo=min(t0,t1),hi=max(t0,t1);float s=max(max(lo.x,lo.y),max(lo.z,0.)),e=min(hi.x,min(hi.y,hi.z));if(e<=s)discard;float st=(e-s)/float(cst);float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));float T=1.,ph=pow(max(dot(d,sun),0.),5.);vec3 c=vec3(0.);for(int i=0;i<cst;i++){vec3 p=cam+d*(s+st*(float(i)+j));float k=dens(p);if(k>.008){if(wisp<.5&&length(p.xz)<1.&&p.y<H(p.xz))break;float sh=cq>0?dens(p+sun*.03)+dens(p+sun*.07)+dens(p+sun*.13):dens(p+sun*.06)*2.4;float y=(p.y-base)/th;vec3 l=amb*mix(.6,1.04,y)+sc*(exp(-sh*1.3)+.3*exp(-sh*.35))*(.3+.6*ph)*(1.-.4*exp(-k*6.))+haze*mix(.12,.05,y);/* at night cloud thins to a veil, and glows where there are towns beneath it */if(night>.01)l=mix(l,l*.8+vec3(1.,.66,.36)*lk*dot(textureLod(lit,vec2(p.x+1.,1.-p.z)*.5,6.).rgb,vec3(1.6))*(1.-.6*y),night);float A=1.-exp(-k*st*24.*(1.-.74*night));c+=T*A*min(l,vec3(1.08));T*=1.-A;if(T<.02)break;}}gl_FragColor=vec4(c,1.-T);}",premultipliedAlpha:!0,blending:rr,blendSrc:ar,blendDst:Ui}));P.frustumCulled=!1;let L=new ls,D=ft(4,4),B=ct({t:{value:D.texture}},"varying vec2 u;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,u);}",{transparent:!0,premultipliedAlpha:!0,blending:rr,blendSrc:ar,blendDst:Ui});return L.add(P),B.renderOrder=C,p.add(B),P.userData={cs:L,t:D,q:B},P},yt={...A,cov:b(0),base:b(.62),th:b(.09),wisp:b(1),cst:b(12)},vt=N(A,3),Wt=N(yt,6);await vi();let Xt=80,me=26,ge=new Float32Array(Xt*me*6),we=new Float32Array(Xt*me*8),$e=[];for(let g=0;g<Xt;g++)for(let C=0;C<me-1;C++){let P=(g*me+C)*2;$e.push(P,P+1,P+2,P+1,P+3,P+2)}let Re="attribute vec4 c;varying vec4 k;varying vec3 W;void main(){k=c;W=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",je=(g,C,P)=>{let L=new Ie;return L.setAttribute("position",new Ne(g,3)),L.setAttribute("c",new Ne(C,4)),L.setIndex(P),L},dn=je(ge,we,$e),_i=new Me(dn,new Te({uniforms:A,transparent:!0,depthWrite:!1,side:We,vertexShader:Re,fragmentShader:st+"varying vec4 k;varying vec3 W;void main(){gl_FragColor=vec4(k.rgb,k.a*veil(W));}"}));_i.frustumCulled=!1,_i.renderOrder=2,w.add(_i);let zr=Array.from({length:Xt},()=>({x:0,z:0,a:Math.random()**1.6*.17+.014,l:1+Math.random()})),Un=210,ds=460,fs=0,Bi=Un+ds+fs,ki=new Float32Array(Bi*3),yi=new Float32Array(Bi*4),Br=new Float32Array(Bi),jn=new Ie;jn.setAttribute("position",new Ne(ki,3)),jn.setAttribute("c",new Ne(yi,4)),jn.setAttribute("s",new Ne(Br,1));let S=b(1),k=new nr(jn,new Te({uniforms:{px:S},transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 c;attribute float s;uniform float px;varying vec4 k;void main(){k=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=s*px/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec4 k;void main(){float r=length(gl_PointCoord-.5)*2.;float a=(exp(-r*r*5.)*.55+smoothstep(.34,.12,r))*smoothstep(1.,.7,r)*k.a;gl_FragColor=vec4(k.rgb*a,a*.62);}",blending:rr,blendSrc:ar,blendDst:Ui}));k.frustumCulled=!1,k.renderOrder=4,p.add(k);let q=Array.from({length:Bi},()=>({x:0,y:0,z:0,l:1+Math.random(),v:.6+Math.random()*.8,p:Math.random()*6.28,o:null})),H=[],V=[],Et=null;await vi();let Rt=new cn,Jt=new Te({uniforms:A,side:We,transparent:!0,vertexShader:"attribute vec3 c;varying vec3 W,n,k;void main(){k=c;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:st+"varying vec3 W,n,k;void main(){vec3 V=normalize(cameraPosition-W),m=normalize(n);if(dot(m,V)<0.)m=-m;float gls2=step(k.r+k.g+k.b,.6);vec3 l=amb*(.66+.22*m.y)+sc*max(dot(m,sun),0.)*.62+sc*pow(max(dot(reflect(-sun,m),V),0.),mix(24.,60.,gls2))*(.6+gls2)+haze*gls2*pow(1.-max(dot(m,V),0.),2.)*.7;gl_FragColor=vec4(min(k*l+(l-l*k)*gls2*.12,vec3(1.1)),veil(W));}"}),Kt=.01533,te=28,oe=(g,C)=>{let P=[];for(let L=0;L<g.length-1;L++)for(let D=0;D<C;D++){let B=D/C,J=g[Math.max(0,L-1)],O=g[L],tt=g[L+1],ot=g[Math.min(g.length-1,L+2)];P.push(O.map((ht,nt)=>{let bt=tt[nt]-O[nt],Mt=L?(tt[nt]-J[nt])/2:bt,kt=L<g.length-2?(ot[nt]-O[nt])/2:bt,Vt=bt===0?0:1;return O[nt]+B*(Vt*Mt)+B*B*(3*bt-Vt*(2*Mt+kt))+B*B*B*(Vt*(Mt+kt)-2*bt)}))}return P.push(g[g.length-1]),P},ee=[[0,0],[.02,.32],[.07,.62],[.16,.88],[.3,1],[.48,.9],[.68,.6],[.86,.26],[1,0]];function He(g,C){let P=[],L=[],D=(dt,Ht,pt,Ct)=>{for(let Pt of[dt,Ht,pt])P.push(...Pt.map(ue=>ue*Kt)),L.push(...Ct)},B=(dt,Ht,pt,Ct,Pt)=>{D(dt,Ht,pt,Pt),D(dt,pt,Ct,Pt)},J=g.paint,O=J.wing||[1,1,1],tt=J.body||[1,1,1],ot=g.span/2,ht=[.1,.16,.21];for(let dt of[1,-1]){let Ht=[];for(let Pt=0;Pt<g.wing.length;Pt++){Ht.push(g.wing[Pt]);let ue=g.wing[Pt+1];if(ue&&g.wing[Pt][0]<J.from&&ue[0]>J.from){let ce=(J.from-g.wing[Pt][0])/(ue[0]-g.wing[Pt][0]);Ht.push(g.wing[Pt].map((_e,Ge)=>_e+(ue[Ge]-_e)*ce))}}for(let Pt=0;Pt<Ht.length-1;Pt++){let[ue,ce]=[Ht[Pt],Ht[Pt+1]],_e=ue[0]>=J.from-.001?C||J.tip:O,Ge=(ye,mn,vr)=>[dt*ye[0]*ot,ye[3]+vr*ye[2]*.085,ye[1]+ye[2]*mn];for(let ye=0;ye<ee.length-1;ye++){let[mn,vr]=[ee[ye],ee[ye+1]];B(Ge(ue,...mn),Ge(ce,...mn),Ge(ce,...vr),Ge(ue,...vr),_e)}B(Ge(ue,0,0),Ge(ce,0,0),Ge(ce,1,0),Ge(ue,1,0),_e)}let pt=g.tail,Ct=J.tail||[1,1,1];B([0,pt.y,pt.z],[dt*pt.s,pt.y+.02,pt.z+.12],[dt*pt.s,pt.y+.02,pt.z+.12+pt.t],[0,pt.y,pt.z+pt.c],Ct)}let nt=g.fin;for(let dt=1;dt<nt.length-1;dt++)D([0,nt[0][1],nt[0][0]],[0,nt[dt][1],nt[dt][0]],[0,nt[dt+1][1],nt[dt+1][0]],J.rudder||tt);let bt=(dt,Ht,pt,Ct)=>Array.from({length:te},(Pt,ue)=>{let ce=ue/te*o,_e=Math.cos(ce);return[Math.sin(ce)*Ht,(pt+Ct)/2+_e*(pt-Ct)/2,dt]}),Mt=oe(g.body,6);for(let dt=0;dt<Mt.length-1;dt++){let Ht=bt(...Mt[dt]),pt=bt(...Mt[dt+1]),Ct=J.nose&&Mt[dt+1][0]<J.noseTo+.2?J.nose:tt;for(let Pt=0;Pt<te;Pt++)B(Ht[Pt],pt[Pt],pt[(Pt+1)%te],Ht[(Pt+1)%te],Ct)}for(let[dt,Ht,pt,Ct,Pt]of g.can)for(let ue=0;ue<14;ue++){let ce=ye=>{let mn=Math.sin(Math.PI*Math.min(.97,Math.max(.03,ye)))**.6;return Array.from({length:15},(vr,Vu)=>{let bl=(Vu/14-.5)*Math.PI;return[Math.sin(bl)*pt*mn,Pt+Math.cos(bl)*(Ct-Pt)*mn,dt+(Ht-dt)*ye]})},_e=ce(ue/14),Ge=ce((ue+1)/14);for(let ye=0;ye<14;ye++)B(_e[ye],Ge[ye],Ge[ye+1],_e[ye+1],ht)}let kt=new Ie;kt.setAttribute("position",new be(P,3)),kt.setAttribute("c",new be(L,3)),kt.computeVertexNormals();let Vt=new Me(kt,Jt);Vt.renderOrder=5,Vt.frustumCulled=!1;let St=g.wing.at(-1);return Vt.userData.tip=[ot*Kt,St[3]*Kt,(St[1]+St[2]*.6)*Kt],Vt}let De={},Xe=null,wn=VIEW.glider,Fe=()=>{let g=VIEW.glider;De[g]&&De[g].userData.tc!==VIEW.tips&&(Rt.remove(De[g]),De[g].geometry.dispose(),De[g]=null),De[g]||(De[g]=He(GLIDERS[g],hexRGB(tipOf(g))),De[g].userData.tc=VIEW.tips,Rt.add(De[g]));for(let C in De)De[C]&&(De[C].visible=C===g);Xe=De[g]},ne=new cn;w.add(ne);let cr=(()=>{let g=[],C=[],P=(ot,ht,nt,bt)=>{for(let Mt of[ot,ht,nt])g.push(...Mt),C.push(...bt)},L=(ot,ht,nt,bt,Mt)=>{P(ot,ht,nt,Mt),P(ot,nt,bt,Mt)},D=[.96,.95,.92],B=[.26,.22,.19],J=[1,.99,.96],O=[.78,.28,.2];L([-.004,.001,-.011],[.004,.001,-.011],[.003,.001,.008],[-.003,.001,.008],B),P([0,.001,.015],[.003,.001,.008],[-.003,.001,.008],B),L([-.004,.001,-.011],[-.0035,.003,-.011],[.0035,.003,-.011],[.004,.001,-.011],D),L([-.004,.001,-.011],[-.003,.001,.008],[-.003,.003,.008],[-.0035,.003,-.011],D),L([.004,.001,-.011],[.0035,.003,-.011],[.003,.003,.008],[.003,.001,.008],D),P([0,.003,.015],[0,.001,.015],[.003,.001,.008],D),P([0,.003,.015],[-.003,.001,.008],[0,.001,.015],D),P([0,.003,.015],[.003,.001,.008],[.003,.003,.008],D),P([0,.003,.015],[-.003,.003,.008],[-.003,.001,.008],D),L([-.002,.003,-.004],[.002,.003,-.004],[.0018,.0048,.002],[-.0018,.0048,.002],O),L([-5e-4,.004,.0012],[5e-4,.004,.0012],[4e-4,.029,.0012],[-4e-4,.029,.0012],B),L([0,.006,.001],[0,.0068,.001],[.0012,.0068,-.0095],[.0012,.006,-.0095],B),L([0,.0068,.001],[.0018,.013,-.003],[.0012,.006,-.0095],[.0014,.017,-.002],J),P([0,.0068,.001],[0,.0285,.001],[.0014,.017,-.002],J),P([.0014,.017,-.002],[0,.0285,.001],[.0012,.006,-.0095],J),P([0,.0052,.0028],[0,.023,.0018],[.0012,.011,.0085],J),P([.0012,.011,.0085],[0,.023,.0018],[6e-4,.005,.0138],J);let tt=new Ie;return tt.setAttribute("position",new be(g,3)),tt.setAttribute("c",new be(C,3)),tt.computeVertexNormals(),tt})(),Be=new Te({uniforms:A,side:We,vertexShader:"attribute vec3 c;varying vec3 k,n,W;void main(){k=c;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:st+"varying vec3 k,n,W;void main(){vec3 m=normalize(n),V=normalize(cameraPosition-W);if(dot(m,V)<0.)m=-m;vec3 l=amb*(.78+.22*m.y)+sc*max(dot(m,sun),0.)*.65;gl_FragColor=vec4(min(k*l,vec3(1.05)),1.);}"}),ti=new Te({transparent:!0,depthWrite:!1,side:We,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){float edge=smoothstep(0.,.18,u.x)*smoothstep(1.,.82,u.x);float side=smoothstep(.15,.48,abs(u.x-.5)*2.);float fade=(1.-u.y)*(1.-u.y)*smoothstep(0.,.15,u.y);gl_FragColor=vec4(1.,1.,1.,fade*(.24+.32*side)*edge);}"}),kr=(()=>{let g=new Ie;return g.setAttribute("position",new be([0,.0015,-.009,-.009,.0015,-.062,0,.0015,-.058,0,.0015,-.009,0,.0015,-.058,.009,.0015,-.062],3)),g.setAttribute("uv",new be([.5,0,0,1,.5,1,.5,0,.5,1,1,1],2)),g})(),In=[],ps=()=>{for(let C of In)ne.remove(C.m);if(In.length=0,!Pe||!wetAt)return;let g=[];for(let C=0;C<140&&g.length<5;C++){let P=C*2.39996+.2,L=.24+.62*(C*.618%1),D=Math.cos(P)*L,B=Math.sin(P)*L;if(wetAt(D,B)!==!0)continue;let J=!0;for(let O=0;O<6;O++)if(wetAt(D+Math.cos(O*1.05)*.035,B+Math.sin(O*1.05)*.035)!==!0){J=!1;break}!J||g.some(O=>Math.hypot(O[0]-D,O[1]-B)<.22)||g.push([D,B])}for(let C=0;C<g.length;C++){let P=new cn,L=new Me(cr,Be),D=new Me(kr,ti);P.add(L),P.add(D),ne.add(P);let[B,J]=g[C];In.push({m:P,cx:B,cz:J,r:.035+.025*(C%3),sp:.045+.02*(C%2),ph:C*1.9,dir:C%2?1:-1,sz:.65+.28*(C%3)})}},qe=new cn;w.add(qe);let ei=(()=>{let g=[],C=[],P=(nt,bt,Mt,kt)=>{for(let Vt of[nt,bt,Mt])g.push(...Vt),C.push(...kt)},L=(nt,bt,Mt,kt,Vt)=>{P(nt,bt,Mt,Vt),P(nt,Mt,kt,Vt)},D=[.1,.16,.21],B=[.24,.3,.34],J=[[.042,0,.001,.001],[-.036,.002,.008,.006]],O=[[.04,0,.002,.002],[.034,.001,.007,.005],[.022,.003,.012,.009],[.006,.004,.014,.011],[-.012,.003,.011,.009],[-.028,.001,.006,.005],[-.04,0,.0025,.0025]],tt=12,ot=([nt,bt,Mt,kt])=>Array.from({length:tt},(Vt,St)=>{let dt=St/tt*o;return[Math.cos(dt)*Mt,bt+Math.sin(dt)*kt,nt]});for(let nt=0;nt<O.length-1;nt++){let bt=ot(O[nt]),Mt=ot(O[nt+1]);for(let kt=0;kt<tt;kt++){let Vt=Math.sin(kt/tt*o)<0?B:D;L(bt[kt],Mt[kt],Mt[(kt+1)%tt],bt[(kt+1)%tt],Vt)}}for(let nt of[-1,1])L([nt*.01,-.001,.014],[nt*.011,-.001,.004],[nt*.034,-.005,-.006],[nt*.028,-.003,.002],D);P([0,.011,-.004],[0,.02,-.012],[0,.008,-.018],D),P([0,0,-.038],[-.025,.002,-.054],[-.004,0,-.048],D),P([0,0,-.038],[-.004,0,-.048],[0,.001,-.044],D),P([0,0,-.038],[0,.001,-.044],[.004,0,-.048],D),P([0,0,-.038],[.004,0,-.048],[.025,.002,-.054],D);let ht=new Ie;return ht.setAttribute("position",new be(g,3)),ht.setAttribute("c",new be(C,3)),ht.computeVertexNormals(),ht})(),lr=new Te({uniforms:A,side:We,transparent:!0,vertexShader:"attribute vec3 c;varying vec3 k,n,W;void main(){k=c;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:st+"varying vec3 k,n,W;void main(){vec3 m=normalize(n),V=normalize(cameraPosition-W);if(dot(m,V)<0.)m=-m;float dl=max(dot(m,sun),0.),sp=pow(max(dot(reflect(-sun,m),V),0.),36.)*.75;vec3 l=k*(amb*.85+sc*dl*.55)+sc*sp*vec3(.92,.96,1.);gl_FragColor=vec4(min(l,vec3(1.05)),.96);}"}),sn=document.createElement("canvas");sn.width=sn.height=32;let Vi=sn.getContext("2d"),ms=Vi.createRadialGradient(16,16,0,16,16,16);ms.addColorStop(0,"rgba(242,249,255,0.95)"),ms.addColorStop(.5,"rgba(220,238,250,0.45)"),ms.addColorStop(1,"rgba(220,238,250,0)"),Vi.fillStyle=ms,Vi.fillRect(0,0,32,32);let Vr=new er({map:new zi(sn),transparent:!0,opacity:0,depthWrite:!1}),Hi=[],Qc=()=>{for(let g of Hi)qe.remove(g.m);if(Hi.length=0,!(!Pe||!wetAt))for(let g=0;g<160&&Hi.length<2;g++){let C=g*2.39996+1.1,P=.36+.46*(g*.618%1),L=Math.cos(C)*P,D=Math.sin(C)*P;if(wetAt(L,D)!==!0)continue;let B=!0;for(let ot=0;ot<6;ot++)if(wetAt(L+Math.cos(ot*1.05)*.075,D+Math.sin(ot*1.05)*.075)!==!0){B=!1;break}if(!B||Hi.some(ot=>Math.hypot(ot.x-L,ot.z-D)<.32))continue;let J=new cn,O=new Me(ei,lr),tt=new Nr(Vr.clone());tt.scale.set(.048,.085,1),tt.position.set(0,.028,.026),J.add(O,tt),qe.add(J),Hi.push({m:J,sp:tt,x:L,z:D,ang:g*2.1+.4,t:g*7.5+2,cyc:16+g*5,rip:!1})}},Su=(g,C)=>{let P=Pe&&Ln&&state==="ok"&&Dt.wk>.05&&n<=12e3&&Hi.length>0;if(qe.visible=P,!P)return;let L=Math.max(.75,Math.min(1.65,En*1.25));for(let D of Hi){D.t=(D.t+g)%D.cyc;let B=D.t/4.6;if(B<1){let J=Math.sin(B*Math.PI);D.m.visible=!0;let O=h(D.x,D.z)*C;D.m.position.set(D.x,O-.012+J*.02,D.z),D.m.rotation.set(-Math.cos(B*Math.PI)*.48,D.ang,0,"YXZ"),D.m.scale.setScalar(L);let tt=B>.22&&B<.72?Math.sin((B-.22)/.5*Math.PI):0;D.sp.material.opacity=tt*.72,D.sp.position.y=.022+tt*.042,B>.18&&!D.rip&&(D.rip=!0,Mo(D.x,D.z,.95))}else D.m.visible=!1,D.rip=!1}},Gi=new cn;w.add(Gi);let $c=new Me(new ir(.0016,.0016,.042,6),new $n({color:4871520}));$c.position.y=.021,Gi.add($c);let hr=new Me(new Ja(.0065,.034,8,1,!0),new $n({color:14633759,side:We}));hr.rotation.x=Math.PI/2,hr.position.set(0,.038,.017),Gi.add(hr);let ur=new cn;w.add(ur);let jc=new $n({color:16448250});for(let g=0;g<3;g++){let C=new cn,P=new Me(new xi(.032,.0015,.004),jc),L=new Me(new xi(.003,.0025,.018),jc);C.add(P,L),C.position.set(-.055+g*.034,0,.045+g*.008),C.rotation.y=.45,ur.add(C)}let tl=4,el=new Float32Array(tl*18),eo=new Ie;eo.setAttribute("position",new Ne(el,3));let dr=new Me(eo,new $n({color:16448767,side:We}));dr.frustumCulled=!1,dr.renderOrder=2,p.add(dr);let fn=null,gs=null,xs=null,wu=g=>{if(!VIEW.sound||document.hidden){gs&&fn&&gs.gain.setTargetAtTime(0,fn.currentTime,.2);return}if(!fn)try{fn=new(window.AudioContext||window.webkitAudioContext);let P=fn.createBuffer(1,fn.sampleRate*2,fn.sampleRate),L=P.getChannelData(0),D=0;for(let J=0;J<L.length;J++)D=(D+.04*(Math.random()*2-1))/1.04,L[J]=D*3.2;let B=fn.createBufferSource();B.buffer=P,B.loop=!0,xs=fn.createBiquadFilter(),xs.type="bandpass",xs.frequency.value=380,xs.Q.value=.8,gs=fn.createGain(),gs.gain.value=0,B.connect(xs).connect(gs).connect(fn.destination),B.start()}catch{return}fn.state==="suspended"&&fn.resume();let C=Math.min(.16,.025+g*.012);gs.gain.setTargetAtTime(C,fn.currentTime,.35),xs.frequency.setTargetAtTime(260+g*28,fn.currentTime,.35)},Tu=(g,C)=>{if(!In.length){ne.visible=!1;return}if(ne.visible=Pe&&Ln&&state==="ok"&&Dt.wk>.05,!ne.visible)return;let P=Math.max(.85,Math.min(1.85,En*1.48));for(let L of In){let D=g*L.sp*L.dir+L.ph,B=L.cx+Math.cos(D)*L.r,J=L.cz+Math.sin(D)*L.r,O=-Math.sin(D)*L.dir,tt=Math.cos(D)*L.dir,ot=h(B,J)*C+.001*C;L.m.position.set(B,ot+.001*Math.sin(g*1.1+L.ph),J),L.m.rotation.set(Math.sin(g*.9+L.ph)*.05,Math.atan2(O,tt),Math.cos(g*.7+L.ph)*.07,"YXZ"),L.m.scale.setScalar(L.sz*P)}},Mi=new cn;p.add(Mi);let Eu=(()=>{let g=[],C=[],P=[],L=(pt,Ct,Pt,ue,ce=[0,0],_e=[0,0],Ge=[0,0])=>{for(let[ye,mn]of[[pt,ce],[Ct,_e],[Pt,Ge]])g.push(...ye),C.push(...ue),P.push(...mn)},D=(pt,Ct,Pt,ue,ce,_e=0,Ge=0,ye=1,mn=1)=>{L(pt,Ct,Pt,ce,[_e,Ge],[ye,Ge],[ye,mn]),L(pt,Pt,ue,ce,[_e,Ge],[ye,mn],[_e,mn])},B=[[.98,.95,.89],[.85,.36,.2],[.98,.95,.89],[.3,.45,.58]],J=28,O=[[.011,.002],[.015,.01],[.022,.022],[.03,.036],[.037,.05],[.041,.064],[.042,.076],[.04,.086],[.035,.095],[.027,.102],[.016,.107],[.006,.109],[0,.11]],tt=(pt,Ct)=>{let[Pt,ue]=O[Math.min(O.length-1,pt)],ce=Ct/J*o,_e=1+.028*Math.abs(Math.sin(Ct/J*Math.PI*14));return[Math.cos(ce)*Pt*_e,ue-.022,Math.sin(ce)*Pt*_e]};for(let pt=0;pt<O.length-1;pt++)for(let Ct=0;Ct<J;Ct++){let Pt=B[Math.floor(Ct/2)%4];D(tt(pt,Ct),tt(pt,Ct+1),tt(pt+1,Ct+1),tt(pt+1,Ct),Pt,Ct/J,pt/(O.length-1),(Ct+1)/J,(pt+1)/(O.length-1))}let ot=[.22,.2,.19];for(let pt=0;pt<J;pt++){let Ct=pt/J*o,Pt=(pt+1)/J*o;D([Math.cos(Ct)*.011,-.02,Math.sin(Ct)*.011],[Math.cos(Pt)*.011,-.02,Math.sin(Pt)*.011],[Math.cos(Pt)*.012,-.014,Math.sin(Pt)*.012],[Math.cos(Ct)*.012,-.014,Math.sin(Ct)*.012],ot)}let ht=.0085,nt=.0085,bt=-.048,Mt=-.034,kt=[.48,.33,.19],Vt=[.3,.2,.11];D([-ht,bt,-nt],[ht,bt,-nt],[ht,Mt,-nt],[-ht,Mt,-nt],kt),D([ht,bt,-nt],[ht,bt,nt],[ht,Mt,nt],[ht,Mt,-nt],kt),D([ht,bt,nt],[-ht,bt,nt],[-ht,Mt,nt],[ht,Mt,nt],kt),D([-ht,bt,nt],[-ht,bt,-nt],[-ht,Mt,-nt],[-ht,Mt,nt],kt),D([-ht,bt,-nt],[-ht,bt,nt],[ht,bt,nt],[ht,bt,-nt],Vt),D([-ht-.001,Mt-.002,-nt-.001],[ht+.001,Mt-.002,-nt-.001],[ht+.001,Mt+.001,-nt-.001],[-ht-.001,Mt+.001,-nt-.001],Vt),D([ht+.001,Mt-.002,-nt-.001],[ht+.001,Mt-.002,nt+.001],[ht+.001,Mt+.001,nt+.001],[ht+.001,Mt+.001,-nt-.001],Vt),D([ht+.001,Mt-.002,nt+.001],[-ht-.001,Mt-.002,nt+.001],[-ht-.001,Mt+.001,nt+.001],[ht+.001,Mt+.001,nt+.001],Vt),D([-ht-.001,Mt-.002,nt+.001],[-ht-.001,Mt-.002,-nt-.001],[-ht-.001,Mt+.001,-nt-.001],[-ht-.001,Mt+.001,nt+.001],Vt);let St=[.22,.21,.2];for(let[pt,Ct]of[[-1,-1],[1,-1],[1,1],[-1,1]])D([pt*ht,Mt,Ct*nt],[pt*ht+7e-4,Mt,Ct*nt],[pt*.0105,-.02,Ct*.0105+7e-4],[pt*.0105,-.02,Ct*.0105],St);let dt=new Ie;dt.setAttribute("position",new be(g,3)),dt.setAttribute("c",new be(C,3)),dt.setAttribute("uv",new be(P,2)),dt.computeVertexNormals();let Ht=new Me(dt,new Te({uniforms:A,side:We,transparent:!0,vertexShader:"attribute vec3 c;varying vec3 k,n,W;varying vec2 u9;void main(){k=c;u9=uv;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:st+"varying vec3 k,n,W;varying vec2 u9;void main(){vec3 m=normalize(n),V=normalize(cameraPosition-W);if(dot(m,V)<0.)m=-m;float dl=max(dot(m,sun),0.),bk=pow(max(dot(-V,sun),0.),2.5)*(1.-abs(dot(m,V)))*.35;float seam=1.-.08*smoothstep(.92,1.,abs(sin(u9.y*3.14159*6.)));vec3 l=amb*(.78+.22*m.y)+sc*(dl*.62+bk)+haze*.12*pow(1.-max(dot(m,V),0.),2.5);gl_FragColor=vec4(min(k*l*seam,vec3(1.06)),veil(W));}"}));return Ht.renderOrder=4.8,Ht.frustumCulled=!1,Ht})();Mi.add(Eu);let Hr=document.createElement("canvas");Hr.width=Hr.height=64;let no=Hr.getContext("2d"),Gr=no.createRadialGradient(32,32,0,32,32,32);Gr.addColorStop(0,"rgba(255,214,140,1)"),Gr.addColorStop(.4,"rgba(255,148,68,.55)"),Gr.addColorStop(1,"rgba(255,120,40,0)"),no.fillStyle=Gr,no.fillRect(0,0,64,64);let nl=new er({map:new zi(Hr),transparent:!0,opacity:0,depthWrite:!1,blending:Js}),io=new Nr(nl);io.position.set(0,.018,0),io.scale.set(.056,.056,1),Mi.add(io);let vs=0,Au=(g,C,P)=>{let L=Pe&&Ln&&state==="ok"&&VIEW.balloon&&Dt.bal>.5;if(vs+=((L?1:0)-vs)*(ke?1:1-Math.exp(-g*1.8)),Mi.visible=vs>.02,!Mi.visible)return;let D=C*.022+1.2,B=.76+.04*Math.sin(C*.04),J=Math.cos(D)*B,O=Math.sin(D)*B,tt=zt.cov>.12?Math.max(.26,A.base.value-.08):.46,ot=Math.max(h(J,O)+.16,Math.min(tt,.28+.05*Math.sin(C*.12+.5)));Mi.position.set(J,ot*P,O),Mi.rotation.set(Math.sin(C*.25)*.025,C*.035,Math.cos(C*.21)*.025),Mi.scale.setScalar(1.22*En*vs);let ht=.5+.5*Math.sin(C*1.1)**6;nl.opacity=(zt.tw*.45+zt.night*.65)*(.35+.65*ht)*vs};Fe(),p.add(Rt),window.view3=()=>{let g=wn;wn=VIEW.glider,g!==wn&&(pn=[]),Fe(),po=VIEW.spin,yn=!0},re.visible=!VIEW.island,Qt.visible=!!VIEW.island,ae.visible=!!VIEW.island,ve&&(ve.visible=!!VIEW.island);let il=7,sl=new Float32Array(il*18),so=new Ie;so.setAttribute("position",new Ne(sl,3));let fr=new Me(so,new $n({color:3810328,side:We}));fr.frustumCulled=!1,fr.renderOrder=2,p.add(fr);function Ru(g,C){if(fr.visible=Pe&&Ln&&state==="ok"&&Dt.night<.3&&(H.length>8||V.length>0)&&Dt.rain<.1,!!fr.visible){if(!Et){Et=[];for(let P=0;P<3;P++)Et.push(V.length?V[P%V.length]:H[(P*.31+.2)*H.length|0])}for(let P=0;P<il;P++){let L=Et[P%3],D=(.028+.01*(P%4))*En,B=g*(.55+.07*(P%5))*(P%2?1:-1)+P*2.4,J=P%2?1:-1,O=L[0]+Math.cos(B)*D,tt=L[1]+Math.sin(B)*D,ot=(h(L[0],L[1])+.085+.03*(P%3)+.014*Math.sin(g*.3+P))*C,ht=.0105*En*(Tn?.45:1),nt=-Math.sin(B)*J,bt=Math.cos(B)*J,Mt=-bt,kt=nt,Vt=.25+.35*Math.max(0,Math.sin(g*.7+P*1.7))*Math.sin(g*9+P);for(let St=0;St<2;St++){let dt=St?1:-1;sl.set([O+nt*ht*.32,ot,tt+bt*ht*.32,O-nt*ht*.4,ot,tt-bt*ht*.4,O+Mt*dt*ht-nt*ht*.12,ot+ht*Vt,tt+kt*dt*ht-bt*ht*.12],P*18+St*9)}}so.attributes.position.needsUpdate=!0}}let ni=150,Wi=new Float32Array(ni*12),Yn=new Float32Array(ni*16),rl=[];for(let g=0;g<2;g++)for(let C=0;C<ni-1;C++){let P=(g*ni+C)*2;rl.push(P,P+1,P+2,P+1,P+3,P+2)}let ro=je(Wi,Yn,rl),pr=new Me(ro,new Te({uniforms:A,transparent:!0,depthWrite:!1,side:We,vertexShader:Re,fragmentShader:st+"varying vec4 k;varying vec3 W;void main(){gl_FragColor=vec4(k.rgb,k.a*veil(W));}"}));pr.frustumCulled=!1,pr.renderOrder=4.5,p.add(pr);let pn=[],ao=0,Tn=!1,Ce={st:0,s:0,sp:1,v:0,t:0,ca:0,done:!1,k:0},K={r:0,v:0,p:0,x:.25,y:.16,z:.15,a:0,b:0,vy:0,up:!0,c:[.12,-.05],top:.5,s:0},oo=TIER>1?320:140,Wr=new Ie,co=new Float32Array(oo*6);Wr.setAttribute("position",new Ne(co,3));let Xi=new Za(Wr,new Ur({color:15003381,transparent:!0,opacity:.42}));Xi.frustumCulled=!1,Xi.renderOrder=2,p.add(Xi);let lo=()=>{let g=Math.random()*6.28,C=Math.sqrt(Math.random())*.96;return[Math.cos(g)*C,Math.sin(g)*C]},Cu=Array.from({length:oo},()=>{let[g,C]=lo();return[g,Math.random(),C]}),ho=!0,Dt={cov:0,hi:0,bm:300,wx:0,wz:0,rain:0,snow:0,fly:0,sun:0,night:0,bow:0,tw:0,lk:0,wk:0,up:1,st:0,s:new z(.4,.6,.4),sc:[1.4,1.3,1.1],am:[.7,.76,.84],hz:[.8,.88,.92],top:[.45,.7,.88],bot:[.94,.95,.92]},zt={cov:0,hi:0,bm:300,wx:0,wz:0,snow:0,night:0,bow:0,tw:0,lk:0,wk:0,up:1,st:0},uo=!0,_s=.24,Yg=0,ii=-.17,Zn=-1.98,Fn=.44,yn=!0,fo=!0,On=0,Pe=!1,al=1,En=1,ol=1,rn={lift:1,clouds:1,wind:1,dust:1,on:0},ke=matchMedia("(prefers-reduced-motion:reduce)").matches,po=VIEW.spin,Jn=[0,1].map(g=>{let C=document.createElement("canvas");C.width=C.height=TIER>1?2048:1024;let P=C.getContext("2d");P.scale(C.width/1024,C.width/1024),P.fillStyle="#8d9a96",P.fillRect(0,0,1024,1024);let L=new zi(C);L.anisotropy=16;let D=g?new Uint16Array(256*256):v,B=g?new Dr(D,256,256,Or,mi):E;return B.minFilter=B.magFilter=nn,{c:C,x:P,t:L,a:D,h:B}}),bi=0;A.sat.value=Jn[0].t,A.satp.value=Jn[1].t,A.hp.value=Jn[1].h;let cl=()=>{if(H=[],!Pe)return;let g=2*n/255;for(let C=8;C<248;C+=3)for(let P=8;P<248;P+=3){let L=P/127.5-1,D=C/127.5-1;if(L*L+D*D>.85)continue;let B=C*256+P;t[B]<=1||(Dt.wx*(t[B+2]-t[B-2])+Dt.wz*(t[B+2*256]-t[B-2*256]))/(4*g)>1.6&&H.push([L,D])}},mo=.016,Ln=!1,go=0,xo=0,Xr=0,vo=0,Mn=VIEW.island?1:0;window.land3=(g,C,P,L)=>{if(!g){Ln=!1,Dt.lk=Dt.wk=0,Dt.cov=Dt.hi=0,Dt.rain=0,Dt.bow=0,g==="gone"&&(Pe=!1,A.mx.value=1),yn=!0;return}if(L){if(vo&&Pe&&!ke&&m){let B=Jn[bi];bi^=1;let J=Jn[bi];A.sat.value=J.t,A.satp.value=B.t,A.ht.value=J.h,A.hp.value=B.h,A.mx.value=0}else A.mx.value=1,On=0;zt.lk=Dt.lk=0,zt.wk=Dt.wk=0,uo=!0,ps(),Qc(),Dt.cov=0,pn=[],K.s=0,K.x=.25,K.z=.15,K.y=.14,K.up=!0,zr.forEach(B=>B.l=1+Math.random()),q.forEach(B=>B.l=1+Math.random())}Pe=Ln=!0,vo=1,f++,n=C,En=Math.max(.28,Math.min(1.32,Math.pow(6e3/C,.82))),A.csz.value=al=Math.pow(C/6e3,.45);{t.set(g),e=(g[127*256+127]+g[128*256+128])/2;let D=1e9,B=-1e9;for(let tt=0;tt<256;tt+=3)for(let ot=0;ot<256;ot+=3)if((ot-127)**2+(tt-127)**2<16e3){let ht=g[tt*256+ot];D=Math.min(D,ht),B=Math.max(B,ht)}let J=Math.max(1,Math.min(3*Math.max(1,Math.pow(C/6e3,.7)),.4*n/Math.max(1,B-D)));s=J/n,A.vex.value=J,window.VEX=J<1.8?Math.round(J*10)/10:Math.round(J),ii=r(D)-.13,_s=Math.max(.24,r(B));let O=Jn[bi];P(O.x),O.t.needsUpdate=!0}for(let D=0;D<256*256;D++)Jn[bi].a[D]=fu.toHalfFloat(r(t[D]));if(Jn[bi].h.needsUpdate=!0,A.mx.value>=1&&(A.low.value=ii),cl(),hl(),dl(),yn=!0,!Xr){Xr=1;let D=Jn[bi];setTimeout(()=>{d.initTexture(D.t),d.initTexture(D.h),setTimeout(()=>{d.initTexture(mr),Xr=2})})}};let ll=()=>{let g=[];for(let C=0;C<60&&g.length<4;C++){let P=C*2.39996+.45,L=.3+.32*(C*.618%1),D=Math.cos(P)*L,B=Math.sin(P)*L,J=0;for(let ot=0;ot<9;ot++)wetAt(D+Math.cos(ot)*.05,B+Math.sin(ot*1.7)*.05)&&J++;let O=wetAt(D,B)!==null,tt=Math.abs(h(D+.02,B)-h(D-.02,B))+Math.abs(h(D,B+.02)-h(D,B-.02));J||!O&&tt<1e-5||g.some(ot=>Math.hypot(ot[0]-D,ot[1]-B)<.38)||g.push([D,B])}return g},hl=()=>{Tn||(V=Dt.sun>350&&Dt.fly?ll():[])};window.scene3=(g,C,P)=>{let L=Math.floor((Date.parse(C)-Date.parse(C.slice(0,4)+"-01-01"))/864e5),D=-.4093*Math.cos(2*Math.PI*(L+10)/365),B=(g.h-raw.utc_offset_seconds/3600+place.lo/15-12)*Math.PI/12,J=place.la*Math.PI/180,O=Math.sin(J)*Math.sin(D)+Math.cos(J)*Math.cos(D)*Math.cos(B),tt=-Math.cos(D)*Math.sin(B),ot=Math.cos(J)*Math.sin(D)-Math.sin(J)*Math.cos(D)*Math.cos(B);if(Dt.s.set(tt,Math.max(O,.025),-ot).normalize(),uo){uo=!1;let ce=Math.atan2(tt,-ot)-Math.PI+.62;fo?Zn=ce:(ri=Math.atan2(Math.sin(ce-Zn),Math.cos(ce-Zn)),Kn=0)}Dt.cov=g.lc<4?0:g.lc/100,Dt.hi=(g.hi||0)/100,Dt.bm=g.base*.3048;let ht=(g.dir+180)*Math.PI/180;Dt.wx=Math.sin(ht)*g.wind*.514,Dt.wz=-Math.cos(ht)*g.wind*.514,Dt.rain=g.rain,Dt.snow=g.snow&&g.rain>=.05?.85:g.snow?.22:0,Dt.fly=P?1:0,Dt.sun=g.sun,ol=O,Dt.night=Math.max(0,Math.min(1,-O/.1)),Dt.tw=Math.max(0,Math.min(1,(O+.2)/.17))*(1-Math.max(0,Math.min(1,O/.08))),Dt.bow=g.rain>=.1&&g.lc<80&&g.sun>90&&O>.02&&O<.67?1:0,Dt.bal=!place.sea&&g.wind<=14&&g.gust<=22&&g.rain<.1&&O>-.05?1:0,Et=null,V=g.sun>350&&P?ll():[];let nt=Dt.cov,bt=(ce,_e,Ge)=>ce.map((ye,mn)=>ye+(_e[mn]-ye)*Ge),Mt=Math.max(0,O),kt=Math.max(0,1-Mt/.54)**1.15,Vt=Math.max(0,1-Math.abs(O-.03)/.18)**1.1,St=ce=>ce.map(_e=>_e/255),dt=O<-.1,Ht=Math.max(0,Math.min(1,(O+.02)/.05)),pt=dt?bt([14,24,48],[24,30,42],nt):bt(bt(bt([104,174,226],[118,162,212],kt),[126,112,172],Vt),[164,180,192],nt*.82),Ct=dt?bt([38,52,84],[44,52,66],nt):bt(bt(bt([238,244,240],[255,218,178],kt),[255,172,126],Vt),[226,229,228],nt*.82);A.dusk.value=Vt;let Pt=new Date(C+"T12:00Z").getUTCMonth();A.seaT.value.set(...Pt>=8&&Pt<=10?[1.04,.99,.92]:Pt<=1||Pt===11?[.95,.98,1.04]:Pt>=2&&Pt<=4?[.98,1.02,.98]:[1.02,1.01,.97]),Dt.top=St(pt),Dt.bot=St(Ct),Dt.hz=St(dt?[46,62,96]:bt(bt(Ct,pt,.42),[255,255,255],.25)),$("app").classList.toggle("night",dt),$("app").style.background=`rgb(${bt(Ct,pt,.3).map(Math.round)})`;let ue=document.querySelector('meta[name="theme-color"]');if(ue&&(ue.content=`rgb(${pt.map(Math.round)})`),Dt.sc=bt(bt([1.42,1.34,1.18],[1.85,1.26,.76],kt),[1.85,.78,.42],Vt).map((ce,_e)=>ce*(1-nt*.32)*Ht+[.1,.12,.18][_e]*(1-Ht)),Dt.am=bt(bt(bt([.62,.72,.86],[.72,.76,.88],kt),[.8,.84,.88],nt),[.27,.33,.5],Math.min(1,Dt.night*1+(1-Ht)*.35)),Dt.up=Ht,Dt.st=Math.max(0,Math.min(1,(-O-.07)/.13)),Dt.st>0){let ce=Date.parse(C+"T00:00Z")/864e5+(g.h-raw.utc_offset_seconds/3600)/24-10957.5,_e=(280.46062+360.98564737*ce+place.lo)%360*Math.PI/180;se(J,_e),le(ce,J,_e)}cl(),yn=!0};let ys=document.createElement("canvas");ys.width=ys.height=TIER?1024:512;let qr=ys.getContext("2d");qr.fillStyle="#000",qr.fillRect(0,0,ys.width,ys.height),TIER||qr.scale(.5,.5);let mr=new zi(ys);mr.anisotropy=4,A.lit.value=mr;let Yr=document.createElement("canvas");Yr.width=Yr.height=1024;let ul=Yr.getContext("2d");ul.fillRect(0,0,1024,1024);let Zr=new zi(Yr);Zr.anisotropy=8,A.wet.value=Zr,window.wet3=(g,C)=>{g(ul),Zr.needsUpdate=!0,Dt.wk=C?1:0,hl(),ps(),Qc(),yn=!0},window.night3=(g,C)=>{g(qr),mr.needsUpdate=!0,Dt.lk=C?1:0,yn=!0};let _o=g=>{let C=Math.sin(g),P=Math.cos(g),L=Mn*(Kc+.06),D=C+P*Math.min(_s,.4),B=Math.max(C-P*ii,P*(L-ii));return[(D+B)/2,(D-B)/2/P]},tn,bn;function dl(){if(!tn)return;u.fov=24;let g=$("app").getBoundingClientRect(),C=$("stage").getBoundingClientRect(),P=bn/2/Math.tan(u.fov*Math.PI/360),L=Math.max(105,Math.min(C.width*.445,C.height*.485/_o(.44)[0]));if(u.userData.r=Math.max(2.6,Math.sqrt((P/L)**2+1)),u.userData.v=L/(C.height*.47),Tn){u.fov=innerWidth<innerHeight?68:52,u.clearViewOffset(),u.updateProjectionMatrix(),S.value=bn*u.fov/60;return}u.setViewOffset(tn,bn,-(C.left+C.width/2-g.left-tn/2),-(C.top+C.height*.5-g.top-bn/2),tn,bn),yn=!0}let yo="";function Ms(){let g=$("app").getBoundingClientRect(),C=Math.min(devicePixelRatio,c.d,Math.sqrt(8e6/Math.max(1,g.width*g.height)))*l;if(!g.width||!g.height)return;if(g.width!==tn||g.height!==bn){tn=g.width,bn=g.height,yo="",d.setPixelRatio(C),d.setSize(tn,bn,!1),Z.dp.value=Math.max(1,C),Z.wide.value=tn>860?1:0;let L=C>1.3?TIER>1?.55:.45:.8,D=C>1.3?.6:.9;he.setSize(Math.max(2,tn*C*D|0),Math.max(2,bn*C*D|0));for(let B of[vt,Wt])B.userData.t.setSize(Math.max(2,tn*C*L|0),Math.max(2,bn*C*L|0));u.aspect=U.asp.value=tn/bn}S.value=bn*C/2/Math.tan(.2094),dl();let P=u.view?[tn,bn,C,u.view.offsetX|0,u.view.offsetY|0].join():"";P!==yo&&(yo=P,ho=!0,m&&(Kr=performance.now()-16,Qr(performance.now(),1)))}window.resize3=Ms,window.fly9=()=>[K.x,K.y,K.z,K.a,K.b],window.turn3=()=>[Zn,Kn,Fn],window.rip3=(g,C)=>{Mo(g,C,1),yn=!0},window.bal3=()=>({vis:vs,ok:Dt.bal,on:VIEW.balloon}),window.boats3=()=>In.length,window.refreshTex3=()=>{if(Eo){location.reload();return}let g=Jn[bi];g.t.needsUpdate=!0,g.h.needsUpdate=!0,mr.needsUpdate=!0,Zr.needsUpdate=!0,Yt="",yn=!0,resize3()},window.step3=()=>{Kr=0,Qr(performance.now(),1)};let fl=new ResizeObserver(Ms);fl.observe($("app")),fl.observe($("stage"));let An=null,Kn=0,pl=1,si=[],ri=0,qi=$("drag"),ml=g=>Math.min(1.15,Math.max(.2,g)),gl=new Qa,xl=new Vn(new z(0,1,0),0),Yi=new z,bs=null,Zg=0,Mo=(g,C,P=1)=>{let L=A.rip.value,D=L.findIndex(B=>B.w<.01);if(D<0){D=0;for(let B=1;B<L.length;B++)L[B].z>L[D].z&&(D=B)}L[D].set(g,C,0,P)},Pu=(g,C)=>{if(!Pe||!wetAt)return;let P=d.domElement.getBoundingClientRect(),L=(g-P.left)/P.width*2-1,D=-((C-P.top)/P.height)*2+1;gl.setFromCamera({x:L,y:D},u),xl.constant=-h(0,0),gl.ray.intersectPlane(xl,Yi)&&Math.hypot(Yi.x,Yi.z)<.98&&wetAt(Yi.x,Yi.z)===!0&&(Mo(Yi.x,Yi.z,1),yn=!0)};qi.ondragstart=g=>g.preventDefault(),qi.onpointerdown=g=>{if(!(An||g.button)){g.preventDefault(),Kn=ri=0,An={id:g.pointerId,x:g.clientX,y:g.clientY},bs={x:g.clientX,y:g.clientY,t:g.timeStamp},si=[[g.timeStamp,g.clientX]];try{qi.setPointerCapture(g.pointerId)}catch{}}},qi.onpointermove=g=>{if(!An||g.pointerId!==An.id)return;Zn-=(g.clientX-An.x)*.006;let C=(g.clientY-An.y)*.004,P=Fn>1.15&&C>0||Fn<.2&&C<0;for(Fn=Math.min(1.25,Math.max(.12,Fn+C*(P?.25:1))),An.x=g.clientX,An.y=g.clientY,si.push([g.timeStamp,g.clientX]);si.length>2&&g.timeStamp-si[0][0]>90;)si.shift();yn=!0},qi.onpointerup=qi.onpointercancel=qi.onlostpointercapture=g=>{if(!An||g.pointerId!==An.id)return;An=null,g.type==="pointerup"&&bs&&Math.hypot(g.clientX-bs.x,g.clientY-bs.y)<6&&g.timeStamp-bs.t<380&&Pu(g.clientX,g.clientY),bs=null;let C=si[0],P=si[si.length-1];Kn=ke||g.type==="pointercancel"||si.length<2||g.timeStamp-P[0]>60?0:Math.max(-2.4,Math.min(2.4,-(P[1]-C[1])*.006/Math.max(.016,(P[0]-C[0])/1e3))),Math.abs(Kn)>.15&&(pl=Math.sign(Kn)),ke&&(Fn=ml(Fn)),yn=!0};let Jr=new z,vl=new z,Zi=new z,_l=(g,C,P,L,D=0,B=0)=>{Jr.set(C,P,L).project(u),$(g).style.transform=`translate(${(Jr.x+1)/2*tn+D}px,${(1-Jr.y)/2*bn+B}px)`},Kr=0,gr=0;function Iu(g){let C=Math.hypot(zt.wx,zt.wz),P=zt.wx/(C||1),L=zt.wz/(C||1),D=.013+C*.0012;zr.forEach((B,J)=>{if(J>=c.w)return;if(B.x+=zt.wx*g*.026,B.z+=zt.wz*g*.026,B.l+=g*.2,B.l>1||B.x*B.x+B.z*B.z>1){let tt=B.x===0;[B.x,B.z]=lo(),B.l=ke||tt?Math.random():0}let O=Math.sin(B.l*Math.PI)*.75*rn.wind*rn.on*(1-.6*zt.night);for(let tt=0;tt<me;tt++){let ot=B.x-P*D*tt,ht=B.z-L*D*tt,nt=Math.sqrt(ot*ot+ht*ht),bt=J*me+tt,Mt=bt*6,kt=bt*8;if(nt>=1){if(we[kt+3]=we[kt+7]=0,tt)for(let ye=0;ye<6;ye++)ge[Mt+ye]=ge[Mt-6+ye];continue}let Vt=h(ot,ht),St=h(ot+P*.055,ht+L*.055),dt=h(ot-P*.055,ht-L*.055),Ht=(Vt*2+St+dt+h(ot-L*.05,ht+P*.05)+h(ot+L*.05,ht-P*.05))/6,pt=Math.max(Vt+.024,Ht)+B.a,Ct=.0022*(1-tt/me*.65),Pt=Math.max(0,Math.min(1,(C*(St-dt)/.11/A.vex.value-1.45)/1.2)),ue=Math.min(1,tt/4),ce=1-tt/me,_e=Math.max(0,Math.min(1,(1-nt)*3.8)),Ge=ue*ue*ce*O*_e*_e;ge[Mt]=ot-L*Ct,ge[Mt+1]=ge[Mt+4]=pt,ge[Mt+2]=ht+P*Ct,ge[Mt+3]=ot+L*Ct,ge[Mt+5]=ht-P*Ct,we[kt]=we[kt+4]=1,we[kt+1]=we[kt+5]=1-.38*Pt,we[kt+2]=we[kt+6]=1-.72*Pt,we[kt+3]=we[kt+7]=Ge}}),dn.attributes.position.needsUpdate=dn.attributes.c.needsUpdate=!0}let Lu=[1,.97,.88],Nu=[1,.62,.2],Du=[1,.95,.84];function Uu(g,C,P){let L=Pe?rn.on*Math.min(1,On*1.5):0,D=L*rn.dust*(.25+.75*zt.up),B=L*rn.lift*zt.up,J=state==="ok";q.forEach((O,tt)=>{if(tt*.618%1>c.p){yi[tt*4+3]=0;return}let ot=0,ht=Lu,nt=.007;O.l+=g*(tt<Un?.13:tt<Un+ds?.24:.2)*O.v;let bt=O.l>1;if(tt<Un){if(bt){let Vt=O.l>=1&&O.x===0&&O.z===0;[O.x,O.z]=lo(),O.y=h(O.x,O.z)+.03+Math.random()**1.5*.5,O.l=Vt?Math.random():0}O.x+=zt.wx*g*.012+Math.sin(C*.6+O.p)*g*.012,O.z+=zt.wz*g*.012+Math.cos(C*.5+O.p)*g*.012,O.y+=Math.sin(C*.4+O.p)*g*.01,ot=Math.sin(O.l*Math.PI)*(.45+.45*Math.sin(C*2.2*O.v+O.p))*bo(1.05,.85,Math.hypot(O.x,O.z)),nt=.01+.009*O.v}else if(tt<Un+ds){if(bt){if(O.l=Math.random()*.15,O.o=null,H.length&&(!V.length||tt%2)){let Vt=H[Math.random()*H.length|0];O.o="h",O.x=Vt[0]+(Math.random()-.5)*.03,O.z=Vt[1]+(Math.random()-.5)*.03,O.y=h(O.x,O.z)+.005}else if(V.length){let Vt=V[Math.random()*V.length|0];O.o=Vt,O.y=0}}if(O.o==="h")O.x+=zt.wx*g*.009,O.z+=zt.wz*g*.009,O.y+=g*.085*O.v,ot=Math.sin(O.l*Math.PI)*.95;else if(O.o){let Vt=O.p+O.l*9,St=(.035+.05*O.l)*En;O.x=O.o[0]+Math.cos(Vt)*St+zt.wx*O.l*.006,O.z=O.o[1]+Math.sin(Vt)*St+zt.wz*O.l*.006,O.y=h(O.o[0],O.o[1])+O.l*Math.min(.6,Math.max(.25,A.base.value)),ot=Math.sin(O.l*Math.PI)*.8}ht=Nu,nt=.0155}else{if(bt){let Vt=Math.random()*6.28,St=O.x===0&&O.z===0;O.x=Math.cos(Vt)*.998,O.z=Math.sin(Vt)*.998,O.y=h(O.x,O.z)-Math.random()*.05,O.l=St?Math.random():0}O.y-=g*.035*O.v,O.x*=1+g*.012,O.z*=1+g*.012,ot=Math.sin(O.l*Math.PI)*.75,ht=Du,nt=.009+.006*O.v}let Mt=tt*3,kt=tt*4;ki[Mt]=O.x,ki[Mt+1]=O.y*P,ki[Mt+2]=O.z,yi[kt]=ht[0],yi[kt+1]=ht[1],yi[kt+2]=ht[2],yi[kt+3]=ot*(tt<Un?D:B),Br[tt]=Tn?nt*.3:nt}),jn.attributes.position.needsUpdate=jn.attributes.c.needsUpdate=jn.attributes.s.needsUpdate=!0}let bo=(g,C,P)=>{let L=Math.max(0,Math.min(1,(P-g)/(C-g)));return L*L*(3-2*L)};function Fu(g,C){if(Tn)return zu(g);let P=Pe&&Ln&&state==="ok"&&Dt.fly>.5;if(K.s+=((P?1:0)-K.s)*(ke?1:1-Math.exp(-g*2.5)),Rt.visible=pr.visible=K.s>.03,!Rt.visible){pn=[],A.glp.value.set(0,9,0);return}let L=H.length>8||V.length,D=.135*Math.sqrt(En),B=.055+.055*En,J=D/(B*.85),O,tt;if(K.up){let pt=K.x-K.c[0],Ct=K.z-K.c[1],Pt=Math.hypot(pt,Ct)||.001,ue=Math.max(-1,Math.min(1,(Pt-B)/B*1.3));O=Ct/Pt-pt/Pt*ue,tt=-pt/Pt-Ct/Pt*ue,K.vy+=((L?.052:.038)-K.vy)*g*1.5,K.y>K.top&&(K.up=!1,K.c=So())}else if(O=K.c[0]-K.x,tt=K.c[1]-K.z,K.vy+=(-.02-K.vy)*g*1.5,Math.hypot(O,tt)<B*1.4)if(K.y<.34+_s*.3){K.up=!0;let pt=zt.cov>.1?A.base.value+A.th.value*(.35+Math.random()*.5):.5+Math.random()*.22;K.top=Math.min(.86,Math.max(h(K.x,K.z)+.22,pt))}else K.c=So();let ot=Math.hypot(K.x,K.z);if(ot>.46){let pt=bo(.46,.62,ot)*1.8,Ct=Math.hypot(O,tt)||1;O=O/Ct-K.x/ot*pt,tt=tt/Ct-K.z/ot*pt}let nt=Math.atan2(-O,-tt)-K.a;nt=Math.atan2(Math.sin(nt),Math.cos(nt));let bt=J*Math.tanh(nt*2.2/J*.9);K.r+=(bt-K.r)*(1-Math.exp(-g*3.2)),K.a+=K.r*g,K.b+=(K.r/J*.62-K.b)*(1-Math.exp(-g*2.4)),K.x-=Math.sin(K.a)*D*g,K.z-=Math.cos(K.a)*D*g;let Mt=-Math.sin(K.a),kt=-Math.cos(K.a),Vt=h(K.x,K.z);for(let pt of[.05,.1,.16])Vt=Math.max(Vt,h(K.x+Mt*pt,K.z+kt*pt)-pt*.15);let St=Vt+.085,dt=K.vy+Math.max(0,St-K.y)*2.6;K.v+=(dt-K.v)*(1-Math.exp(-g*3)),K.y=Math.max(K.y+K.v*g,h(K.x,K.z)+.02),K.p+=(K.v*2.1-K.p)*(1-Math.exp(-g*3));let Ht=1.35*En*K.s;Rt.position.set(K.x,K.y*C,K.z),Rt.rotation.set(K.p,K.a,K.b,"YXZ"),Rt.scale.setScalar(Ht),yl(g,Ht)}function yl(g,C){if(Rt.updateMatrixWorld(),A.glp.value.copy(Rt.position),A.gls.value=C,K.s<.97&&!Tn)pn=[];else if(!ke){ao+=g;let P=Xe.userData.tip,L=[1,-1].map(D=>new z(D*P[0],P[1],P[2]).applyMatrix4(Rt.matrixWorld));!pn.length||ao>.03?(ao=0,pn.unshift(L),pn.length>ni&&pn.pop()):pn[0]=L}for(let P=0;P<2;P++)for(let L=0;L<ni;L++){let D=P*ni+L,B=pn[Math.min(L,pn.length-1)],J=pn[Math.min(L+1,pn.length-1)];if(!B){Yn.fill(0);break}let O=B[P];vl.subVectors(O,J[P]),Zi.subVectors(u.position,O).cross(vl).normalize().multiplyScalar((.0012+.0032*L/ni*Math.sqrt(En))*(Tn?.16:1));{let ot=D*6;Wi[ot]=O.x+Zi.x,Wi[ot+1]=O.y+Zi.y,Wi[ot+2]=O.z+Zi.z,Wi[ot+3]=O.x-Zi.x,Wi[ot+4]=O.y-Zi.y,Wi[ot+5]=O.z-Zi.z}let tt=L<pn.length-1?(1-L/ni)**1.5*.8*K.s:0;{let ot=D*8;Yn[ot]=Yn[ot+1]=Yn[ot+2]=Yn[ot+4]=Yn[ot+5]=Yn[ot+6]=1,Yn[ot+3]=Yn[ot+7]=tt}}ro.attributes.position.needsUpdate=ro.attributes.c.needsUpdate=!0}let Ou=(g,C,P)=>{let D=A.vex.value,B=(zt.wx*(h(g+.02,C)-h(g-.02,C))+zt.wz*(h(g,C+.02)-h(g,C-.02)))/(2*.02*D),J=P-h(g,C),O=Math.max(-2.2,Math.min(4.5,B*1.7))*Math.exp(-J/.17);for(let tt of V)O+=3.4*Math.exp(-(((g-tt[0])**2+(C-tt[1])**2)/.0052))*Math.max(0,Math.min(1,(A.base.value+.03-P)/.05));return O};window.fly3=g=>{if(g&&!Pe)return!1;if(Tn=g,pn=[],$("app").classList.toggle("flying",g),g){Object.assign(Ce,{st:0,s:0,sp:1,v:0,t:0,done:!1}),K.x=K.z=0;let P=null,L=9;for(let D of V.length?V:H){let B=Math.hypot(...D);B>.07&&B<L&&(L=B,P=D)}K.y=(P&&!V.length?400:610)*s,K.a=Ce.ca=P?Math.atan2(-P[0],-P[1]):Math.atan2(zt.wx,zt.wz),K.b=0,u.near=.006,u.far=14}else K.s=0,K.y=Math.max(K.y,.2),K.up=!0,K.c=So(),u.near=.1,u.far=60,u.up.set(0,1,0);return tn=0,Ms(),!0},window.stick3=(g,C)=>{g!==null&&(Ce.st=Math.max(-1,Math.min(1,g))),C&&(Ce.sp=C)};function zu(g){Rt.visible=pr.visible=!0,K.s=1;let C=.05*Math.min(1,Math.sqrt(6e3/n))*Ce.sp,P=Math.hypot(K.x,K.z),L=Ce.st,D=P>.88;if(D){let J=Math.atan2(K.x,K.z)-K.a;J=Math.atan2(Math.sin(J),Math.cos(J)),L=-Math.max(-1,Math.min(1,J*1.6))}if(!Ce.done){Ce.t+=g,Ce.s+=(L-Ce.s)*Math.min(1,g*3.4);let J=-Ce.s*.95;K.a+=J*g,K.b+=(J*.85-K.b)*Math.min(1,g*3.6),K.x-=Math.sin(K.a)*C*g,K.z-=Math.cos(K.a)*C*g;let O=Ou(K.x,K.z,K.y)-.6-(Ce.sp-1)*(Ce.sp-1)*1.6-Math.abs(K.b)*.35;Ce.v+=(O-Ce.v)*Math.min(1,g*2.2),K.y+=Ce.v*C/38/.6*A.vex.value*g;let tt=h(K.x,K.z);K.y<tt+.0045&&(K.y=tt+.0045,Ce.done=!0,K.b=0)}let B=.3;Rt.position.set(K.x,K.y,K.z),Rt.rotation.set((1-Ce.sp)*.25+Ce.v*.02,K.a,K.b,"YXZ"),Rt.scale.setScalar(B),yl(Ce.done?0:g,B),(++Ce.k%5===0||Ce.done)&&hud3({ft:(K.y-h(0,0))/s*3.281,agl:(K.y-h(K.x,K.z))/s*3.281,kt:Ce.done?0:Ce.v*1.944,t:Ce.t,done:Ce.done,home:P<.09,out:D,lift:(H.length>8||V.length>0)&&VIEW.lift})}let So=()=>{if(V.length&&Math.random()<.6){let P=V[Math.random()*V.length|0];if(Math.hypot(...P)<.44)return P}for(let P=0;P<8&&H.length>8;P++){let L=H[Math.random()*H.length|0];if(Math.hypot(...L)<.42)return L}let g=Math.random()*6.28,C=.12+Math.random()*.28;return[Math.cos(g)*C,Math.sin(g)*C]};(()=>{c=a[TIER],A.cst.value=c.c,A.sst.value=c.s,A.cq.value=c.q})();let Bu=coarse?.6:.8,Ss=[],wo=0,xr=0,To=!1,Ml=2;function ku(g){if(To||g>250||On<1&&Pe||A.mx.value<1||!document.hasFocus()){Ss=[];return}if(Ss.push(g),Ss.length<80)return;Ss.sort((L,D)=>L-D);let C=Ss[40];if(Ss=[],Ml-- >0)return;let P=c.f>20?46:25;if(xr){if(C>xr*.88){l=Math.min(1,l/.88),To=!0,tn=0,Ms(),xr=0;return}xr=0}if(C<=P){wo=0;return}if(!(++wo<2)){if(wo=0,l*.88<Bu){To=!0;return}xr=C,l*=.88,Ml=1,tn=0,Ms()}}let Eo=!1;d.domElement.addEventListener("webglcontextlost",()=>{Eo=!0,$("app").classList.remove("night"),window.scene3=window.view3=window.night3=window.wet3=null,setTimeout(()=>flat3(),50)},{once:!0}),d.getContext().isContextLost()&&d.domElement.dispatchEvent(new Event("webglcontextlost"));function Qr(g,C){if(Eo)return;C||requestAnimationFrame(Qr);let P=g-Kr;if(!C&&P<(TIER>1&&(An||Math.abs(Kn)>.12||ri||A.mx.value<1||On<1)?5:c.f-2.5))return;mo+=(Math.min(.05,P/1e3||.016)-mo)*(C?0:.18);let L=mo;if(Kr=g,!x||!m&&!(Pe&&Xr===2&&state==="ok")&&g-y<5e3||document.hidden||ke&&!po&&!yn&&!Tn&&On>=1||$("dlg").open||$("pick").open||!tn)return;let D=fo||ke?1:1-Math.exp(-L*4),B=(St,dt)=>{let Ht=St.value;Ht.r+=(dt[0]-Ht.r)*D,Ht.g+=(dt[1]-Ht.g)*D,Ht.b+=(dt[2]-Ht.b)*D};for(let St of["cov","hi","bm","wx","wz","snow","night","bow","tw","lk","wk","up","st"])zt[St]+=(Dt[St]-zt[St])*D;A.snow.value=zt.snow;for(let St in rn)rn[St]+=((St==="on"?Pe&&Ln&&state==="ok":VIEW[St])?1:0)*D-rn[St]*D;A.uL.value=rn.lift*zt.up*rn.on,A.night.value=zt.night,U.bow.value=zt.bow,U.tw.value=zt.tw,A.lk.value=zt.lk,A.mx.value<1&&(zt.wk=0),A.wk.value=zt.wk,A.sun.value.lerp(Dt.s,D).normalize(),B(A.sc,Dt.sc),B(A.amb,Dt.am),B(A.haze,Dt.hz),B(U.top,Dt.top),B(U.bot,Dt.bot),U.hi.value=zt.hi,fo=!1,A.mx.value<1&&(A.mx.value=Math.min(1,A.mx.value+L/1.5),A.low.value+=(ii-A.low.value)*(1-Math.exp(-L*4)),A.mx.value>=1&&(A.low.value=ii)),On=Pe?ke?1:Math.min(1,On+L/2.4):Math.max(0,On-(ke?1:L/.5));let J=1-(1-On)**4,O=ke?20:g/1e3;if(A.time.value=O,w.scale.y=Math.max(.02,J),w.visible=Pe||On>.01||!vo,ku(P),!An){let St=po?pl*(.055+(Pe?.5*(1-J):0)):0,dt=Math.exp(-L/.42);Zn+=St*L+(Kn-St)*.42*(1-dt),Kn=St+(Kn-St)*dt,ke||(Fn+=(ml(Fn)-Fn)*(1-Math.exp(-L*12)))}if(ri){let St=ke?ri:ri*(1-Math.exp(-L*3.2));Zn+=St,ri-=St,Math.abs(ri)<.001&&(ri=0)}Mn+=((VIEW.island?1:0)-Mn)*(ke?1:1-Math.exp(-L*4.2)),A.isl.value=Mn,re.material.depthWrite=Mn<.02,re.visible=Mn<.985,Qt.visible=ae.visible=Mn>.015,ve&&(ve.visible=Mn>.005),A.cov.value=zt.cov*rn.clouds,A.base.value=Math.min(.8,Math.max(.09,zt.bm*s)),A.th.value=(.15+.13*(1-Math.abs(zt.cov-.5)))/Math.sqrt(al),vt.visible=Pe&&A.cov.value>.03,vt.scale.y=A.th.value,vt.position.y=A.base.value+A.th.value/2,A.wv.value.set(zt.wx,zt.wz),ke||(A.off.value.x+=zt.wx*L*.0035,A.off.value.y+=zt.wz*L*.0035),yt.cov.value=zt.hi*.8*rn.clouds,yt.base.value=Math.max(.56,_s+.14,A.base.value+A.th.value*(zt.cov>.08?1.22:0)),Wt.visible=Pe&&c.q>0&&zt.hi*rn.clouds>.04,Wt.scale.y=.12,Wt.position.y=yt.base.value+.045,xt.forEach((St,dt)=>{St.visible=dt<c.m&&(dt>0||Pe||On>.01),St.position.y=(ii-(.05+(Kc-.02)*Mn))*J+dt*(.021+.015*Mn)});let tt=Fn+.3*(1-J),ot=u.userData.r*Math.max(1,u.userData.v*((Math.sin(tt)+Math.cos(tt)*(_s-ii)/2)*(1-Mn)+_o(tt)[0]*Mn)),ht=ho||ke?1:1-Math.exp(-L*4.5);ho=!1,go+=(ot-go)*ht,xo+=((_s+ii)/2*(1-Mn)+_o(tt)[1]*Mn-xo)*ht;let nt=go*(1+.45*(1-J));u.position.set(Math.sin(Zn)*Math.cos(tt)*nt,Math.sin(tt)*nt,Math.cos(Zn)*Math.cos(tt)*nt),u.lookAt(0,xo,0);let bt=Zn;if(Tn){let St=K.a-Ce.ca;St=Math.atan2(Math.sin(St),Math.cos(St)),Ce.ca+=St*Math.min(1,L*3),bt=Ce.ca;let dt=Math.sin(bt),Ht=Math.cos(bt),pt=.105*Math.max(1,Math.min(1.75,1.05/U.asp.value));u.position.set(K.x+dt*pt,0,K.z+Ht*pt),u.position.y=Math.max(K.y+pt*.42,h(u.position.x,u.position.z)+.012),u.lookAt(K.x-dt*.2,K.y-.034,K.z-Ht*.2),u.rotateZ(K.b*.28)}u.updateMatrixWorld();let Mt=Math.atan2(A.sun.value.x,A.sun.value.z)-(bt+Math.PI),kt=Math.cos(Mt);U.sp.value.set(-Math.sin(Mt)*U.asp.value*.92+(tn>860&&!Tn?.22:0),Math.max(-.12,Math.min(.94,ol*1.15+.28+(tt-.44)*.9)),bo(-.35,.35,kt)*(Dt.rain>=.1?.3:1)*Math.max(.45*zt.tw,zt.up)),_i.visible=Pe&&rn.wind*rn.on>.02,dn.setDrawRange(0,c.w*(me-1)*6),gr=Math.min(.1,gr+L),_i.visible&&(gr>.03||ke)&&(Iu(ke?0:gr),gr=0),Uu(ke?0:L,O,J),Ru(O,J);{let St=Math.hypot(zt.wx,zt.wz);if(Gi.visible=Pe&&Ln&&state==="ok"&&!place.sea,Gi.visible){let dt=h(.032,-.025);Gi.position.set(.032,dt,-.025),hr.rotation.y=Math.atan2(zt.wx,zt.wz),hr.rotation.x=Math.PI/2-.65*Math.exp(-St/4)+Math.sin(O*(5+St*.7))*.06*Math.min(1,St/3),Gi.scale.setScalar(Math.max(.55,Math.min(1.25,En)))}if(ur.visible=Pe&&Ln&&state==="ok"&&!!place.home,ur.visible&&(ur.position.y=h(-.03,.05)+.001),dr.visible=Pe&&Ln&&state==="ok"&&Dt.wk>.05&&Dt.rain<.1&&Dt.night<.4,dr.visible){for(let dt=0;dt<tl;dt++){let Ht=O*(.16+dt*.03)+dt*1.6,pt=.48+dt*.08,Ct=Math.cos(Ht)*pt,Pt=Math.sin(Ht)*pt,ue=(h(Ct,Pt)+.11+.025*dt)*J,ce=.009*En,_e=Math.sin(O*4.2+dt*2)*.35;el.set([Ct,ue,Pt,Ct-ce,ue+_e*ce,Pt,Ct+ce,ue+_e*ce,Pt,Ct,ue,Pt,Ct-ce*.4,ue,Pt-ce*.8,Ct+ce*.4,ue,Pt-ce*.8],dt*18)}eo.attributes.position.needsUpdate=!0}wu(St)}Tu(O,J),Su(ke?0:L,J),Au(ke?0:L,O,J);for(let St of A.rip.value)St.w>.01&&(St.z+=L,St.z>4.9&&(St.w=0));if(Fu(ke&&!Tn?0:L,J),Xi.visible=Pe&&Ln&&state==="ok"&&Dt.rain>=.1,Xi.visible){let St=zt.snow>.3;Xi.material.color.setHex(St?16777215:15003381),Xi.material.opacity=(St?.72:.42)*rn.on,Wr.setDrawRange(0,2*Math.round(oo*Math.min(1,.35+Dt.rain*.5))),Cu.forEach((dt,Ht)=>{dt[1]-=L*(St?.28:1.4),dt[1]<0&&(dt[1]=1);let pt=h(dt[0],dt[2])+dt[1]*Math.max(.1,A.base.value),Ct=St?Math.sin(O*1.2+Ht)*.012:0;St?co.set([dt[0]+Ct,pt,dt[2],dt[0]+Ct+.006,pt+.012,dt[2]+.004],Ht*6):co.set([dt[0],pt,dt[2],dt[0]-zt.wx*.004,pt+.06,dt[2]-zt.wz*.004],Ht*6)}),Wr.attributes.position.needsUpdate=!0}let Vt=[A.sun.value.x.toFixed(3),A.sun.value.y.toFixed(3),A.sun.value.z.toFixed(3),n,A.mx.value,f,A.sst.value].join();Vt!==Yt&&(Yt=Vt,d.setRenderTarget(Tt),d.render(It,u)),d.setRenderTarget(he),d.render(Q,u);for(let St of[vt,Wt]){let dt=St.userData;dt.q.visible=St.visible,St.visible&&(d.setRenderTarget(dt.t),d.clear(),d.render(dt.cs,u))}d.setRenderTarget(null),Z.vz.value=bt+Math.PI,Z.vy.value=(tt-.44)*.95,Z.al.value=zt.st*(1-.97*A.cov.value)*(1-.6*zt.hi*rn.clouds),at.visible=Z.al.value>.01,Nt.visible=at.visible&&wt.mp.value.y>0,qt(L,Z.al.value),d.render(p,u),!m&&(Pe||g-y>4e3)&&(m=!0,d.domElement.classList.add("on")),_l("pin",0,0,0,0,-44),$("pin").style.visibility=Jr.z>1?"hidden":"",Tn||_l("north",0,h(0,-.99)*J,-1.05),yn=!1}await vi(),Ms(),vt.visible=Wt.visible=!0;let $r=()=>{x=!0};try{let g=[p,Q,It,vt.userData.cs,Wt.userData.cs];Y.then(async()=>{let C=[];for(let P of g)for(let L of P===p?[...p.children]:[P])C.push(d.compileAsync(L,u,P===p?p:null)),await vi();await Promise.all(C),d.initTexture(R),await vi()}).then($r,$r),setTimeout($r,6e3)}catch{$r()}requestAnimationFrame(Qr)};})();
