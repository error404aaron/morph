var ss=Object.defineProperty;var is=(i,e,t)=>e in i?ss(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var h=(i,e,t)=>is(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const m={EMPTY:0,WALL:1,FEED:2,CRYSTAL:3,MESH:4,REPLICATOR:5,HEATER:6},ct={0:"Empty",1:"Wall",2:"Feed",3:"Crystal",4:"Mesh",5:"Replicator",6:"Heater"},ne={CRYSTAL_MELT:.72,CRYSTAL_GROW_MAX:.55,MESH_BURN:.8,MESH_REPAIR_MAX:.6,REPL_KILL_BASE:.45,REPL_KILL_STEP:.12},_e=i=>i&7,Te=i=>i>>3&3,me=i=>i>>5&7,os=i=>50+me(i)*25,as=i=>500+me(i)*60,rs=i=>ne.REPL_KILL_BASE+Te(i)*ne.REPL_KILL_STEP,Y=[1,1,0,-1,-1,-1,0,1],W=[0,1,1,1,0,-1,-1,-1],zt=[[0,2,4,6],[1,3,5,7],[0,1,3,4,5,7],[0,1,2,3,4,5,6,7]];function ns(i){const e=new Uint32Array(4);let t=i>>>0;for(let o=0;o<4;o++){t=t+2654435769>>>0;let s=t;s=Math.imul(s^s>>>16,2246822507)>>>0,s=Math.imul(s^s>>>13,3266489909)>>>0,e[o]=(s^s>>>16)>>>0}return(e[0]|e[1]|e[2]|e[3])===0&&(e[0]=1),e}function it(i){const e=Math.imul(lt(Math.imul(i[1],5),7),9)>>>0,t=i[1]<<9;return i[2]^=i[0],i[3]^=i[1],i[1]^=i[2],i[0]^=i[3],i[2]^=t,i[3]=lt(i[3],11),e}function lt(i,e){return(i<<e|i>>>32-e)>>>0}function O(i,e){return(it(i)>>>16)*e>>>16}function ce(i,e){return it(i)>>>16<e}function Ae(i,e){if(e.k==="param"){cs(i,e.key,e.value);return}const t=Math.max(0,Math.min(8,e.r|0)),o=t*t+t,s=e.x|0,a=e.y|0;for(let r=-t;r<=t;r++)for(let n=-t;n<=t;n++){if(n*n+r*r>o)continue;const c=s+n,u=a+r;c<0||u<0||c>=i.w||u>=i.h||ls(i,e,u*i.w+c)}}function cs(i,e,t){const o=i.params;e==="gx"||e==="gy"?o[e]=t>0?1:t<0?-1:0:e==="mutation"?o.mutation=Math.max(0,Math.min(1e3,Math.round(t))):e==="ambient"&&(o.ambient=Math.max(0,Math.min(1,Math.fround(t))))}function ht(i,e){i.type[e]=m.EMPTY,i.energy[e]=0,i.gene[e]=0,i.age[e]=0}function q(i,e,t,o=0){i.type[e]=t,i.gene[e]=o&255,i.age[e]=0,i.energy[e]=t===m.MESH?60:t===m.REPLICATOR?40:0,i.blue[e]=t===m.MESH?m.MESH:0}function ls(i,e,t){switch(e.tool){case"draw":{const o=e.mat??m.FEED,s=i.type[t];o===m.FEED?s===m.EMPTY&&ce(i.rng,32768)&&q(i,t,o):(s===m.EMPTY||s===m.FEED||o===m.WALL||o===m.HEATER)&&q(i,t,o,e.gene??0);break}case"erase":ht(i,t),i.blue[t]=0;break;case"cut":i.type[t]!==m.WALL&&i.type[t]!==m.HEATER&&ht(i,t);break;case"heat":i.temp[t]=Math.min(1,i.temp[t]+.35);break;case"cool":i.temp[t]=Math.max(0,i.temp[t]-.35);break;case"push":{const o=Math.sign(e.dx??0),s=Math.sign(e.dy??0);i.fx[t]=o*6,i.fy[t]=s*6;break}}}const hs=.2,us=.0015,fs=40,ds=220,ut=30;function ot(i){ms(i),ps(i),vs(i),i.tick++}function ms(i){const{w:e,h:t,temp:o,tempB:s,type:a}=i,r=i.params.ambient;for(let n=0;n<t;n++){const c=n*e;for(let u=0;u<e;u++){const l=c+u;if(a[l]===m.HEATER){s[l]=1;continue}const f=o[l],d=u>0?o[l-1]:f,g=u<e-1?o[l+1]:f,p=n>0?o[l-e]:f,b=n<t-1?o[l+e]:f;let v=f+hs*((d+g+p+b)*.25-f);v+=us*(r-v),s[l]=v<0?0:v>1?1:v}}i.temp.set(s)}function vs(i){const{fx:e,fy:t,n:o}=i;for(let s=0;s<o;s++){const a=e[s];a!==0&&(e[s]=a>0?a-1:a+1);const r=t[s];r!==0&&(t[s]=r>0?r-1:r+1)}}function ps(i){const e=i.w,t=i.h,o=i.type,s=i.stamp,a=i.tick+1>>>0,r=i.params.gy,n=(i.tick&1)===0,c=r>0||r===0&&(i.tick&2)===0;for(let u=0;u<t;u++){const l=c?t-1-u:u;for(let f=0;f<e;f++){const d=n?f:e-1-f,g=l*e+d;if(s[g]===a)continue;switch(o[g]){case m.FEED:at(i,d,l,g,a);break;case m.CRYSTAL:gs(i,d,l,g,a);break;case m.MESH:bs(i,d,l,g,a);break;case m.REPLICATOR:xs(i,d,l,g,a);break}}}}function ye(i,e,t,o){i.type[t]=i.type[e],i.energy[t]=i.energy[e],i.gene[t]=i.gene[e],i.age[t]=i.age[e],i.type[e]=m.EMPTY,i.energy[e]=0,i.gene[e]=0,i.age[e]=0,i.stamp[t]=o}function Ee(i,e,t){return e>=0&&t>=0&&e<i.w&&t<i.h&&i.type[t*i.w+e]===m.EMPTY}function at(i,e,t,o,s){let a=i.fx[o],r=i.fy[o];if(a=a>0?1:a<0?-1:0,r=r>0?1:r<0?-1:0,a===0&&r===0&&(a=i.params.gx,r=i.params.gy),a===0&&r===0){if(!ce(i.rng,16384))return!1;const f=O(i.rng,4)*2;return a=Y[f],r=W[f],Ee(i,e+a,t+r)?(ye(i,o,(t+r)*i.w+e+a,s),!0):!1}if(Ee(i,e+a,t+r))return ye(i,o,(t+r)*i.w+e+a,s),!0;let n,c,u,l;if(a===0||r===0?(n=a===0?-1:a,c=r===0?-1:r,u=a===0?1:a,l=r===0?1:r):(n=a,c=0,u=0,l=r),it(i.rng)&1){const f=n,d=c;n=u,c=l,u=f,l=d}return Ee(i,e+n,t+c)?(ye(i,o,(t+c)*i.w+e+n,s),!0):Ee(i,e+u,t+l)?(ye(i,o,(t+l)*i.w+e+u,s),!0):!1}function gs(i,e,t,o,s){const a=i.temp[o];if(a>ne.CRYSTAL_MELT){i.type[o]=m.FEED,i.energy[o]=0,i.stamp[o]=s;return}if(a>ne.CRYSTAL_GROW_MAX)return;const r=Math.floor((ne.CRYSTAL_GROW_MAX-a)*4e4);if(!ce(i.rng,r))return;const n=zt[i.gene[o]&3],c=n[O(i.rng,n.length)],u=e+Y[c],l=t+W[c];if(u<0||l<0||u>=i.w||l>=i.h)return;const f=l*i.w+u;i.type[f]===m.FEED&&(i.type[f]=m.CRYSTAL,i.gene[f]=i.gene[o],i.energy[f]=0,i.age[f]=0,i.stamp[f]=s)}function bs(i,e,t,o,s){const a=i.w;if(i.temp[o]>ne.MESH_BURN){i.type[o]=m.FEED,i.energy[o]=0,i.stamp[o]=s;return}let r=0;for(let d=0;d<8;d+=2){const g=e+Y[d],p=t+W[d];if(g<0||p<0||g>=a||p>=i.h)continue;const b=i.type[p*a+g];(b===m.MESH||b===m.WALL)&&r++}if(r===0){i.blue[o]=0,at(i,e,t,o,s);return}const n=O(i.rng,4)*2,c=e+Y[n],u=t+W[n];if(c<0||u<0||c>=a||u>=i.h)return;const l=u*a+c,f=i.type[l];if(f===m.FEED&&i.energy[o]<ds)i.type[l]=m.EMPTY,i.energy[o]=Math.min(255,i.energy[o]+fs),i.stamp[l]=s;else if(f===m.MESH){const d=i.energy[o]+i.energy[l],g=d>>1;i.energy[o]=g,i.energy[l]=d-g}else f===m.EMPTY&&i.blue[l]===m.MESH&&i.energy[o]>=ut&&i.temp[l]<ne.MESH_REPAIR_MAX&&(i.type[l]=m.MESH,i.energy[o]-=ut,i.energy[l]=0,i.gene[l]=0,i.age[l]=0,i.stamp[l]=s)}function xs(i,e,t,o,s){const a=i.w,r=i.gene[o],n=i.age[o]+1;if(i.age[o]=n>65535?65535:n,i.temp[o]>rs(r)||n>as(r)){i.type[o]=m.FEED,i.energy[o]=0,i.gene[o]=0,i.age[o]=0,i.stamp[o]=s;return}if((n&1)===0){const f=3-Te(r),d=i.energy[o]+f;i.energy[o]=d>255?255:d}if(i.energy[o]>=os(r)){const f=_e(r),d=ce(i.rng,32768)?f:O(i.rng,8);for(let g=0;g<8;g++){const p=d+g&7,b=e+Y[p],v=t+W[p];if(b<0||v<0||b>=a||v>=i.h)continue;const x=v*a+b;if(i.type[x]!==m.FEED)continue;let y=r;i.params.mutation>0&&O(i.rng,1e3)<i.params.mutation&&(y=r^1<<O(i.rng,8));const A=i.energy[o]>>1;i.type[x]=m.REPLICATOR,i.gene[x]=y,i.energy[x]=A,i.age[x]=0,i.energy[o]-=A,i.stamp[x]=s,i.stamp[o]=s;return}}if(i.fx[o]!==0||i.fy[o]!==0){at(i,e,t,o,s);return}if(!ce(i.rng,16384))return;const c=ce(i.rng,32768)?_e(r):O(i.rng,8),u=e+Y[c],l=t+W[c];Ee(i,u,l)&&ye(i,o,l*a+u,s)}const ys=128,Vt=176;function Ot(){return{gx:0,gy:1,mutation:10,ambient:.2}}function Ht(i,e=ys,t=Vt,o=Ot()){const s=e*t,a={w:e,h:t,n:s,tick:0,type:new Uint8Array(s),energy:new Uint8Array(s),gene:new Uint8Array(s),age:new Uint16Array(s),blue:new Uint8Array(s),temp:new Float32Array(s),fx:new Int8Array(s),fy:new Int8Array(s),rng:ns(i),params:{...o},tempB:new Float32Array(s),stamp:new Uint32Array(s)};return a.temp.fill(o.ambient),a}function Ne(i){return{w:i.w,h:i.h,n:i.n,tick:i.tick,type:i.type.slice(),energy:i.energy.slice(),gene:i.gene.slice(),age:i.age.slice(),blue:i.blue.slice(),temp:i.temp.slice(),fx:i.fx.slice(),fy:i.fy.slice(),rng:i.rng.slice(),params:{...i.params},tempB:new Float32Array(i.n),stamp:new Uint32Array(i.n)}}function Gt(i,e){i.tick=e.tick,i.type.set(e.type),i.energy.set(e.energy),i.gene.set(e.gene),i.age.set(e.age),i.blue.set(e.blue),i.temp.set(e.temp),i.fx.set(e.fx),i.fy.set(e.fy),i.rng.set(e.rng),i.params={...e.params},i.stamp.fill(0)}function Es(i,e){let t=0;const o=i.type;for(let s=0;s<i.n;s++)o[s]===e&&t++;return t}const ue=i=>Math.round(Vt*i),Se={bridgeDeckY:ue(.6),fireLatticeTop:ue(.2),fireLatticeBottom:ue(.76),fireFloorY:ue(.9)};function ws(i){for(let e=0;e<i.w;e++)q(i,e,m.WALL),q(i,(i.h-1)*i.w+e,m.WALL);for(let e=0;e<i.h;e++)q(i,e*i.w,m.WALL),q(i,e*i.w+i.w-1,m.WALL)}function H(i,e,t,o,s,a,r=0){for(let n=t;n<=s;n++)for(let c=e;c<=o;c++)c>=0&&n>=0&&c<i.w&&n<i.h&&q(i,n*i.w+c,a,r)}function ie(i,e,t,o,s,a,r){for(let n=t;n<=s;n++)for(let c=e;c<=o;c++){const u=n*i.w+c;i.type[u]===m.EMPTY&&ce(i.rng,r)&&q(i,u,a)}}function le(i,e){const t=Ht(i,void 0,void 0,{...Ot(),...e});return ws(t),t}const Qe=[{id:"crystal-garden",name:"Crystal Garden",blurb:"Seeds capture drifting feed and grow lattices.",hint:"Draw crystal seeds or heat a branch to melt it.",build(i){const e=le(i,{gx:0,gy:0,ambient:.15});ie(e,1,1,e.w-2,e.h-2,m.FEED,Math.floor(65536*.28));for(let t=0;t<6;t++){const o=12+O(e.rng,e.w-24),s=20+O(e.rng,e.h-40);q(e,s*e.w+o,m.CRYSTAL,t&3)}return e}},{id:"healing-bridge",name:"Self-Healing Bridge",blurb:"Bonded mesh stores feed and rebuilds missing cells.",hint:"Use Cut on the bridge and watch it regrow.",build(i){const e=le(i,{gx:0,gy:1,ambient:.2}),t=Se.bridgeDeckY;H(e,1,t,14,e.h-2,m.WALL),H(e,e.w-15,t,e.w-2,e.h-2,m.WALL),H(e,15,t-4,e.w-16,t+1,m.MESH);for(let o=20;o<e.w-20;o+=12)H(e,o,t-14,o+1,t-5,m.MESH);return H(e,15,t-16,e.w-16,t-15,m.MESH),ie(e,16,12,e.w-17,t-40,m.FEED,Math.floor(65536*.4)),e}},{id:"fire-lattice",name:"Fire Lattice",blurb:"Heat burns mesh to debris; it rebuilds once it cools.",hint:"Heat the lattice, or erase the heater to let it heal.",build(i){const e=le(i,{gx:0,gy:1,ambient:.2}),t=Se.fireLatticeTop,o=Se.fireLatticeBottom,s=Se.fireFloorY;for(let a=t;a<=o;a+=10)H(e,10,a,e.w-11,a+1,m.MESH);for(let a=10;a<=e.w-11;a+=12)H(e,a,t,a+1,o+1,m.MESH);return H(e,1,s,e.w-2,e.h-2,m.WALL),ie(e,2,o+8,e.w-3,s-1,m.FEED,Math.floor(65536*.6)),ie(e,2,3,e.w-3,t-6,m.FEED,Math.floor(65536*.3)),H(e,58,s-4,69,s-1,m.HEATER),e}},{id:"replicator-soup",name:"Replicator Soup",blurb:"Replicators copy their genome into feed, with mutation.",hint:"Colours are lineages. Raise mutation in the menu.",build(i){const e=le(i,{gx:0,gy:0,ambient:.2,mutation:25});ie(e,1,1,e.w-2,e.h-2,m.FEED,Math.floor(65536*.33));for(let t=0;t<8;t++){const o=8+O(e.rng,e.w-16),s=8+O(e.rng,e.h-16);q(e,s*e.w+o,m.REPLICATOR,t*37&231)}return e}},{id:"avalanche",name:"Avalanche",blurb:"Loose matter under gravity, deflected by shelves.",hint:"Push matter around or change gravity in the menu.",build(i){const e=le(i,{gx:0,gy:1,ambient:.2});ie(e,20,3,e.w-21,ue(.3),m.FEED,Math.floor(65536*.7));for(let t=0;t<6;t++){const o=ue(.36)+t*16,s=t%2===0;for(let a=0;a<50;a++){const r=s?8+a:e.w-9-a;H(e,r,o+(a>>2),r,o+(a>>2),m.WALL)}}return H(e,40,e.h-12,87,e.h-10,m.MESH),e}},{id:"selection-pressure",name:"Selection Pressure",blurb:"A hot zone lets only heat-tolerant lineages survive.",hint:"Watch new colours take the warm side over time.",build(i){const e=le(i,{gx:0,gy:0,ambient:.2,mutation:60});H(e,1,1,2,e.h-2,m.HEATER);for(const t of[18,34,50])for(let o=3;o<e.h-3;o+=5)q(e,o*e.w+t,m.HEATER);ie(e,3,1,e.w-2,e.h-2,m.FEED,Math.floor(65536*.35));for(let t=0;t<10;t++){const o=70+O(e.rng,50),s=10+O(e.rng,e.h-20);q(e,s*e.w+o,m.REPLICATOR,2|(t&1)<<6)}for(let t=0;t<e.h;t++)for(let o=0;o<e.w;o++){const s=.2+.75*Math.max(0,1-o/64);e.temp[t*e.w+o]=Math.fround(s)}return e}}];function te(i){const e=Qe.find(t=>t.id===i);if(!e)throw new Error(`Unknown experiment: ${i}`);return e}function X(i,e){for(let t=0;t<e.length;t++)i^=e[t],i=Math.imul(i,16777619);return i>>>0}const j=i=>new Uint8Array(i.buffer,i.byteOffset,i.byteLength);function Re(i){let e=2166136261;e=X(e,j(i.type)),e=X(e,j(i.energy)),e=X(e,j(i.gene)),e=X(e,j(i.age)),e=X(e,j(i.blue)),e=X(e,j(i.temp)),e=X(e,j(i.fx)),e=X(e,j(i.fy)),e=X(e,j(i.rng));const t=i.params,o=new Float64Array([i.tick,i.w,i.h,t.gx,t.gy,t.mutation,t.ambient]);return e=X(e,j(o)),e.toString(16).padStart(8,"0")}class Ue{constructor(e,t){h(this,"world");h(this,"base");h(this,"log",[]);h(this,"experimentId");h(this,"seed");h(this,"pending",[]);this.experimentId=e,this.seed=t,this.world=te(e).build(t),this.base=Ne(this.world)}static fromWorlds(e,t,o,s,a){const r=Object.create(Ue.prototype);return r.experimentId=e,r.seed=t,r.world=o,r.base=s,r.log=a.slice(),r.pending=[],r}reset(e=this.experimentId,t=this.seed){this.experimentId=e,this.seed=t,this.world=te(e).build(t),this.base=Ne(this.world),this.log=[],this.pending=[]}queue(e){this.pending.push({...e,t:this.world.tick})}flush(){if(this.pending.length!==0){for(const e of this.pending)e.t=this.world.tick,Ae(this.world,e),this.log.push(e);this.pending.length=0}}tick(){this.flush(),ot(this.world)}hash(){return Re(this.world)}replay(e=this.world.tick){return qt(this.base,this.log,e)}}function qt(i,e,t){const o=Ne(i);Gt(o,i);let s=0;for(;s<e.length&&e[s].t<o.tick;)s++;for(;o.tick<t;){for(;s<e.length&&e[s].t===o.tick;)Ae(o,e[s++]);ot(o)}for(;s<e.length&&e[s].t===o.tick;)Ae(o,e[s++]);return o}const Yt="morph-save",Ye=1;function Q(i){const e=new Uint8Array(i.buffer,i.byteOffset,i.byteLength);let t="";const o=32768;for(let s=0;s<e.length;s+=o)t+=String.fromCharCode.apply(null,e.subarray(s,s+o));return btoa(t)}function _s(i){const e=atob(i),t=new Uint8Array(e.length);for(let o=0;o<e.length;o++)t[o]=e.charCodeAt(o);return t}function Z(i,e,t){const o=_s(e);if(o.byteLength!==i.byteLength)throw new Error(`Save is corrupt: ${t} has wrong size`);new Uint8Array(i.buffer,i.byteOffset,i.byteLength).set(o)}function ft(i){return{w:i.w,h:i.h,tick:i.tick,params:{...i.params},rng:Q(i.rng),type:Q(i.type),energy:Q(i.energy),gene:Q(i.gene),age:Q(i.age),blue:Q(i.blue),temp:Q(i.temp),fx:Q(i.fx),fy:Q(i.fy)}}function dt(i){if(!(i.w>0&&i.h>0&&i.w*i.h<=1<<20))throw new Error("Save is corrupt: bad grid size");const e=Ht(0,i.w,i.h,i.params);return e.tick=i.tick,Z(e.rng,i.rng,"rng"),Z(e.type,i.type,"type"),Z(e.energy,i.energy,"energy"),Z(e.gene,i.gene,"gene"),Z(e.age,i.age,"age"),Z(e.blue,i.blue,"blue"),Z(e.temp,i.temp,"temp"),Z(e.fx,i.fx,"fx"),Z(e.fy,i.fy,"fy"),e}function As(i,e,t,o,s,a){return{format:Yt,version:1,name:i,createdAt:new Date().toISOString(),experimentId:e,seed:t,hash:Re(o),current:ft(o),base:ft(s),log:a.slice()}}const mt={};function Ts(i){if(!i||typeof i!="object")throw new Error("Not a MORPH save");let e=i;if(e.format!==Yt)throw new Error("Not a MORPH save");for(;typeof e.version=="number"&&e.version<Ye&&mt[e.version];)e=mt[e.version](e);if(e.version!==Ye)throw new Error(`Unsupported save version ${String(e.version)} (this build reads version ${Ye})`);const t=e,o=dt(t.current),s=dt(t.base),a=Re(o);if(a!==t.hash)throw new Error("Save is corrupt: state hash mismatch");return{name:t.name,createdAt:t.createdAt,experimentId:t.experimentId,seed:t.seed,hash:a,current:o,base:s,log:t.log}}async function Wt(i,e){const t=new Response(new Blob([i]).stream().pipeThrough(e));return new Uint8Array(await t.arrayBuffer())}async function Rs(i){const e=new TextEncoder().encode(JSON.stringify(i));return Wt(e,new CompressionStream("gzip"))}async function Ms(i){let e;try{e=new TextDecoder().decode(await Wt(i,new DecompressionStream("gzip")))}catch{throw new Error("Save is corrupt: cannot decompress")}let t;try{t=JSON.parse(e)}catch{throw new Error("Save is corrupt: bad JSON")}return Ts(t)}const vt=1,pt=8,Le=(i,e,t)=>i<e?e:i>t?t:i;class Ss{constructor(e,t){h(this,"zoom",1);h(this,"cx");h(this,"cy");h(this,"tz",1);h(this,"tcx");h(this,"tcy");this.gw=e,this.gh=t,this.cx=this.tcx=e/2,this.cy=this.tcy=t/2}get isZoomed(){return this.tz>1.001||this.zoom>1.001}clampTarget(){this.tz=Le(this.tz,vt,pt);const e=this.gw/(2*this.tz),t=this.gh/(2*this.tz);this.tcx=Le(this.tcx,e,this.gw-e),this.tcy=Le(this.tcy,t,this.gh-t)}zoomAt(e,t,o,s=!1){const a=Le(this.tz*e,vt,pt),r=a/this.tz;this.tcx=t-(t-this.tcx)/r,this.tcy=o-(o-this.tcy)/r,this.tz=a,this.clampTarget(),s&&this.snap()}pan(e,t,o=!1){this.tcx-=e,this.tcy-=t,this.clampTarget(),o&&this.snap()}reset(e=!1){this.tz=1,this.tcx=this.gw/2,this.tcy=this.gh/2,e&&this.snap()}copyFrom(e){this.tz=e.tz,this.tcx=e.tcx,this.tcy=e.tcy,this.snap()}snap(){this.zoom=this.tz,this.cx=this.tcx,this.cy=this.tcy}update(e){const t=1-Math.exp(-e*.016),o=this.tz-this.zoom,s=this.tcx-this.cx,a=this.tcy-this.cy;return Math.abs(o)<1e-4&&Math.abs(s)<.001&&Math.abs(a)<.001?(this.snap(),!1):(this.zoom+=o*t,this.cx+=s*t,this.cy+=a*t,!0)}view(e){const t=e.scale*this.zoom;return{x:e.x+e.w/2-this.cx*t,y:e.y+e.h/2-this.cy*t,w:this.gw*t,h:this.gh*t,scale:t}}}function Ls(i,e,t,o,s=0,a=0,r=0,n=0){const c=Math.max(i/2,t-r-n),u=Math.max(e/2,o-s-a),l=Math.min(c/i,u/e),f=i*l,d=e*l;return{x:n+(c-f)/2,y:s+(u-d)/2,w:f,h:d,scale:l}}function ks(i,e,t,o,s){const a=Math.floor((o-i.x)/i.scale),r=Math.floor((s-i.y)/i.scale);return a<0||r<0||a>=e||r>=t?null:{x:a,y:r}}class ze{constructor(e,t){h(this,"camera");h(this,"fit",{x:0,y:0,w:1,h:1,scale:1});h(this,"cssW",1);h(this,"cssH",1);h(this,"dpr",1);this.gw=e,this.gh=t,this.camera=new Ss(e,t)}layout(e,t,o,s=0,a=0,r=0,n=0){this.cssW=e,this.cssH=t,this.dpr=o,this.fit=Ls(this.gw,this.gh,e,t,s,a,r,n)}get rect(){return this.camera.view(this.fit)}toCell(e,t){return ks(this.rect,this.gw,this.gh,e,t)}toGrid(e,t){const o=this.rect;return{x:(e-o.x)/o.scale,y:(t-o.y)/o.scale}}}const z=(i,e,t)=>(255<<24|t<<16|e<<8|i)>>>0,J=i=>i<0?0:i>255?255:i|0;function Cs(i,e,t){const o=e*Math.min(t,1-t),s=a=>{const r=(a+i/30)%12;return t-o*Math.max(-1,Math.min(r-3,9-r,1))};return[s(0)*255,s(8)*255,s(4)*255]}const he=[6,8,15];function $t(i){const e=Te(i),t=[190,140,40,0][e]+_e(i)*6-me(i)*4;return Cs((t+360)%360,.85,.52+me(i)*.02)}class ke{constructor(e,t,o){h(this,"kind","classic");h(this,"canvas");h(this,"view");h(this,"ctx");h(this,"off");h(this,"offCtx");h(this,"img");h(this,"px");h(this,"replPal",new Uint32Array(256));h(this,"crystalPal");h(this,"thermal",new Uint32Array(256));h(this,"heatView",!1);h(this,"dpr",1);this.canvas=e,this.view=new ze(t,o);const s=e.getContext("2d",{alpha:!1});if(!s)throw new Error("Canvas 2D unavailable");this.ctx=s,this.off=document.createElement("canvas"),this.off.width=t,this.off.height=o;const a=this.off.getContext("2d");if(!a)throw new Error("Canvas 2D unavailable");this.offCtx=a,this.img=a.createImageData(t,o),this.px=new Uint32Array(this.img.data.buffer);for(let r=0;r<256;r++){const[n,c,u]=$t(r);this.replPal[r]=z(n,c,u)}this.crystalPal=new Uint32Array([z(120,220,255),z(140,255,210),z(190,170,255),z(235,245,255)]);for(let r=0;r<256;r++){const n=r/255,c=n<.35?0:n<.7?(n-.35)/.35*255:255,u=n<.7?0:n<.9?(n-.7)/.2*230:230+(n-.9)/.1*25,l=n<.35?(.35-n)/.35*200:n>.9?(n-.9)/.1*255:0;this.thermal[r]=z(J(c),J(u),J(l))}}resize(e,t,o,s=0,a=0,r=0,n=0){this.dpr=o,this.canvas.width=Math.max(1,Math.round(e*o)),this.canvas.height=Math.max(1,Math.round(t*o)),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.view.layout(e,t,o,s,a,r,n)}get rect(){return this.view.rect}setTouch(){}stats(){return{renderer:"classic"}}dispose(){}draw(e,t=0,o=0){const{px:s,replPal:a,crystalPal:r,thermal:n}=this,{type:c,temp:u,energy:l,gene:f,blue:d}=e,g=e.w,p=this.heatView,b=he[0],v=he[1],x=he[2];for(let T=0;T<e.n;T++){const M=c[T],L=u[T];let _;switch(M){case m.EMPTY:{if(d[T]===m.MESH)_=z(34,24,60);else{let R=b,S=v,w=x;if(L>.3){const k=(L-.3)*1.4;R+=120*k,S+=30*k*k}else L<.12&&(w+=(.12-L)*260);_=z(J(R),J(S),J(w))}break}case m.WALL:{const R=64+(T%g*7+(T/g|0)*13&7)*2;_=z(R,R+6,R+22);break}case m.FEED:{const R=(T*2654435761>>>28)*3;_=z(150+R,118+R,78+(R>>1));break}case m.CRYSTAL:_=r[f[T]&3];break;case m.MESH:{const R=.55+l[T]/255*.45;_=z(J(150*R),J(96*R),J(255*R));break}case m.REPLICATOR:_=a[f[T]];break;case m.HEATER:_=z(255,96+(T*31&31),40);break;default:_=z(255,0,255)}if(p){const R=n[L*255|0],S=(R&255)*.6+(_&255)*.4|0,w=(R>>8&255)*.6+(_>>8&255)*.4|0,k=(R>>16&255)*.6+(_>>16&255)*.4|0;_=z(S,w,k)}s[T]=_}this.offCtx.putImageData(this.img,0,0);const y=this.ctx,A=this.dpr;y.fillStyle=`rgb(${he[0]},${he[1]},${he[2]})`,y.fillRect(0,0,this.canvas.width,this.canvas.height),y.imageSmoothingEnabled=!1;const E=this.rect;y.drawImage(this.off,Math.round(E.x*A),Math.round(E.y*A),Math.round(E.w*A),Math.round(E.h*A))}}const de=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:150,detail:0},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:350,detail:.6},{name:"High",pixelRatio:2,bloomLevels:2,particles:600,detail:1},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:900,detail:1}],We=2,Fs=90,Ds=1500,Bs=500,Ps=20,Ns=17.6,Us=2e3,Is=100,zs=8e3,Vs=3e4;class Os{constructor(e=We){h(this,"level");h(this,"mode","auto");h(this,"changes",[]);h(this,"buf",[]);h(this,"lastChange",0);h(this,"failedAt",new Map);h(this,"bufMs",0);h(this,"settleUntil",0);this.level=e}setMode(e,t=0){this.mode=e,this.buf=[],this.bufMs=0,this.lastChange=t,e!=="auto"?this.level=e:this.level=Math.min(this.level,We)}sample(e,t){if(this.mode!=="auto")return!1;if(e>1e3)return this.buf=[],this.bufMs=0,!1;if(t<this.settleUntil)return!1;const o=Math.min(e,250);this.buf.push(o),this.bufMs+=o;const s=this.buf.length>=3&&Math.min(...this.buf.slice(-3))>=Is;if(this.buf.length<Fs&&!(this.bufMs>=Ds&&this.buf.length>=10)&&!s)return!1;const a=this.buf.slice().sort((c,u)=>c-u);this.buf=[],this.bufMs=0;const r=a[Math.floor(a.length*.9)],n=t-this.lastChange;if(r>Ps&&this.level>0&&n>Us)return this.failedAt.set(this.level,t),this.change(this.level-1,t,r);if(r<Ns&&this.level<We&&n>zs){const c=this.failedAt.get(this.level+1);if(c===void 0||t-c>Vs)return this.change(this.level+1,t,r)}return!1}change(e,t,o){return this.changes.push({at:Math.round(t),from:this.level,to:e,p90:Math.round(o*10)/10}),this.changes.length>20&&this.changes.shift(),this.level=e,this.lastChange=t,this.settleUntil=t+Bs,!0}get current(){return de[this.level]}}const ve=7;class Xt{constructor(e=1200){h(this,"data");h(this,"vx");h(this,"vy");h(this,"life");h(this,"maxLife");h(this,"drag");h(this,"grav");h(this,"col");h(this,"size");h(this,"x");h(this,"y");h(this,"count",0);h(this,"cap",600);this.max=e,this.data=new Float32Array(e*ve),this.vx=new Float32Array(e),this.vy=new Float32Array(e),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.drag=new Float32Array(e),this.grav=new Float32Array(e),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.x=new Float32Array(e),this.y=new Float32Array(e)}spawn(e,t,o,s,a,r,n,c,u,l=0,f=1.5){if(this.count>=this.cap||this.count>=this.max)return;const d=this.count++;this.x[d]=e,this.y[d]=t,this.vx[d]=o,this.vy[d]=s,this.life[d]=this.maxLife[d]=a,this.col[d*3]=r,this.col[d*3+1]=n,this.col[d*3+2]=c,this.size[d]=u,this.grav[d]=l,this.drag[d]=f}burst(e,t,o,s,a,r,n,c,u,l=0){for(let f=0;f<o;f++){const d=Math.random()*Math.PI*2,g=s*(.4+Math.random()*.6);this.spawn(e,t,Math.cos(d)*g,Math.sin(d)*g,a*(.6+Math.random()*.4),r,n,c,u,l)}}update(e,t,o){let s=0;const a=this.data;for(let r=0;r<this.count;r++){const n=this.life[r]-e;if(n<=0)continue;const c=Math.exp(-this.drag[r]*e);let u=this.vx[r]*c+t*this.grav[r]*e,l=this.vy[r]*c+o*this.grav[r]*e;const f=this.x[r]+u*e,d=this.y[r]+l*e;this.x[s]=f,this.y[s]=d,this.vx[s]=u,this.vy[s]=l,this.life[s]=n,this.maxLife[s]=this.maxLife[r],this.drag[s]=this.drag[r],this.grav[s]=this.grav[r],this.size[s]=this.size[r],this.col[s*3]=this.col[r*3],this.col[s*3+1]=this.col[r*3+1],this.col[s*3+2]=this.col[r*3+2];const g=s*ve,p=n/this.maxLife[s];a[g]=f,a[g+1]=d,a[g+2]=this.col[s*3],a[g+3]=this.col[s*3+1],a[g+4]=this.col[s*3+2],a[g+5]=p*p*(3-2*p),a[g+6]=this.size[s],s++,u=l=0}this.count=s}clear(){this.count=0}}function gt(i,e,t,o){const s=i.createShader(e);if(!s)throw new Error("createShader failed");if(i.shaderSource(s,t),i.compileShader(s),!i.getShaderParameter(s,i.COMPILE_STATUS)&&!i.isContextLost()){const a=i.getShaderInfoLog(s);throw i.deleteShader(s),new Error(`${o} shader: ${a}`)}return s}function P(i,e,t,o,s=[]){const a=i.createProgram();if(!a)throw new Error("createProgram failed");const r=gt(i,i.VERTEX_SHADER,e,o+".vs"),n=gt(i,i.FRAGMENT_SHADER,t,o+".fs");if(i.attachShader(a,r),i.attachShader(a,n),s.forEach((l,f)=>i.bindAttribLocation(a,f,l)),i.linkProgram(a),!i.getProgramParameter(a,i.LINK_STATUS)&&!i.isContextLost())throw new Error(`${o} link: ${i.getProgramInfoLog(a)}`);i.deleteShader(r),i.deleteShader(n);const c={},u=i.getProgramParameter(a,i.ACTIVE_UNIFORMS);for(let l=0;l<u;l++){const f=i.getActiveUniform(a,l);f&&(c[f.name.replace(/\[0\]$/,"")]=i.getUniformLocation(a,f.name))}return{prog:a,u:c}}function ae(i,e,t,o,s=null,a=i.RGBA8,r=i.RGBA){const n=i.createTexture();if(!n)throw new Error("createTexture failed");return i.bindTexture(i.TEXTURE_2D,n),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,o?i.LINEAR:i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,o?i.LINEAR:i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texImage2D(i.TEXTURE_2D,0,a,e,t,0,r,i.UNSIGNED_BYTE,s),n}function V(i,e,t,o,s=1){const a=i.createFramebuffer();if(!a)throw new Error("createFramebuffer failed");i.bindFramebuffer(i.FRAMEBUFFER,a);const r=[],n=[];for(let u=0;u<s;u++){const l=ae(i,e,t,o);i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+u,i.TEXTURE_2D,l,0),r.push(l),n.push(i.COLOR_ATTACHMENT0+u)}i.drawBuffers(n);const c=i.checkFramebufferStatus(i.FRAMEBUFFER);if(c!==i.FRAMEBUFFER_COMPLETE&&!i.isContextLost())throw new Error("framebuffer incomplete: 0x"+c.toString(16));return i.bindFramebuffer(i.FRAMEBUFFER,null),{fb:a,tex:r,w:e,h:t}}function re(i,e){e&&(i.deleteFramebuffer(e.fb),e.tex.forEach(t=>i.deleteTexture(t)))}const be=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,jt=`
#define M_EMPTY 0
#define M_WALL 1
#define M_FEED 2
#define M_CRYSTAL 3
#define M_MESH 4
#define M_REPL 5
#define M_HEATER 6
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);
}
int matOf(float v) { return int(v * 255.0 + 0.5); }
`,Hs=`#version 300 es
precision highp float;
precision highp int;
${jt}
uniform sampler2D uCur;   // state now: type, energy, gene, temp (RGBA8)
uniform sampler2D uPrev;  // state last frame
uniform sampler2D uBlue;  // blueprint (R8)
uniform sampler2D uAnimA;
uniform sampler2D uAnimB;
uniform float uDt;        // seconds
uniform float uReset;     // 1 on load/reset: snap to state
uniform ivec2 uGrid;
layout(location = 0) out vec4 oA;
layout(location = 1) out vec4 oB;

int typeAt(sampler2D s, ivec2 c) {
  if (c.x < 0 || c.y < 0 || c.x >= uGrid.x || c.y >= uGrid.y) return -1;
  return matOf(texelFetch(s, c, 0).r);
}

void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec4 cur = texelFetch(uCur, c, 0);
  vec4 prv = texelFetch(uPrev, c, 0);
  vec4 a = texelFetch(uAnimA, c, 0);
  vec4 b = texelFetch(uAnimB, c, 0);
  int t = matOf(cur.r);
  int tp = matOf(prv.r);
  float blue = texelFetch(uBlue, c, 0).r;
  if (uReset > 0.5) {
    oA = vec4(cur.r, t == M_EMPTY ? 0.0 : 1.0, cur.a, 0.0);
    oB = vec4(cur.b, cur.g, blue, 0.0);
    return;
  }
  int lastMat = matOf(a.r);
  float presence = a.g;
  float flash = a.a * exp(-uDt * 2.6);
  float burn = b.a * exp(-uDt * 1.4);
  // Did this material arrive from / leave to a neighbour this frame? (movement, not growth)
  bool moved = false;
  int probe = t != M_EMPTY ? t : tp;
  if (t != tp && probe > M_FEED) {
    for (int dy = -1; dy <= 1; dy++)
      for (int dx = -1; dx <= 1; dx++) {
        if (dx == 0 && dy == 0) continue;
        ivec2 n = c + ivec2(dx, dy);
        int np = typeAt(uPrev, n);
        int nc = typeAt(uCur, n);
        if (t != M_EMPTY && np == t && nc != t) moved = true;   // came from n
        if (t == M_EMPTY && nc == tp && np != tp) moved = true; // went to n
      }
  }
  if (t != M_EMPTY) {
    bool fresh = tp != t;
    if (t == M_FEED || t == M_WALL || t == M_HEATER || moved) {
      presence = 1.0;
    } else if (fresh && lastMat != t) {
      // growth, repair or birth: grow in from the cell centre and flash
      presence = 0.15;
      flash = 1.0;
    } else {
      presence = mix(presence, 1.0, 1.0 - exp(-uDt * 9.0));
    }
    if (tp == M_MESH && t == M_FEED) burn = 1.0; // mesh burned to debris
    lastMat = t;
    oB = vec4(cur.b, mix(b.g, cur.g, 1.0 - exp(-uDt * 10.0)), blue, burn);
  } else {
    if (tp == M_MESH && cur.a > 0.7) burn = 1.0;
    float rate = lastMat == M_FEED ? 26.0 : 11.0;
    presence = moved ? 0.0 : presence * exp(-uDt * rate);
    if (presence < 0.02) { presence = 0.0; lastMat = M_EMPTY; }
    oB = vec4(b.r, b.g * exp(-uDt * 6.0), blue, burn);
  }
  float heat = mix(a.b, cur.a, 1.0 - exp(-uDt * 8.0));
  oA = vec4(float(lastMat) / 255.0, presence, heat, flash);
}`,Gs=`#version 300 es
precision highp float;
precision highp int;
${jt}
uniform sampler2D uAnimA;
uniform sampler2D uAnimB;
uniform sampler2D uGlow;    // blurred bright buffer of the previous frame (screen space)
uniform ivec2 uGrid;
uniform vec2 uRes;          // target size in px
uniform vec3 uView;         // grid origin x, y (px, top-left) and px per cell
uniform float uTime;
uniform vec4 uTouch;        // grid x, grid y, strength, 0
uniform float uHeatView;
uniform float uDetail;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oBright;

const vec3 LIGHT = normalize(vec3(-0.55, -0.7, 0.9));
const vec3 FLOOR_A = vec3(0.018, 0.024, 0.045);
const vec3 FLOOR_B = vec3(0.035, 0.045, 0.085);

vec4 cellA(ivec2 c) {
  if (c.x < 0 || c.y < 0 || c.x >= uGrid.x || c.y >= uGrid.y) return vec4(0.0);
  return texelFetch(uAnimA, c, 0);
}
int groupOf(int m) { return (m == M_FEED || m == M_EMPTY) ? 0 : m; }

vec3 blackbody(float t) { // t 0..1 -> dark red .. orange .. white
  return vec3(smoothstep(0.3, 0.7, t) * 1.7, smoothstep(0.55, 0.95, t) * 1.0, smoothstep(0.85, 1.0, t) * 0.7);
}
vec3 thermal(float t) {
  float r = t < 0.35 ? 0.0 : t < 0.7 ? (t - 0.35) / 0.35 : 1.0;
  float g = t < 0.7 ? 0.0 : t < 0.9 ? (t - 0.7) / 0.2 * 0.9 : 0.9 + (t - 0.9);
  float b = t < 0.35 ? (0.35 - t) / 0.35 * 0.8 : t > 0.9 ? (t - 0.9) * 10.0 : 0.0;
  return vec3(r, g, b);
}
vec3 hsl2rgb(float h, float s, float l) {
  vec3 k = mod(vec3(0.0, 8.0, 4.0) + h / 30.0, 12.0);
  float a = s * min(l, 1.0 - l);
  return l - a * clamp(min(k - 3.0, 9.0 - k), -1.0, 1.0);
}
vec3 replColour(int g) { // same hue rule as v1 so lineages stay recognisable
  int tol = (g >> 3) & 3;
  int dir = g & 7;
  int meta = (g >> 5) & 7;
  float hue = (tol == 0 ? 190.0 : tol == 1 ? 140.0 : tol == 2 ? 40.0 : 0.0) + float(dir) * 6.0 - float(meta) * 4.0;
  return hsl2rgb(mod(hue + 360.0, 360.0), 0.85, 0.52 + float(meta) * 0.02);
}

// Signed inside-distance of the merged shape in cell-local coords f (0..1).
float shapeDist(vec2 f, bvec4 n, bvec4 dg, float rad) {
  // n = (left, right, up, down) connected; dg = (ul, ur, dl, dr)
  vec2 lo = vec2(n.x ? -2.0 : 0.0, n.z ? -2.0 : 0.0);
  vec2 hi = vec2(n.y ? 3.0 : 1.0, n.w ? 3.0 : 1.0);
  vec2 p = f - (lo + hi) * 0.5;
  vec2 q = abs(p) - (hi - lo) * 0.5 + rad;
  float d = -(length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - rad);
  if (n.x && n.z && !dg.x) d = min(d, length(f));
  if (n.y && n.z && !dg.y) d = min(d, length(f - vec2(1.0, 0.0)));
  if (n.x && n.w && !dg.z) d = min(d, length(f - vec2(0.0, 1.0)));
  if (n.y && n.w && !dg.w) d = min(d, length(f - vec2(1.0, 1.0)));
  return d;
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 g = (px - uView.xy) / uView.z;     // grid coords
  float pxCell = 1.0 / uView.z;            // one target pixel in cell units
  vec2 suv = gl_FragCoord.xy / uRes;
  vec3 glow = texture(uGlow, suv).rgb;     // emitted light reaching this point (last frame)

  // --- outside the grid: deep lab background
  if (g.x < 0.0 || g.y < 0.0 || g.x >= float(uGrid.x) || g.y >= float(uGrid.y)) {
    vec2 e = max(max(-g, g - vec2(uGrid)), 0.0);
    float edge = exp(-length(e) * 0.12);
    vec3 col = FLOOR_A * 0.55 * (0.4 + 0.6 * edge) + glow * 0.18;
    oColor = vec4(col, 1.0);
    oBright = vec4(0.0);
    return;
  }

  ivec2 c = ivec2(floor(g));
  vec2 f = fract(g);
  vec4 A = cellA(c);
  int m = matOf(A.r);
  float pres = A.g;
  float heat = A.b;
  float flash = A.a;
  vec4 B = texelFetch(uAnimB, c, 0);
  int gene = matOf(B.r);
  float energy = B.g;
  int blue = matOf(B.b);
  float burn = B.a;
  float h1 = hash12(vec2(c));

  // neighbours (presence + group) for merging, bonds and soft shadows
  vec4 nL = cellA(c + ivec2(-1, 0)), nR = cellA(c + ivec2(1, 0)), nU = cellA(c + ivec2(0, -1)), nD = cellA(c + ivec2(0, 1));
  vec4 nUL = cellA(c + ivec2(-1, -1)), nUR = cellA(c + ivec2(1, -1)), nDL = cellA(c + ivec2(-1, 1)), nDR = cellA(c + ivec2(1, 1));
  int grp = groupOf(m);
  if (pres < 0.6) grp = 0;   // growing / fading cells stand alone until settled
  #define CONN(v) (grp > 0 && groupOf(matOf(v.r)) == grp && v.g > 0.5)
  bvec4 nb = bvec4(CONN(nL), CONN(nR), CONN(nU), CONN(nD));
  bvec4 dg = bvec4(CONN(nUL), CONN(nUR), CONN(nDL), CONN(nDR));

  // --- floor (always computed; matter is composited over it)
  vec3 floorCol = mix(FLOOR_A, FLOOR_B, 0.5 + 0.5 * (1.0 - length(g / vec2(uGrid) - 0.5) * 1.4));
  float lineW = pxCell * 1.2;
  vec2 gm = abs(fract(g / 8.0 + 0.5) - 0.5) * 8.0;           // major grid every 8 cells
  float major = 1.0 - smoothstep(0.0, lineW, min(gm.x, gm.y));
  vec2 gn = abs(fract(g + 0.5) - 0.5);
  float minor = (1.0 - smoothstep(0.0, lineW, min(gn.x, gn.y))) * clamp(uView.z / 18.0 - 0.3, 0.0, 1.0);
  floorCol += vec3(0.05, 0.07, 0.14) * (major * 0.5 + minor * 0.25);
  if (heat > 0.3) floorCol += vec3(0.5, 0.09, 0.02) * (heat - 0.3) * (heat - 0.3) * 2.2;
  else if (heat < 0.12) floorCol += vec3(0.0, 0.05, 0.16) * (0.12 - heat) * 7.0;
  // soft contact shadows cast down-right by matter up-left
  float sh = 0.0;
  sh = max(sh, nL.g * (1.0 - smoothstep(0.0, 0.7, f.x)));
  sh = max(sh, nU.g * (1.0 - smoothstep(0.0, 0.7, f.y)));
  sh = max(sh, nUL.g * (1.0 - smoothstep(0.0, 0.7, max(f.x, f.y))));
  floorCol *= 1.0 - 0.6 * sh;
  floorCol += glow * 0.35;                                   // light spill from emitters
  vec3 bright = vec3(0.0);
  // mesh blueprint ghost: hologram of where mesh will be rebuilt
  if (blue == M_MESH && !(m == M_MESH && pres > 0.5)) {
    vec2 q = abs(f - 0.5);
    float edge = smoothstep(0.5 - pxCell * 1.6, 0.5, max(q.x, q.y));
    float scan = 0.6 + 0.4 * sin(g.y * 2.4 - uTime * 5.0);
    vec3 holo = vec3(0.35, 0.25, 1.0) * (0.10 + edge * 0.55) * scan;
    floorCol += holo;
    bright += holo * 0.25;
  }

  vec3 col = floorCol;
  if (m != M_EMPTY && pres > 0.0) {
    // --- shape: merged bevelled body (feed stays as separate grains)
    float rad = m == M_FEED ? 0.42 : m == M_REPL ? 0.46 : m == M_CRYSTAL ? 0.08 : 0.22;
    float shrink = (1.0 - pres) * 0.5;
    float jit = m == M_FEED ? (h1 - 0.5) * 0.12 : 0.0;
    float d = shapeDist(f, nb, dg, rad) - shrink + jit;
    if (m == M_CRYSTAL) {
      // diagonal lattices: bridge to diagonal neighbours so dendrites read as continuous branches
      vec2 q = f - 0.5;
      for (int k = 0; k < 4; k++) {
        bool on = k == 0 ? (dg.x && !nb.x && !nb.z) : k == 1 ? (dg.y && !nb.y && !nb.z) : k == 2 ? (dg.z && !nb.x && !nb.w) : (dg.w && !nb.y && !nb.w);
        if (!on) continue;
        vec2 dir = k == 0 ? vec2(-0.5, -0.5) : k == 1 ? vec2(0.5, -0.5) : k == 2 ? vec2(-0.5, 0.5) : vec2(0.5, 0.5);
        float t = clamp(dot(q, dir) / dot(dir, dir), 0.0, 1.0);
        d = max(d, 0.2 - length(q - dir * t) - shrink);
      }
    }
    float cover = smoothstep(-pxCell, pxCell, d);
    if (cover > 0.0) {
      float bev = m == M_FEED ? 0.45 : m == M_WALL ? 0.22 : m == M_CRYSTAL ? 0.18 : 0.3;
      float e = 0.03;
      float h0 = smoothstep(0.0, bev, d);
      float hx = smoothstep(0.0, bev, shapeDist(f + vec2(e, 0.0), nb, dg, rad) - shrink + jit);
      float hy = smoothstep(0.0, bev, shapeDist(f + vec2(0.0, e), nb, dg, rad) - shrink + jit);
      float slope = m == M_FEED ? 0.9 : 0.6;
      vec3 n = normalize(vec3(-(hx - h0) / e * slope * 0.25, -(hy - h0) / e * slope * 0.25, 1.0));

      vec3 albedo = vec3(0.5);
      vec3 emis = vec3(0.0);
      float rough = 0.6, metal = 0.0, sss = 0.0;

      if (m == M_FEED) {
        float v = hash12(vec2(c) * 1.7 + 3.1);
        albedo = mix(vec3(0.55, 0.40, 0.23), vec3(0.88, 0.69, 0.42), v);
        albedo *= 0.85 + 0.3 * vnoise(g * 6.0) * uDetail;
        rough = 0.85;
      } else if (m == M_WALL) {
        albedo = vec3(0.16, 0.18, 0.23) * (0.85 + 0.25 * vnoise(g * 0.9) + 0.1 * vnoise(g * 5.0) * uDetail);
        vec2 pq = abs(fract(g / 4.0) - 0.5) * 4.0;
        albedo *= 1.0 - 0.25 * (1.0 - smoothstep(0.0, pxCell * 2.0 + 0.04, min(pq.x, pq.y)));
        rough = 0.7;
      } else if (m == M_CRYSTAL) {
        // Crystal: faceted gem, tint per lattice gene, refraction-like interior
        int lat = gene & 3;
        vec3 tint = lat == 0 ? vec3(0.35, 0.85, 1.0) : lat == 1 ? vec3(0.4, 1.0, 0.78) : lat == 2 ? vec3(0.72, 0.6, 1.0) : vec3(0.88, 0.95, 1.0);
        vec2 q = f - 0.5;
        vec2 facet = abs(q.x) > abs(q.y) ? vec2(sign(q.x), 0.0) : vec2(0.0, sign(q.y));
        facet = mix(facet, vec2(sign(q.x), sign(q.y)) * 0.7, float(lat == 1 || lat == 2) * 0.6);
        n = normalize(n + vec3(facet * 0.45 * (0.4 + 0.6 * uDetail), 0.0));
        albedo = tint * 0.22;
        float inner = 0.55 + 0.45 * sin(dot(g, vec2(0.7, 1.3)) + uTime * 0.6 + h1 * 6.28);
        emis = tint * (0.10 + 0.10 * inner) * (1.0 - smoothstep(0.55, 0.75, heat));
        rough = 0.12;
        float tw = pow(max(0.0, sin(uTime * (1.5 + h1 * 2.0) + h1 * 40.0)), 24.0) * uDetail;
        emis += vec3(1.0) * tw * 0.9 * step(0.2, d);
      } else if (m == M_MESH) {
        // Alloy: riveted metal plates; glowing clamps across every bond carry stored energy
        metal = 1.0;
        rough = 0.22;
        vec2 q = f - 0.5;
        // each plate is a shallow pillow so flat structures still catch the light
        float pillow = 1.0 - dot(q, q) * 2.0;
        n = normalize(n + vec3(-q * 0.55 * (1.0 - pillow * 0.3), 0.0));
        float brushed = vnoise(vec2(g.x * 22.0, g.y * 1.5)) * uDetail;
        albedo = vec3(0.55, 0.43, 0.92) * (0.86 + 0.2 * brushed); // violet alloy: keeps v1 Mesh's colour identity
        // seams between bonded plates
        float seamX = (nb.x ? 1.0 - smoothstep(0.0, 0.05 + pxCell, f.x) : 0.0) + (nb.y ? 1.0 - smoothstep(0.0, 0.05 + pxCell, 1.0 - f.x) : 0.0);
        float seamY = (nb.z ? 1.0 - smoothstep(0.0, 0.05 + pxCell, f.y) : 0.0) + (nb.w ? 1.0 - smoothstep(0.0, 0.05 + pxCell, 1.0 - f.y) : 0.0);
        float seam = clamp(seamX + seamY, 0.0, 1.0);
        // clamps: short bright bars centred on each bonded edge
        float clampM = 0.0;
        float cw = 0.11 + pxCell;
        if (nb.x) clampM = max(clampM, (1.0 - smoothstep(cw - pxCell, cw, abs(q.y))) * (1.0 - smoothstep(0.16, 0.2, f.x)));
        if (nb.y) clampM = max(clampM, (1.0 - smoothstep(cw - pxCell, cw, abs(q.y))) * (1.0 - smoothstep(0.16, 0.2, 1.0 - f.x)));
        if (nb.z) clampM = max(clampM, (1.0 - smoothstep(cw - pxCell, cw, abs(q.x))) * (1.0 - smoothstep(0.16, 0.2, f.y)));
        if (nb.w) clampM = max(clampM, (1.0 - smoothstep(cw - pxCell, cw, abs(q.x))) * (1.0 - smoothstep(0.16, 0.2, 1.0 - f.y)));
        float rivet = 1.0 - smoothstep(0.07, 0.07 + pxCell * 1.5, length(q));
        float pulse = 0.5 + 0.5 * sin(uTime * 4.0 - (g.x + g.y) * 0.55);
        vec3 flow = mix(vec3(0.5, 0.32, 1.0), vec3(0.45, 0.95, 1.0), energy) * (0.35 + 1.5 * energy * pulse);
        float zoomVis = clamp(uView.z / 9.0, 0.25, 1.0);
        emis += flow * clampM * zoomVis + vec3(0.6, 0.5, 1.0) * rivet * 0.25 * zoomVis;
        albedo *= 1.0 - 0.6 * seam * zoomVis;
        albedo = mix(albedo, vec3(0.2, 0.18, 0.3), clampM * zoomVis * 0.6);
      } else if (m == M_REPL) {
        // Organic: translucent membrane cells, pulsing nucleus pointing along the genome heading
        vec3 base = replColour(gene);
        albedo = base * 0.55;
        sss = 1.0;
        rough = 0.45;
        int dir = gene & 7;
        vec2 hd = vec2(dir == 0 || dir == 1 || dir == 7 ? 1.0 : dir == 3 || dir == 4 || dir == 5 ? -1.0 : 0.0,
                       dir == 1 || dir == 2 || dir == 3 ? 1.0 : dir == 5 || dir == 6 || dir == 7 ? -1.0 : 0.0);
        float beat = sin(uTime * 3.2 + h1 * 6.28) * 0.5 + 0.5;
        vec2 nucC = vec2(0.5) + normalize(hd + 1e-4) * 0.14 * length(hd);
        float nr = 0.17 + 0.05 * beat * (0.4 + energy);
        float nuc = 1.0 - smoothstep(nr - pxCell * 1.5, nr + pxCell * 1.5, length(f - nucC));
        float wall = 0.0;
        if (nb.x) wall = max(wall, 1.0 - smoothstep(0.0, 0.06 + pxCell, f.x));
        if (nb.y) wall = max(wall, 1.0 - smoothstep(0.0, 0.06 + pxCell, 1.0 - f.x));
        if (nb.z) wall = max(wall, 1.0 - smoothstep(0.0, 0.06 + pxCell, f.y));
        if (nb.w) wall = max(wall, 1.0 - smoothstep(0.0, 0.06 + pxCell, 1.0 - f.y));
        float core = 1.0 - smoothstep(0.0, 0.5, length(f - 0.5));
        albedo *= 1.0 - 0.55 * wall;
        float rim = 1.0 - smoothstep(0.0, 0.09 + pxCell, d);
        emis += base * (0.04 + 0.16 * energy * beat) * (0.3 + core);
        emis += mix(base, vec3(1.0), 0.35) * rim * 0.22;
        emis += mix(base, vec3(1.0), 0.5) * nuc * (0.35 + 0.35 * beat);
        albedo = mix(albedo, base * 0.25, nuc * 0.5);
      } else if (m == M_HEATER) {
        // Plasma: turbulent self-luminous core
        vec2 p = g * 0.55;
        float t = uTime * 0.9;
        float nz = vnoise(p + vec2(t, -t * 0.7)) * 0.6 + vnoise(p * 2.3 - vec2(t * 1.3, t)) * 0.4;
        vec3 hot = mix(vec3(1.0, 0.22, 0.05), vec3(1.0, 0.75, 0.25), nz);
        hot = mix(hot, vec3(1.0, 0.35, 0.65), smoothstep(0.75, 0.95, nz) * 0.5);
        albedo = vec3(0.1, 0.03, 0.02);
        emis = hot * (1.1 + 0.6 * nz);
        rough = 0.9;
      }

      // heat and cold read directly on matter
      if (m != M_HEATER) {
        float hot = smoothstep(0.55, 1.0, heat);
        emis += blackbody(heat) * hot * hot * 1.6;
        if (heat < 0.12) {
          albedo = mix(albedo, vec3(0.6, 0.8, 1.0), (0.12 - heat) * 2.5);
        }
      }
      if (burn > 0.0) emis += vec3(1.0, 0.45, 0.12) * burn * 1.4;
      emis += vec3(0.75, 0.9, 1.0) * flash * flash * 0.9;   // growth / repair / birth flash

      // lighting: key light + touch light + emitted light from neighbours (glow) + environment
      vec3 V = vec3(0.0, 0.0, 1.0);
      float ndl = dot(n, LIGHT);
      float diff = sss > 0.0 ? clamp((ndl + 0.45) / 1.45, 0.0, 1.0) : max(ndl, 0.0);
      vec3 H = normalize(LIGHT + V);
      float shin = mix(180.0, 8.0, rough);
      float spec = pow(max(dot(n, H), 0.0), shin) * mix(0.25, 1.0, 1.0 - rough);
      vec3 tl = vec3(0.0);
      if (uTouch.z > 0.0) {
        vec3 Lp = vec3(uTouch.xy - g, 5.0);
        float dist = length(Lp);
        Lp /= dist;
        float att = uTouch.z * 30.0 / (dist * dist + 10.0);
        tl = vec3(1.0, 0.82, 0.6) * att * (max(dot(n, Lp), 0.0) + pow(max(dot(n, normalize(Lp + V)), 0.0), shin) * 0.6);
      }
      vec3 ambient = vec3(0.10, 0.12, 0.2);
      vec3 lit;
      if (metal > 0.5) {
        vec3 r = reflect(-V, n);
        vec3 env = mix(vec3(0.03, 0.03, 0.07), vec3(0.62, 0.66, 0.92), smoothstep(-0.35, 0.45, -r.y));
        env += vec3(1.0) * smoothstep(0.25, 0.55, -r.x * 0.5 - r.y * 0.9) * 0.55;
        env += vec3(0.5, 0.6, 1.0) * smoothstep(0.3, 0.6, r.x * 0.9 + r.y * 0.3) * 0.25;
        env += texture(uGlow, suv + r.xy * 0.04).rgb * 1.4;
        float fres = 0.6 + 0.4 * pow(1.0 - max(n.z, 0.0), 3.0);
        lit = albedo * (env * fres * 0.8 + diff * 0.55 + ambient) + spec * albedo * 1.6 + tl * albedo;
      } else if (m == M_CRYSTAL) {
        float fres = pow(1.0 - max(n.z, 0.0), 2.0);
        vec3 behind = floorCol * 0.6 + texture(uGlow, suv + n.xy * 0.03).rgb * 0.9;
        lit = albedo * (diff * 0.9 + ambient) + behind * 0.5 + fres * vec3(0.6, 0.85, 1.0) * 0.8 + spec * 2.2 + tl * 0.6;
      } else {
        lit = albedo * (diff * 0.95 + ambient + glow * 0.9) + spec * 0.6 + tl * albedo * 1.4;
      }
      lit += emis;
      float sp = metal > 0.5 || m == M_CRYSTAL ? spec : spec * 0.4;
      vec3 b = emis + max(lit - 0.85, 0.0) * 0.6 + vec3(sp) * 0.25;
      col = mix(floorCol, lit, cover);
      bright = mix(bright, b, cover);
    }
  }

  if (uHeatView > 0.5) col = mix(col, thermal(clamp(heat, 0.0, 1.0)), 0.6);
  oColor = vec4(col, 1.0);
  oBright = vec4(bright, 1.0);
}`,qs=`#version 300 es
in vec2 aPos;
in vec4 aCol;   // rgb, life 0..1
in float aSize; // cells
uniform vec2 uRes;
uniform vec3 uView;
out vec4 vCol;
void main() {
  vec2 px = uView.xy + aPos * uView.z;
  vec2 clip = vec2(px.x / uRes.x * 2.0 - 1.0, 1.0 - px.y / uRes.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = max(1.5, aSize * uView.z * (0.6 + 0.4 * aCol.a));
  vCol = aCol;
}`,Ys=`#version 300 es
precision mediump float;
in vec4 vCol;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oBright;
void main() {
  float d = length(gl_PointCoord * 2.0 - 1.0);
  float a = (1.0 - smoothstep(0.2, 1.0, d)) * vCol.a;
  vec3 c = vCol.rgb * a;
  oColor = vec4(c, 0.0);
  oBright = vec4(c * 1.3, 0.0);
}`,Ws=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel; // 1 / source size
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,$s=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uDir; // texel step along the blur axis
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv).rgb * 0.227027;
  c += texture(uSrc, vUv + uDir * 1.384615).rgb * 0.316216;
  c += texture(uSrc, vUv - uDir * 1.384615).rgb * 0.316216;
  c += texture(uSrc, vUv + uDir * 3.230769).rgb * 0.070270;
  c += texture(uSrc, vUv - uDir * 3.230769).rgb * 0.070270;
  o = vec4(c, 1.0);
}`,Xs=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uScene;
uniform sampler2D uBloom1;
uniform sampler2D uBloom2;
uniform float uBloom2On;
uniform float uBloomGain;
uniform vec2 uRes;
out vec4 o;
float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec3 c = texture(uScene, vUv).rgb;
  vec3 b = texture(uBloom1, vUv).rgb * 1.1 + texture(uBloom2, vUv).rgb * 1.6 * uBloom2On;
  c += b * uBloomGain;
  c = c * (1.0 + c * 0.08) / (1.0 + c * 0.55);   // soft shoulder keeps highlights from clipping flat
  c *= 1.18;
  vec2 q = vUv - 0.5;
  c *= 1.0 - dot(q, q) * 0.55;
  c = pow(max(c, 0.0), vec3(0.92));
  c += (h(gl_FragCoord.xy) - 0.5) / 255.0;
  o = vec4(c, 1.0);
}`,js=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function Ks(i,e,t){const o=e*Math.min(t,1-t),s=a=>{const r=(a+i/30)%12;return t-o*Math.max(-1,Math.min(r-3,9-r,1))};return[s(0),s(8),s(4)]}function Qs(i){const e=[190,140,40,0][Te(i)]+_e(i)*6-me(i)*4;return Ks((e+360)%360,.85,.55)}class Zs{constructor(e,t,o,s){h(this,"kind","gl");h(this,"canvas");h(this,"view");h(this,"heatView",!1);h(this,"onLost",null);h(this,"lost",!1);h(this,"gl");h(this,"quad");h(this,"pAnim");h(this,"pScene");h(this,"pPart");h(this,"pDown");h(this,"pBlur");h(this,"pComp");h(this,"stateCur");h(this,"statePrev");h(this,"blueTex");h(this,"black");h(this,"anim");h(this,"animIdx",0);h(this,"scene",null);h(this,"b1",[]);h(this,"b2",[]);h(this,"glow");h(this,"partVao");h(this,"partBuf");h(this,"pack");h(this,"lastType");h(this,"lastWorld",null);h(this,"lastTick",-1);h(this,"needReset",!0);h(this,"particles",new Xt);h(this,"touch",{x:0,y:0,s:0,on:!1});h(this,"time",0);h(this,"gw");h(this,"gh");h(this,"fboScale",1);h(this,"levelApplied",-1);h(this,"packMs",0);this.quality=s,this.canvas=e,this.gw=t,this.gh=o,this.view=new ze(t,o);const a=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!a)throw new Error("WebGL 2 unavailable");this.gl=a,e.addEventListener("webglcontextlost",f=>{f.preventDefault(),this.lost=!0,this.onLost?.()}),this.pAnim=P(a,be,Hs,"anim",["aPos"]),this.pScene=P(a,be,Gs,"scene",["aPos"]),this.pPart=P(a,qs,Ys,"particles",["aPos","aCol","aSize"]),this.pDown=P(a,be,Ws,"down",["aPos"]),this.pBlur=P(a,be,$s,"blur",["aPos"]),this.pComp=P(a,be,Xs,"composite",["aPos"]);const r=a.createVertexArray(),n=a.createBuffer();if(!r||!n)throw new Error("buffer alloc failed");this.quad=r,a.bindVertexArray(r),a.bindBuffer(a.ARRAY_BUFFER,n),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,0,0);const c=a.createVertexArray(),u=a.createBuffer();if(!c||!u)throw new Error("buffer alloc failed");this.partVao=c,this.partBuf=u,a.bindVertexArray(c),a.bindBuffer(a.ARRAY_BUFFER,u),a.bufferData(a.ARRAY_BUFFER,this.particles.data.byteLength,a.DYNAMIC_DRAW);const l=ve*4;a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,l,0),a.enableVertexAttribArray(1),a.vertexAttribPointer(1,4,a.FLOAT,!1,l,8),a.enableVertexAttribArray(2),a.vertexAttribPointer(2,1,a.FLOAT,!1,l,24),a.bindVertexArray(null),a.pixelStorei(a.UNPACK_ALIGNMENT,1),this.pack=new Uint8Array(t*o*4),this.lastType=new Uint8Array(t*o),this.stateCur=ae(a,t,o,!1,this.pack),this.statePrev=ae(a,t,o,!1,this.pack),this.blueTex=ae(a,t,o,!1,new Uint8Array(t*o),a.R8,a.RED),this.black=ae(a,1,1,!0,new Uint8Array([0,0,0,255])),this.glow=this.black,this.anim=[V(a,t,o,!1,2),V(a,t,o,!1,2)]}resize(e,t,o,s=0,a=0,r=0,n=0){this.view.layout(e,t,o,s,a,r,n),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}applyQuality(){const e=this.gl,t=this.quality.level;if(t===this.levelApplied)return;this.levelApplied=t;const o=de[t],s=this.view,a=s.dpr,r=o.pixelRatio===0?a:Math.min(a,o.pixelRatio),n=Math.max(1,Math.round(s.cssW*r)),c=Math.max(1,Math.round(s.cssH*r));(this.canvas.width!==n||this.canvas.height!==c)&&(this.canvas.width=n,this.canvas.height=c),this.fboScale=r,re(e,this.scene),this.b1.forEach(f=>re(e,f)),this.b2.forEach(f=>re(e,f)),this.scene=V(e,n,c,!0,2);const u=Math.max(1,Math.round(n/4)),l=Math.max(1,Math.round(c/4));this.b1=[V(e,u,l,!0),V(e,u,l,!0)],this.b2=o.bloomLevels>1?[V(e,Math.max(1,u>>1),Math.max(1,l>>1),!0),V(e,Math.max(1,u>>1),Math.max(1,l>>1),!0)]:[],this.glow=this.black,this.particles.cap=o.particles}setTouch(e,t,o){this.touch.x=e,this.touch.y=t,this.touch.on=o}upload(e,t){const o=performance.now(),{type:s,energy:a,gene:r,temp:n,blue:c}=e,u=this.pack,l=this.lastType,f=this.particles,d=e.w,g=!t&&f.count<f.cap;for(let v=0;v<e.n;v++){const x=s[v],y=v<<2;u[y]=x,u[y+1]=a[v],u[y+2]=r[v];const A=n[v];u[y+3]=A<=0?0:A>=1?255:A*255|0;const E=l[v];if(g&&x!==E)this.events(v%d,v/d|0,E,x,r[v],A,c[v]);else if(g&&x===m.HEATER&&Math.random()<.004){const T=v%d,M=v/d|0;f.spawn(T+Math.random(),M+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.6,1,.45,.15,.55,-6,.8)}l[v]=x}const p=this.gl,b=this.statePrev;this.statePrev=this.stateCur,this.stateCur=b,p.bindTexture(p.TEXTURE_2D,this.stateCur),p.texSubImage2D(p.TEXTURE_2D,0,0,0,this.gw,this.gh,p.RGBA,p.UNSIGNED_BYTE,u),t&&(p.bindTexture(p.TEXTURE_2D,this.statePrev),p.texSubImage2D(p.TEXTURE_2D,0,0,0,this.gw,this.gh,p.RGBA,p.UNSIGNED_BYTE,u)),p.bindTexture(p.TEXTURE_2D,this.blueTex),p.texSubImage2D(p.TEXTURE_2D,0,0,0,this.gw,this.gh,p.RED,p.UNSIGNED_BYTE,c),this.packMs=this.packMs*.9+(performance.now()-o)*.1}events(e,t,o,s,a,r,n){const c=this.particles,u=e+.5,l=t+.5,f=Math.random();if(s===m.CRYSTAL&&o===m.FEED){if(f<.3){const d=js[a&3];c.burst(u,l,1,3,.7,d[0]*1.2,d[1]*1.2,d[2]*1.2,.35)}}else if(s===m.MESH&&n===m.MESH&&o!==m.MESH)f<.6&&c.burst(u,l,2,5,.6,.75,.6,1.4,.4);else if(s===m.REPLICATOR&&o===m.FEED){if(f<.35){const d=Qs(a);c.burst(u,l,1,2.5,.9,d[0]*1.3,d[1]*1.3,d[2]*1.3,.45)}}else o===m.MESH&&s===m.FEED&&r>.7?f<.7&&c.burst(u,l,2,7,1,1.2,.5,.12,.45,-5):o===m.CRYSTAL&&s===m.FEED?f<.3&&c.burst(u,l,1,2,.8,.5,.75,1,.4,-3):s===m.EMPTY&&(o===m.MESH||o===m.CRYSTAL||o===m.WALL)&&f<.25&&c.burst(u,l,1,6,.5,.6,.65,.9,.3,4)}fullscreen(){const e=this.gl;e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,t,o){const s=this.gl;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,t),o&&s.uniform1i(o,e)}draw(e,t,o){const s=this.gl;if(this.lost||s.isContextLost())return;this.applyQuality();const a=this.scene,r=Math.min(Math.max(o,0),100)/1e3;this.time=(this.time+r)%3600;const n=this.needReset||e!==this.lastWorld||e.tick<this.lastTick||e.tick-this.lastTick>16;this.needReset=!1,n&&this.particles.clear(),this.lastWorld=e,this.lastTick=e.tick,this.upload(e,n);const c=this.anim[this.animIdx],u=this.anim[this.animIdx^1];this.animIdx^=1,s.disable(s.BLEND),s.bindFramebuffer(s.FRAMEBUFFER,u.fb),s.viewport(0,0,this.gw,this.gh);let l=this.pAnim;s.useProgram(l.prog),this.bindTex(0,this.stateCur,l.u.uCur),this.bindTex(1,this.statePrev,l.u.uPrev),this.bindTex(2,this.blueTex,l.u.uBlue),this.bindTex(3,c.tex[0],l.u.uAnimA),this.bindTex(4,c.tex[1],l.u.uAnimB),s.uniform1f(l.u.uDt,r),s.uniform1f(l.u.uReset,n?1:0),s.uniform2i(l.u.uGrid,this.gw,this.gh),this.fullscreen();const f=this.fboScale,d=this.view.rect;s.bindFramebuffer(s.FRAMEBUFFER,a.fb),s.viewport(0,0,a.w,a.h),l=this.pScene,s.useProgram(l.prog),this.bindTex(0,u.tex[0],l.u.uAnimA),this.bindTex(1,u.tex[1],l.u.uAnimB),this.bindTex(2,this.glow,l.u.uGlow),s.uniform2i(l.u.uGrid,this.gw,this.gh),s.uniform2f(l.u.uRes,a.w,a.h),s.uniform3f(l.u.uView,d.x*f,d.y*f,d.scale*f),s.uniform1f(l.u.uTime,this.time);const g=this.touch;g.s+=((g.on?1:0)-g.s)*(1-Math.exp(-r*(g.on?14:4))),s.uniform4f(l.u.uTouch,g.x,g.y,g.s,0),s.uniform1f(l.u.uHeatView,this.heatView?1:0),s.uniform1f(l.u.uDetail,de[this.quality.level].detail),this.fullscreen();const p=this.particles;p.update(r,e.params.gx*20,e.params.gy*20),p.count>0&&(s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE),l=this.pPart,s.useProgram(l.prog),s.uniform2f(l.u.uRes,a.w,a.h),s.uniform3f(l.u.uView,d.x*f,d.y*f,d.scale*f),s.bindVertexArray(this.partVao),s.bindBuffer(s.ARRAY_BUFFER,this.partBuf),s.bufferSubData(s.ARRAY_BUFFER,0,p.data,0,p.count*ve),s.drawArrays(s.POINTS,0,p.count),s.disable(s.BLEND));const b=(y,A,E,T)=>{s.bindFramebuffer(s.FRAMEBUFFER,T.fb),s.viewport(0,0,T.w,T.h);const M=this.pDown;s.useProgram(M.prog),this.bindTex(0,y,M.u.uSrc),s.uniform2f(M.u.uTexel,1/A,1/E),this.fullscreen()},v=y=>{const A=this.pBlur;s.useProgram(A.prog),s.bindFramebuffer(s.FRAMEBUFFER,y[1].fb),s.viewport(0,0,y[1].w,y[1].h),this.bindTex(0,y[0].tex[0],A.u.uSrc),s.uniform2f(A.u.uDir,1/y[0].w,0),this.fullscreen(),s.bindFramebuffer(s.FRAMEBUFFER,y[0].fb),this.bindTex(0,y[1].tex[0],A.u.uSrc),s.uniform2f(A.u.uDir,0,1/y[0].h),this.fullscreen()};b(a.tex[1],a.w,a.h,this.b1[0]),v(this.b1);const x=this.b2.length===2;x&&(b(this.b1[0].tex[0],this.b1[0].w,this.b1[0].h,this.b2[0]),v(this.b2)),s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,this.canvas.width,this.canvas.height),l=this.pComp,s.useProgram(l.prog),this.bindTex(0,a.tex[0],l.u.uScene),this.bindTex(1,this.b1[0].tex[0],l.u.uBloom1),this.bindTex(2,x?this.b2[0].tex[0]:this.black,l.u.uBloom2),s.uniform1f(l.u.uBloom2On,x?1:0),s.uniform1f(l.u.uBloomGain,1),s.uniform2f(l.u.uRes,this.canvas.width,this.canvas.height),this.fullscreen(),this.glow=x?this.b2[0].tex[0]:this.b1[0].tex[0]}snap(){this.needReset=!0}stats(){return{renderer:"gl",quality:de[this.quality.level].name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],particles:this.particles.count,packMs:Math.round(this.packMs*1e3)/1e3,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const Kt=1,Qt=2,Ze=5,bt=6e3,Js=7,ei=3,ti=3.2,$e=(()=>{const i=[];for(let e=-3;e<=3;e++)for(let t=-3;t<=3;t++){if(t===0&&e===0)continue;const o=t*t+e*e;o<=10&&i.push([t,e,o])}return i.sort((e,t)=>e[2]-t[2]||Math.abs(e[0]*e[1])-Math.abs(t[0]*t[1])||e[1]-t[1]||e[0]-t[0]),i.map(([e,t])=>[e,t])})();function xt(i){let e=i+2654435769|0;return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^e>>>16)&255}class si{constructor(e,t){h(this,"ox");h(this,"oy");h(this,"grow");h(this,"seed");h(this,"prevType");h(this,"events",new Int32Array(bt*Ze));h(this,"eventCount",0);h(this,"moves",0);h(this,"births",0);h(this,"deaths",0);h(this,"pOx");h(this,"pOy");h(this,"pGrow");h(this,"pSeed");h(this,"dep");h(this,"frame",0);h(this,"started",!1);this.w=e,this.h=t;const o=e*t;this.ox=new Float32Array(o),this.oy=new Float32Array(o),this.grow=new Float32Array(o),this.seed=new Uint8Array(o),this.prevType=new Uint8Array(o),this.pOx=new Float32Array(o),this.pOy=new Float32Array(o),this.pGrow=new Float32Array(o),this.pSeed=new Uint8Array(o),this.dep=new Int32Array(o)}reset(e){const t=e.n;this.prevType.set(e.type),this.ox.fill(0),this.oy.fill(0),this.grow.fill(1);for(let o=0;o<t;o++)this.seed[o]=xt(o);this.dep.fill(0),this.eventCount=0,this.started=!0}emit(e,t,o,s){if(this.eventCount>=bt)return;const a=this.eventCount++*Ze,r=this.events;r[a]=e,r[a+1]=t%this.w,r[a+2]=t/this.w|0,r[a+3]=o,r[a+4]=s}update(e,t,o=!1){if(o||!this.started){this.reset(e);return}const s=this.w,a=this.h,r=e.n,n=e.type,c=this.prevType,u=this.dep,l=++this.frame;this.eventCount=0,this.moves=this.births=this.deaths=0,this.pOx.set(this.ox),this.pOy.set(this.oy),this.pGrow.set(this.grow),this.pSeed.set(this.seed);for(let v=0;v<r;v++){const x=c[v];x!==m.EMPTY&&n[v]!==x&&(u[v]=l)}for(let v=0;v<r;v++){const x=n[v],y=c[v];if(x===y||x===m.EMPTY)continue;const A=v%s,E=v/s|0;let T=-1;for(let M=0;M<$e.length;M++){const L=A+$e[M][0],_=E+$e[M][1];if(L<0||_<0||L>=s||_>=a)continue;const R=_*s+L;if(u[R]===l&&c[R]===x){T=R;break}}if(T>=0){u[T]=-l;let M=this.pOx[T]+(T%s-A),L=this.pOy[T]+((T/s|0)-E);Math.hypot(M,L)>ei&&(M=L=0),this.ox[v]=M,this.oy[v]=L,this.grow[v]=this.pGrow[T],this.seed[v]=this.pSeed[T],this.moves++}else this.ox[v]=0,this.oy[v]=0,this.grow[v]=0,this.seed[v]=xt(v+e.tick*7919),this.births++,this.emit(Kt,v,x,y)}for(let v=0;v<r;v++)u[v]===l&&n[v]===m.EMPTY&&(this.deaths++,this.emit(Qt,v,c[v],m.EMPTY),this.ox[v]=this.oy[v]=0);const f=Math.exp(-22*Math.max(0,Math.min(t,.1))),d=ti*Math.max(0,Math.min(t,.1)),g=this.ox,p=this.oy,b=this.grow;for(let v=0;v<r;v++){if(n[v]===m.EMPTY){(g[v]!==0||p[v]!==0)&&(g[v]=p[v]=0);continue}let x=g[v],y=p[v];(x!==0||y!==0)&&(x*=f,y*=f,x*x+y*y<1e-5&&(x=y=0),g[v]=x,p[v]=y),b[v]<1&&(b[v]=Math.min(1,b[v]+d))}c.set(n)}}function ii(i,e,t){const o=i.w,s=i.h,a=t*o+e,r=i.type[a];let n=0;if(r===m.WALL)for(let c=0;c<8;c++){const u=e+Y[c],l=t+W[c];u>=0&&l>=0&&u<o&&l<s&&i.type[l*o+u]===m.WALL&&(n|=1<<c)}else if(r===m.MESH)for(let c=0;c<8;c+=2){const u=e+Y[c],l=t+W[c];if(u<0||l<0||u>=o||l>=s)continue;const f=i.type[l*o+u];(f===m.MESH||f===m.WALL)&&(n|=1<<c)}else if(r===m.CRYSTAL){const c=i.gene[a]&3,u=zt[c];for(let l=0;l<u.length;l++){const f=u[l],d=e+Y[f],g=t+W[f];if(d<0||g<0||d>=o||g>=s)continue;const p=g*o+d;i.type[p]===m.CRYSTAL&&(i.gene[p]&3)===c&&(n|=1<<f)}}else if(r===m.REPLICATOR||r===m.HEATER){const c=i.gene[a];for(let u=0;u<8;u++){const l=e+Y[u],f=t+W[u];if(l<0||f<0||l>=o||f>=s)continue;const d=f*o+l;i.type[d]===r&&(r===m.HEATER||i.gene[d]===c)&&(n|=1<<u)}}else if(r===m.EMPTY&&i.blue[a]===m.MESH)for(let c=0;c<8;c+=2){const u=e+Y[c],l=t+W[c];if(u<0||l<0||u>=o||l>=s)continue;const f=l*o+u;(i.blue[f]===m.MESH||i.type[f]===m.MESH)&&(n|=1<<c)}return n}const rt=`
#define M_WALL 1u
#define M_FEED 2u
#define M_CRYSTAL 3u
#define M_MESH 4u
#define M_REPL 5u
#define M_HEATER 6u
#define M_GHOST 7u
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);
}
vec3 blackbody(float t) {
  // 0..1 -> deep red, orange, yellow, white
  return clamp(vec3(1.6 * t, 1.6 * t * t, 3.0 * t * t * t * t), 0.0, 1.6) * vec3(1.0, 0.62, 0.42) * 1.6;
}
vec3 hsl2rgb(float h, float s, float l) {
  vec3 k = mod(vec3(0.0, 8.0, 4.0) + h / 30.0, 12.0);
  float a = s * min(l, 1.0 - l);
  return l - a * max(vec3(-1.0), min(min(k - 3.0, 9.0 - k), vec3(1.0)));
}
`,xe=`#version 300 es
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,oi=`#version 300 es
precision highp float;
${rt}
uniform vec2 uRes;      // scene buffer size
uniform vec3 uView;     // grid -> buffer px: offset xy, scale z
uniform vec2 uGrid;     // grid size in cells
uniform sampler2D uField; // R occupancy (solid 1, grain 0.75), G temperature; linear, grid resolution
uniform sampler2D uGlow;  // previous frame bloom (dynamic light)
uniform float uTime;
uniform vec4 uTouch;    // grid x, y, strength
uniform float uShadows;
uniform float uDetail;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oBright;
void main() {
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 g = (px - uView.xy) / uView.z;
  vec2 suv = gl_FragCoord.xy / uRes;
  float inside = step(0.0, g.x) * step(0.0, g.y) * step(g.x, uGrid.x) * step(g.y, uGrid.y);
  float fy = clamp(g.y / uGrid.y, 0.0, 1.0);
  vec3 col = mix(vec3(0.018, 0.022, 0.048), vec3(0.03, 0.026, 0.06), fy);
  // living substrate: two drifting noise layers whose difference forms soft caustic filaments
  float a = vnoise(g * 0.075 + vec2(uTime * 0.035, -uTime * 0.02));
  float b = vnoise(g * 0.16 + vec2(-uTime * 0.05, uTime * 0.03) + 7.1);
  float c = pow(max(0.0, 1.0 - abs(a - b) * 2.2), 3.0);
  float m = vnoise(g * 0.035 - uTime * 0.01);
  col += vec3(0.022, 0.034, 0.07) * c * (0.5 + 0.5 * m) * (0.6 + 0.4 * uDetail);
  col += vec3(0.012, 0.01, 0.03) * m;
  // fine micro-texture
  col += (vnoise(g * 1.7) - 0.5) * 0.012 * uDetail;
  vec2 fuv = g / uGrid;
  vec2 f0 = texture(uField, fuv).rg;
  // drop shadow from matter above-left of the light (light comes from the upper left)
  float sh = 0.0;
  if (uShadows > 0.5) {
    sh = texture(uField, (g - vec2(0.55, 0.7)) / uGrid).r * 0.55 + texture(uField, (g - vec2(1.1, 1.4)) / uGrid).r * 0.3;
  } else {
    sh = texture(uField, (g - vec2(0.5, 0.6)) / uGrid).r * 0.5;
  }
  col *= 1.0 - clamp(sh, 0.0, 0.75);
  // heat haze light on the floor
  float heat = smoothstep(0.42, 1.0, f0.g);
  vec3 hb = blackbody(f0.g) * heat * 0.22;
  col += hb;
  // light spill from emissive matter (last frame's bloom)
  vec3 spill = texture(uGlow, suv).rgb;
  col += spill * 0.55;
  // finger light
  float td = length(g - uTouch.xy);
  col += vec3(0.25, 0.32, 0.6) * uTouch.z * 0.22 * exp(-td * td * 0.004);
  // outside the field: darker, with a faint rim on the boundary
  vec2 e = min(g, uGrid - g);
  float edge = min(e.x, e.y);
  float rim = exp(-abs(edge) * 0.9) * 0.06;
  col = mix(col * 0.35, col, inside) + vec3(0.2, 0.25, 0.5) * rim;
  oColor = vec4(col, 1.0);
  oBright = vec4(hb * 0.25, 1.0);
}`,ai=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec2 aPos;    // body centre in grid units (cell centre + eased offset)
layout(location = 2) in vec4 aMatF;   // type, energy, gene, temperature (bytes as floats: portable fast path)
layout(location = 3) in vec4 aBodyF;  // bonds, seed, grow, flags
layout(location = 4) in vec2 aVel;    // recent motion (offset toward where it came from), cells / 3
uniform vec2 uRes;
uniform vec3 uView;
out vec2 vLocal;
out vec2 vGrid;
flat out uvec4 vMat;
flat out uvec4 vBody;
flat out vec2 vVel;
void main() {
  // Quad just large enough for each shape (bonds reach 0.5 + strut radius; grains add jitter and motion
  // smear). Smaller quads mean fewer fragments: the body pass is most of the GPU time.
  uvec4 aMat = uvec4(aMatF + 0.5);
  uvec4 aBody = uvec4(aBodyF + 0.5);
  uint t = aMat.x;
  float half_ = t == 2u ? 0.6 + length(aVel) * 1.4 : t == 1u ? 0.57 : t == 5u || t == 6u ? 0.68 : 0.66;
  vec2 local = aCorner * half_;
  vec2 g = aPos + local;
  vec2 px = uView.xy + g * uView.z;
  gl_Position = vec4(px.x / uRes.x * 2.0 - 1.0, 1.0 - px.y / uRes.y * 2.0, 0.0, 1.0);
  vLocal = local;
  vGrid = g;
  vMat = aMat;
  vBody = aBody;
  vVel = aVel * 3.0;
}`,ri=`#version 300 es
precision highp float;
${rt}
in vec2 vLocal;
in vec2 vGrid;
flat in uvec4 vMat;
flat in uvec4 vBody;
flat in vec2 vVel;
uniform vec2 uRes;
uniform float uScale;    // buffer px per cell
uniform float uTime;
uniform sampler2D uGlow;
uniform vec4 uTouch;
uniform float uDetail;
uniform float uHeatView;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oBright;

const vec2 DIRS[8] = vec2[8](vec2(1, 0), vec2(1, 1), vec2(0, 1), vec2(-1, 1), vec2(-1, 0), vec2(-1, -1), vec2(0, -1), vec2(1, -1));

float sdCapsule(vec2 p, vec2 b, float r) {
  float t = clamp(dot(p, b) / dot(b, b), 0.0, 1.0);
  return length(p - b * t) - r;
}
float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}
float sdHex(vec2 p, float r) {
  const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
  p = abs(p);
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y);
}
vec3 replColour(uint g) {
  uint dir = g & 7u, tol = (g >> 3) & 3u, meta = (g >> 5) & 7u;
  float hue = (tol == 0u ? 190.0 : tol == 1u ? 140.0 : tol == 2u ? 40.0 : 0.0) + float(dir) * 6.0 - float(meta) * 4.0;
  return hsl2rgb(mod(hue + 360.0, 360.0), 0.85, 0.55);
}
vec3 latticeTint(uint g) {
  uint l = g & 3u;
  return l == 0u ? vec3(0.35, 0.85, 1.0) : l == 1u ? vec3(0.4, 1.0, 0.78) : l == 2u ? vec3(0.72, 0.6, 1.0) : vec3(0.88, 0.95, 1.0);
}

void main() {
  uint type = vMat.x;
  float energy = float(vMat.y) / 255.0;
  uint gene = vMat.z;
  float temp = float(vMat.w) / 255.0;
  uint bonds = vBody.x;
  float seed = float(vBody.y) / 255.0;
  float grow = float(vBody.z) / 255.0;
  float sz = mix(0.25, 1.0, grow * grow * (3.0 - 2.0 * grow));
  vec2 p = vLocal;
  float t = uTime;
  float lod = smoothstep(5.0, 18.0, uScale); // 0: a cell is a few pixels, 1: close-up

  float d = 1.0;          // signed distance, cell units
  float h = 0.0;          // height 0..1 for lighting
  float bevel = 0.2;
  vec3 albedo = vec3(0.5);
  float spec = 0.3, shin = 24.0;
  vec3 emis = vec3(0.0);
  float alphaK = 1.0;

  if (type == M_FEED) {
    // loose grains: irregular pebbles, smeared along recent motion
    p -= (vec2(fract(seed * 13.7), fract(seed * 29.3)) - 0.5) * 0.16; // break the grid
    float ang = atan(p.y, p.x);
    float r = (mix(0.46, 0.41, lod) + 0.07 * seed) * (1.0 + 0.07 * sin(ang * 3.0 + seed * 40.0) * uDetail) * sz;
    d = sdCapsule(p, vVel * 0.45 + vec2(1e-4), r);
    // flattened dome: packed grains read as a pile rather than separate dots
    h = 0.35 + 0.65 * smoothstep(0.0, 0.85, -d / r);
    albedo = mix(vec3(0.80, 0.62, 0.38), vec3(0.52, 0.38, 0.24), fract(seed * 7.13));
    if (uDetail > 0.0) albedo *= 0.9 + 0.2 * vnoise(vGrid * 5.0 + seed * 9.0) * uDetail;
    spec = 0.18; shin = 16.0;
    emis = blackbody(temp) * smoothstep(0.55, 0.95, temp) * 0.9;
  } else if (type == M_WALL) {
    // stone slab: bonded faces run flush into the neighbour, exposed edges are bevelled
    float x0 = (bonds & 16u) != 0u ? -0.56 : -0.46;
    float x1 = (bonds & 1u) != 0u ? 0.56 : 0.46;
    float y0 = (bonds & 64u) != 0u ? -0.56 : -0.46;
    float y1 = (bonds & 4u) != 0u ? 0.56 : 0.46;
    vec2 c = vec2(x0 + x1, y0 + y1) * 0.5;
    vec2 hb = vec2(x1 - x0, y1 - y0) * 0.5;
    float rr = (bonds & 85u) == 85u ? 0.0 : 0.08;
    vec2 q = abs(p - c) - hb + rr;
    d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - rr;
    // only exposed sides form a bevel: distance to the nearest open edge
    float ex = 9.0;
    if ((bonds & 1u) == 0u) ex = min(ex, x1 - p.x);
    if ((bonds & 16u) == 0u) ex = min(ex, p.x - x0);
    if ((bonds & 4u) == 0u) ex = min(ex, y1 - p.y);
    if ((bonds & 64u) == 0u) ex = min(ex, p.y - y0);
    h = clamp(ex / 0.22, 0.0, 1.0);
    float n = vnoise(vGrid * 0.9) * 0.6 + (uDetail > 0.0 ? vnoise(vGrid * 3.1) * 0.4 * uDetail : 0.2);
    albedo = mix(vec3(0.20, 0.23, 0.31), vec3(0.33, 0.36, 0.45), n);
    h = h * 0.85 + n * 0.15 * uDetail;
    spec = 0.12; shin = 12.0;
    emis = blackbody(temp) * smoothstep(0.6, 1.0, temp) * 0.4;
  } else if (type == M_CRYSTAL) {
    // faceted shards joined by thin lattice bonds
    uint l = gene & 3u;
    float rot = l == 1u ? 0.785398 : l == 2u ? 0.523599 : 0.0;
    float cs = cos(rot), sn = sin(rot);
    vec2 q = mat2(cs, -sn, sn, cs) * p;
    float r = mix(0.42, 0.36, lod) * sz;
    float dh = sdHex(q, r * 0.92);
    d = dh;
    float bd = 9.0;
    for (int k = 0; k < 8; k++) {
      if ((bonds & (1u << uint(k))) == 0u) continue;
      bd = min(bd, sdCapsule(p, DIRS[k] * 0.5, mix(0.15, 0.075, lod) * sz));
    }
    d = min(d, bd);
    // pyramidal facets: linear height gives flat planes under derivative normals
    h = clamp(-dh / r, 0.0, 1.0) * 0.9 + clamp(-bd / 0.075, 0.0, 1.0) * 0.25;
    vec3 tint = latticeTint(gene);
    albedo = tint * 0.42;
    spec = 1.4; shin = 70.0;
    float tw = uDetail > 0.0 ? step(0.985 - 0.02 * uDetail, hash12(vec2(seed * 91.0, floor(t * 3.0 + seed * 7.0)))) : 0.0;
    emis = tint * (0.18 + 0.25 * (1.0 - clamp(-dh / r, 0.0, 1.0))) + vec3(1.0) * tw * 0.9 * uDetail;
    emis += tint * (1.0 - grow) * 2.0;
    emis += blackbody(temp) * smoothstep(0.5, 0.72, temp) * 0.8;
  } else if (type == M_MESH || type == M_GHOST) {
    // alloy nodes and struts; stored material glows in the core and pulses along the bonds
    float node = length(p) - mix(0.3, 0.21, lod) * sz;
    float st = 9.0;
    float pulse = 0.0;
    for (int k = 0; k < 8; k += 2) {
      if ((bonds & (1u << uint(k))) == 0u) continue;
      vec2 b = DIRS[k] * 0.5;
      float s = sdCapsule(p, b, mix(0.22, 0.11, lod) * sz);
      st = min(st, s);
      float along = dot(p, DIRS[k]);
      float ph = fract(along * 1.0 - t * 1.4 + seed + float(k) * 0.13);
      pulse = max(pulse, smoothstep(0.08, 0.0, abs(ph - 0.5) - 0.02) * step(s, 0.0));
    }
    d = smin(node, st, 0.08);
    // far away the truss would alias into dotted ladders: blend toward a solid alloy bar along the bonds
    if (lod < 0.999 && type != M_GHOST) {
      float x0 = (bonds & 16u) != 0u ? -0.56 : -0.34;
      float x1 = (bonds & 1u) != 0u ? 0.56 : 0.34;
      float y0 = (bonds & 64u) != 0u ? -0.56 : -0.34;
      float y1 = (bonds & 4u) != 0u ? 0.56 : 0.34;
      vec2 bq = abs(p - vec2(x0 + x1, y0 + y1) * 0.5) - vec2(x1 - x0, y1 - y0) * 0.5;
      float bar = length(max(bq, 0.0)) + min(max(bq.x, bq.y), 0.0);
      d = mix(bar, d, lod);
      node = mix(bar, node, lod);
      st = mix(bar, st, lod);
    }
    if (type == M_GHOST) {
      // blueprint hologram: outline only, flickering scan lines
      float line = abs(d + 0.02) - 0.022;
      d = line;
      h = 0.0;
      albedo = vec3(0.0);
      float scan = 0.6 + 0.4 * sin(vGrid.y * 6.0 - t * 5.0);
      emis = vec3(0.45, 0.4, 1.0) * 0.55 * scan;
      alphaK = 0.65;
      spec = 0.0;
    } else {
      h = clamp(-node / 0.21, 0.0, 1.0) * 0.8 + clamp(-st / 0.105, 0.0, 1.0) * 0.55;
      albedo = vec3(0.50, 0.40, 0.86);
      spec = 1.1; shin = 46.0;
      float core = smoothstep(0.2, 0.0, length(p));
      emis = vec3(0.72, 0.62, 1.25) * (core * (0.15 + 0.85 * energy) + pulse * energy * 0.9 * uDetail);
      emis += vec3(0.9, 0.8, 1.3) * (1.0 - grow) * 2.2; // repair flash
      emis += blackbody(temp) * smoothstep(0.55, 0.8, temp) * 1.2;
    }
  } else if (type == M_REPL) {
    // organic tissue: breathing blobs fused to same-genome neighbours
    float br = 0.33 + 0.035 * sin(t * 2.2 + seed * 6.283) * uDetail;
    float blob = length(p) - br * sz;
    d = blob;
    for (int k = 0; k < 8; k++) {
      if ((bonds & (1u << uint(k))) == 0u) continue;
      d = smin(d, sdCapsule(p, DIRS[k] * 0.5, 0.2 * sz), 0.25);
    }
    h = sqrt(clamp(-d / 0.32, 0.0, 1.0));
    vec3 c = replColour(gene);
    albedo = c * 0.75;
    spec = 0.55; shin = 30.0;
    vec2 nc = vec2(cos(seed * 6.283), sin(seed * 6.283)) * 0.07;
    float nucleus = smoothstep(0.13, 0.05, length(p - nc));
    float membrane = smoothstep(0.0, -0.06, d) * smoothstep(-0.14, -0.06, d);
    albedo = mix(albedo, c * 0.35, nucleus * 0.6);
    emis = c * (0.12 + 0.6 * energy) * nucleus + c * membrane * 0.35;
    emis += c * (1.0 - grow) * 1.8; // division flash
    emis += blackbody(temp) * smoothstep(0.55, 0.9, temp) * 0.5;
  } else if (type == M_HEATER) {
    // plasma source: fused glowing cores with turbulent flicker
    float core = length(p) - 0.36;
    d = core;
    for (int k = 0; k < 8; k++) {
      if ((bonds & (1u << uint(k))) == 0u) continue;
      d = smin(d, sdCapsule(p, DIRS[k] * 0.5, 0.3), 0.2);
    }
    h = sqrt(clamp(-d / 0.36, 0.0, 1.0));
    float fl = vnoise(vGrid * 2.2 + vec2(0.0, -t * 3.0)) * 0.6 + vnoise(vGrid * 5.0 - t * 4.0) * 0.4;
    albedo = vec3(0.12, 0.05, 0.04);
    spec = 0.2;
    emis = mix(vec3(1.3, 0.35, 0.12), vec3(1.6, 1.25, 0.65), h * fl) * (1.1 + 0.6 * fl);
  }

  // derivatives first (uniform control flow), then discard
  float aa = max(fwidth(d), 0.02);
  float gx = dFdx(h) * uScale;   // normal from the height field (x right, y down in grid space)
  float gy = -dFdy(h) * uScale;
  float a = (1.0 - smoothstep(-aa, aa * 0.5, d)) * alphaK;
  if (a < 0.003) discard;

  // grains get a gentle bump: steep rims put half of each grain in shadow and the pile reads as dots
  float bump = type == M_CRYSTAL ? 0.55 : type == M_WALL ? 0.35 : type == M_FEED ? 0.16 : 0.42;
  vec3 n = normalize(vec3(-gx * bump, -gy * bump, 1.0));
  vec3 L = normalize(vec3(-0.55, -0.7, 0.9));
  float diff = max(dot(n, L), 0.0);
  vec3 Hv = normalize(L + vec3(0.0, 0.0, 1.0));
  float sp = pow(max(dot(n, Hv), 0.0), shin) * spec;
  float rim = pow(1.0 - max(n.z, 0.0), 2.0);
  vec2 suv = gl_FragCoord.xy / uRes;
  vec3 glow = texture(uGlow, suv).rgb;
  // finger light: a point light hovering above the touch
  vec3 tl = vec3(uTouch.xy - vGrid, 6.0);
  float tf = uTouch.z * 40.0 / (30.0 + dot(tl.xy, tl.xy));
  float td = max(dot(n, normalize(tl)), 0.0) * tf;

  vec3 col = albedo * (0.16 + 0.9 * diff) + vec3(sp);
  col += albedo * glow * 2.2;                 // light thrown by nearby emissive matter
  col += vec3(0.5, 0.6, 1.0) * rim * 0.08;
  col += (albedo + 0.2) * vec3(0.45, 0.55, 1.0) * td * 0.6;
  col *= 0.75 + 0.25 * h;                       // cavities and edges sit lower
  if (uHeatView > 0.5) {
    col = mix(vec3(0.05, 0.1, 0.35), vec3(1.0, 0.85, 0.3), temp) * (0.55 + 0.45 * diff);
    emis = blackbody(temp) * 0.4;
  }
  col += emis;
  oColor = vec4(col * a, a);
  oBright = vec4(emis * 0.5 * a, a);
}`,yt=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec4 aCol;  // rgb, life 0..1
layout(location = 2) in float aSize;
uniform vec2 uRes;
uniform vec3 uView;
uniform float uSizeK;
out vec4 vCol;
void main() {
  vec2 px = uView.xy + aPos * uView.z;
  gl_Position = vec4(px.x / uRes.x * 2.0 - 1.0, 1.0 - px.y / uRes.y * 2.0, 0.0, 1.0);
  gl_PointSize = clamp(aSize * uView.z * uSizeK * (0.5 + 0.5 * aCol.a), 1.5, 96.0);
  vCol = aCol;
}`,ni=`#version 300 es
precision mediump float;
in vec4 vCol;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oBright;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 > 1.0) discard;
  float f = exp(-r2 * 3.5) + exp(-r2 * 18.0) * 0.8;
  vec3 c = vCol.rgb * f * vCol.a;
  oColor = vec4(c, 0.0);
  oBright = vec4(c * 0.6, 0.0);
}`,ci=`#version 300 es
precision mediump float;
in vec4 vCol;
out vec4 o;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 > 1.0) discard;
  o = vec4(vCol.rgb * exp(-r2 * 4.0) * vCol.a * 0.55, 0.0);
}`,li=`#version 300 es
precision mediump float;
uniform vec4 uColor;
out vec4 o;
void main() { o = uColor; }`,hi=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel;
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,ui=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uDir;
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv).rgb * 0.227027;
  c += texture(uSrc, vUv + uDir * 1.384615).rgb * 0.316216;
  c += texture(uSrc, vUv - uDir * 1.384615).rgb * 0.316216;
  c += texture(uSrc, vUv + uDir * 3.230769).rgb * 0.070270;
  c += texture(uSrc, vUv - uDir * 3.230769).rgb * 0.070270;
  o = vec4(c, 1.0);
}`,fi=`#version 300 es
precision highp float;
${rt}
in vec2 vUv;
uniform sampler2D uScene;
uniform sampler2D uBloom1;
uniform sampler2D uBloom2;
uniform sampler2D uTrail;
uniform sampler2D uField;
uniform float uBloom2On;
uniform float uTrailOn;
uniform float uDistort;
uniform vec2 uRes;
uniform vec3 uView;
uniform vec2 uGrid;
uniform float uTime;
out vec4 o;
void main() {
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 g = (px - uView.xy) / uView.z;
  vec2 uv = vUv;
  vec2 off = vec2(0.0);
  if (uDistort > 0.0) {
    float heat = texture(uField, g / uGrid).g;
    float hz = smoothstep(0.5, 0.95, heat) * uDistort;
    if (hz > 0.001) {
      vec2 nz = vec2(vnoise(g * 1.1 + vec2(0.0, uTime * 2.4)), vnoise(g * 1.1 + vec2(4.7, uTime * 2.1))) - 0.5;
      off = nz * hz * 6.0 / uRes * uView.z * 0.35;
    }
  }
  vec3 c;
  c.r = texture(uScene, uv + off * 1.25).r;
  c.g = texture(uScene, uv + off).g;
  c.b = texture(uScene, uv + off * 0.75).b;
  vec3 b = texture(uBloom1, uv + off).rgb * 2.2 + texture(uBloom2, uv + off).rgb * 3.0 * uBloom2On;
  c += b;
  c += texture(uTrail, uv).rgb * uTrailOn * 1.4;
  // filmic (ACES fit)
  c *= 1.05;
  c = clamp((c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14), 0.0, 1.0);
  vec2 q = vUv - 0.5;
  c *= 1.0 - dot(q, q) * 0.6;
  c += (hash12(gl_FragCoord.xy + fract(uTime) * 37.0) - 0.5) / 255.0;
  o = vec4(c, 1.0);
}`,Je=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:300,detail:0,trails:!1,distort:!1,shadows:!1},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:900,detail:.6,trails:!0,distort:!1,shadows:!0},{name:"High",pixelRatio:2,bloomLevels:2,particles:1800,detail:1,trails:!0,distort:!0,shadows:!0},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:2600,detail:1,trails:!0,distort:!0,shadows:!0}],oe=20,di=3e3,Et=260,mi=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function vi(i,e,t){const o=e*Math.min(t,1-t),s=a=>{const r=(a+i/30)%12;return t-o*Math.max(-1,Math.min(r-3,9-r,1))};return[s(0),s(8),s(4)]}function wt(i){const e=[190,140,40,0][Te(i)]+_e(i)*6-me(i)*4;return vi((e+360)%360,.85,.55)}const pi=[0,255,170,235,235,210,220,0];class gi{constructor(e,t,o,s){h(this,"kind","living");h(this,"canvas");h(this,"view");h(this,"heatView",!1);h(this,"onLost",null);h(this,"onRestored",null);h(this,"lost",!1);h(this,"restores",0);h(this,"s");h(this,"gw");h(this,"gh");h(this,"tracker");h(this,"inst");h(this,"f32");h(this,"u8");h(this,"i8");h(this,"fieldData");h(this,"count",0);h(this,"particles",new Xt(di));h(this,"touch",{x:0,y:0,s:0,on:!1});h(this,"time",0);h(this,"lastWorld",null);h(this,"lastTick",-1);h(this,"needReset",!0);h(this,"levelApplied",-1);h(this,"fboScale",1);h(this,"trailClear",!0);h(this,"ticksPerFrame",1);h(this,"totals",{moves:0,births:0,deaths:0,resets:0,frames:0});h(this,"packMs",0);h(this,"skip",0);h(this,"trackMs",0);this.quality=s,this.canvas=e,this.gw=t,this.gh=o,this.view=new ze(t,o);const a=t*o;this.tracker=new si(t,o),this.inst=new ArrayBuffer(a*oe),this.f32=new Float32Array(this.inst),this.u8=new Uint8Array(this.inst),this.i8=new Int8Array(this.inst),this.fieldData=new Uint8Array(a*2);const r=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!r)throw new Error("WebGL 2 unavailable");this.initGL(r),e.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(r),this.lost=!1,this.restores++,this.levelApplied=-1,this.needReset=!0,this.onRestored?.()}catch(n){console.warn("v3 renderer could not rebuild after context restore",n)}})}initGL(e){const t=(d,g)=>{if(!d)throw new Error(g+" alloc failed");return d},o=t(e.createVertexArray(),"vao");e.bindVertexArray(o);const s=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const a=t(e.createVertexArray(),"vao");e.bindVertexArray(a);const r=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const n=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,this.inst.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,oe,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!1,oe,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!1,oe,12),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,2,e.BYTE,!0,oe,16),e.vertexAttribDivisor(4,1);const c=t(e.createVertexArray(),"vao");e.bindVertexArray(c);const u=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferData(e.ARRAY_BUFFER,this.particles.data.byteLength,e.DYNAMIC_DRAW);const l=ve*4;e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,l,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,l,8),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,l,24),e.bindVertexArray(null),e.pixelStorei(e.UNPACK_ALIGNMENT,1);const f=ae(e,1,1,!0,new Uint8Array([0,0,0,255]));this.s={gl:e,quad:o,bodyVao:a,bodyBuf:n,partVao:c,partBuf:u,pBg:P(e,xe,oi,"v3.background"),pBody:P(e,ai,ri,"v3.body"),pPart:P(e,yt,ni,"v3.particles"),pTrail:P(e,yt,ci,"v3.trail"),pSolid:P(e,xe,li,"v3.solid"),pDown:P(e,xe,hi,"v3.down"),pBlur:P(e,xe,ui,"v3.blur"),pComp:P(e,xe,fi,"v3.composite"),field:ae(e,this.gw,this.gh,!0,this.fieldData,e.RG8,e.RG),black:f,scene:null,b1:[],b2:[],trail:null,glow:f}}get level(){return Je[this.quality.level]}resize(e,t,o,s=0,a=0,r=0,n=0){this.view.layout(e,t,o,s,a,r,n),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}applyQuality(){const e=this.quality.level;if(e===this.levelApplied)return;this.levelApplied=e;const t=this.s,o=t.gl,s=Je[e],a=this.view,r=s.pixelRatio===0?a.dpr:Math.min(a.dpr,s.pixelRatio),n=Math.max(1,Math.round(a.cssW*r)),c=Math.max(1,Math.round(a.cssH*r));(this.canvas.width!==n||this.canvas.height!==c)&&(this.canvas.width=n,this.canvas.height=c),this.fboScale=r,re(o,t.scene),t.b1.forEach(f=>re(o,f)),t.b2.forEach(f=>re(o,f)),re(o,t.trail),t.scene=V(o,n,c,!0,2);const u=Math.max(1,Math.round(n/4)),l=Math.max(1,Math.round(c/4));t.b1=[V(o,u,l,!0),V(o,u,l,!0)],t.b2=s.bloomLevels>1?[V(o,Math.max(1,u>>1),Math.max(1,l>>1),!0),V(o,Math.max(1,u>>1),Math.max(1,l>>1),!0)]:[],t.trail=s.trails?V(o,Math.max(1,n>>1),Math.max(1,c>>1),!0):null,this.trailClear=!0,t.glow=t.black,this.particles.cap=s.particles}setTouch(e,t,o){this.touch.x=e,this.touch.y=t,this.touch.on=o}pack(e){const t=performance.now(),{type:o,energy:s,gene:a,temp:r,blue:n}=e,c=e.w,u=this.tracker,l=this.f32,f=this.u8,d=this.i8,g=this.fieldData,p=this.particles,b=p.count<p.cap;let v=0;for(let x=0;x<e.n;x++){const y=o[x],A=r[x],E=A<=0?0:A>=1?255:A*255|0;g[x*2+1]=E;const T=y===m.EMPTY&&n[x]===m.MESH;if(y===m.EMPTY&&!T){g[x*2]=0;continue}const M=T?Js:y;g[x*2]=pi[M];const L=x%c,_=x/c|0,R=u.ox[x],S=u.oy[x],w=v*5;l[w]=L+.5+R,l[w+1]=_+.5+S;const k=v*oe;f[k+8]=M,f[k+9]=s[x],f[k+10]=a[x],f[k+11]=E,f[k+12]=ii(e,L,_),f[k+13]=u.seed[x],f[k+14]=T?255:u.grow[x]*255|0,f[k+15]=0;const D=R*42,F=S*42;d[k+16]=D>127?127:D<-127?-127:D|0,d[k+17]=F>127?127:F<-127?-127:F|0,v++,b&&y===m.HEATER&&Math.random()<.006&&p.spawn(L+Math.random(),_+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.7,1.3,.5,.15,.5,-6,.8)}this.count=v,this.packMs=this.packMs*.9+(performance.now()-t)*.1}events(e){const t=this.tracker,o=this.particles,s=t.eventCount;if(s===0||o.count>=o.cap)return;const a=s>Et?Et/s:1,r=t.events,n=e.w;for(let c=0;c<s;c++){if(a<1&&Math.random()>a)continue;const u=c*Ze,l=r[u],f=r[u+1],d=r[u+2],g=r[u+3],p=r[u+4],b=f+.5,v=d+.5,x=d*n+f;if(l===Kt)if(g===m.CRYSTAL&&p===m.FEED){const y=mi[e.gene[x]&3];o.burst(b,v,2,2.6,.55,y[0]*1.5,y[1]*1.5,y[2]*1.5,.32)}else if(g===m.MESH&&e.blue[x]===m.MESH&&p===m.EMPTY)for(let y=0;y<4;y++){const A=Math.random()*Math.PI*2,E=1.3+Math.random()*.6;o.spawn(b+Math.cos(A)*E,v+Math.sin(A)*E,-Math.cos(A)*E*3.2,-Math.sin(A)*E*3.2,.32,.9,.75,1.7,.36,0,.6)}else if(g===m.REPLICATOR&&p===m.FEED){const y=wt(e.gene[x]);o.burst(b,v,2,2.2,.8,y[0]*1.4,y[1]*1.4,y[2]*1.4,.38)}else g===m.FEED&&p===m.MESH?(o.burst(b,v,3,6,1,1.4,.55,.14,.42,-5),o.burst(b,v,1,4,.7,.6,.45,1,.3,6)):g===m.FEED&&p===m.CRYSTAL?o.burst(b,v,2,2.5,.8,.55,.85,1.2,.3,4):p===m.EMPTY&&this.ticksPerFrame<=2&&Math.random()<.35&&o.burst(b,v,1,1.2,.35,.7,.75,.95,.3);else if(l===Qt)if(g===m.FEED)for(let y=0;y<8;y+=2){const A=f+(y===0?1:y===4?-1:0),E=d+(y===2?1:y===6?-1:0);if(A<0||E<0||A>=n||E>=e.h)continue;if(e.type[E*n+A]===m.MESH){o.spawn(b,v,(A-f)*5,(E-d)*5,.28,.95,.75,1.3,.32,0,.5);break}}else if(g===m.MESH||g===m.CRYSTAL||g===m.WALL){const y=g===m.MESH?[.6,.48,1.1]:g===m.CRYSTAL?[.5,.9,1.2]:[.45,.5,.62];o.burst(b,v,3,5,.9,y[0],y[1],y[2],.34,7)}else if(g===m.REPLICATOR){const y=wt(e.gene[x]);o.burst(b,v,1,1.5,1.1,y[0]*.6,y[1]*.6,y[2]*.6,.4,-1)}else g===m.HEATER&&o.burst(b,v,3,4,.8,1.4,.5,.15,.4,-4);if(o.count>=o.cap)break}}fullscreen(){const e=this.s.gl;e.bindVertexArray(this.s.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,t,o){const s=this.s.gl;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,t),o&&s.uniform1i(o,e)}draw(e,t,o){const s=this.s,a=s.gl;if(this.lost||a.isContextLost())return;this.applyQuality();const r=s.scene,n=this.level,c=Math.min(Math.max(o,0),100)/1e3;this.time=(this.time+c)%3600;const u=e.tick-this.lastTick,l=this.needReset||e!==this.lastWorld||u<0||u>48;this.ticksPerFrame=u>0&&!l?u:this.ticksPerFrame,this.needReset=!1,l&&(this.particles.clear(),this.trailClear=!0),this.lastWorld=e,this.lastTick=e.tick;const f=performance.now();this.tracker.update(e,c,l);const d=this.totals;d.frames++,l?d.resets++:(d.moves+=this.tracker.moves,d.births+=this.tracker.births,d.deaths+=this.tracker.deaths),l||this.events(e),this.trackMs=this.trackMs*.9+(performance.now()-f)*.1,this.pack(e),this.particles.update(c,e.params.gx*20,e.params.gy*20),a.bindTexture(a.TEXTURE_2D,s.field),a.texSubImage2D(a.TEXTURE_2D,0,0,0,this.gw,this.gh,a.RG,a.UNSIGNED_BYTE,this.fieldData),a.bindBuffer(a.ARRAY_BUFFER,s.bodyBuf),a.bufferSubData(a.ARRAY_BUFFER,0,this.u8,0,this.count*oe);const g=this.particles;g.count>0&&(a.bindBuffer(a.ARRAY_BUFFER,s.partBuf),a.bufferSubData(a.ARRAY_BUFFER,0,g.data,0,g.count*ve));const p=this.fboScale,b=this.view.rect,v=b.x*p,x=b.y*p,y=b.scale*p,A=this.touch;A.s+=((A.on?1:0)-A.s)*(1-Math.exp(-c*(A.on?14:4))),a.disable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,r.fb),a.viewport(0,0,r.w,r.h);let E=s.pBg;a.useProgram(E.prog),a.uniform2f(E.u.uRes,r.w,r.h),a.uniform3f(E.u.uView,v,x,y),a.uniform2f(E.u.uGrid,this.gw,this.gh),this.bindTex(0,s.field,E.u.uField),this.bindTex(1,s.glow,E.u.uGlow),a.uniform1f(E.u.uTime,this.time),a.uniform4f(E.u.uTouch,A.x,A.y,A.s,0),a.uniform1f(E.u.uShadows,n.shadows?1:0),a.uniform1f(E.u.uDetail,n.detail),this.fullscreen(),this.count>0&&!(this.skip&1)&&(a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),E=s.pBody,a.useProgram(E.prog),a.uniform2f(E.u.uRes,r.w,r.h),a.uniform3f(E.u.uView,v,x,y),a.uniform1f(E.u.uScale,y),a.uniform1f(E.u.uTime,this.time),this.bindTex(0,s.glow,E.u.uGlow),a.uniform4f(E.u.uTouch,A.x,A.y,A.s,0),a.uniform1f(E.u.uDetail,n.detail),a.uniform1f(E.u.uHeatView,this.heatView?1:0),a.bindVertexArray(s.bodyVao),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,this.count)),g.count>0&&!(this.skip&2)&&(a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE),E=s.pPart,a.useProgram(E.prog),a.uniform2f(E.u.uRes,r.w,r.h),a.uniform3f(E.u.uView,v,x,y),a.uniform1f(E.u.uSizeK,2.4),a.bindVertexArray(s.partVao),a.drawArrays(a.POINTS,0,g.count));const T=s.trail;if(T){a.bindFramebuffer(a.FRAMEBUFFER,T.fb),a.viewport(0,0,T.w,T.h),this.trailClear&&(a.clearColor(0,0,0,1),a.clear(a.COLOR_BUFFER_BIT),this.trailClear=!1),a.enable(a.BLEND),E=s.pSolid,a.useProgram(E.prog);const w=1-Math.pow(1-.16,c*60);if(a.blendFunc(a.ZERO,a.ONE_MINUS_SRC_ALPHA),a.uniform4f(E.u.uColor,0,0,0,Math.min(1,Math.max(.02,w))),this.fullscreen(),a.blendEquation(a.FUNC_REVERSE_SUBTRACT),a.blendFunc(a.ONE,a.ONE),a.uniform4f(E.u.uColor,1.5/255,1.5/255,1.5/255,0),this.fullscreen(),a.blendEquation(a.FUNC_ADD),g.count>0){E=s.pTrail,a.useProgram(E.prog),a.uniform2f(E.u.uRes,T.w,T.h);const k=T.w/r.w;a.uniform3f(E.u.uView,v*k,x*k,y*k),a.uniform1f(E.u.uSizeK,2),a.bindVertexArray(s.partVao),a.drawArrays(a.POINTS,0,g.count)}}a.disable(a.BLEND);const M=(S,w,k,D)=>{a.bindFramebuffer(a.FRAMEBUFFER,D.fb),a.viewport(0,0,D.w,D.h);const F=s.pDown;a.useProgram(F.prog),this.bindTex(0,S,F.u.uSrc),a.uniform2f(F.u.uTexel,1/w,1/k),this.fullscreen()},L=S=>{const w=s.pBlur;a.useProgram(w.prog),a.bindFramebuffer(a.FRAMEBUFFER,S[1].fb),a.viewport(0,0,S[1].w,S[1].h),this.bindTex(0,S[0].tex[0],w.u.uSrc),a.uniform2f(w.u.uDir,1/S[0].w,0),this.fullscreen(),a.bindFramebuffer(a.FRAMEBUFFER,S[0].fb),this.bindTex(0,S[1].tex[0],w.u.uSrc),a.uniform2f(w.u.uDir,0,1/S[0].h),this.fullscreen()};M(r.tex[1],r.w,r.h,s.b1[0]),L(s.b1);const _=s.b2.length===2;_&&(M(s.b1[0].tex[0],s.b1[0].w,s.b1[0].h,s.b2[0]),L(s.b2)),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,this.canvas.width,this.canvas.height),E=s.pComp,a.useProgram(E.prog),this.bindTex(0,r.tex[0],E.u.uScene),this.bindTex(1,s.b1[0].tex[0],E.u.uBloom1),this.bindTex(2,_?s.b2[0].tex[0]:s.black,E.u.uBloom2),this.bindTex(3,T?T.tex[0]:s.black,E.u.uTrail),this.bindTex(4,s.field,E.u.uField),a.uniform1f(E.u.uBloom2On,_?1:0),a.uniform1f(E.u.uTrailOn,T?1:0),a.uniform1f(E.u.uDistort,n.distort?1:0),a.uniform2f(E.u.uRes,this.canvas.width,this.canvas.height);const R=this.canvas.width/r.w;a.uniform3f(E.u.uView,v*R,x*R,y*R),a.uniform2f(E.u.uGrid,this.gw,this.gh),a.uniform1f(E.u.uTime,this.time),this.fullscreen(),s.glow=_?s.b2[0].tex[0]:s.b1[0].tex[0]}snap(){this.needReset=!0}stats(){const e=this.level;return{renderer:"living",engine:"v3",quality:e.name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],bodies:this.count,particles:this.particles.count,moves:this.tracker.moves,births:this.tracker.births,deaths:this.tracker.deaths,ticksPerFrame:this.ticksPerFrame,totals:{...this.totals},packMs:Math.round(this.packMs*1e3)/1e3,trackMs:Math.round(this.trackMs*1e3)/1e3,trails:e.trails,distort:e.distort,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.s.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const Ce=()=>{const i=new Float32Array(16);return i[0]=i[5]=i[10]=i[15]=1,i};function bi(i,e,t){for(let o=0;o<4;o++){const s=t[o*4],a=t[o*4+1],r=t[o*4+2],n=t[o*4+3];i[o*4]=e[0]*s+e[4]*a+e[8]*r+e[12]*n,i[o*4+1]=e[1]*s+e[5]*a+e[9]*r+e[13]*n,i[o*4+2]=e[2]*s+e[6]*a+e[10]*r+e[14]*n,i[o*4+3]=e[3]*s+e[7]*a+e[11]*r+e[15]*n}return i}function xi(i,e,t,o,s,a=0,r=0){const n=1/Math.tan(e/2);return i.fill(0),i[0]=n/t,i[5]=n,i[8]=-a,i[9]=-r,i[10]=(s+o)/(o-s),i[11]=-1,i[14]=2*s*o/(o-s),i}function yi(i,e,t,o,s,a,r,n=0,c=1,u=0){let l=e-s,f=t-a,d=o-r,g=Math.hypot(l,f,d)||1;l/=g,f/=g,d/=g;let p=c*d-u*f,b=u*l-n*d,v=n*f-c*l;g=Math.hypot(p,b,v)||1,p/=g,b/=g,v/=g;const x=f*v-d*b,y=d*p-l*v,A=l*b-f*p;return i[0]=p,i[1]=x,i[2]=l,i[3]=0,i[4]=b,i[5]=y,i[6]=f,i[7]=0,i[8]=v,i[9]=A,i[10]=d,i[11]=0,i[12]=-(p*e+b*t+v*o),i[13]=-(x*e+y*t+A*o),i[14]=-(l*e+f*t+d*o),i[15]=1,i}function Ei(i,e){const t=e[0],o=e[1],s=e[2],a=e[3],r=e[4],n=e[5],c=e[6],u=e[7],l=e[8],f=e[9],d=e[10],g=e[11],p=e[12],b=e[13],v=e[14],x=e[15],y=t*n-o*r,A=t*c-s*r,E=t*u-a*r,T=o*c-s*n,M=o*u-a*n,L=s*u-a*c,_=l*b-f*p,R=l*v-d*p,S=l*x-g*p,w=f*v-d*b,k=f*x-g*b,D=d*x-g*v;let F=y*D-A*k+E*w+T*S-M*R+L*_;return F?(F=1/F,i[0]=(n*D-c*k+u*w)*F,i[1]=(s*k-o*D-a*w)*F,i[2]=(b*L-v*M+x*T)*F,i[3]=(d*M-f*L-g*T)*F,i[4]=(c*S-r*D-u*R)*F,i[5]=(t*D-s*S+a*R)*F,i[6]=(v*E-p*L-x*A)*F,i[7]=(l*L-d*E+g*A)*F,i[8]=(r*k-n*S+u*_)*F,i[9]=(o*S-t*k-a*_)*F,i[10]=(p*M-b*E+x*y)*F,i[11]=(f*E-l*M-g*y)*F,i[12]=(n*R-r*w-c*_)*F,i[13]=(t*w-o*R+s*_)*F,i[14]=(b*A-p*T-v*y)*F,i[15]=(l*T-f*A+d*y)*F,i):null}const et=(i,e,t)=>i<e?e:i>t?t:i,wi=(i,e,t)=>{const o=et((t-i)/(e-i),0,1);return o*o*(3-2*o)},_t=1.2;class _i extends ze{constructor(){super(...arguments);h(this,"proj",Ce());h(this,"viewM",Ce());h(this,"viewProj",Ce());h(this,"inv",Ce());h(this,"eye",[0,0,1]);h(this,"fovy",34*Math.PI/180);h(this,"basePitch",.2);h(this,"macroPitch",.58);h(this,"orbit",{yaw:0,pitch:0});h(this,"near",1);h(this,"far",2e3)}update(){const t=this.fit,o=this.camera,s=t.scale*o.zoom,a=Math.tan(this.fovy/2),r=this.cssH/(s*2*a),n=et(this.basePitch+this.macroPitch*wi(1,6,o.zoom)+this.orbit.pitch,-.2,1.2),c=et(this.orbit.yaw,-.9,.9),u=o.cx,l=-o.cy,f=_t,d=u+r*Math.sin(c)*Math.cos(n),g=l+r*Math.sin(n),p=f+r*Math.cos(n)*Math.cos(c);this.eye=[d,g,p];const b=t.x+t.w/2,v=t.y+t.h/2,x=b/this.cssW*2-1,y=1-v/this.cssH*2;this.near=Math.max(.5,r*.05),this.far=r*4+400,xi(this.proj,this.fovy,this.cssW/this.cssH,this.near,this.far,x,y),yi(this.viewM,d,g,p,u,l,f),bi(this.viewProj,this.proj,this.viewM),Ei(this.inv,this.viewProj)}toGrid(t,o){this.update();const s=t/this.cssW*2-1,a=1-o/this.cssH*2,r=At(this.inv,s,a,-1),n=At(this.inv,s,a,1),c=n[2]-r[2],u=Math.abs(c)<1e-9?0:(_t-r[2])/c,l=r[0]+(n[0]-r[0])*u,f=r[1]+(n[1]-r[1])*u;return{x:l,y:-f}}toCell(t,o){const s=this.toGrid(t,o),a=Math.floor(s.x),r=Math.floor(s.y);return a<0||r<0||a>=this.gw||r>=this.gh?null:{x:a,y:r}}project(t,o,s){const a=this.viewProj,r=a[0]*t+a[4]*o+a[8]*s+a[12],n=a[1]*t+a[5]*o+a[9]*s+a[13],c=a[3]*t+a[7]*o+a[11]*s+a[15];return{x:(r/c+1)/2*this.cssW,y:(1-n/c)/2*this.cssH}}}function At(i,e,t,o){const s=i[0]*e+i[4]*t+i[8]*o+i[12],a=i[1]*e+i[5]*t+i[9]*o+i[13],r=i[2]*e+i[6]*t+i[10]*o+i[14],n=i[3]*e+i[7]*t+i[11]*o+i[15];return[s/n,a/n,r/n]}const tt=1,Zt=2,pe=new Uint8Array(8);pe[m.MESH]=1;pe[m.CRYSTAL]=1;pe[m.REPLICATOR]=1;pe[m.WALL]=1;class Ai{constructor(e,t,o=600){h(this,"n");h(this,"presence");h(this,"visMat");h(this,"prevType");h(this,"field");h(this,"attr");h(this,"cls");h(this,"dyn");h(this,"wv");h(this,"waveAcc",0);h(this,"waveGain",0);h(this,"touch",{x:0,y:0,on:!1});h(this,"events");h(this,"lastTick",-1);h(this,"frames",0);h(this,"maxDepth",4);h(this,"shapes",[]);this.w=e,this.h=t,this.eventCap=o,this.n=e*t,this.presence=new Float32Array(this.n),this.visMat=new Uint8Array(this.n),this.prevType=new Uint8Array(this.n),this.field=new Uint8Array(this.n*4),this.attr=new Uint8Array(this.n*4),this.cls=new Uint8Array(this.n*4),this.dyn=new Float32Array(this.n*2),this.wv=new Float32Array(this.n),this.events={count:0,x:new Int16Array(o),y:new Int16Array(o),mat:new Uint8Array(o),kind:new Uint8Array(o)}}update(e,t){const o=this.n,s=e.type,a=this.presence,r=this.visMat,n=this.prevType,c=this.events;c.count=0;const u=this.lastTick<0||e.tick<this.lastTick||e.tick-this.lastTick>48,l=u?1:1-Math.exp(-t/65),f=u?1:1-Math.exp(-t/50),d=this.w;if(!u&&e.tick!==this.lastTick)for(let M=0;M<o;M++){const L=n[M],_=s[M];if(L!==_){if(c.count>=this.eventCap)break;if(pe[L]&&L!==m.WALL){const R=c.count++;c.x[R]=M%d,c.y[R]=M/d|0,c.mat[R]=L,c.kind[R]=tt}else if(pe[_]&&_!==m.WALL){const R=c.count++;c.x[R]=M%d,c.y[R]=M/d|0,c.mat[R]=_,c.kind[R]=Zt}}}const g=this.shapes,p=this.maxDepth,b=this.field,v=this.attr,x=this.cls,y=e.temp,A=e.energy,E=e.gene,T=e.params.ambient;for(let M=0;M<o;M++){const L=s[M];let _=a[M];L!==0?(r[M]!==L&&(r[M]===0&&(_=u?1:_),r[M]=L),_+=(1-_)*l):(_-=_*f,_<.004&&(_=0,r[M]=0)),a[M]=_,n[M]=L;const R=r[M],S=g[R],w=M*4;if(R===0||!S)b[w]=0,b[w+1]=0,b[w+3]=0;else{const F=_*S.cover;b[w]=F*255+.5|0,b[w+1]=F*S.depth/p*255+.5|0,b[w+3]=_*S.grain*255+.5|0}let k=(y[M]-Math.max(T,.3))*1.6;L===m.HEATER&&(k=1),b[w+2]=k<=0?0:k>=1?255:k*255|0;const D=_*255+.5|0;x[w]=R===m.REPLICATOR?D:0,x[w+1]=R===m.CRYSTAL?D:0,x[w+2]=R===m.MESH?D:0,x[w+3]=R===m.WALL||R===m.FEED||R===m.HEATER?D:0,v[w]=R,v[w+1]=A[M],v[w+2]=E[M],v[w+3]=Math.min(255,Math.max(0,y[M]*255))|0}return this.closeGaps(),this.deform(u?0:t),this.lastTick=e.tick,this.frames++,u}deform(e){const t=this.n,o=this.w,s=this.h,a=this.dyn,r=this.wv,n=this.events,c=this.presence;if(e<=0){a.fill(0),r.fill(0),this.waveAcc=0;return}const u=Math.exp(-e/280);for(let f=0;f<t;f++)a[f*2+1]*=u;const l=this.waveGain;for(let f=0;f<n.count;f++){const d=n.y[f]*o+n.x[f],g=n.kind[f]===tt;a[d*2+1]=Math.max(a[d*2+1],g?.8:1),l>0&&(r[d]+=g?-40:30)}if(!(l<=0)){if(this.touch.on){const f=this.touch.x|0,d=this.touch.y|0;for(let g=-2;g<=2;g++)for(let p=-2;p<=2;p++){const b=f+p,v=d+g;b>0&&v>0&&b<o-1&&v<s-1&&(r[v*o+b]-=3*e/16.7)}}for(this.waveAcc=Math.min(this.waveAcc+e,67);this.waveAcc>=16.7;){this.waveAcc-=16.7;for(let f=1;f<s-1;f++){let d=f*o+1;for(let g=1;g<o-1;g++,d++){const p=a[d*2],b=a[(d-1)*2]+a[(d+1)*2]+a[(d-o)*2]+a[(d+o)*2]-4*p,v=c[d]>.3?.9:.55;r[d]=(r[d]+b*.2*60)*v-p*1.5}}for(let f=0;f<t;f++){const d=a[f*2]+r[f]/60;a[f*2]=d>1.5?1.5:d<-1.5?-1.5:d}}}}closeGaps(){const e=this.w,t=this.h,o=this.field,s=this.visMat,a=this.presence,r=this.maxDepth;for(let n=1;n<t-1;n++)for(let c=1;c<e-1;c++){const u=n*e+c,l=s[u];if(l===m.CRYSTAL||l===m.MESH||l===m.WALL)continue;const f=s[u-1],d=s[u+1],g=s[u-e],p=s[u+e],b=f===m.WALL||f===m.MESH||f===m.CRYSTAL?f:d===m.WALL||d===m.MESH||d===m.CRYSTAL?d:0;if(b&&(g===b||p===b?b:0)&&l!==m.FEED){const _=this.shapes[b];if(_&&_.cover>0){const R=.42*_.cover,S=u*4,w=R*255+.5|0;w>o[S]&&(o[S]=w,o[S+1]=Math.max(o[S+1],R*_.depth/r*255+.5|0))}}let x=0,y=0,A=0;for(let _=-1;_<=1;_++)for(let R=-1;R<=1;R++){if(!R&&!_)continue;const S=u+_*e+R,w=s[S];(w===m.CRYSTAL||w===m.MESH)&&(y===0||w===y)&&(y=w,x++,A+=a[S])}if(x<5)continue;const E=this.shapes[y];if(!E)continue;const T=A/x*.9*E.cover,M=u*4,L=T*255+.5|0;L>o[M]&&(o[M]=L,o[M+1]=Math.max(o[M+1],T*E.depth/r*255+.5|0),o[M+3]=0)}}}const Tt={metal:0,organic:1,nano:2,materials:3},we={shape:{depth:0,cover:0,grain:0},albedo:[0,0,0],metal:0,rough:1,emit:0,emitColor:[0,0,0],special:0,sss:0},B=i=>({...we,...i});function Fe(i){const e=Math.hypot(i[0],i[1],i[2]);return[i[0]/e,i[1]/e,i[2]/e]}const Rt={metal:{id:"metal",name:"A · Programmable metal",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:Fe([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const i=[];return i[m.EMPTY]=we,i[m.WALL]=B({shape:{depth:3.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),i[m.FEED]=B({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.46,special:3}),i[m.CRYSTAL]=B({shape:{depth:2.9,cover:1,grain:0},albedo:[.14,.62,.58],metal:.15,rough:.05,special:1,emit:.1,emitColor:[.3,1,.85]}),i[m.MESH]=B({shape:{depth:2.3,cover:1,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),i[m.REPLICATOR]=B({shape:{depth:2.1,cover:1,grain:.15},albedo:[.92,.94,.97],metal:1,rough:.16,special:2}),i[m.HEATER]=B({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:.55,emitColor:[1,.42,.12]}),i})()},organic:{id:"organic",name:"B · Artificial biology",maxDepth:4,iso:[.08,.66,.5,1],plate:[.02,0,.6,1],light:{dir:Fe([-.45,.7,.6]),color:[1,.95,.9]},exposure:1.15,bloom:.7,mats:(()=>{const i=[];return i[m.EMPTY]=we,i[m.WALL]=B({shape:{depth:3.2,cover:1,grain:0},albedo:[.62,.52,.42],rough:.5,sss:.9}),i[m.FEED]=B({shape:{depth:1.9,cover:.95,grain:.85},albedo:[.92,.85,.42],rough:.3,special:3,sss:.6}),i[m.CRYSTAL]=B({shape:{depth:2.8,cover:1,grain:0},albedo:[.5,.95,.95],rough:.15,special:1,sss:.75,emit:.2,emitColor:[.3,1,.9]}),i[m.MESH]=B({shape:{depth:2.4,cover:1,grain:0},albedo:[.85,.38,.82],rough:.35,special:4,sss:.55}),i[m.REPLICATOR]=B({shape:{depth:2.5,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.5}),i[m.HEATER]=B({shape:{depth:2.6,cover:1,grain:0},albedo:[1,.32,.22],rough:.4,special:5,emit:1.4,emitColor:[1,.3,.12],sss:.8}),i})()},nano:{id:"nano",name:"C · Nanostructures",maxDepth:4,iso:[.16,.6,0,.35],plate:[.085,.35,.48,1],light:{dir:Fe([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const i=[];return i[m.EMPTY]=we,i[m.WALL]=B({shape:{depth:2.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),i[m.FEED]=B({shape:{depth:0,cover:0,grain:0},albedo:[.95,.72,.38],metal:1,rough:.28,special:3}),i[m.CRYSTAL]=B({shape:{depth:0,cover:0,grain:0},albedo:[.3,.95,.82],metal:.2,rough:.06,special:1}),i[m.MESH]=B({shape:{depth:0,cover:0,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),i[m.REPLICATOR]=B({shape:{depth:0,cover:0,grain:0},albedo:[.92,.94,.97],metal:1,rough:.12,special:2}),i[m.HEATER]=B({shape:{depth:0,cover:0,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:1.6,emitColor:[1,.42,.12]}),i})()},materials:{id:"materials",name:"v5 · Advanced materials",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:Fe([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.6,wave:.45,shell:3.3,mats:(()=>{const i=[];return i[m.EMPTY]=we,i[m.WALL]=B({shape:{depth:3.4,cover:1,grain:0},albedo:[.46,.48,.52],metal:1,rough:.3}),i[m.FEED]=B({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.42,special:3}),i[m.CRYSTAL]=B({shape:{depth:3.2,cover:1,grain:0},albedo:[.14,.62,.58],metal:0,rough:.03,special:1,emit:.12,emitColor:[.3,1,.85]}),i[m.MESH]=B({shape:{depth:.9,cover:1,grain:0},albedo:[.56,.46,1],metal:.7,rough:.32,special:4}),i[m.REPLICATOR]=B({shape:{depth:2.6,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.55}),i[m.HEATER]=B({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.56,.36],metal:1,rough:.36,special:5,emit:.6,emitColor:[1,.42,.12]}),i})()}};function Mt(i){const e=new Float32Array(32),t=new Float32Array(32),o=new Float32Array(24);return i.mats.forEach((s,a)=>{s&&(e.set([...s.albedo,s.metal],a*4),t.set([s.rough,s.emit,s.special,s.sss],a*4),o.set(s.emitColor,a*3))}),{A:e,B:t,E:o}}function Ti(i,e,t,o,s){const a=Math.round((t-i)*s)+1,r=Math.round((o-e)*s)+1,n=new Float32Array(a*r*2);for(let l=0;l<r;l++)for(let f=0;f<a;f++){const d=(l*a+f)*2;n[d]=i+f/(a-1)*(t-i),n[d+1]=e+l/(r-1)*(o-e)}const c=new Uint32Array((a-1)*(r-1)*6);let u=0;for(let l=0;l<r-1;l++)for(let f=0;f<a-1;f++){const d=l*a+f,g=d+1,p=d+a,b=p+1;f+l&1?(c[u++]=d,c[u++]=p,c[u++]=g,c[u++]=g,c[u++]=p,c[u++]=b):(c[u++]=d,c[u++]=p,c[u++]=b,c[u++]=d,c[u++]=b,c[u++]=g)}return{pos:n,idx:c}}class se{constructor(){h(this,"p",[]);h(this,"n",[]);h(this,"i",[])}tri(e,t,o,s=!1,a){const r=this.p.length/3;let n,c,u;const l=t[0]-e[0],f=t[1]-e[1],d=t[2]-e[2],g=o[0]-e[0],p=o[1]-e[1],b=o[2]-e[2];n=f*b-d*p,c=d*g-l*b,u=l*p-f*g;const v=Math.hypot(n,c,u)||1;n/=v,c/=v,u/=v;for(const x of[e,t,o])if(this.p.push(x[0],x[1],x[2]),s&&a){const y=x[0]-a[0],A=x[1]-a[1],E=x[2]-a[2],T=Math.hypot(y,A,E)||1;this.n.push(y/T,A/T,E/T)}else this.n.push(n,c,u);this.i.push(r,r+1,r+2)}build(){return{pos:new Float32Array(this.p),nrm:new Float32Array(this.n),idx:new Uint16Array(this.i)}}}function Ri(i){const e=(1+Math.sqrt(5))/2;let t=[[-1,e,0],[1,e,0],[-1,-e,0],[1,-e,0],[0,-1,e],[0,1,e],[0,-1,-e],[0,1,-e],[e,0,-1],[e,0,1],[-e,0,-1],[-e,0,1]].map(s=>{const a=Math.hypot(s[0],s[1],s[2]);return[s[0]/a,s[1]/a,s[2]/a]}),o=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let s=0;s<i;s++){const a=new Map,r=(c,u)=>{const l=c<u?`${c}_${u}`:`${u}_${c}`,f=a.get(l);if(f!==void 0)return f;const d=[(t[c][0]+t[u][0])/2,(t[c][1]+t[u][1])/2,(t[c][2]+t[u][2])/2],g=Math.hypot(d[0],d[1],d[2]);return t.push([d[0]/g,d[1]/g,d[2]/g]),a.set(l,t.length-1),t.length-1},n=[];for(const[c,u,l]of o){const f=r(c,u),d=r(u,l),g=r(l,c);n.push([c,f,g],[u,d,f],[l,g,d],[f,d,g])}o=n,t=t.slice()}return{v:t,f:o}}function Xe(i,e,t,o){const{v:s,f:a}=Ri(o);for(const[r,n,c]of a){const u=[r,n,c].map(f=>[e[0]+s[f][0]*t[0],e[1]+s[f][1]*t[1],e[2]+s[f][2]*t[2]]),l=i.p.length/3;for(let f=0;f<3;f++){const d=[r,n,c][f];i.p.push(u[f][0],u[f][1],u[f][2]);const g=s[d][0]/t[0],p=s[d][1]/t[1],b=s[d][2]/t[2],v=Math.hypot(g,p,b);i.n.push(g/v,p/v,b/v)}i.i.push(l,l+1,l+2)}}function je(i,e,t,o,s,a,r,n){const c=s/2,u=a/2,l=[];for(const f of[-1,1])for(const d of[-1,1])for(const g of[0,1]){const p=e+f*c,b=t+d*u,v=o+g*r;l.push([p-f*n,b,v],[p,b-d*n,v],[p,b,v-(g?1:-1)*n])}Pe(i,l)}function St(i,e,t,o,s,a){const r=[];for(const n of[-1,1])for(const c of[-1,1])for(const u of[0,1])r.push([i+n*o/2,e+c*s/2,t+u*a]);return r}function Pe(i,e){const t=e.length,o=[0,0,0];for(const n of e)o[0]+=n[0]/t,o[1]+=n[1]/t,o[2]+=n[2]/t;const s=[];for(let n=0;n<t;n++)for(let c=n+1;c<t;c++)for(let u=c+1;u<t;u++){const l=e[n],f=e[c],d=e[u],g=f[0]-l[0],p=f[1]-l[1],b=f[2]-l[2],v=d[0]-l[0],x=d[1]-l[1],y=d[2]-l[2];let A=p*y-b*x,E=b*v-g*y,T=g*x-p*v;const M=Math.hypot(A,E,T);if(M<1e-9)continue;A/=M,E/=M,T/=M;let L=0,_=0;for(let w=0;w<t;w++){const k=(e[w][0]-l[0])*A+(e[w][1]-l[1])*E+(e[w][2]-l[2])*T;if(k>1e-6?L++:k<-1e-6&&_++,L&&_)break}if(L&&_)continue;const R=(o[0]-l[0])*A+(o[1]-l[1])*E+(o[2]-l[2])*T,S=`${Math.round(A*1e4)},${Math.round(E*1e4)},${Math.round(T*1e4)}`;s.push([n,c,u,R>0?1:0,0]),s[s.length-1].key=S}const a=new Map,r=new Map;for(const n of s){const c=n.key,u=a.get(c)??new Set;u.add(n[0]),u.add(n[1]),u.add(n[2]),a.set(c,u),r.set(c,n[3])}for(const[n,c]of a){const[u,l,f]=n.split(",").map(L=>Number(L)/1e4);let d=[u,l,f];r.get(n)&&(d=[-u,-l,-f]);const g=[...c],p=[0,0,0];for(const L of g)p[0]+=e[L][0]/g.length,p[1]+=e[L][1]/g.length,p[2]+=e[L][2]/g.length;const b=Math.abs(d[0])<.9?[1,0,0]:[0,1,0];let v=d[1]*b[2]-d[2]*b[1],x=d[2]*b[0]-d[0]*b[2],y=d[0]*b[1]-d[1]*b[0];const A=Math.hypot(v,x,y);v/=A,x/=A,y/=A;const E=d[1]*y-d[2]*x,T=d[2]*v-d[0]*y,M=d[0]*x-d[1]*v;g.sort((L,_)=>{const R=e[L],S=e[_],w=Math.atan2((R[0]-p[0])*E+(R[1]-p[1])*T+(R[2]-p[2])*M,(R[0]-p[0])*v+(R[1]-p[1])*x+(R[2]-p[2])*y),k=Math.atan2((S[0]-p[0])*E+(S[1]-p[1])*T+(S[2]-p[2])*M,(S[0]-p[0])*v+(S[1]-p[1])*x+(S[2]-p[2])*y);return w-k});for(let L=1;L+1<g.length;L++){const _=e[g[0]],R=e[g[L]],S=e[g[L+1]],w=i.p.length/3;i.p.push(..._,...R,...S),i.n.push(...d,...d,...d);const k=(R[1]-_[1])*(S[2]-_[2])-(R[2]-_[2])*(S[1]-_[1]),D=(R[2]-_[2])*(S[0]-_[0])-(R[0]-_[0])*(S[2]-_[2]),F=(R[0]-_[0])*(S[1]-_[1])-(R[1]-_[1])*(S[0]-_[0]);k*d[0]+D*d[1]+F*d[2]>=0?i.i.push(w,w+1,w+2):i.i.push(w,w+2,w+1)}}}function Mi(){const i=[];{const e=new se;Xe(e,[0,0,.4],[.42,.42,.36],1),i.push(e.build())}{const e=new se,t=[];for(let o=0;o<6;o++){const s=o/6*Math.PI*2;t.push([Math.cos(s)*.48,Math.sin(s)*.48,.62])}Pe(e,[...t,[0,0,1.55],[0,0,.05]]),i.push(e.build())}{const e=new se;je(e,0,0,.35,.5,.5,.5,.1),i.push(e.build())}{const e=new se;Xe(e,[0,0,.42],[.46,.34,.32],1),Xe(e,[.22,0,.62],[.15,.15,.12],1),i.push(e.build())}{const e=new se;je(e,0,0,0,.94,.94,.9,.16),i.push(e.build())}{const e=new se;je(e,.5,0,.5,1,.16,.16,.04),i.push(e.build())}{const e=new se;Pe(e,St(0,0,.35,.5,.5,.5)),i.push(e.build())}{const e=new se;Pe(e,St(.5,0,.5,1,.16,.16)),i.push(e.build())}return i}const fe=8;class Lt{constructor(e){h(this,"x");h(this,"y");h(this,"z");h(this,"vx");h(this,"vy");h(this,"vz");h(this,"life");h(this,"max");h(this,"size");h(this,"r");h(this,"g");h(this,"b");h(this,"tx");h(this,"ty");h(this,"kind");h(this,"gs");h(this,"out");h(this,"count",0);h(this,"cap");this.capacity=e;const t=()=>new Float32Array(e);this.x=t(),this.y=t(),this.z=t(),this.vx=t(),this.vy=t(),this.vz=t(),this.life=t(),this.max=t(),this.size=t(),this.r=t(),this.g=t(),this.b=t(),this.tx=t(),this.ty=t(),this.kind=new Uint8Array(e),this.gs=t(),this.out=new Float32Array(e*fe),this.cap=e}spawn(e,t,o,s,a,r,n,c,u,l,f,d=NaN,g=NaN,p=0,b=1){if(this.count>=this.cap)return;const v=this.count++;this.kind[v]=p,this.gs[v]=b,this.x[v]=e,this.y[v]=t,this.z[v]=o,this.vx[v]=s,this.vy[v]=a,this.vz[v]=r,this.life[v]=this.max[v]=n,this.size[v]=c,this.r[v]=u,this.g[v]=l,this.b[v]=f,this.tx[v]=d,this.ty[v]=g}step(e,t,o,s,a){let r=0;const n=Math.exp(-a*e);for(;r<this.count;){if(this.life[r]-=e,this.life[r]<=0){this.kill(r);continue}if(this.tx[r]===this.tx[r]){const c=1-Math.exp(-e*9);this.x[r]+=(this.tx[r]-this.x[r])*c,this.y[r]+=(this.ty[r]-this.y[r])*c,this.z[r]+=(.9-this.z[r])*c}else{const c=s*this.gs[r];this.vx[r]=this.vx[r]*n+t*c*e,this.vy[r]=this.vy[r]*n+o*c*e,this.vz[r]=this.vz[r]*n-c*.6*e,this.x[r]+=this.vx[r]*e,this.y[r]+=this.vy[r]*e,this.z[r]+=this.vz[r]*e,this.z[r]<.15&&(this.z[r]=.15,this.vz[r]=Math.abs(this.vz[r])*.35,this.vx[r]*=.6,this.vy[r]*=.6)}r++}return this.count}kill(e){const t=--this.count;e!==t&&(this.x[e]=this.x[t],this.y[e]=this.y[t],this.z[e]=this.z[t],this.vx[e]=this.vx[t],this.vy[e]=this.vy[t],this.vz[e]=this.vz[t],this.life[e]=this.life[t],this.max[e]=this.max[t],this.size[e]=this.size[t],this.r[e]=this.r[t],this.g[e]=this.g[t],this.b[e]=this.b[t],this.tx[e]=this.tx[t],this.ty[e]=this.ty[t],this.kind[e]=this.kind[t],this.gs[e]=this.gs[t])}pack(e){const t=this.out;for(let o=0;o<this.count;o++){const s=this.life[o]/this.max[o],a=o*fe;t[a]=this.x[o],t[a+1]=this.y[o],t[a+2]=this.z[o],t[a+3]=this.size[o]*(e?.4+.6*s:1),t[a+4]=this.r[o],t[a+5]=this.g[o],t[a+6]=this.b[o],t[a+7]=this.kind[o]+Math.min(.999,s*2.5)}return this.count}clear(){this.count=0}}const I=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,ge=`
#ifndef STYLE
#define STYLE 0
#endif
uniform sampler2D u_field;
uniform sampler2D u_cls;  // v5 class weights: organic, crystal, nanotech, metal
uniform sampler2D u_dyn;  // v5 deformation: wave displacement, flash
uniform float u_wave;     // wave amplitude (0 = off)
uniform sampler2D u_attr;
uniform vec2 u_grid;      // W, H in cells
uniform float u_maxDepth;
uniform vec4 u_iso;       // iso0, iso1, grainAmp, roundness
uniform vec4 u_touch;     // gx, gy, strength, radius
uniform float u_time;

vec4 fieldLin(vec2 g, float lod) { return textureLod(u_field, g / u_grid, lod); }

vec4 fieldB(vec2 g) {
  vec2 tc = g - 0.5;
  vec2 i = floor(tc);
  vec2 f = tc - i;
  vec2 f2 = f * f, f3 = f2 * f;
  vec2 w0 = (1.0 - 3.0 * f + 3.0 * f2 - f3) / 6.0;
  vec2 w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0;
  vec2 w2 = (1.0 + 3.0 * f + 3.0 * f2 - 3.0 * f3) / 6.0;
  vec2 w3 = f3 / 6.0;
  vec2 g0 = w0 + w1, g1 = w2 + w3;
  vec2 h0 = (i - 1.0 + w1 / g0 + 0.5) / u_grid;
  vec2 h1 = (i + 1.0 + w3 / g1 + 0.5) / u_grid;
  vec4 a = textureLod(u_field, vec2(h0.x, h0.y), 0.0);
  vec4 b = textureLod(u_field, vec2(h1.x, h0.y), 0.0);
  vec4 c = textureLod(u_field, vec2(h0.x, h1.y), 0.0);
  vec4 d = textureLod(u_field, vec2(h1.x, h1.y), 0.0);
  return g0.y * (g0.x * a + g1.x * b) + g1.y * (g0.x * c + g1.x * d);
}

float inside(vec2 g) {
  vec2 e = min(g, u_grid - g);
  return smoothstep(-0.6, 0.6, min(e.x, e.y));
}

float shapeOf(float c) {
  float s = smoothstep(u_iso.x, u_iso.y, c);
  return mix(s, 1.0 - (1.0 - s) * (1.0 - s), u_iso.w);
}

// Packed granules: jittered cellular pebbles at a scale off the sim grid, so piles never read as a lattice.
// Returns (height, d/dgx, d/dgy) analytically: the bead creases are finer than the surface cache, so the
// cache stores the smooth body and the shader adds the bead relief per pixel from this gradient.
bool g_noGrain = false;
vec3 grainDetail(vec2 g, float k) {
  vec2 pg = g * 1.27 + vec2(0.0, 0.37);
  vec2 ip = floor(pg), fp = fract(pg);
  float best = 9.0, r2 = 1.0;
  vec2 bd = vec2(0.0);
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 o = vec2(float(i), float(j));
    vec2 hc = ip + o;
    float hx = fract(sin(dot(hc, vec2(127.1, 311.7))) * 43758.5453);
    float hy = fract(sin(dot(hc, vec2(269.5, 183.3))) * 43758.5453);
    vec2 d = o + vec2(hx, hy) * 0.72 + 0.14 - fp;
    float rr = 0.42 + 0.16 * hx;
    float q = dot(d, d) / (rr * rr);
    if (q < best) { best = q; r2 = rr; bd = d; }
  }
  float dome = sqrt(max(0.0, 1.0 - best));
  float amp = k * (0.55 + r2) * u_iso.z;
  // d(dome)/dg = (d / rr^2) / dome * 1.27 (d = centre - p, so the slope points away from the centre)
  vec2 gd = best < 1.0 ? bd / (r2 * r2) / max(dome, 0.18) * 1.27 : vec2(0.0);
  return vec3(amp * dome - k * 0.45 * u_iso.z, gd * amp);
}

float heightF(vec2 g, vec4 F) {
  float c = F.r;
  float s = shapeOf(c);
  float d = F.g / max(c, 1e-3) * u_maxDepth;
  float h = d * s;
  float gr = F.a / max(c, 1e-3);
  if (gr > 0.02 && u_iso.z > 0.0 && !g_noGrain) h += grainDetail(g, gr * s).x;
#if STYLE == 3
  {
    vec4 C = textureLod(u_cls, g / u_grid, 0.0);
    float body = smoothstep(0.82, 1.0, s);
    // structural depth on machined metal: inset panel seams on thick bodies (not on granular feed)
    float metalW = C.a * (1.0 - clamp(gr * 1.5, 0.0, 1.0));
    if (metalW > 0.01) {
      vec2 pq = g / vec2(7.0, 5.0);
      vec2 cellI = floor(pq);
      vec2 pf = fract(pq + vec2(0.5 * mod(cellI.y, 2.0), 0.0));
      vec2 ed = min(pf, 1.0 - pf) * vec2(7.0, 5.0);
      float seam = 1.0 - smoothstep(0.12, 0.42, min(ed.x, ed.y));
      float bolt = 1.0 - smoothstep(0.18, 0.34, length((pf - vec2(0.1, 0.15)) * vec2(7.0, 5.0)));
      h -= seam * 0.32 * metalW * body;
      h += bolt * 0.18 * metalW * body;
      // some panels are vents: a recessed bay with slats, so thick metal has real cavities and depth
      float vent = step(0.7, fract(sin(dot(cellI, vec2(12.9898, 78.233))) * 43758.5453));
      if (vent > 0.0) {
        vec2 vp = (pf - vec2(0.5, 0.52)) * vec2(7.0, 5.0);
        float bay = (1.0 - smoothstep(2.1, 2.35, abs(vp.x))) * (1.0 - smoothstep(1.2, 1.45, abs(vp.y)));
        float slat = smoothstep(0.18, 0.08, abs(fract(vp.x * 1.25) - 0.5));
        h -= bay * (0.95 - slat * 0.55) * metalW * smoothstep(0.92, 1.0, s);
      }
    }
    // crystal grows in layers: terraced growth planes with short risers
    if (C.g > 0.01) {
      float tq = h * 1.7;
      float th = (floor(tq) + smoothstep(0.78, 1.0, fract(tq))) / 1.7;
      h = mix(h, th, C.g * smoothstep(0.6, 1.0, s));
    }
    // organic bodies are built from bulging compartments (cells), not one smooth slab
    if (C.r > 0.01) {
      vec2 cq = g * 0.62;
      vec2 ci = floor(cq), cf = fract(cq);
      float bd = 9.0;
      for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
        vec2 o2 = vec2(float(i), float(j));
        vec2 pt = o2 + 0.25 + 0.5 * vec2(fract(sin(dot(ci + o2, vec2(41.3, 289.1))) * 43758.5), fract(sin(dot(ci + o2, vec2(17.7, 93.9))) * 24634.6));
        bd = min(bd, dot(cf - pt, cf - pt));
      }
      h += C.r * smoothstep(0.5, 0.0, bd) * 0.45 * smoothstep(0.4, 1.0, s);
    }
    // nanotech substrate: fine conductive ridges between the assembled nodes
    if (C.b > 0.01) {
      vec2 mf = abs(fract(g) - 0.5);
      h += C.b * (1.0 - smoothstep(0.05, 0.12, min(mf.x, mf.y))) * 0.12 * body;
    }
  }
#endif
  if (u_wave > 0.0) h += texture(u_dyn, g / u_grid).r * u_wave * smoothstep(0.1, 0.6, s);
  if (u_touch.z > 0.0) {
    vec2 dv = g - u_touch.xy;
    h -= u_touch.z * s * exp(-dot(dv, dv) / (u_touch.w * u_touch.w)) * 1.4;
  }
  return max(h, 0.0) * inside(g);
}

float heightAt(vec2 g) { return heightF(g, fieldB(g)); }

/** Cheap height (single bilinear fetch) for shadow and AO marching. */
float heightLin(vec2 g, float lod) {
  vec4 F = fieldLin(g, lod);
  return F.g / max(F.r, 1e-3) * u_maxDepth * shapeOf(F.r) * inside(g);
}
`,Ve=`
const float PI = 3.14159265;
uniform vec3 u_eye;
uniform vec3 u_lightDir;   // world, toward the light
uniform vec3 u_lightCol;
uniform float u_detail;
uniform int u_shadowSteps;

float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);
}

// Studio environment: dark gradient, a large warm key softbox (matches the key light), a cool strip light,
// a soft top panel and a warm floor bounce. Roughness widens and dims the highlights (energy roughly kept).
vec3 envStudio(vec3 r, float rough) {
  float a = rough * rough;
  vec3 c = mix(vec3(0.012, 0.014, 0.02), vec3(0.045, 0.055, 0.075), smoothstep(-0.3, 1.0, r.y));
  c += vec3(0.05, 0.034, 0.02) * smoothstep(0.05, -0.9, r.y);
  float spread = mix(0.015, 0.55, a);
  float k = dot(r, normalize(u_lightDir + vec3(0.0, 0.0, 0.25)));
  c += u_lightCol * 2.6 * smoothstep(1.0 - spread - 0.1, 1.0 - spread * 0.15, k) / (1.0 + a * 4.0);
  float s = dot(r, normalize(vec3(0.82, 0.25, 0.52)));
  c += vec3(0.32, 0.52, 1.0) * 1.7 * smoothstep(1.0 - spread - 0.05, 1.0 - spread * 0.25, s) / (1.0 + a * 4.0);
  c += vec3(0.75, 0.8, 0.95) * 0.5 * smoothstep(0.72 - spread, 0.97, r.y);
  // broad frontal panel behind the viewer, graded top to bottom: flat faces read as lit metal, not void
  float f = smoothstep(0.35 - a * 0.3, 0.92, r.z) * smoothstep(-0.55, 0.45, r.y);
  c += vec3(0.62, 0.66, 0.74) * 0.42 * f * (0.65 + 0.35 * r.y);
  return c;
}
vec3 envDiffuse(vec3 n) {
  return mix(vec3(0.05, 0.04, 0.032), vec3(0.09, 0.105, 0.14), n.y * 0.5 + 0.5) + u_lightCol * 0.06 * max(dot(n, u_lightDir), 0.0);
}

vec3 envBRDFApprox(vec3 spec, float rough, float NoV) {
  const vec4 c0 = vec4(-1.0, -0.0275, -0.572, 0.022);
  const vec4 c1 = vec4(1.0, 0.0425, 1.04, -0.04);
  vec4 r = rough * c0 + c1;
  float a004 = min(r.x * r.x, exp2(-9.28 * NoV)) * r.x + r.y;
  vec2 AB = vec2(-1.04, 1.04) * a004 + r.zw;
  return spec * AB.x + AB.y;
}

float D_GGX(float NoH, float a) { float a2 = a * a; float d = NoH * NoH * (a2 - 1.0) + 1.0; return a2 / (PI * d * d); }
float V_Smith(float NoV, float NoL, float a) {
  float k = a * 0.5;
  return 0.25 / ((NoV * (1.0 - k) + k) * (NoL * (1.0 - k) + k));
}

vec3 pbr(vec3 N, vec3 V, vec3 albedo, float metal, float rough, float shadow, float ao) {
  rough = clamp(rough, 0.04, 1.0);
  float a = rough * rough;
  vec3 L = u_lightDir;
  vec3 H = normalize(L + V);
  float NoV = max(dot(N, V), 1e-3);
  float NoL = max(dot(N, L), 0.0);
  float NoH = max(dot(N, H), 0.0);
  float VoH = max(dot(V, H), 0.0);
  vec3 F0 = mix(vec3(0.04), albedo, metal);
  vec3 F = F0 + (1.0 - F0) * pow(1.0 - VoH, 5.0);
  vec3 spec = D_GGX(NoH, a) * V_Smith(NoV, NoL, a) * F;
  vec3 kd = (1.0 - F) * (1.0 - metal);
  vec3 direct = (kd * albedo / PI + spec) * u_lightCol * 3.2 * NoL * shadow;
  vec3 R = reflect(-V, N);
  vec3 envS = envStudio(R, rough) * envBRDFApprox(F0, rough, NoV);
  vec3 envD = envDiffuse(N) * albedo * (1.0 - metal);
  return direct + (envS * mix(0.55, 1.0, shadow) + envD) * ao;
}

// Soft contact shadow: march toward the light over the reconstructed height field.
float softShadow(vec3 p) {
  vec3 L = vec3(u_lightDir.x, -u_lightDir.y, u_lightDir.z); // grid space (y down)
  float res = 1.0;
  // per-pixel start offset (interleaved gradient noise): turns step banding at shadow edges into fine grain
#ifdef CACHE_PASS
  // cached at a few texels per cell and filtered afterwards: no dither (it would be magnified into blocks);
  // more, shorter steps instead, which the cache can afford
  float t = 0.22;
  const float GROW = 1.3;
  int steps = u_shadowSteps + 5;
#else
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float t = 0.3 * (0.55 + 0.9 * ign);
  const float GROW = 1.42;
  int steps = u_shadowSteps;
#endif
  for (int k = 0; k < 20; k++) {
    if (k >= steps) break;
    vec3 q = p + L * t;
    if (q.z > u_maxDepth + 1.5) break;
    float hq = heightLin(q.xy, 0.0);
    res = min(res, smoothstep(-0.25, 0.55, (q.z - hq) / (0.12 + 0.22 * t)));
    t *= GROW;
  }
  return res;
}

// Ambient occlusion from the field's mip pyramid: how far the surroundings rise above this point.
float fieldAO(vec2 g, float h) {
  float h1 = heightLin(g, 1.6);
  float h2 = heightLin(g, 2.8);
  float occ = max(h1 - h, 0.0) * 0.32 + max(h2 - h, 0.0) * 0.2;
  return clamp(1.0 - occ, 0.25, 1.0);
}

vec3 blackbody(float t) {
  return vec3(1.0, 0.36, 0.08) * t * 2.2 + vec3(1.0, 0.75, 0.35) * t * t * 2.5 + vec3(0.6, 0.7, 1.0) * pow(t, 6.0) * 1.5;
}

vec3 hue2rgb(float h) { return clamp(abs(fract(h + vec3(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0) - 1.0, 0.0, 1.0); }
`,Me=`
vec3 aces(vec3 x) {
  const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}
vec3 toSRGB(vec3 c) { return pow(c, vec3(1.0 / 2.2)); }
`,Si=`${I}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,Jt=`
#if STYLE == 2
uniform sampler2D u_occ;
float shadowH(vec2 g, float lod) {
  float o = textureLod(u_occ, g / u_grid, lod).r;
  return max(heightLin(g, lod), smoothstep(0.15, 0.7, o) * 1.15 * inside(g));
}
#elif STYLE == 3
uniform float u_shell;
float shadowH(vec2 g, float lod) {
  vec4 C = textureLod(u_cls, g / u_grid, lod);
  // the membrane is translucent: it casts a light shadow, so it counts at part of its height
  float shell = smoothstep(0.25, 0.6, C.r) * u_shell * 0.7;
  return max(max(heightLin(g, lod), smoothstep(0.15, 0.7, C.b) * 1.5), shell) * inside(g);
}
#else
float shadowH(vec2 g, float lod) { return heightLin(g, lod); }
#endif
`,Li=`
float shellAt(vec2 g) {
  float c = textureLod(u_cls, g / u_grid, 1.1).r;
  float s = smoothstep(0.18, 0.62, c);
  float breathe = 1.0 + 0.05 * sin(u_time * 1.6 + g.x * 0.37 + g.y * 0.23);
  return u_shell * s * (0.55 + 0.45 * s) * breathe * inside(g);
}
`;function ki(i){return`${I}#define STYLE ${i}
#define CACHE_PASS 1
${ge}
${Jt}
#define heightLin shadowH
${Ve}
#undef heightLin
${Li}
uniform vec4 u_cacheRect; // grid x0, y0, x1, y1 covered by the cache
in vec2 v_uv;
layout(location = 0) out vec4 o0;
layout(location = 1) out vec4 o1;
void main() {
  vec2 g = mix(u_cacheRect.xy, u_cacheRect.zw, v_uv);
  vec4 F = fieldB(g);
  float h = heightF(g, F);
  // cached normal is the smooth body; granule relief is added per pixel (see grainDetail)
  g_noGrain = true;
  float e = 0.3;
  const vec2 D0 = vec2(1.0, 0.0), D1 = vec2(-0.5, 0.8660254), D2 = vec2(-0.5, -0.8660254);
  vec2 gr = (heightAt(g + D0 * e) * D0 + heightAt(g + D1 * e) * D1 + heightAt(g + D2 * e) * D2) * (2.0 / (3.0 * e));
  vec3 N = normalize(vec3(-gr.x, gr.y, 1.0));
  g_noGrain = false;
  float ao = fieldAO(g, h);
  float sh = u_shadowSteps > 0 ? softShadow(vec3(g, h + 0.06)) : 1.0;
  float sH = 0.0;
  vec2 sN = vec2(0.0);
#if STYLE == 3
  sH = shellAt(g);
  if (sH > 0.02) {
    float es = 0.45;
    vec2 sg = (shellAt(g + D0 * es) * D0 + shellAt(g + D1 * es) * D1 + shellAt(g + D2 * es) * D2) * (2.0 / (3.0 * es));
    sN = normalize(vec3(-sg.x, sg.y, 1.0)).xy;
  }
#endif
  o0 = vec4(h, N.x, N.y, sh);
  o1 = vec4(ao, sH, sN);
}`}const Oe=`
uniform sampler2D u_cacheA;
uniform sampler2D u_cacheB;
uniform vec4 u_cacheRect;
vec2 cacheUV(vec2 g) { return (g - u_cacheRect.xy) / (u_cacheRect.zw - u_cacheRect.xy); }
// cubic B-spline read of the cache from four bilinear fetches: C2 across texels, so normals cached at a few
// texels per cell shade as smooth curves instead of showing the texel grid at macro zoom
vec4 cacheB(sampler2D t, vec2 uv) {
  vec2 sz = vec2(textureSize(t, 0));
  vec2 tc = uv * sz - 0.5;
  vec2 i = floor(tc);
  vec2 f = tc - i;
  vec2 f2 = f * f, f3 = f2 * f;
  vec2 w0 = (1.0 - 3.0 * f + 3.0 * f2 - f3) / 6.0;
  vec2 w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0;
  vec2 w2 = (1.0 + 3.0 * f + 3.0 * f2 - 3.0 * f3) / 6.0;
  vec2 w3 = f3 / 6.0;
  vec2 g0 = w0 + w1, g1 = w2 + w3;
  vec2 h0 = (i - 1.0 + w1 / g0 + 0.5) / sz;
  vec2 h1 = (i + 1.0 + w3 / g1 + 0.5) / sz;
  return g0.y * (g0.x * textureLod(t, h0, 0.0) + g1.x * textureLod(t, vec2(h1.x, h0.y), 0.0))
       + g1.y * (g0.x * textureLod(t, vec2(h0.x, h1.y), 0.0) + g1.x * textureLod(t, h1, 0.0));
}
`;function Ci(i,e){return`${I}#define STYLE ${i}
${e?"#define CACHE 1":""}
${ge}
${Oe}
uniform mat4 u_viewProj;
layout(location = 0) in vec2 a_g;
out vec2 v_g;
void main() {
  v_g = a_g;
#ifdef CACHE
  float h = textureLod(u_cacheA, cacheUV(a_g), 0.0).r;
#else
  float h = heightAt(a_g);
#endif
  gl_Position = u_viewProj * vec4(a_g.x, -a_g.y, h, 1.0);
}`}function Fi(i,e,t){return`${I}#define STYLE ${i}
${e?"#define DIRECT 1":""}
${t?"#define CACHE 1":""}
${ge}
${Oe}
${Jt}
#define heightLin shadowH
${Ve}
#undef heightLin
${Me}
uniform vec4 u_mA[8];  // albedo.rgb, metal
uniform vec4 u_mB[8];  // rough, emit, special, sss
uniform vec3 u_mE[8];  // emissive colour
uniform vec4 u_plate;  // albedo grey, metal, rough, brightness
uniform float u_heatView;
const vec3 CRYSTALS[4] = vec3[4](vec3(0.16, 0.48, 0.74), vec3(0.14, 0.62, 0.50), vec3(0.40, 0.32, 0.76), vec3(0.60, 0.66, 0.74));
// v5 living matter: soft pigments blended in RGB (never through the hue wheel), one per growth direction
const vec3 BIO[8] = vec3[8](
  vec3(0.36, 0.78, 0.70), vec3(0.92, 0.62, 0.34), vec3(0.88, 0.44, 0.42), vec3(0.52, 0.74, 0.36),
  vec3(0.62, 0.50, 0.86), vec3(0.90, 0.52, 0.66), vec3(0.40, 0.66, 0.90), vec3(0.80, 0.80, 0.52));
const vec3 ALLOYS[8] = vec3[8](
  vec3(0.95, 0.56, 0.40), vec3(0.95, 0.78, 0.42), vec3(0.38, 0.56, 0.95), vec3(0.32, 0.84, 0.78),
  vec3(0.64, 0.48, 0.95), vec3(0.95, 0.52, 0.64), vec3(0.55, 0.84, 0.42), vec3(0.76, 0.80, 0.88));
in vec2 v_g;
out vec4 o;

vec3 plateColor(vec2 g, vec3 V, float sh, float ao) {
  float ins = inside(g);
  vec2 e = max(-g, g - u_grid);
  float far = length(max(e, 0.0));
#if STYLE == 1
  // deep nutrient fluid with drifting caustics
  float t = u_time * 0.22;
  vec2 q = g * 0.09;
  float c1 = vnoise(q * 3.0 + vec2(t, -t * 0.7));
  float c2 = vnoise(q * 5.3 - vec2(t * 0.6, t));
  float caus = pow(1.0 - abs(c1 - c2), 9.0);
  vec3 col = vec3(0.006, 0.02, 0.026) + vec3(0.02, 0.09, 0.1) * caus * (0.5 + 0.5 * sh);
  col += vec3(0.01, 0.03, 0.035) * smoothstep(1.0, 0.0, g.y / u_grid.y);
  col *= ao;
  return col * exp(-far * 0.05) * mix(0.35, 1.0, ins);
#else
  float br = vnoise(vec2(g.x * 0.35, g.y * 9.0)) * 0.6 + vnoise(vec2(g.x * 1.7, g.y * 31.0)) * 0.4;
  float rough = clamp(u_plate.z + (br - 0.5) * 0.1, 0.05, 1.0);
  vec3 alb = vec3(u_plate.x) * (0.92 + br * 0.16);
  vec3 col = pbr(vec3(0.0, 0.0, 1.0), V, alb, u_plate.y, rough, sh, ao) * u_plate.w;
  return col * exp(-far * 0.045) * mix(0.4, 1.0, ins);
#endif
}


vec3 shadeOrganic(vec2 g, vec3 N, vec3 V, vec4 F, float h, vec3 alb, float sss, float energy, float wRepl, float sh, float ao, float heatS, vec3 emitC) {
  float NoV = max(dot(N, V), 0.0);
  // organic membrane: translucent body, wrap lighting, rim glow, internal circulation, wet coat
  float th = clamp(h / max(F.g / max(F.r, 1e-3) * u_maxDepth, 0.3), 0.0, 1.0);
  vec3 L = u_lightDir;
  float wrap = max((dot(N, L) + 0.55) / 1.55, 0.0);
  vec3 inner = alb * alb * 1.25;
  vec3 body = mix(alb * 1.05, inner, th) * (wrap * u_lightCol * 1.35 * mix(0.5, 1.0, sh) + envDiffuse(N) * 1.4) * ao;
  float rim = pow(1.0 - NoV, 2.6);
  body += alb * rim * 1.3 * (1.0 - th * 0.4);
  float fl2 = u_time * 0.12;
  vec2 q = g * 0.45 + vec2(vnoise(g * 0.12 + fl2), vnoise(g * 0.12 - fl2 + 7.3)) * 2.4;
  float v = abs(vnoise(q) * 2.0 - 1.0);
  float vein = (1.0 - smoothstep(0.015, 0.085, v)) * smoothstep(0.15, 0.7, th);
  float en = energy;
  float pulse = 0.55 + 0.45 * sin(u_time * 2.2 - g.y * 0.15 + g.x * 0.07);
  body += mix(alb, vec3(1.0), 0.35) * vein * (0.22 + en * 1.6 * pulse) * u_detail;
  // nuclei in replicator bodies
  if (wRepl > 0.1) {
    vec2 cq = fract(g) - 0.5;
    float nuc = smoothstep(0.2, 0.08, length(cq)) * wRepl;
    body = mix(body, body * 0.25 + alb * 0.6 * (0.6 + en), nuc * 0.7);
  }
  vec3 Hh = normalize(L + V);
  float spec = D_GGX(max(dot(N, Hh), 0.0), 0.05) * 0.06;
  body += u_lightCol * spec * sh;
  body += envStudio(reflect(-V, N), 0.1) * (0.03 + 0.97 * pow(1.0 - NoV, 5.0)) * 0.9;
  float alpha = mix(0.22, 0.97, smoothstep(0.0, 0.65, th)) * mix(0.6, 1.0, sss);
  vec3 behind = plateColor(g + vec2(N.x, -N.y) * 1.6 * (1.0 - th), V, sh, ao) * 1.4;
  vec3 m = mix(behind, body, alpha);
  m += emitC * (0.6 + heatS);
  return m;
}

#if STYLE == 3
// ---- v5 material systems: each class shades with its own model, blended by per-cell coverage weights.

// metals: panelled steel walls (per-panel temper and brushing), brass beads, copper heaters
vec3 shadeMetalV5(vec2 g, vec3 N, vec3 V, vec3 alb, float metal, float rough, float heatS, float sh, float ao, float wWall, float wHeat, vec3 emitC) {
  vec2 pid = floor((g + vec2(0.5, 0.0)) / vec2(7.0, 5.0));
  float pv = hash12(pid + 11.0);
  // brushed grain runs along each panel's own direction
  float dirX = step(0.5, hash12(pid + 2.0));
  vec2 bq = mix(g.yx, g.xy, dirX);
  float brush = vnoise(vec2(bq.x * 0.4, bq.y * 14.0)) * 0.6 + vnoise(vec2(bq.x * 2.1, bq.y * 40.0)) * 0.4;
  float rgh = clamp(rough + ((pv - 0.5) * 0.16 + (brush - 0.5) * 0.08) * wWall + (vnoise(g * 6.0) - 0.5) * 0.05 * u_detail, 0.04, 1.0);
  vec3 a = alb * mix(1.0, 0.86 + 0.24 * pv, wWall);
  // temper colours where metal heats, before it glows
  vec3 tint = mix(vec3(1.0), vec3(0.9, 0.6, 0.85), smoothstep(0.1, 0.5, heatS) * 0.6);
  vec3 m = pbr(N, V, a * tint, metal, rgh, sh, ao);
  // heater coils: glowing channels cut into the copper
  if (wHeat > 0.05) {
    float coil = smoothstep(0.32, 0.12, abs(fract(g.y * 0.5 + 0.25 * sin(g.x * 0.9)) - 0.5));
    m += emitC * coil * wHeat * (1.4 + 0.6 * sin(u_time * 3.0 + g.x * 0.3));
  }
  m += emitC * (1.0 - wHeat) * 0.5;
  return m;
}

// crystal: a refracting dielectric. Fresnel reflection of the studio, refraction to the plate below with
// per-channel dispersion, Beer-Lambert absorption by the stone's colour, and parallax inclusions on three
// internal layers so the body reads as deep rather than painted.
vec3 shadeCrystalV5(vec2 g, vec3 N, vec3 V, float h, vec3 alb, float sh, float ao, float facetTone, vec3 emitC, float heatS) {
  float NoV = max(dot(N, V), 1e-3);
  vec3 R = reflect(-V, N);
  float Fr = 0.05 + 0.95 * pow(1.0 - NoV, 5.0);
  vec3 Hh = normalize(u_lightDir + V);
  vec3 refl = envStudio(R, 0.03) + u_lightCol * D_GGX(max(dot(N, Hh), 0.0), 0.04) * 0.06 * sh;
  vec3 Tg = refract(-V, N, 1.0 / 1.55);
  vec3 Tb = refract(-V, N, 1.0 / 1.62);
  float depth = max(h, 0.2);
  float tz = max(-Tg.z, 0.25);
  vec2 dG = vec2(Tg.x, -Tg.y) / tz;
  vec2 dB = vec2(Tb.x, -Tb.y) / max(-Tb.z, 0.25);
  vec3 bG = plateColor(g + dG * depth, V, sh, ao);
  vec3 bB = plateColor(g + dB * depth, V, sh, ao);
  vec3 behind = vec3(bG.r, mix(bG.g, bB.g, 0.5), bB.b) * 2.4;
  // light bounced off the stone's floor and back out through the facets: each facet sees a different part
  // of the studio, which is what makes a cut stone flash as the view moves
  vec3 inner = envStudio(normalize(vec3(-Tg.x * 2.4, -Tg.y * 2.4, abs(Tg.z))), 0.12);
  behind += inner * 0.55;
  float path = depth / tz;
  vec3 sigma = (1.0 - clamp(alb, 0.0, 1.0)) * 0.85;
  vec3 trans = behind * exp(-sigma * path);
  // inclusions: fine flecks and soft veils at three depths, lit through the stone
  vec3 inc = vec3(0.0);
  for (int k = 1; k <= 3; k++) {
    float d = depth * float(k) * 0.25;
    vec2 p = g + dG * d;
    float fleck = smoothstep(0.86, 0.95, vnoise(p * 2.1 + float(k) * 7.1));
    float veil = smoothstep(0.45, 0.9, vnoise(p * 0.55 + float(k) * 3.3 + u_time * 0.01));
    inc += (alb * 1.6 + 0.2) * (fleck * 0.9 + veil * 0.12) * exp(-sigma * d * 2.0) / float(k);
  }
  trans += inc * (0.35 + 0.65 * sh) * u_detail;
  // light scattered inside: brighter body facing the key light
  trans += alb * (0.04 + 0.2 * max(dot(N, u_lightDir), 0.0) * sh) * facetTone;
  // the stone's own colour glows deeper where it is thick (light trapped by total internal reflection)
  trans += alb * alb * smoothstep(0.5, 3.0, depth) * 0.35;
  vec3 m = mix(trans, refl, Fr);
  float facetId = hash12(floor(vec2(atan(N.y, N.x) * 3.0, length(N.xy) * 4.0)) + floor(g * 0.5));
  float spark = pow(max(dot(R, normalize(u_lightDir + vec3(0.0, 0.0, 0.3))), 0.0), 80.0) * step(0.55, facetId);
  float twinkle = 0.55 + 0.45 * sin(u_time * 5.0 + facetId * 40.0);
  m += mix(vec3(1.0), alb + 0.5, 0.3) * spark * 3.5 * twinkle * u_detail * sh;
  m += emitC * 0.6;
  return m;
}

// living matter (prototype B advanced): bulging compartments with translucent walls, a nucleus per
// compartment, light carried through the body (wrap + thickness transmission), a wet clear coat, and energy
// pulsing along the wall network
vec3 shadeBioV5(vec2 g, vec3 N, vec3 V, vec4 F, float h, vec3 alb, float energy, float sh, float ao, float heatS) {
  float NoV = max(dot(N, V), 1e-3);
  vec2 cq = g * 0.62;
  vec2 ci = floor(cq), cf = fract(cq);
  float d1 = 9.0, d2 = 9.0; vec2 cid = ci;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 o2 = vec2(float(i), float(j));
    vec2 pt = o2 + 0.25 + 0.5 * vec2(fract(sin(dot(ci + o2, vec2(41.3, 289.1))) * 43758.5), fract(sin(dot(ci + o2, vec2(17.7, 93.9))) * 24634.6));
    float dd = dot(cf - pt, cf - pt);
    if (dd < d1) { d2 = d1; d1 = dd; cid = ci + o2; } else if (dd < d2) d2 = dd;
  }
  float wall = 1.0 - smoothstep(0.0, 0.07, sqrt(d2) - sqrt(d1));
  float nucR = 0.13 + 0.05 * hash12(cid);
  float nuc = smoothstep(nucR, nucR * 0.55, sqrt(d1));
  float th = clamp(h / max(F.g / max(F.r, 1e-3) * u_maxDepth, 0.3), 0.0, 1.0);
  vec3 L = u_lightDir;
  float wrap = max((dot(N, L) + 0.6) / 1.6, 0.0);
  // per-compartment variation keeps a colony from reading as one flat colour
  vec3 a = alb * (0.88 + 0.24 * hash12(cid + 4.0));
  vec3 deep = a * a * 0.9;
  vec3 body = mix(a * 1.05, deep, th * 0.7) * (wrap * u_lightCol * 1.25 * mix(0.45, 1.0, sh) + envDiffuse(N) * 1.5) * ao;
  // light passing through the thin parts of the body
  float trans = (1.0 - th) * 0.35;
  body += a * trans * u_lightCol * 0.5;
  body += a * pow(1.0 - NoV, 2.4) * 1.1;
  // nucleus: denser, darker core with a faint inner light
  body = mix(body, deep * 0.55 + a * 0.12 * (0.6 + energy * 2.0), nuc * 0.75 * u_detail);
  // walls are thin and bright where light passes through them; energy runs along the network
  float pulse = smoothstep(0.75, 1.0, sin(u_time * 2.0 - g.y * 0.18 + g.x * 0.09 + hash12(cid) * 2.0) * 0.5 + 0.5);
  body += mix(a, vec3(1.0), 0.25) * wall * (0.09 + energy * 1.1 * (0.3 + pulse)) * u_detail;
  // wet clear coat
  vec3 Hh = normalize(L + V);
  body += u_lightCol * D_GGX(max(dot(N, Hh), 0.0), 0.07) * 0.08 * sh;
  body += envStudio(reflect(-V, N), 0.08) * (0.03 + 0.97 * pow(1.0 - NoV, 5.0)) * 0.9;
  float alpha = mix(0.45, 0.98, smoothstep(0.0, 0.55, th));
  vec3 behind = plateColor(g + vec2(N.x, -N.y) * 0.8 * (1.0 - th), V, sh, ao) * 1.3 + a * 0.05;
  vec3 m = mix(behind * mix(vec3(1.0), a, 0.5), body, alpha);
  m += blackbody(heatS) * smoothstep(0.1, 0.9, heatS) * 0.2;
  return m;
}

// nanotech substrate: dark ceramic-metal plate etched with a microlattice; the lattice carries flowing
// energy along the cell bonds. Instanced nodes and struts stand on top (passes.ts).
vec3 shadeNanoV5(vec2 g, vec3 N, vec3 V, vec3 alb, float energy, float sh, float ao) {
  // dark satin carrier with a recessed socket under each node and conductive channels along the bonds
  vec2 c = fract(g) - 0.5;
  float r = length(c);
  float socket = smoothstep(0.36, 0.30, r) * smoothstep(0.18, 0.24, r);
  float chan = smoothstep(0.07, 0.03, min(abs(c.x), abs(c.y))) * smoothstep(0.25, 0.32, r);
  vec3 Np = normalize(N + vec3(c * socket * 0.9, 0.0));
  vec3 base = vec3(0.075, 0.075, 0.095) + alb * 0.03;
  vec3 m = pbr(Np, V, base, 0.8, mix(0.3, 0.18, socket), sh, ao);
  float flow = smoothstep(0.8, 1.0, fract(dot(floor(g), vec2(0.13, 0.07)) * 3.0 - u_time * 0.6));
  vec3 glow = mix(alb, vec3(0.55, 0.75, 1.0), 0.35);
  m += glow * (chan * (0.05 + energy * 0.8 + flow * 0.5) + socket * (0.03 + energy * 0.25)) * u_detail;
  return m;
}

vec3 shadeV5(vec2 g, vec3 N, vec3 N0, vec3 V, vec4 F, float h, vec3 alb, vec3 replAlb, float metal, float rough, float sss,
             float energy, vec3 emitC, float heatS, float sh, float ao, float facetTone, float wCrystal, float wRepl,
             float wWall, float wMesh, float wHeat, vec3 crysAlb, vec3 metAlb) {
  float wMetal = max(1.0 - wCrystal - wRepl - wMesh, 0.0);
  vec3 m = vec3(0.0);
  if (wMetal > 0.01) m += shadeMetalV5(g, N0, V, metAlb, metal, rough, heatS, sh, ao, wWall / max(wMetal, 1e-3), wHeat / max(wMetal, 1e-3), emitC) * wMetal;
  if (wCrystal > 0.01) m += shadeCrystalV5(g, N, V, h, crysAlb, sh, ao, facetTone, emitC, heatS) * wCrystal;
  if (wRepl > 0.01) m += shadeBioV5(g, N0, V, F, h, replAlb, energy, sh, ao, heatS) * wRepl;
  if (wMesh > 0.01) m += shadeNanoV5(g, N0, V, vec3(0.56, 0.46, 1.0), energy, sh, ao) * wMesh;
  // hot matter lights its surroundings: direction from the blurred heat field's gradient, colour from
  // blackbody, so faces turned toward a heater glow orange and faces turned away stay dark
  float hb = fieldLin(g, 3.2).b;
  if (hb > 0.02) {
    vec2 hg = vec2(fieldLin(g + vec2(2.0, 0.0), 3.2).b - fieldLin(g - vec2(2.0, 0.0), 3.2).b,
                   fieldLin(g - vec2(0.0, 2.0), 3.2).b - fieldLin(g + vec2(0.0, 2.0), 3.2).b);
    vec3 Lh = normalize(vec3(hg * 6.0, 0.35));
    vec3 hcol = vec3(1.0, 0.42, 0.12) * hb * 2.2;
    m += alb * hcol * max(dot(N0, Lh), 0.0) * ao;
  }
  // cool rim light from behind: separates bodies from the plate and reads their silhouette
  float NoVr = max(dot(N0, V), 0.0);
  m += vec3(0.25, 0.36, 0.55) * pow(1.0 - NoVr, 4.0) * 0.5 * ao;
  // fusion and fracture flash in the dynamics field
  float flash = texture(u_dyn, g / u_grid).g;
  m += mix(alb, vec3(1.0), 0.5) * flash * flash * 0.6;
  return m;
}
#endif

void main() {
  vec2 g = v_g;
  vec4 F = fieldB(g);
#ifdef CACHE
  vec2 cuv = cacheUV(g);
  vec4 CA = cacheB(u_cacheA, cuv);
  vec4 CB = texture(u_cacheB, cuv);
  float h = CA.r;
  vec3 N = normalize(vec3(CA.g, CA.b, sqrt(max(1.0 - dot(CA.gb, CA.gb), 0.0))));
  {
    float grw = F.a / max(F.r, 1e-3);
    if (grw > 0.02 && u_iso.z > 0.0) {
      vec2 gg = grainDetail(g, grw * shapeOf(F.r) * inside(g)).yz;
      vec2 gb = vec2(-N.x, N.y) / max(N.z, 0.05) + gg;
      N = normalize(vec3(-gb.x, gb.y, 1.0));
    }
  }
  float ao = CB.r;
  float sh = CA.a;
#else
  float h = heightF(g, F);
  // gradient from three samples on a triangle centred on g (least-squares plane fit): one fewer
  // reconstruction than central differences, still unbiased, so the shading stays on the silhouette
  float e = 0.3;
  const vec2 D0 = vec2(1.0, 0.0), D1 = vec2(-0.5, 0.8660254), D2 = vec2(-0.5, -0.8660254);
  vec2 gr = (heightAt(g + D0 * e) * D0 + heightAt(g + D1 * e) * D1 + heightAt(g + D2 * e) * D2) * (2.0 / (3.0 * e));
  vec3 N = normalize(vec3(-gr.x, gr.y, 1.0));
  float ao = fieldAO(g, h);
  float sh = u_shadowSteps > 0 ? softShadow(vec3(g, h + 0.06)) : 1.0;
#endif
  vec3 P = vec3(g.x, -g.y, h);
  vec3 V = normalize(u_eye - P);
  float s = shapeOf(F.r) * inside(g);

  // blend material properties from the four nearest cells, weighted by their coverage
  vec2 tc = g - 0.5;
  vec2 fl = floor(tc);
  vec2 f = tc - fl;
  ivec2 i0 = ivec2(fl);
  ivec2 lim = ivec2(u_grid) - 1;
  vec3 alb = vec3(0.0), emitC = vec3(0.0);
  float wWall = 0.0, wMesh = 0.0, wHeat = 0.0, wMet = 0.0;
  vec3 crysAlb = vec3(0.0), metAlb = vec3(0.0), bioSum = vec3(0.0);
  float metal = 0.0, rough = 0.0, wsum = 0.0, wCrystal = 0.0, wRepl = 0.0, energy = 0.0, sss = 0.0, hueS = 0.0, hueC = 0.0;
  for (int k = 0; k < 4; k++) {
    ivec2 off = ivec2(k & 1, k >> 1);
    ivec2 c = clamp(i0 + off, ivec2(0), lim);
    float bw = (off.x == 1 ? f.x : 1.0 - f.x) * (off.y == 1 ? f.y : 1.0 - f.y);
    float cov = texelFetch(u_field, c, 0).r;
    vec4 A = texelFetch(u_attr, c, 0);
    int m = int(A.r * 255.0 + 0.5);
    float w = bw * cov;
    if (m == 0 || w <= 0.0) continue;
    vec4 a = u_mA[m];
    vec4 b = u_mB[m];
    vec3 al = a.rgb;
    float sp = b.z;
    if (sp > 1.5 && sp < 2.5) {
      // lineage: hue from the genome, anodized (metal) or pigmented (organic)
      int gn = int(A.b * 255.0 + 0.5);
      float hue = fract(float(gn & 7) * 0.083 + float((gn >> 3) & 3) * 0.27 + float((gn >> 5) & 7) * 0.031);
      hueS += sin(hue * 6.2832) * w; hueC += cos(hue * 6.2832) * w;
      wRepl += w;
#if STYLE == 0 || STYLE == 2
      // metal: each growth direction (the lineage's identity) is its own alloy; tolerance shifts the shade.
      // Blended in RGB, so neighbouring lineages meet as alloys rather than through the colour wheel.
      al = ALLOYS[gn & 7] * (0.84 + 0.08 * float((gn >> 3) & 3));
#elif STYLE == 3
      al = BIO[gn & 7] * (0.86 + 0.06 * float((gn >> 3) & 3));
      bioSum += al * w;
#endif
    }
    if (sp > 0.5 && sp < 1.5) {
      wCrystal += w;
      // lattice genes keep their identity colour, as in v1 to v3 (ice, mint, violet, white)
      al = CRYSTALS[int(A.b * 255.0 + 0.5) & 3];
    }
    if (sp > 0.5 && sp < 1.5) crysAlb += al * w;
    else if (!(sp > 1.5 && sp < 2.5) && !(sp > 3.5 && sp < 4.5)) { metAlb += al * w; wMet += w; }
    if (m == 1) wWall += w;
    if (sp > 3.5 && sp < 4.5) wMesh += w;
    if (sp > 4.5) wHeat += w;
    alb += al * w;
    metal += a.w * w;
    rough += b.x * w;
    emitC += u_mE[m] * b.y * w;
    sss += b.w * w;
    energy += A.g * w;
    wsum += w;
  }
  float mw = 0.0;
  if (wsum > 1e-5) {
    alb /= wsum; metal /= wsum; rough /= wsum; emitC /= wsum; sss /= wsum; energy /= wsum;
    crysAlb /= max(wCrystal, 1e-5); bioSum /= max(wRepl, 1e-5); metAlb /= max(wMet, 1e-5);
    wCrystal /= wsum; wRepl /= wsum; wWall /= wsum; wMesh /= wsum; wHeat /= wsum;
    mw = smoothstep(0.0, 0.35, s);
  }
  vec3 replAlb = alb;
  if (wRepl > 0.0) {
    float hue = atan(hueS, hueC) / 6.2832;
#if STYLE == 1
    alb = mix(alb, hue2rgb(hue) * 0.85 + 0.1, wRepl);
#elif STYLE == 3
    replAlb = bioSum;
#endif
  }
  vec3 N0 = N;
  // crystal facets: quantise the normal to a few planar facets
  float facetTone = 1.0;
  if (wCrystal > 0.05) {
    // facet orientation from the coarse (mip 1.5) slope, so one facet spans several cells instead of
    // flipping per cell along a ragged edge; tilt still follows the fine surface
    vec2 cg = vec2(fieldLin(g + vec2(1.2, 0.0), 1.5).r - fieldLin(g - vec2(1.2, 0.0), 1.5).r,
                   fieldLin(g - vec2(0.0, 1.2), 1.5).r - fieldLin(g + vec2(0.0, 1.2), 1.5).r);
    float ang = length(cg) > 1e-4 ? atan(-cg.y, -cg.x) : atan(N.y, N.x);
    float qa = floor(ang / (PI / 3.0) + 0.5) * (PI / 3.0);
    float tl = length(N.xy);
    float qt = tl < 0.18 ? 0.0 : tl < 0.55 ? 0.42 : 0.85;
    vec3 Nf = normalize(vec3(cos(qa) * qt, sin(qa) * qt, 1.0));
    N = normalize(mix(N, Nf, wCrystal * 0.9));
    // cut-gem table: planar facets from a coarse Voronoi pattern, each cell tilted its own way,
    // strongest on the flat top where the bevel facets do not reach
    vec2 cp = g * 0.3;
    vec2 ci = floor(cp);
    float bd = 9.0; vec2 bid = ci;
    for (int j = -1; j <= 1; j++) for (int i2 = -1; i2 <= 1; i2++) {
      vec2 o2 = ci + vec2(float(i2), float(j));
      vec2 pt = o2 + 0.2 + 0.6 * vec2(hash12(o2), hash12(o2 + 17.3));
      float d2 = dot(cp - pt, cp - pt);
      if (d2 < bd) { bd = d2; bid = o2; }
    }
    float ta = hash12(bid + 3.1) * 6.2832;
    float tt = 0.14 + 0.26 * hash12(bid + 9.7);
    float top = 1.0 - smoothstep(0.1, 0.35, tl);
    N = normalize(N + vec3(cos(ta), sin(ta), 0.0) * tt * top * wCrystal * u_detail);
    facetTone = mix(1.0, 0.7 + 0.6 * hash12(bid + 5.5), top * wCrystal);
  }

  float heatS = F.b;
  float glowL = fieldLin(g, 3.2).b;
  vec3 plate = plateColor(g, V, sh, ao);
  plate += vec3(1.0, 0.38, 0.1) * glowL * 0.3;
  vec3 col = plate;

  if (mw > 0.0) {
    vec3 m;
    float NoV = max(dot(N, V), 0.0);
#if STYLE == 1
    m = shadeOrganic(g, N, V, F, h, alb, sss, energy, wRepl, sh, ao, heatS, emitC);
#elif STYLE == 3
    m = shadeV5(g, N, N0, V, F, h, alb, replAlb, metal, rough, sss, energy, emitC, heatS, sh, ao, facetTone, wCrystal, wRepl, wWall, wMesh, wHeat, crysAlb, metAlb);
#else
    float rgh = rough;
    if (u_detail > 0.0) rgh = clamp(rgh + (vnoise(g * 6.0) - 0.5) * 0.06 * u_detail, 0.03, 1.0);
    // heat discolours metal (temper colours) before it glows
    vec3 tint = mix(vec3(1.0), vec3(0.9, 0.6, 0.85), smoothstep(0.1, 0.5, heatS) * 0.6);
    m = pbr(N, V, alb * tint * facetTone, metal, rgh, sh, ao);
    if (wCrystal > 0.05) {
      float facetId = hash12(floor(vec2(atan(N.y, N.x) * 3.0, length(N.xy) * 4.0)) + floor(g * 0.5));
      float spark = pow(max(dot(reflect(-V, N), normalize(u_lightDir + vec3(0.0, 0.0, 0.3))), 0.0), 60.0) * step(0.55, facetId);
      m += alb * (0.18 + 0.5 * pow(1.0 - NoV, 3.0)) * wCrystal;
      m += vec3(1.0) * spark * 3.0 * wCrystal * u_detail;
    }
    m += emitC * (0.5 + 0.5 * sin(u_time * 3.0 + g.x * 0.3));
    if (wRepl > 0.05) m += alb * energy * 0.6 * wRepl * (0.6 + 0.4 * sin(u_time * 4.0 + g.y * 0.4));
#endif
    m += blackbody(heatS) * smoothstep(0.05, 0.9, heatS) * 0.35;
    col = mix(plate, m, mw);
  }
  if (u_heatView > 0.5) {
    // thermal overlay: temperature (B-spline of the heat field + raw cell temperature) as a cold-to-hot ramp
    float tc2 = texelFetch(u_attr, clamp(ivec2(g), ivec2(0), ivec2(u_grid) - 1), 0).a;
    float tv = clamp(max(F.b, tc2 * 0.9), 0.0, 1.0);
    vec3 ramp = tv < 0.33 ? mix(vec3(0.02, 0.05, 0.25), vec3(0.1, 0.55, 0.9), tv / 0.33)
              : tv < 0.66 ? mix(vec3(0.1, 0.55, 0.9), vec3(1.0, 0.75, 0.15), (tv - 0.33) / 0.33)
              : mix(vec3(1.0, 0.75, 0.15), vec3(1.0, 0.2, 0.08), (tv - 0.66) / 0.34);
    float lum = dot(col, vec3(0.3, 0.55, 0.15));
    col = ramp * (0.35 + 1.6 * clamp(lum, 0.0, 1.0)) * inside(g);
  }
#ifdef DIRECT
  col = toSRGB(aces(col * 1.1));
#endif
  o = vec4(col, 1.0);
}`}const Di=`${I}#define STYLE 3
${ge}
${Oe}
uniform mat4 u_viewProj;
layout(location = 0) in vec2 a_g;
out vec2 v_g;
void main() {
  v_g = a_g;
  vec2 uv = cacheUV(a_g);
  float sH = textureLod(u_cacheB, uv, 0.0).g;
  float core = textureLod(u_cacheA, uv, 0.0).r;
  // no membrane here: tuck the vertex under the body so the depth test rejects it before shading
  float z = sH > core + 0.02 ? sH : core - 0.35;
  gl_Position = u_viewProj * vec4(a_g.x, -a_g.y, z, 1.0);
}`,Bi=`${I}#define STYLE 3
${ge}
${Oe}
${Ve}
in vec2 v_g;
out vec4 o;
void main() {
  vec2 g = v_g;
  vec2 uv = cacheUV(g);
  vec4 CB = cacheB(u_cacheB, uv);
  float core = cacheB(u_cacheA, uv).r;
  float gap = CB.g - core;
  float a0 = smoothstep(0.03, 0.35, gap) * smoothstep(0.02, 0.15, CB.g);
  vec2 sn = CB.ba;
  vec3 N = normalize(vec3(sn, sqrt(max(1.0 - dot(sn, sn), 0.0))));
  vec3 P = vec3(g.x, -g.y, CB.g);
  vec3 V = normalize(u_eye - P);
  float NoV = max(dot(N, V), 1e-3);
  float Fr = 0.03 + 0.97 * pow(1.0 - NoV, 5.0);
  // thin-film interference: hue shifts with viewing angle and the membrane's slowly varying thickness
  float film = NoV * 2.4 + vnoise(g * 0.08 + u_time * 0.03) * 1.2;
  vec3 irid = 0.5 + 0.5 * cos(6.2832 * (film + vec3(0.0, 0.33, 0.67)));
  vec3 R = reflect(-V, N);
  vec3 Hh = normalize(u_lightDir + V);
  vec3 refl = envStudio(R, 0.05) * mix(vec3(1.0), irid, 0.6) + u_lightCol * D_GGX(max(dot(N, Hh), 0.0), 0.05) * 0.08;
  // body of the membrane: faint, lit through, denser where the view crosses more of it (edges)
  vec3 tint = vec3(0.55, 0.85, 0.8);
  float rim = pow(1.0 - NoV, 2.0);
  vec3 lit = tint * (0.05 + 0.25 * max(dot(N, u_lightDir), 0.0)) + tint * rim * 0.5;
  float alpha = a0 * clamp(0.1 + 0.55 * rim + Fr * 0.5, 0.0, 0.9);
  vec3 col = refl * Fr * a0 + lit * alpha;
  o = vec4(col, alpha); // premultiplied
}`,Pi=`
uniform sampler2D u_occ;
float shadowH(vec2 g, float lod) {
  float o = textureLod(u_occ, g / u_grid, lod).r;
  return max(heightLin(g, lod), smoothstep(0.15, 0.7, o) * 1.15 * inside(g));
}
#define heightLin shadowH
${Ve}
#undef heightLin
`,Ni=`${I}
uniform mat4 u_viewProj;
uniform float u_time;
uniform int u_kind; // mesh kind: 0 bead, 1 crystal, 2 node, 3 bot, 4 heater, 5 bond
uniform float u_zBase; // v5: microstructure sits on a nanotech substrate instead of the bare plate
layout(location = 0) in vec3 a_pos;
layout(location = 1) in vec3 a_nrm;
layout(location = 2) in vec4 a_i0; // x, y, presence, seed
layout(location = 3) in vec4 a_i1; // material, energy, gene, temperature (0..1)
out vec3 v_wp;
out vec3 v_n;
out vec3 v_lp;
flat out vec4 v_i1;
flat out float v_p;

mat3 rotZ(float a) { float c = cos(a), s = sin(a); return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0); }
mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }
float easeOutBack(float x) { float c1 = 1.9; float c3 = c1 + 1.0; float y = x - 1.0; return 1.0 + c3 * y * y * y + c1 * y * y; }

void main() {
  float p = clamp(a_i0.z, 0.0, 1.0);
  float seed = a_i0.w;
  float sc = easeOutBack(p);
  int gene = int(a_i1.z * 255.0 + 0.5);
  float ang = seed * 6.2832;
  vec2 jit = vec2(0.0);
  if (u_kind == 0) { jit = (vec2(fract(seed * 13.1), fract(seed * 7.7)) - 0.5) * 0.18; }
  if (u_kind == 1) ang = float(gene & 3) * 0.7854 + seed * 0.4;
  if (u_kind == 3) ang = float(gene & 7) * 0.7854 + sin(u_time * 3.0 + seed * 20.0) * 0.15;
  if (u_kind == 2 || u_kind == 4) ang = 0.0;
  if (u_kind == 5) ang = seed; // bond direction (0 or -pi/2)
  float spin = (1.0 - p) * 3.0;
  mat3 R = rotZ(ang) * rotX(spin);
  vec3 lp = a_pos;
  if (u_kind == 5) lp *= vec3(1.0, sc, sc); else lp *= sc;
  vec3 local = R * lp;
  float zoff = (1.0 - p) * 3.2;
  float bob = u_kind == 3 ? sin(u_time * 2.0 + seed * 30.0) * 0.06 : 0.0;
  vec3 wp = vec3(a_i0.x + 0.5 + jit.x + local.x, -(a_i0.y + 0.5 + jit.y) + local.y, local.z + zoff + bob + u_zBase);
  v_wp = wp;
  v_n = R * a_nrm;
  v_lp = a_pos;
  v_i1 = a_i1;
  v_p = p;
  gl_Position = u_viewProj * vec4(wp, 1.0);
}`,Ui=`${I}
${ge}
${Pi}
${Me}
uniform vec4 u_mA[8];
uniform vec4 u_mB[8];
uniform vec3 u_mE[8];
uniform int u_kind;
uniform int u_direct;
uniform int u_v5;
in vec3 v_wp;
in vec3 v_n;
in vec3 v_lp;
flat in vec4 v_i1;
flat in float v_p;
out vec4 o;
void main() {
  int m = int(v_i1.x * 255.0 + 0.5);
  vec3 N = normalize(v_n);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(u_eye - v_wp);
  vec4 a = u_mA[m];
  vec4 b = u_mB[m];
  vec3 alb = a.rgb;
  int gene = int(v_i1.z * 255.0 + 0.5);
  if (u_kind == 3) {
    float hue = fract(float(gene & 7) * 0.083 + float((gene >> 3) & 3) * 0.27 + float((gene >> 5) & 7) * 0.031);
    alb = mix(vec3(0.85), hue2rgb(hue), 0.75);
  }
  vec2 g = vec2(v_wp.x, -v_wp.y);
  float occ = textureLod(u_occ, g / u_grid, 2.0).r;
  float ao = mix(0.5, 1.0, smoothstep(0.0, 1.0, v_wp.z)) * (1.0 - occ * 0.35);
  float sh = u_shadowSteps > 0 ? softShadow(vec3(g, v_wp.z + 0.15)) : 1.0;
  float rough = b.x;
  vec3 col = pbr(N, V, alb, a.w, rough, mix(0.35, 1.0, sh), ao);
  float NoV = max(dot(N, V), 0.0);
  if (u_kind == 1) col += alb * (0.25 + 0.6 * pow(1.0 - NoV, 3.0));
  if (u_kind == 3) {
    // sensor eye glows with stored energy
    float eye = smoothstep(0.1, 0.0, length(v_lp.xy - vec2(0.2, 0.0)) - 0.05) * step(0.25, v_lp.z);
    col += alb * (0.3 + v_i1.y * 3.0) * eye;
  }
  if (u_kind == 4) col += u_mE[m] * b.y * (0.8 + 0.4 * sin(u_time * 3.0 + v_wp.x));
  if (u_kind == 2 || u_kind == 5) col += vec3(0.35, 0.45, 1.0) * v_i1.y * 0.8;
  if (u_v5 == 1) {
    // v5 nanotech: gunmetal nodes with an energy core, bonds as conductive struts carrying travelling pulses
    vec3 gm = vec3(0.50, 0.52, 0.58);
    float flow = smoothstep(0.75, 1.0, fract(v_wp.x * 0.13 - v_wp.y * 0.07 - u_time * 0.6));
    if (u_kind == 2) {
      col = pbr(N, V, gm, 1.0, 0.24, mix(0.35, 1.0, sh), ao);
      float core = smoothstep(0.24, 0.12, length(v_lp.xy)) * step(0.0, v_lp.z);
      col += alb * core * (0.4 + v_i1.y * 2.5);
    } else if (u_kind == 5) {
      col = pbr(N, V, gm * 0.8, 1.0, 0.3, mix(0.35, 1.0, sh), ao);
      col += mix(alb, vec3(0.6, 0.8, 1.0), 0.4) * (0.15 + v_i1.y * 1.2 + flow * 1.2);
    }
    col += (1.0 - v_p) * vec3(0.6, 0.75, 1.0) * 3.0; // self-assembly: arriving matter glows
  }
  float heat = clamp((v_i1.w - 0.35) * 1.6, 0.0, 1.0);
  col += blackbody(heat) * heat;
  col += (1.0 - v_p) * alb * 2.0; // assembling matter glows
  if (u_direct == 1) col = toSRGB(aces(col * 1.1));
  o = vec4(col, 1.0);
}`,kt=`${I}
uniform mat4 u_viewProj;
uniform vec3 u_camR;
uniform vec3 u_camU;
layout(location = 0) in vec2 a_corner;
layout(location = 1) in vec4 a_p0; // x, y(grid), z, size
layout(location = 2) in vec4 a_p1; // r, g, b, alpha
out vec2 v_uv;
out vec4 v_c;
out vec3 v_wp;
void main() {
  vec3 c = vec3(a_p0.x, -a_p0.y, a_p0.z);
  vec3 wp = c + (u_camR * a_corner.x + u_camU * a_corner.y) * a_p0.w;
  v_uv = a_corner;
  v_c = a_p1;
  v_wp = c;
  gl_Position = u_viewProj * vec4(wp, 1.0);
}`,Ii=`${I}
in vec2 v_uv;
in vec4 v_c;
in vec3 v_wp;
out vec4 o;
void main() {
  int kind = int(v_c.a);
  float a = fract(v_c.a);
  float r2 = dot(v_uv, v_uv);
  if (r2 > 1.0) discard;
  float core = exp(-r2 * 7.0);
  float halo = (1.0 - r2) * 0.25;
  vec3 c = v_c.rgb * (core * 3.0 + halo);
  if (kind == 1) {
    // spore: soft fuzzy ball with a brighter rim
    c = v_c.rgb * (smoothstep(1.0, 0.3, r2) * 0.6 + smoothstep(0.35, 0.6, r2) * smoothstep(1.0, 0.7, r2) * 0.9);
  } else if (kind == 2) {
    // nanotech mote: a small hard square
    vec2 q = abs(v_uv);
    float sq = 1.0 - smoothstep(0.32, 0.4, max(q.x, q.y));
    c = v_c.rgb * (sq * 2.6 + core * 0.4);
  } else if (kind == 3) {
    // crystal glint: four-point star
    vec2 q = abs(v_uv);
    float star = exp(-q.x * 14.0) * exp(-q.y * 2.5) + exp(-q.y * 14.0) * exp(-q.x * 2.5);
    c = mix(v_c.rgb, vec3(1.0), 0.5) * (star * 3.0 + core * 1.5);
  }
  o = vec4(c * a, 0.0);
}`,zi=`${I}
uniform vec3 u_eye;
uniform vec3 u_lightDir;
uniform vec3 u_lightCol;
uniform vec3 u_camR;
uniform vec3 u_camU;
uniform int u_direct;
in vec2 v_uv;
in vec4 v_c;
in vec3 v_wp;
out vec4 o;
${Me}
void main() {
  int kind = int(v_c.a);
  float alpha = fract(v_c.a);
  vec2 uv = v_uv;
  float r2 = dot(uv, uv);
  if (kind == 1) {
    // crystal shard: a flat hexagonal sliver, facet normal per sixth
    float ang = atan(uv.y, uv.x);
    float hx = cos(floor(ang / 1.0472 + 0.5) * 1.0472 - ang) * length(uv);
    if (hx > 0.82) discard;
    r2 = hx * hx;
  } else if (kind == 3) {
    // nanotech fragment: a small cube seen face-on with a bevel
    vec2 q = abs(uv);
    if (max(q.x, q.y) > 0.7) discard;
    r2 = smoothstep(0.45, 0.7, max(q.x, q.y)) * 0.9;
  } else if (r2 > 1.0) discard;
  vec3 V = normalize(u_eye - v_wp);
  vec3 N = normalize(u_camR * uv.x + u_camU * uv.y + V * sqrt(max(1.0 - r2, 0.0)));
  if (kind == 1) {
    float ang = atan(uv.y, uv.x);
    float sx = floor(ang / 1.0472 + 0.5) * 1.0472;
    N = normalize(V * 0.75 + (u_camR * cos(sx) + u_camU * sin(sx)) * 0.65);
  }
  vec3 L = u_lightDir;
  vec3 H = normalize(L + V);
  float d = max(dot(N, L), 0.0);
  float s = pow(max(dot(N, H), 0.0), kind == 1 ? 120.0 : 40.0);
  float fr = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  vec3 col = v_c.rgb * (0.12 + d * 0.9 * u_lightCol) + u_lightCol * s * (kind == 1 ? 5.0 : 2.0) + v_c.rgb * fr * 0.5;
  float a = alpha;
  if (kind == 1) { col += v_c.rgb * 0.35; a *= 0.85; }
  if (kind == 2) {
    // organic droplet: translucent jelly with a bright rim and a soft core
    col = v_c.rgb * (0.25 + d * 0.6) + v_c.rgb * fr * 1.4 + u_lightCol * s * 1.5;
    a *= 0.55 + 0.45 * fr;
  }
  if (kind == 3) col += vec3(0.4, 0.55, 1.0) * 0.25;
  if (u_direct == 1) col = toSRGB(aces(col));
  o = vec4(col, a);
}`,De=`${I}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,Vi=`${I}
uniform int u_style;
uniform int u_direct;
in vec2 v_uv;
out vec4 o;
${Me}
void main() {
  vec3 top = u_style == 1 ? vec3(0.004, 0.016, 0.02) : vec3(0.012, 0.014, 0.02);
  vec3 bot = u_style == 1 ? vec3(0.002, 0.006, 0.008) : vec3(0.004, 0.005, 0.008);
  vec3 c = mix(bot, top, v_uv.y);
  if (u_direct == 1) c = toSRGB(aces(c));
  o = vec4(c, 1.0);
}`,Oi=`${I}
uniform sampler2D u_src;
uniform vec2 u_texel;
in vec2 v_uv;
out vec4 o;
void main() {
  vec3 c = vec3(0.0);
  c += texture(u_src, v_uv + u_texel * vec2(-1.0, -1.0)).rgb;
  c += texture(u_src, v_uv + u_texel * vec2(1.0, -1.0)).rgb;
  c += texture(u_src, v_uv + u_texel * vec2(-1.0, 1.0)).rgb;
  c += texture(u_src, v_uv + u_texel * vec2(1.0, 1.0)).rgb;
  c *= 0.25;
  float l = max(c.r, max(c.g, c.b));
  float k = max(l - 0.9, 0.0);
  k = k * k / (k + 0.6);
  o = vec4(c * (k / max(l, 1e-4)), 1.0);
}`,Hi=`${I}
uniform sampler2D u_src;
uniform vec2 u_dir;
in vec2 v_uv;
out vec4 o;
void main() {
  vec3 c = texture(u_src, v_uv).rgb * 0.227;
  c += (texture(u_src, v_uv + u_dir * 1.385).rgb + texture(u_src, v_uv - u_dir * 1.385).rgb) * 0.316;
  c += (texture(u_src, v_uv + u_dir * 3.231).rgb + texture(u_src, v_uv - u_dir * 3.231).rgb) * 0.07;
  o = vec4(c, 1.0);
}`,Gi=`${I}
uniform sampler2D u_scene;
uniform sampler2D u_bloom1;
uniform sampler2D u_bloom2;
uniform float u_bloom;
uniform float u_exposure;
in vec2 v_uv;
out vec4 o;
${Me}
float h12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
void main() {
  vec3 c = texture(u_scene, v_uv).rgb;
  vec3 b = texture(u_bloom1, v_uv).rgb * 0.7 + texture(u_bloom2, v_uv).rgb * 0.9;
  c += b * u_bloom;
  vec2 q = v_uv - 0.5;
  c *= 1.0 - dot(q, q) * 0.55;
  c = aces(c * u_exposure);
  c = toSRGB(c);
  c += (h12(gl_FragCoord.xy) - 0.5) / 255.0;
  o = vec4(c, 1.0);
}`,st=[{name:"Low",pixelRatio:1,density:1,shadowSteps:5,bloom:!1,detail:0,shards:250,sparks:300,cache:2},{name:"Medium",pixelRatio:1.6,density:2,shadowSteps:7,bloom:!0,detail:.6,shards:600,sparks:700,cache:3},{name:"High",pixelRatio:2,density:2,shadowSteps:9,bloom:!0,detail:1,shards:1e3,sparks:1200,cache:4},{name:"Ultra",pixelRatio:0,density:3,shadowSteps:11,bloom:!0,detail:1,shards:1600,sparks:2e3,cache:5}],K=8,Ct=[-1,-1,0,1,2,3,4];function qi(i){let e=i*2654435761>>>0;return e^=e>>>15,e=Math.imul(e,2246822519)>>>0,e^=e>>>13,(e>>>8)/16777216}class Yi{constructor(e,t,o,s,a="materials"){h(this,"kind","engine");h(this,"view");h(this,"heatView",!1);h(this,"fieldF");h(this,"fieldHalf",!0);h(this,"lost",!1);h(this,"onLost",null);h(this,"onRestored",null);h(this,"style");h(this,"gl");h(this,"hdr",!1);h(this,"direct",!1);h(this,"vs");h(this,"occ");h(this,"levelApplied",-1);h(this,"time",0);h(this,"touch",{x:0,y:0,s:0,on:!1});h(this,"shards");h(this,"sparks");h(this,"frameMs",0);h(this,"uploadMs",0);h(this,"drawCalls",0);h(this,"tris",0);h(this,"instCount",0);h(this,"restores",0);h(this,"profile",!1);h(this,"phases",{});h(this,"syncPx",new Uint8Array(4));h(this,"skip",new Set);h(this,"P",{});h(this,"texField");h(this,"texAttr");h(this,"texOcc");h(this,"texCls");h(this,"texDyn");h(this,"cache",null);h(this,"useCache",!1);h(this,"cacheEnabled",!0);h(this,"quad");h(this,"relief",new Map);h(this,"micro",[]);h(this,"instBuf");h(this,"instF32");h(this,"instU8");h(this,"instAB");h(this,"kindCount",new Int32Array(6));h(this,"kindOff",new Int32Array(6));h(this,"partVao");h(this,"partBuf");h(this,"scene",null);h(this,"bloomA",[]);h(this,"bloomB",[]);h(this,"mats");this.canvas=e,this.gw=t,this.gh=o,this.quality=s,this.view=new _i(t,o),this.style=Rt[a],this.mats=Mt(this.style),this.vs=new Ai(t,o),this.fieldF=new Float32Array(t*o*4),this.applyStyleShapes(),this.occ=new Uint8Array(t*o);const r=t*o*3;this.instAB=new ArrayBuffer(r*20),this.instF32=new Float32Array(this.instAB),this.instU8=new Uint8Array(this.instAB),this.shards=new Lt(1600),this.sparks=new Lt(2e3);const n=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!n)throw new Error("WebGL 2 unavailable");this.initGL(n),e.addEventListener("webglcontextlost",c=>{c.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(n),this.lost=!1,this.restores++,this.levelApplied=-1,this.onRestored?.()}catch(c){console.warn("engine rebuild failed",c)}})}mark(e,t){if(!this.profile)return t;this.gl.readPixels(0,0,1,1,this.gl.RGBA,this.gl.UNSIGNED_BYTE,this.syncPx);const o=performance.now();return this.phases[e]=(this.phases[e]??0)*.8+(o-t)*.2,o}applyStyleShapes(){this.vs.shapes=this.style.mats.map(e=>e?e.shape:{depth:0,cover:0,grain:0}),this.vs.maxDepth=this.style.maxDepth,this.vs.waveGain=this.style.wave??0}setStyle(e){this.style.id!==e&&(this.style=Rt[e],this.mats=Mt(this.style),this.applyStyleShapes(),this.vs.lastTick=-1,this.buildPrograms())}initGL(e){this.gl=e,this.relief.clear();const t=e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float");this.hdr=!!t,this.direct=!this.hdr,this.buildPrograms();const o=(r,n,c,u,l,f,d=e.UNSIGNED_BYTE)=>{const g=e.createTexture();return e.bindTexture(e.TEXTURE_2D,g),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,l?f?e.LINEAR_MIPMAP_LINEAR:e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,l?e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,c,r,n,0,u,d,null),f&&e.generateMipmap(e.TEXTURE_2D),g};e.pixelStorei(e.UNPACK_ALIGNMENT,1),this.fieldHalf=this.hdr,this.texField=this.fieldHalf?o(this.gw,this.gh,e.RGBA16F,e.RGBA,!0,!0,e.FLOAT):o(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!0),this.texAttr=o(this.gw,this.gh,e.RGBA8,e.RGBA,!1,!1),this.texOcc=o(this.gw,this.gh,e.R8,e.RED,!0,!0),this.texCls=o(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!0),this.texDyn=o(this.gw,this.gh,e.RG16F,e.RG,!0,!1,e.FLOAT),this.cache=null,this.quad=e.createVertexArray(),e.bindVertexArray(this.quad);const s=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.instBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.bufferData(e.ARRAY_BUFFER,this.instAB.byteLength,e.DYNAMIC_DRAW),this.micro=Mi().map(r=>{const n=e.createVertexArray();e.bindVertexArray(n);const c=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,r.pos,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);const u=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferData(e.ARRAY_BUFFER,r.nrm,e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,0,0);const l=e.createBuffer();return e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,l),e.bufferData(e.ELEMENT_ARRAY_BUFFER,r.idx,e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.enableVertexAttribArray(2),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribDivisor(3,1),{vao:n,count:r.idx.length}}),this.partVao=e.createVertexArray(),e.bindVertexArray(this.partVao);const a=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.partBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.partBuf),e.bufferData(e.ARRAY_BUFFER,2e3*fe*4,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,fe*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,fe*4,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null),this.scene=null,this.bloomA=[],this.bloomB=[]}buildPrograms(){const e=this.gl,t=Tt[this.style.id];for(const s of Object.values(this.P))e.deleteProgram(s.prog);const o=this.useCache;this.P={surface:P(e,Ci(t,o),Fi(t,this.direct,o),"surface"),cache:P(e,Si,ki(t),"cache"),...o&&t===3?{shell:P(e,Di,Bi,"shell")}:{},nano:P(e,Ni,Ui,"nano"),spark:P(e,kt,Ii,"spark"),shard:P(e,kt,zi,"shard"),bg:P(e,De,Vi,"bg"),bright:P(e,De,Oi,"bright"),blur:P(e,De,Hi,"blur"),comp:P(e,De,Gi,"composite")}}reliefMesh(e){const t=this.relief.get(e);if(t)return t;const o=this.gl,s=Ti(-K,-K,this.gw+K,this.gh+K,e),a=o.createVertexArray();o.bindVertexArray(a);const r=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,r),o.bufferData(o.ARRAY_BUFFER,s.pos,o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0);const n=o.createBuffer();o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n),o.bufferData(o.ELEMENT_ARRAY_BUFFER,s.idx,o.STATIC_DRAW),o.bindVertexArray(null);const c={vao:a,count:s.idx.length,type:o.UNSIGNED_INT};return this.relief.set(e,c),c}get level(){return st[this.quality.level]}resize(e,t,o,s=0,a=0,r=0,n=0){this.view.layout(e,t,o,s,a,r,n),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}freeT(e){if(!e)return;const t=this.gl;t.deleteFramebuffer(e.fb),t.deleteTexture(e.tex),e.depth&&t.deleteRenderbuffer(e.depth)}makeT(e,t,o){const s=this.gl,a=s.createTexture();s.bindTexture(s.TEXTURE_2D,a),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texImage2D(s.TEXTURE_2D,0,s.RGBA16F,e,t,0,s.RGBA,s.HALF_FLOAT,null);const r=s.createFramebuffer();s.bindFramebuffer(s.FRAMEBUFFER,r),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,a,0);let n=null;o&&(n=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,n),s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_COMPONENT24,e,t),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,n));const c=s.checkFramebufferStatus(s.FRAMEBUFFER)===s.FRAMEBUFFER_COMPLETE;s.bindFramebuffer(s.FRAMEBUFFER,null);const u={fb:r,tex:a,depth:n,w:e,h:t};return c?u:(this.freeT(u),null)}applyQuality(){const e=this.quality.level;if(e===this.levelApplied)return;this.levelApplied=e;const t=st[e],o=this.view,s=t.pixelRatio===0?o.dpr:Math.min(o.dpr,t.pixelRatio),a=Math.max(1,Math.round(o.cssW*s)),r=Math.max(1,Math.round(o.cssH*s));if((this.canvas.width!==a||this.canvas.height!==r)&&(this.canvas.width=a,this.canvas.height=r),this.freeT(this.scene),this.bloomA.forEach(n=>this.freeT(n)),this.bloomB.forEach(n=>this.freeT(n)),this.scene=null,this.bloomA=[],this.bloomB=[],this.hdr)if(this.scene=this.makeT(a,r,!0),!this.scene)this.hdr=!1,this.direct=!0,this.buildPrograms();else for(const n of[2,4,8]){const c=this.makeT(Math.max(1,Math.round(a/n)),Math.max(1,Math.round(r/n)),!1),u=this.makeT(Math.max(1,Math.round(a/n)),Math.max(1,Math.round(r/n)),!1);c&&u&&(this.bloomA.push(c),this.bloomB.push(u))}this.buildCache(t.cache),this.shards.cap=Math.min(this.shards.capacity,t.shards),this.sparks.cap=Math.min(this.sparks.capacity,t.sparks)}freeCache(){const e=this.cache;if(!e)return;const t=this.gl;t.deleteFramebuffer(e.fb),t.deleteTexture(e.a),t.deleteTexture(e.b),this.cache=null}buildCache(e){const t=this.gl;this.freeCache();let o=this.hdr&&this.cacheEnabled;if(o){const s=(this.gw+K*2)*e+1,a=(this.gh+K*2)*e+1,r=()=>{const l=t.createTexture();return t.bindTexture(t.TEXTURE_2D,l),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,s,a,0,t.RGBA,t.HALF_FLOAT,null),l},n=r(),c=r(),u=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,u),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT1,t.TEXTURE_2D,c,0),t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]),o=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),o?this.cache={fb:u,a:n,b:c,w:s,h:a}:(t.deleteFramebuffer(u),t.deleteTexture(n),t.deleteTexture(c))}o!==this.useCache&&(this.useCache=o,this.buildPrograms())}snap(){this.vs.lastTick=-1}setTouch(e,t,o){this.touch.on=o,o&&(this.touch.x=e,this.touch.y=t),this.vs.touch.on=o,o&&(this.vs.touch.x=e,this.vs.touch.y=t)}spawnEvents(e){const t=this.vs.events,o=this.style,s=this.level,a=Math.min(t.count,s.shards>500?140:60);for(let n=0;n<a;n++){const c=t.count<=a?n:Math.floor(n*t.count/a),u=t.x[c]+.5,l=t.y[c]+.5,f=t.mat[c],d=o.mats[f]?.albedo??[1,1,1],g=o.id==="materials";if(t.kind[c]===tt){const p=e.temp[t.y[c]*e.w+t.x[c]]>.6;if(g&&f===m.CRYSTAL){for(let b=0;b<3;b++){const v=Math.random()*Math.PI*2,x=4+Math.random()*6;this.shards.spawn(u,l,1.4,Math.cos(v)*x,Math.sin(v)*x-2,4+Math.random()*5,.7+Math.random()*.7,.22+Math.random()*.2,d[0]*.8+.2,d[1]*.8+.2,d[2]*.8+.2,NaN,NaN,1)}this.sparks.spawn(u,l,1.8,0,0,0,.45,1.1,d[0],d[1],d[2],NaN,NaN,3,0)}else if(g&&f===m.REPLICATOR){const b=Math.random()*Math.PI*2,v=1.5+Math.random()*2.5;this.shards.spawn(u,l,1.2,Math.cos(b)*v,Math.sin(b)*v,2+Math.random()*2,.9+Math.random()*.7,.26+Math.random()*.18,d[0],d[1],d[2],NaN,NaN,2,.6),Math.random()<.6&&this.sparks.spawn(u,l,1.6,(Math.random()-.5)*2,(Math.random()-.5)*2,1+Math.random(),1.4+Math.random()*1.2,.18,.5,.95,.75,NaN,NaN,1,-.15)}else if(g&&f===m.MESH){for(let b=0;b<2;b++){const v=Math.random()*Math.PI*2,x=2+Math.random()*4;this.shards.spawn(u,l,1,Math.cos(v)*x,Math.sin(v)*x-1,2+Math.random()*3,.6+Math.random()*.6,.2,.5,.52,.6,NaN,NaN,3)}this.sparks.spawn(u,l,1.3,(Math.random()-.5)*4,(Math.random()-.5)*4,1.5,.6,.2,.55,.7,1,NaN,NaN,2,.1)}else{const b=f===m.REPLICATOR?1:2;for(let v=0;v<b;v++){const x=Math.random()*Math.PI*2,y=2+Math.random()*5;this.shards.spawn(u,l,1.2,Math.cos(x)*y,Math.sin(x)*y-2,3+Math.random()*5,.7+Math.random()*.8,.16+Math.random()*.18,d[0],d[1],d[2])}}p&&this.sparks.spawn(u,l,1.5,(Math.random()-.5)*6,-3-Math.random()*4,2+Math.random()*3,.5+Math.random()*.5,.35,1,.45,.12)}else if(t.kind[c]===Zt){const p=Math.random()*Math.PI*2,b=2+Math.random()*2.5,v=g?f===m.CRYSTAL?3:f===m.REPLICATOR?1:f===m.MESH?2:0:0,x=v===2?b*1.8:b;this.sparks.spawn(u+Math.cos(p)*x,l+Math.sin(p)*x,2.5,0,0,0,.32,v===2?.25:.4,d[0]*.9+.2,d[1]*.9+.2,d[2]*.9+.2,u,l,v)}}const r=this.vs.field;for(let n=0;n<24;n++){const c=Math.random()*e.n|0;if(r[c*4+2]>170&&Math.random()<.5){const u=e.params.gx,l=e.params.gy;this.sparks.spawn(c%e.w+Math.random(),(c/e.w|0)+Math.random(),1+Math.random()*2,-u*3+(Math.random()-.5)*2,-l*3-Math.random()*3-(l===0?2:0),1+Math.random()*2,.8+Math.random()*.9,.22,1,.42+Math.random()*.2,.1)}}}packInstances(e){const t=this.vs,o=t.presence,s=t.visMat,a=this.gw,r=e.n,n=this.kindCount,c=this.style.id==="materials";n.fill(0);for(let p=0;p<r;p++){const b=s[p];if(b===0||o[p]<.02||c&&b!==m.MESH)continue;const v=Ct[b];if(!(v<0)&&(n[v]++,b===m.MESH)){const y=p%a+1<a?e.type[p+1]:0,A=p+a<r?e.type[p+a]:0;(y===m.MESH||y===m.WALL)&&n[5]++,(A===m.MESH||A===m.WALL)&&n[5]++}}let u=0;for(let p=0;p<6;p++)this.kindOff[p]=u,u+=n[p];const l=this.kindOff.slice(),f=this.instF32,d=this.instU8,g=(p,b,v,x,y,A,E)=>{const T=l[p]++;f[T*5]=b,f[T*5+1]=v,f[T*5+2]=x,f[T*5+3]=y;const M=T*20+16;d[M]=E,d[M+1]=e.energy[A],d[M+2]=e.gene[A],d[M+3]=Math.min(255,e.temp[A]*255)|0};for(let p=0;p<r;p++){const b=s[p];if(b===0||o[p]<.02||c&&b!==m.MESH)continue;const v=Ct[b];if(v<0)continue;const x=p%a,y=p/a|0;if(g(v,x,y,o[p],qi(p),p,b),b===m.MESH){const A=x+1<a?e.type[p+1]:0,E=p+a<r?e.type[p+a]:0;(A===m.MESH||A===m.WALL)&&g(5,x,y,o[p],0,p,b),(E===m.MESH||E===m.WALL)&&g(5,x,y,o[p],-Math.PI/2,p,b)}}return u}hasOrganic(){const e=this.vs.cls;for(let t=0;t<e.length;t+=4)if(e[t]>40)return!0;return!1}bindCommon(e){const t=this.gl,o=e.u,s=this.style,a=this.level;t.useProgram(e.prog),t.uniformMatrix4fv(o.u_viewProj,!1,this.view.viewProj),t.uniform2f(o.u_grid,this.gw,this.gh),t.uniform1f(o.u_maxDepth,s.maxDepth),t.uniform4fv(o.u_iso,s.iso),t.uniform4f(o.u_touch,this.touch.x,this.touch.y,this.touch.s,3.5),t.uniform1f(o.u_time,this.time),t.uniform3fv(o.u_eye,this.view.eye),t.uniform3fv(o.u_lightDir,s.light.dir),t.uniform3fv(o.u_lightCol,s.light.color),t.uniform1f(o.u_detail,a.detail),t.uniform1i(o.u_shadowSteps,a.shadowSteps),t.uniform4fv(o.u_mA,this.mats.A),t.uniform4fv(o.u_mB,this.mats.B),t.uniform3fv(o.u_mE,this.mats.E),t.uniform4fv(o.u_plate,s.plate),t.uniform1i(o.u_direct,this.direct?1:0),t.uniform1f(o.u_heatView,this.heatView?1:0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texField),t.uniform1i(o.u_field,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.texAttr),t.uniform1i(o.u_attr,1),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.texOcc),t.uniform1i(o.u_occ,2),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.texCls),t.uniform1i(o.u_cls,3),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,this.texDyn),t.uniform1i(o.u_dyn,4),t.uniform1f(o.u_wave,s.wave??0),t.uniform1f(o.u_shell,s.shell??0);const r=.5/a.cache;t.uniform4f(o.u_cacheRect,-K-r,-K-r,this.gw+K+r,this.gh+K+r),this.cache&&o.u_cacheA&&(t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,this.cache.a),t.uniform1i(o.u_cacheA,5),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,this.cache.b),t.uniform1i(o.u_cacheB,6))}draw(e,t,o){const s=this.gl;if(this.lost||s.isContextLost())return;const a=performance.now();let r=this.mark("pre",a);this.applyQuality();const n=this.level,c=Math.min(Math.max(o,0),100)/1e3;this.time=(this.time+c)%3600,this.touch.s+=((this.touch.on?1:0)-this.touch.s)*(1-Math.exp(-c*14)),this.vs.update(e,Math.min(o,100))?(this.shards.clear(),this.sparks.clear()):this.spawnEvents(e);const l=this.vs.presence,f=this.style.id==="nano"||this.style.id==="materials";if(this.style.id==="nano")for(let S=0;S<this.occ.length;S++)this.occ[S]=l[S]*255|0;else if(f){const S=this.vs.visMat;for(let w=0;w<this.occ.length;w++)this.occ[w]=S[w]===m.MESH?l[w]*255|0:0}if(s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,this.texField),this.fieldHalf){const S=this.vs.field,w=this.fieldF;for(let k=0;k<S.length;k++)w[k]=S[k]*(1/255);s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.FLOAT,this.fieldF)}else s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.field);s.generateMipmap(s.TEXTURE_2D),s.bindTexture(s.TEXTURE_2D,this.texAttr),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.attr),s.bindTexture(s.TEXTURE_2D,this.texCls),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.cls),s.generateMipmap(s.TEXTURE_2D),s.bindTexture(s.TEXTURE_2D,this.texDyn),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RG,s.FLOAT,this.vs.dyn);const d=f;d&&(s.bindTexture(s.TEXTURE_2D,this.texOcc),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RED,s.UNSIGNED_BYTE,this.occ),s.generateMipmap(s.TEXTURE_2D));let g=0;d&&(g=this.packInstances(e),s.bindBuffer(s.ARRAY_BUFFER,this.instBuf),s.bufferSubData(s.ARRAY_BUFFER,0,this.instU8,0,g*20)),this.instCount=g,this.shards.step(c,e.params.gx,e.params.gy,14,1.2),this.sparks.step(c,e.params.gx,e.params.gy,2,1.8);const p=this.shards.pack(!1),b=this.sparks.pack(!0);this.uploadMs=performance.now()-a,r=this.mark("upload",r);let v=0;const x=this.view;x.update();const y=x.viewM,A=[y[0],y[4],y[8]],E=[y[1],y[5],y[9]];if(this.cache&&this.useCache){const S=this.cache;s.bindFramebuffer(s.FRAMEBUFFER,S.fb),s.viewport(0,0,S.w,S.h),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.activeTexture(s.TEXTURE5),s.bindTexture(s.TEXTURE_2D,null),s.activeTexture(s.TEXTURE6),s.bindTexture(s.TEXTURE_2D,null);const w=this.P.cache;s.useProgram(w.prog),this.bindCommon(w),s.bindVertexArray(this.quad),s.drawArrays(s.TRIANGLE_STRIP,0,4),v++,r=this.mark("cache",r)}const T=this.scene;s.bindFramebuffer(s.FRAMEBUFFER,T?T.fb:null),s.viewport(0,0,this.canvas.width,this.canvas.height),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.depthMask(!0),s.clear(s.DEPTH_BUFFER_BIT);let M=v,L=0;s.useProgram(this.P.bg.prog),s.uniform1i(this.P.bg.u.u_style,Tt[this.style.id]),s.uniform1i(this.P.bg.u.u_direct,this.direct?1:0),s.bindVertexArray(this.quad),s.drawArrays(s.TRIANGLE_STRIP,0,4),M++,s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL);const _=this.reliefMesh(n.density);if(this.bindCommon(this.P.surface),s.bindVertexArray(_.vao),this.skip.has("surface")||s.drawElements(s.TRIANGLES,_.count,_.type,0),M++,L+=_.count/3,r=this.mark("surface",r),d&&g>0){const S=this.P.nano;this.bindCommon(S);for(let w=0;w<6;w++){const k=this.kindCount[w];if(!k)continue;const D=this.style.id==="materials"&&(w===2||w===5)&&(n.detail<1||k>2500),F=this.micro[D?w===2?6:7:w];s.bindVertexArray(F.vao),s.bindBuffer(s.ARRAY_BUFFER,this.instBuf);const $=this.kindOff[w]*20;s.vertexAttribPointer(2,4,s.FLOAT,!1,20,$),s.vertexAttribPointer(3,4,s.UNSIGNED_BYTE,!0,20,$+16),s.uniform1i(S.u.u_kind,w),s.uniform1f(S.u.u_zBase,this.style.id==="materials"?.55:0),s.uniform1i(S.u.u_v5,this.style.id==="materials"?1:0),s.drawElementsInstanced(s.TRIANGLES,F.count,s.UNSIGNED_SHORT,0,k),M++,L+=F.count/3*k}}const R=this.P.shell;if(R&&n.detail>0&&(this.style.shell??0)>0&&this.hasOrganic()&&(this.bindCommon(R),s.bindVertexArray(_.vao),s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.depthMask(!1),s.drawElements(s.TRIANGLES,_.count,_.type,0),s.depthMask(!0),s.disable(s.BLEND),M++,L+=_.count/3),r=this.mark("micro",r),p+b>0){s.bindVertexArray(this.partVao),s.bindBuffer(s.ARRAY_BUFFER,this.partBuf);const S=(w,k,D)=>{s.bufferSubData(s.ARRAY_BUFFER,0,w.out,0,k*fe),s.useProgram(D.prog),s.uniformMatrix4fv(D.u.u_viewProj,!1,x.viewProj),s.uniform3fv(D.u.u_camR,A),s.uniform3fv(D.u.u_camU,E),s.uniform3fv(D.u.u_eye,x.eye),s.uniform3fv(D.u.u_lightDir,this.style.light.dir),s.uniform3fv(D.u.u_lightCol,this.style.light.color),s.uniform1i(D.u.u_direct,this.direct?1:0),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,k),M++,L+=k*2};p&&(s.enable(s.BLEND),s.blendFunc(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA),S(this.shards,p,this.P.shard)),b&&(s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE),s.depthMask(!1),S(this.sparks,b,this.P.spark),s.depthMask(!0)),s.disable(s.BLEND)}if(s.disable(s.DEPTH_TEST),r=this.mark("particles",r),T){const S=n.bloom&&this.bloomA.length===3&&!this.skip.has("bloom");if(s.bindVertexArray(this.quad),S){const k=(U,es,qe,ts)=>{s.bindFramebuffer(s.FRAMEBUFFER,qe.fb),s.viewport(0,0,qe.w,qe.h),s.useProgram(U.prog),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,es),s.uniform1i(U.u.u_src,0),ts(U.u),s.drawArrays(s.TRIANGLE_STRIP,0,4),M++},[D,F,$]=this.bloomA,[,nt,Ge]=this.bloomB;k(this.P.bright,T.tex,D,U=>s.uniform2f(U.u_texel,.5/T.w,.5/T.h)),k(this.P.blur,D.tex,F,U=>s.uniform2f(U.u_dir,1/D.w,0)),k(this.P.blur,F.tex,nt,U=>s.uniform2f(U.u_dir,1/F.w,0)),k(this.P.blur,nt.tex,F,U=>s.uniform2f(U.u_dir,0,1/F.h)),k(this.P.blur,F.tex,$,U=>s.uniform2f(U.u_dir,1/F.w,0)),k(this.P.blur,$.tex,Ge,U=>s.uniform2f(U.u_dir,0,1/$.h)),k(this.P.blur,Ge.tex,$,U=>s.uniform2f(U.u_dir,2/$.w,0)),k(this.P.blur,$.tex,Ge,U=>s.uniform2f(U.u_dir,0,2/$.h))}s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,this.canvas.width,this.canvas.height);const w=this.P.comp;s.useProgram(w.prog),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,T.tex),s.uniform1i(w.u.u_scene,0),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,S?this.bloomA[1].tex:T.tex),s.uniform1i(w.u.u_bloom1,1),s.activeTexture(s.TEXTURE2),s.bindTexture(s.TEXTURE_2D,S?this.bloomB[2].tex:T.tex),s.uniform1i(w.u.u_bloom2,2),s.uniform1f(w.u.u_bloom,S?this.style.bloom:0),s.uniform1f(w.u.u_exposure,this.style.exposure),s.drawArrays(s.TRIANGLE_STRIP,0,4),M++}s.bindVertexArray(null),r=this.mark("post",r),this.drawCalls=M,this.tris=Math.round(L),this.frameMs=performance.now()-a}stats(){return{renderer:"engine",engine:"v5",style:this.style.id,quality:this.level.name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],hdr:this.hdr,draws:this.drawCalls,triangles:this.tris,instances:this.instCount,shards:this.shards.count,sparks:this.sparks.count,cpuMs:Math.round(this.frameMs*100)/100,uploadMs:Math.round(this.uploadMs*100)/100,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const Wi="morph",Ie="saves";function $i(){return new Promise((i,e)=>{const t=indexedDB.open(Wi,1);t.onupgradeneeded=()=>{t.result.objectStoreNames.contains(Ie)||t.result.createObjectStore(Ie,{keyPath:"id"})},t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error??new Error("IndexedDB unavailable"))})}async function He(i,e){const t=await $i();try{return await new Promise((o,s)=>{const a=t.transaction(Ie,i),r=e(a.objectStore(Ie));a.oncomplete=()=>o(r.result),a.onerror=()=>s(a.error??new Error("Storage error")),a.onabort=()=>s(a.error??new Error("Storage aborted (quota?)"))})}finally{t.close()}}const Ft=i=>He("readwrite",e=>e.put(i)).then(()=>{}),Xi=i=>He("readonly",e=>e.get(i)),ji=i=>He("readwrite",e=>e.delete(i)).then(()=>{});async function Ki(){return(await He("readonly",e=>e.getAll())??[]).map(({bytes:e,...t})=>({...t,size:e.byteLength})).sort((e,t)=>t.createdAt.localeCompare(e.createdAt))}async function Qi(){try{return await navigator.storage?.persist?.()??!1}catch{return!1}}const G=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`,ee={zoomOut:G('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M8 11h6"/>'),expand:G('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),collapse:G('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),draw:G('<path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16l-1 4z"/>'),erase:G('<path d="M7 21h10M5 15l7-7 6 6-5 5H9z"/><path d="M12 8l3-3 6 6-3 3"/>'),cut:G('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>'),heat:G('<path d="M12 22a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-3-2 2-3 4-3 7a6 6 0 0 0 6 6z"/>'),cool:G('<path d="M12 2v20M4.9 6l14.2 12M19.1 6L4.9 18M9 4l3 2 3-2M9 20l3-2 3 2"/>'),push:G('<path d="M5 12h14M13 6l6 6-6 6"/>'),play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l13-7.5z"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',step:G('<path d="M6 5v14l9-7zM18 5v14"/>'),reset:G('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),menu:G('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>')},Ke=1e3/60,Dt=16,Zi=70,Be=[.25,.5,1,2,4],Ji=[m.FEED,m.CRYSTAL,m.MESH,m.REPLICATOR,m.WALL,m.HEATER],eo={[m.FEED]:"radial-gradient(circle at 35% 30%, #d9b27a, #8a6438)",[m.CRYSTAL]:"linear-gradient(135deg, #e8fbff 0%, #6fdcff 45%, #2a6f9c 100%)",[m.MESH]:"linear-gradient(160deg, #f2eeff 0%, #a497d8 40%, #4b3f82 100%)",[m.REPLICATOR]:`radial-gradient(circle at 40% 40%, #fff 0 12%, rgb(${$t(2).map(i=>i|0).join(",")}) 30%, #12331f 100%)`,[m.WALL]:"linear-gradient(160deg, #5c6478, #2a3040)",[m.HEATER]:"radial-gradient(circle at 50% 50%, #fff3c0 0 10%, #ff9a30 35%, #ff2d55 100%)"},to=2500,so=2,Bt="morph.v5.renderer",Pt="morph.quality";function Nt(i){try{return localStorage.getItem(i)}catch{return null}}function Ut(i,e){try{localStorage.setItem(i,e)}catch{}}const io=[{id:"draw",label:"Draw"},{id:"erase",label:"Erase"},{id:"cut",label:"Cut"},{id:"heat",label:"Heat"},{id:"cool",label:"Cool"},{id:"push",label:"Push"}],C=(i,e=document)=>e.querySelector(i),N=i=>{const e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstElementChild};class oo{constructor(e){h(this,"engine");h(this,"renderer");h(this,"quality",new Os);h(this,"rendererPref","engine");h(this,"rebuilds",0);h(this,"restoreTimer",0);h(this,"rendererNote","");h(this,"immersive",!1);h(this,"tool","draw");h(this,"mat",m.FEED);h(this,"brush",2);h(this,"playing",!0);h(this,"speedIdx",2);h(this,"strokeCount",0);h(this,"replay",null);h(this,"dirty",!1);h(this,"fps",0);h(this,"stepMs",0);h(this,"drawMs",0);h(this,"frameTimes",[]);h(this,"acc",0);h(this,"last",0);h(this,"pointers",new Map);h(this,"touches",new Map);h(this,"gesture",null);h(this,"gestureLock",!1);h(this,"pendingStroke",null);h(this,"root");h(this,"toastTimer",0);h(this,"frame",e=>{const t=this.last?Math.min(e-this.last,250):Ke;this.last=e,this.frameTimes.push(t),this.frameTimes.length>240&&this.frameTimes.shift();const o=performance.now();if(this.replay)this.advanceReplay(Math.max(1,Be[this.speedIdx]*4));else if(this.playing){this.acc+=t*Be[this.speedIdx];let c=0;for(;this.acc>=Ke&&c<Dt;)this.engine.tick(),this.acc-=Ke,c++;c===Dt&&(this.acc=0),c>0&&(this.dirty=!0)}else this.engine.flush();const s=performance.now(),a=this.renderer.view.camera;a.update(t);const r=C("#zoom-reset");r.hidden===a.isZoomed&&(r.hidden=!a.isZoomed),this.quality.sample(t,e)&&this.syncMenu(),this.renderer.draw(this.replay?this.replay.world:this.engine.world,e,t);const n=performance.now();this.stepMs=this.stepMs*.9+(s-o)*.1,this.drawMs=this.drawMs*.9+(n-s)*.1,this.fps=this.fps*.95+1e3/Math.max(t,1)*.05,((this.engine.world.tick&15)===0||!this.playing)&&(C("#st-a").textContent=`tick ${this.engine.world.tick}`,C("#st-b").textContent=this.renderer.kind!=="classic"?`${this.fps.toFixed(0)} fps · ${this.quality.current.name}`:`${this.fps.toFixed(0)} fps`),requestAnimationFrame(this.frame)});e.innerHTML="",this.root=e,this.engine=new Ue(Qe[0].id,1);const t=new URLSearchParams(location.search),o=t.get("renderer");this.rendererPref=It(o)??It(Nt(Bt))??"engine";const s=t.get("quality")??Nt(Pt)??"auto";this.quality.setMode(s==="auto"||!/^[0-3]$/.test(s)?"auto":Number(s)),this.renderer=this.makeRenderer(this.rendererPref),this.buildUI(e),this.onResize(),window.addEventListener("resize",()=>this.onResize()),window.visualViewport?.addEventListener("resize",()=>this.onResize()),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&this.autosave()}),window.addEventListener("pagehide",()=>void this.autosave()),setInterval(()=>void this.autosave(),15e3)}makeRenderer(e){const t=N('<canvas id="world" aria-label="Simulation canvas"></canvas>'),o=document.getElementById("world");o?o.replaceWith(t):this.root.prepend(t);const{w:s,h:a}=this.engine.world;let r;if(this.rendererNote="",e==="engine")try{const n=new Yi(t,s,a,this.quality,"materials");n.onLost=()=>this.onGpuLost(n,"engine"),n.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},r=n}catch(n){console.warn("MORPH Engine unavailable, using Classic",n),this.rendererNote="The MORPH Engine needs WebGL 2; using Classic.";const c=N('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),r=new ke(c,s,a)}else if(e==="living")try{const n=new gi(t,s,a,this.quality);n.onLost=()=>this.onGpuLost(n,"living"),n.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},r=n}catch(n){console.warn("v3 renderer unavailable, using Classic",n),this.rendererNote="Living graphics need WebGL 2; using Classic.";const c=N('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),r=new ke(c,s,a)}else if(e==="enhanced")try{const n=new Zs(t,s,a,this.quality);n.onLost=()=>{this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)},r=n}catch(n){console.warn("WebGL 2 renderer unavailable, using Classic",n),this.rendererNote="Enhanced graphics need WebGL 2; using Classic.";const c=N('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),r=new ke(c,s,a)}else r=new ke(t,s,a);return this.renderer&&(r.view.camera.copyFrom(this.renderer.view.camera),r.heatView=this.renderer.heatView,this.renderer.dispose()),this.bindCanvas(r.canvas),r}onGpuLost(e,t){window.clearTimeout(this.restoreTimer),this.restoreTimer=window.setTimeout(()=>{this.renderer!==e||!e.lost||(this.rebuilds<so?(this.rebuilds++,this.rendererNote="",this.switchRenderer(t,!1)):(this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)))},to)}switchRenderer(e,t=!0){this.rendererPref=e,t&&Ut(Bt,e),this.renderer=this.makeRenderer(e),this.onResize(),this.syncMenu()}setQuality(e){this.quality.setMode(e,performance.now()),Ut(Pt,String(e)),this.syncMenu()}setImmersive(e){this.immersive=e,document.body.classList.toggle("immersive",e),this.onResize()}buildUI(e){e.append(N(`<div class="hud-top">
        <button class="pill" id="exp-btn" aria-haspopup="dialog"><span id="exp-name"></span><span class="caret">▼</span></button>
        <div class="stats" id="stats" aria-live="off"><div id="st-a">tick 0</div><div id="st-b">-- fps</div></div>
        <button class="icon-btn" id="zoom-reset" aria-label="Reset zoom" hidden>${ee.zoomOut}</button>
        <button class="icon-btn" id="immersive-btn" aria-label="Immersive view">${ee.expand}</button>
        <button class="icon-btn" id="menu-btn" aria-label="Menu">${ee.menu}</button>
      </div>`),N(`<button class="icon-btn exit-immersive" id="exit-immersive" aria-label="Show controls">${ee.collapse}</button>`),N('<div class="replay-banner" id="replay-banner">Replaying…</div>'),N('<div class="toast" id="toast" role="status"></div>'),N('<div id="safe-probe" aria-hidden="true"></div>'));const t=N('<div class="dock" id="dock"></div>'),o=N('<div class="row mats" id="mats" role="toolbar" aria-label="Material"></div>');for(const r of Ji)o.append(N(`<button class="chip" data-mat="${r}" aria-pressed="false"><span class="sw" style="background:${eo[r]}"></span>${ct[r]}</button>`));const s=N('<div class="row tools" id="tools" role="toolbar" aria-label="Tools"></div>');for(const r of io)s.append(N(`<button class="tool" data-tool="${r.id}" aria-pressed="false">${ee[r.id]}<span>${r.label}</span></button>`));const a=N(`<div class="row transport">
      <button class="tbtn" id="reset-btn" aria-label="Reset experiment">${ee.reset}</button>
      <button class="tbtn" id="step-btn" aria-label="Single step">${ee.step}</button>
      <button class="tbtn primary" id="play-btn" aria-label="Pause"></button>
      <button class="tbtn" id="speed-btn" aria-label="Speed">1x</button>
      <button class="tbtn" id="brush-btn" aria-label="Brush size"><span class="brush-dot"></span></button>
    </div>`);t.append(o,s,a),e.append(t),e.append(N('<div class="scrim" id="scrim"></div>')),e.append(this.buildExperimentSheet(),this.buildMenuSheet()),C("#exp-btn").addEventListener("click",()=>this.openSheet("exp-sheet")),C("#menu-btn").addEventListener("click",()=>{this.refreshSlots(),this.syncMenu(),this.openSheet("menu-sheet")}),C("#scrim").addEventListener("click",()=>this.closeSheets()),C("#zoom-reset").addEventListener("click",()=>this.renderer.view.camera.reset()),C("#immersive-btn").addEventListener("click",()=>this.setImmersive(!0)),C("#exit-immersive").addEventListener("click",()=>this.setImmersive(!1)),o.addEventListener("click",r=>{const n=r.target.closest("[data-mat]");n&&(this.mat=Number(n.dataset.mat),this.tool="draw",this.syncControls())}),s.addEventListener("click",r=>{const n=r.target.closest("[data-tool]");n&&(this.tool=n.dataset.tool,this.syncControls())}),C("#play-btn").addEventListener("click",()=>{this.playing=!this.playing,this.syncControls()}),C("#step-btn").addEventListener("click",()=>{this.replay||(this.playing=!1,this.engine.tick(),this.dirty=!0,this.syncControls())}),C("#speed-btn").addEventListener("click",()=>{this.speedIdx=(this.speedIdx+1)%Be.length,this.syncControls()}),C("#brush-btn").addEventListener("click",()=>{this.brush=this.brush%4+1,this.syncControls()}),C("#reset-btn").addEventListener("click",()=>this.loadExperiment(this.engine.experimentId,this.engine.seed)),this.syncControls()}buildExperimentSheet(){const e=N('<div class="sheet" id="exp-sheet" role="dialog" aria-label="Experiments"><div class="grab"></div><h2>Experiments</h2><div class="cards" id="exp-cards"></div></div>'),t=C("#exp-cards",e);return Qe.forEach((o,s)=>{const a=N(`<button class="card" data-exp="${o.id}"><span class="t">${s+1}. ${o.name}</span><span class="d">${o.blurb}</span></button>`);a.addEventListener("click",()=>{this.loadExperiment(o.id,1),this.closeSheets()}),t.append(a)}),e}buildMenuSheet(){const e=N(`<div class="sheet" id="menu-sheet" role="dialog" aria-label="Menu"><div class="grab"></div>
      <h2>MORPH</h2>
      <h3>Saves</h3>
      <div class="btn-row"><button class="btn accent" id="save-btn">Save now</button><button class="btn" id="replay-btn">Replay &amp; verify</button></div>
      <div id="slots"></div>
      <h3>Gravity</h3>
      <div class="seg" id="grav">
        <button data-g="0,1">Down</button><button data-g="0,-1">Up</button><button data-g="-1,0">Left</button><button data-g="1,0">Right</button><button data-g="0,0">Off</button>
      </div>
      <h3>Mutation <span id="mut-val"></span></h3>
      <input class="range" id="mut" type="range" min="0" max="200" step="5" aria-label="Mutation rate per thousand" />
      <h3>Graphics</h3>
      <div class="seg" id="rend">
        <button data-r="engine">Engine</button><button data-r="living">v3</button><button data-r="enhanced">v2</button><button data-r="classic">Classic</button>
      </div>
      <div class="seg" id="qual">
        <button data-q="auto">Auto</button>${de.map((t,o)=>`<button data-q="${o}">${t.name}</button>`).join("")}
      </div>
      <p class="muted small" id="gfx-note"></p>
      <div class="row-between"><span>Heat overlay</span><button class="switch" id="heat-view" role="switch" aria-checked="false" aria-label="Heat overlay"></button></div>
      <h3>Run</h3>
      <div class="btn-row"><button class="btn" id="reseed-btn">New random seed</button></div>
      <p class="muted" id="about"></p>
    </div>`);return C("#save-btn",e).addEventListener("click",()=>void this.saveSlot()),C("#replay-btn",e).addEventListener("click",()=>{this.closeSheets(),this.startReplay()}),C("#grav",e).addEventListener("click",t=>{const o=t.target.closest("[data-g]");if(!o)return;const[s,a]=(o.dataset.g??"0,1").split(",").map(Number);this.engine.queue({k:"param",key:"gx",value:s}),this.engine.queue({k:"param",key:"gy",value:a}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),C("#mut",e).addEventListener("change",t=>{this.engine.queue({k:"param",key:"mutation",value:Number(t.target.value)}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),C("#rend",e).addEventListener("click",t=>{const o=t.target.closest("[data-r]");o&&this.switchRenderer(o.dataset.r)}),C("#qual",e).addEventListener("click",t=>{const o=t.target.closest("[data-q]");o&&this.setQuality(o.dataset.q==="auto"?"auto":Number(o.dataset.q))}),C("#heat-view",e).addEventListener("click",()=>{this.renderer.heatView=!this.renderer.heatView,this.syncMenu()}),C("#reseed-btn",e).addEventListener("click",()=>{this.loadExperiment(this.engine.experimentId,Date.now()%1e6+2),this.closeSheets()}),e}openSheet(e){this.closeSheets(),C("#scrim").classList.add("open"),C("#"+e).classList.add("open")}closeSheets(){C("#scrim").classList.remove("open"),document.querySelectorAll(".sheet.open").forEach(e=>e.classList.remove("open"))}syncControls(){document.querySelectorAll("[data-tool]").forEach(a=>a.setAttribute("aria-pressed",String(a.dataset.tool===this.tool))),document.querySelectorAll("[data-mat]").forEach(a=>a.setAttribute("aria-pressed",String(this.tool==="draw"&&Number(a.dataset.mat)===this.mat)));const e=C("#play-btn");e.innerHTML=this.playing?`${ee.pause}<span>Pause</span>`:`${ee.play}<span>Play</span>`,e.setAttribute("aria-label",this.playing?"Pause":"Play"),e.classList.toggle("paused",!this.playing),C("#speed-btn").textContent=`${Be[this.speedIdx]}x`;const t=C(".brush-dot"),o=4+this.brush*4;t.style.width=t.style.height=`${o}px`,C("#brush-btn").setAttribute("aria-label",`Brush size ${this.brush}`);const s=te(this.engine.experimentId);C("#exp-name").textContent=s.name,document.querySelectorAll("[data-exp]").forEach(a=>a.setAttribute("aria-current",String(a.dataset.exp===s.id)))}syncMenu(){const e=this.engine.world.params;document.querySelectorAll("#grav [data-g]").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.g===`${e.gx},${e.gy}`))),C("#mut").value=String(e.mutation),C("#mut-val").textContent=`(${(e.mutation/10).toFixed(1)}%)`,C("#heat-view").setAttribute("aria-checked",String(this.renderer.heatView));const t=this.renderer.kind,o=t!=="classic",s=t==="engine"?"engine":t==="living"?"living":t==="gl"?"enhanced":"classic";document.querySelectorAll("#rend [data-r]").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.r===s))),document.querySelectorAll("#qual [data-q]").forEach(r=>{r.setAttribute("aria-pressed",String(r.dataset.q===String(this.quality.mode))),r.disabled=!o}),C("#gfx-note").textContent=this.rendererNote||(o?`${t==="engine"?"MORPH Engine (3D)":t==="living"?"Living matter (v3)":"WebGL 2 (v2)"} · ${(t==="engine"?st:t==="living"?Je:de)[this.quality.level].name}${this.quality.mode==="auto"?" (auto)":""}`:"Canvas 2D (v1 look)");const a="serviceWorker"in navigator?navigator.serviceWorker.controller?"Available offline.":"Offline cache not active yet.":"Offline mode not supported here.";C("#about").textContent=`v5.0.0-rc.1 · seed ${this.engine.seed} · ${a}`}toast(e,t="",o=2600){const s=C("#toast");s.textContent=e,s.className=`toast show ${t}`,clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>s.classList.remove("show"),o)}loadExperiment(e,t){this.replay=null,C("#replay-banner").classList.remove("on"),this.engine.reset(e,t),this.renderer.snap?.(),this.acc=0,this.dirty=!0,this.syncControls(),this.toast(te(e).hint,"",3600)}currentSaveBytes(){const e=this.engine;return Rs(As(te(e.experimentId).name,e.experimentId,e.seed,e.world,e.base,e.log))}async autosave(){if(!(!this.dirty||this.replay)){this.dirty=!1;try{const e=await this.currentSaveBytes();await Ft({id:"autosave",name:"Autosave",createdAt:new Date().toISOString(),experimentId:this.engine.experimentId,tick:this.engine.world.tick,bytes:e})}catch(e){this.dirty=!0,console.warn("autosave failed",e)}}}async saveSlot(){try{const e=await this.currentSaveBytes(),t=`slot-${Date.now()}`,o=te(this.engine.experimentId);await Ft({id:t,name:o.name,createdAt:new Date().toISOString(),experimentId:o.id,tick:this.engine.world.tick,bytes:e}),Qi(),this.toast(`Saved ${o.name} at tick ${this.engine.world.tick}`,"ok"),await this.refreshSlots()}catch(e){this.toast(`Save failed: ${e.message}`,"err",4e3)}}async loadSlot(e,t=!1){try{const o=await Xi(e);if(!o)throw new Error("Save not found");const s=await Ms(o.bytes);return te(s.experimentId),this.engine=Ue.fromWorlds(s.experimentId,s.seed,s.current,s.base,s.log),this.renderer.snap?.(),this.replay=null,this.acc=0,this.syncControls(),t||(this.toast(`Loaded ${s.name} · tick ${s.current.tick}`,"ok"),this.closeSheets()),!0}catch(o){return t||this.toast(`Could not load: ${o.message}`,"err",4e3),!1}}async refreshSlots(){const e=C("#slots");let t=[];try{t=await Ki()}catch{e.innerHTML='<p class="muted">Storage is unavailable in this browser mode.</p>';return}e.innerHTML=t.length?"":'<p class="muted">No saves yet.</p>';for(const o of t){const s=new Date(o.createdAt).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),a=N(`<div class="slot" data-slot="${o.id}"><div class="meta"><div class="n"></div><div class="s"></div></div>
        <button class="btn" data-act="load">Load</button>${o.id==="autosave"?"":'<button class="btn del" data-act="del" aria-label="Delete save">✕</button>'}</div>`);C(".n",a).textContent=o.name,C(".s",a).textContent=`${s} · tick ${o.tick} · ${(o.size/1024).toFixed(0)} KB`,a.addEventListener("click",async r=>{const n=r.target.closest("[data-act]");n&&(n.dataset.act==="load"?await this.loadSlot(o.id):(await ji(o.id),await this.refreshSlots()))}),e.append(a)}}startReplay(){this.engine.flush();const e=this.engine;if(e.world.tick===e.base.tick){this.toast("Nothing to replay yet.");return}const t=Ne(e.base);for(Gt(t,e.base),this.replay={world:t,log:e.log.slice(),li:0,target:e.world.tick,expectHash:e.hash()};this.replay.li<this.replay.log.length&&this.replay.log[this.replay.li].t<t.tick;)this.replay.li++;C("#replay-banner").classList.add("on")}advanceReplay(e){const t=this.replay;if(t){for(let o=0;o<e&&t.world.tick<t.target;o++){for(;t.li<t.log.length&&t.log[t.li].t===t.world.tick;)Ae(t.world,t.log[t.li++]);ot(t.world)}if(C("#replay-banner").textContent=`Replaying ${t.world.tick} / ${t.target}`,t.world.tick>=t.target){for(;t.li<t.log.length&&t.log[t.li].t===t.world.tick;)Ae(t.world,t.log[t.li++]);const o=Re(t.world),s=o===t.expectHash;this.replay=null,C("#replay-banner").classList.remove("on"),window.__morphLastReplay={ok:s,got:o,expected:t.expectHash,tick:t.target},this.toast(s?`Replay matched exactly (hash ${o})`:`Replay mismatch: ${o} ≠ ${t.expectHash}`,s?"ok":"err",4200)}}}bindCanvas(e){const t=r=>{const n=e.getBoundingClientRect();return{x:r.clientX-n.left,y:r.clientY-n.top}},o=()=>{const r=[...this.touches.values()],n=r[0],c=r[1];return{cx:(n.x+c.x)/2,cy:(n.y+c.y)/2,d:Math.max(8,Math.hypot(n.x-c.x,n.y-c.y))}},s=r=>{const n=this.pendingStroke;!n||n.id!==r||(clearTimeout(n.timer),this.pendingStroke=null,!(this.replay||this.gestureLock)&&(this.strokeCount++,this.pointers.set(r,n.c),this.brushAt(n.c.x,n.c.y,0,0)))};e.addEventListener("pointerdown",r=>{if(r.preventDefault(),e.setPointerCapture(r.pointerId),this.touches.set(r.pointerId,t(r)),this.touches.size>=2){this.pendingStroke&&clearTimeout(this.pendingStroke.timer),this.pendingStroke=null,this.pointers.clear(),this.gestureLock=!0,this.renderer.setTouch(0,0,!1),this.gesture=o();return}if(this.replay||this.gestureLock)return;const n=t(r),c=this.renderer.view.toCell(n.x,n.y);if(!c)return;const u=this.renderer.view.toGrid(n.x,n.y);if(this.renderer.setTouch(u.x,u.y,!0),r.pointerType!=="touch"){this.strokeCount++,this.pointers.set(r.pointerId,c),this.brushAt(c.x,c.y,0,0);return}const l=r.pointerId;this.pendingStroke={id:l,c,timer:window.setTimeout(()=>s(l),Zi)}}),e.addEventListener("pointermove",r=>{if(this.touches.has(r.pointerId)&&this.touches.set(r.pointerId,t(r)),this.gesture&&this.touches.size>=2){r.preventDefault();const v=o(),x=this.renderer.view.camera,y=this.renderer.view.toGrid(this.gesture.cx,this.gesture.cy);x.zoomAt(v.d/this.gesture.d,y.x,y.y,!0);const A=this.renderer.view.rect.scale;x.pan((v.cx-this.gesture.cx)/A,(v.cy-this.gesture.cy)/A,!0),this.gesture=v;return}if(this.pendingStroke?.id===r.pointerId){const v=t(r),x=this.renderer.view.toCell(v.x,v.y),y=this.pendingStroke.c;x&&(x.x!==y.x||x.y!==y.y)&&s(r.pointerId)}const n=this.pointers.get(r.pointerId);if(!n||this.replay)return;r.preventDefault();const c=t(r),u=this.renderer.view.toGrid(c.x,c.y);this.renderer.setTouch(u.x,u.y,!0);const l=this.renderer.view.toCell(c.x,c.y);if(!l)return;const f=l.x-n.x,d=l.y-n.y,g=Math.max(Math.abs(f),Math.abs(d));if(g===0)return;const p=Math.max(1,Math.floor(this.brush/2)),b=Math.ceil(g/p);for(let v=1;v<=b;v++)this.brushAt(Math.round(n.x+f*v/b),Math.round(n.y+d*v/b),f,d);this.pointers.set(r.pointerId,l)});const a=r=>{r.type==="pointerup"?s(r.pointerId):this.pendingStroke?.id===r.pointerId&&(clearTimeout(this.pendingStroke.timer),this.pendingStroke=null),this.pointers.delete(r.pointerId),this.touches.delete(r.pointerId),this.touches.size<2&&(this.gesture=null),this.touches.size===0&&(this.gestureLock=!1),this.pointers.size===0&&this.renderer.setTouch(0,0,!1)};e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("wheel",r=>{r.preventDefault();const n=e.getBoundingClientRect(),c=this.renderer.view.toGrid(r.clientX-n.left,r.clientY-n.top);this.renderer.view.camera.zoomAt(Math.exp(-r.deltaY*.0015),c.x,c.y)},{passive:!1}),document.addEventListener("gesturestart",r=>r.preventDefault())}brushAt(e,t,o,s){if(this.tool==="push"&&o===0&&s===0)return;const a=this.mat===m.CRYSTAL?this.strokeCount&3:this.mat===m.REPLICATOR?2:0;this.engine.queue({k:"brush",tool:this.tool,mat:this.tool==="draw"?this.mat:void 0,gene:a,x:e,y:t,r:this.brush-1,dx:Math.sign(o),dy:Math.sign(s)}),this.dirty=!0}onResize(){const e=window.visualViewport,t=Math.round(e?.width??window.innerWidth),o=Math.round(e?.height??window.innerHeight),s=C(".hud-top").getBoundingClientRect().bottom-4,a=C("#dock").getBoundingClientRect(),r=Math.min(window.devicePixelRatio||1,3);if(this.immersive)this.renderer.resize(t,o,r,0,0);else if(a.top<o/2){const n=C("#safe-probe").getBoundingClientRect();this.renderer.resize(t,o,r,Math.max(0,s),n.height+4,Math.max(0,t-a.left+2),n.width)}else this.renderer.resize(t,o,r,Math.max(0,s),Math.max(0,o-a.top+2))}start(){const e=t=>t.addEventListener("scroll",()=>{(t.scrollTop||t.scrollLeft)&&t.scrollTo(0,0)},{passive:!0});e(document.documentElement),e(document.body),e(this.root),window.addEventListener("scroll",()=>{(window.scrollX||window.scrollY)&&window.scrollTo(0,0)},{passive:!0}),requestAnimationFrame(this.frame)}debug(){const e=this.engine.world,t=this.frameTimes.slice().sort((o,s)=>o-s);return{experiment:this.engine.experimentId,tick:e.tick,hash:this.engine.hash(),playing:this.playing,tool:this.tool,mat:this.mat,logLength:this.engine.log.length,counts:Object.fromEntries([1,2,3,4,5,6].map(o=>[ct[o],Es(e,o)])),fps:this.fps,stepMs:this.stepMs,drawMs:this.drawMs,frameP50:t[Math.floor(t.length*.5)]??0,frameP95:t[Math.floor(t.length*.95)]??0,rect:this.renderer.view.rect,zoom:this.renderer.view.camera.zoom,render:this.renderer.stats(),replaying:!!this.replay,swControlled:!!navigator.serviceWorker?.controller}}}async function ao(){const i=new oo(document.getElementById("app"));window.__morph=i,await i.loadSlot("autosave",!0)?i.toast(`Resumed ${te(i.engine.experimentId).name} at tick ${i.engine.world.tick}`):i.toast(te(i.engine.experimentId).hint,"",3600),i.start();try{sessionStorage.removeItem("morph.v5.bridge")}catch{}"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(t=>console.warn("SW registration failed",t))}ao();window.__morphReplayLog=qt;window.__morphHash=Re;function It(i){return i==="engine"||i==="v4"||i==="v5"?"engine":i==="living"||i==="v3"?"living":i==="enhanced"||i==="gl"||i==="v2"?"enhanced":i==="classic"?"classic":null}
