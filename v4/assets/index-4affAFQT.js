var je=Object.defineProperty;var Ke=(s,t,e)=>t in s?je(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var h=(s,t,e)=>Ke(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&o(n)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const m={EMPTY:0,WALL:1,FEED:2,CRYSTAL:3,MESH:4,REPLICATOR:5,HEATER:6},te={0:"Empty",1:"Wall",2:"Feed",3:"Crystal",4:"Mesh",5:"Replicator",6:"Heater"},it={CRYSTAL_MELT:.72,CRYSTAL_GROW_MAX:.55,MESH_BURN:.8,MESH_REPAIR_MAX:.6,REPL_KILL_BASE:.45,REPL_KILL_STEP:.12},gt=s=>s&7,yt=s=>s>>3&3,ut=s=>s>>5&7,Qe=s=>50+ut(s)*25,Ze=s=>500+ut(s)*60,Je=s=>it.REPL_KILL_BASE+yt(s)*it.REPL_KILL_STEP,q=[1,1,0,-1,-1,-1,0,1],Y=[0,1,1,1,0,-1,-1,-1],Fe=[[0,2,4,6],[1,3,5,7],[0,1,3,4,5,7],[0,1,2,3,4,5,6,7]];function ts(s){const t=new Uint32Array(4);let e=s>>>0;for(let o=0;o<4;o++){e=e+2654435769>>>0;let i=e;i=Math.imul(i^i>>>16,2246822507)>>>0,i=Math.imul(i^i>>>13,3266489909)>>>0,t[o]=(i^i>>>16)>>>0}return(t[0]|t[1]|t[2]|t[3])===0&&(t[0]=1),t}function jt(s){const t=Math.imul(ee(Math.imul(s[1],5),7),9)>>>0,e=s[1]<<9;return s[2]^=s[0],s[3]^=s[1],s[1]^=s[2],s[0]^=s[3],s[2]^=e,s[3]=ee(s[3],11),t}function ee(s,t){return(s<<t|s>>>32-t)>>>0}function z(s,t){return(jt(s)>>>16)*t>>>16}function ot(s,t){return jt(s)>>>16<t}function xt(s,t){if(t.k==="param"){es(s,t.key,t.value);return}const e=Math.max(0,Math.min(8,t.r|0)),o=e*e+e,i=t.x|0,r=t.y|0;for(let n=-e;n<=e;n++)for(let a=-e;a<=e;a++){if(a*a+n*n>o)continue;const c=i+a,u=r+n;c<0||u<0||c>=s.w||u>=s.h||ss(s,t,u*s.w+c)}}function es(s,t,e){const o=s.params;t==="gx"||t==="gy"?o[t]=e>0?1:e<0?-1:0:t==="mutation"?o.mutation=Math.max(0,Math.min(1e3,Math.round(e))):t==="ambient"&&(o.ambient=Math.max(0,Math.min(1,Math.fround(e))))}function se(s,t){s.type[t]=m.EMPTY,s.energy[t]=0,s.gene[t]=0,s.age[t]=0}function H(s,t,e,o=0){s.type[t]=e,s.gene[t]=o&255,s.age[t]=0,s.energy[t]=e===m.MESH?60:e===m.REPLICATOR?40:0,s.blue[t]=e===m.MESH?m.MESH:0}function ss(s,t,e){switch(t.tool){case"draw":{const o=t.mat??m.FEED,i=s.type[e];o===m.FEED?i===m.EMPTY&&ot(s.rng,32768)&&H(s,e,o):(i===m.EMPTY||i===m.FEED||o===m.WALL||o===m.HEATER)&&H(s,e,o,t.gene??0);break}case"erase":se(s,e),s.blue[e]=0;break;case"cut":s.type[e]!==m.WALL&&s.type[e]!==m.HEATER&&se(s,e);break;case"heat":s.temp[e]=Math.min(1,s.temp[e]+.35);break;case"cool":s.temp[e]=Math.max(0,s.temp[e]-.35);break;case"push":{const o=Math.sign(t.dx??0),i=Math.sign(t.dy??0);s.fx[e]=o*6,s.fy[e]=i*6;break}}}const is=.2,os=.0015,rs=40,ns=220,ie=30;function Kt(s){as(s),ls(s),cs(s),s.tick++}function as(s){const{w:t,h:e,temp:o,tempB:i,type:r}=s,n=s.params.ambient;for(let a=0;a<e;a++){const c=a*t;for(let u=0;u<t;u++){const l=c+u;if(r[l]===m.HEATER){i[l]=1;continue}const f=o[l],d=u>0?o[l-1]:f,p=u<t-1?o[l+1]:f,b=a>0?o[l-t]:f,y=a<e-1?o[l+t]:f;let v=f+is*((d+p+b+y)*.25-f);v+=os*(n-v),i[l]=v<0?0:v>1?1:v}}s.temp.set(i)}function cs(s){const{fx:t,fy:e,n:o}=s;for(let i=0;i<o;i++){const r=t[i];r!==0&&(t[i]=r>0?r-1:r+1);const n=e[i];n!==0&&(e[i]=n>0?n-1:n+1)}}function ls(s){const t=s.w,e=s.h,o=s.type,i=s.stamp,r=s.tick+1>>>0,n=s.params.gy,a=(s.tick&1)===0,c=n>0||n===0&&(s.tick&2)===0;for(let u=0;u<e;u++){const l=c?e-1-u:u;for(let f=0;f<t;f++){const d=a?f:t-1-f,p=l*t+d;if(i[p]===r)continue;switch(o[p]){case m.FEED:Qt(s,d,l,p,r);break;case m.CRYSTAL:hs(s,d,l,p,r);break;case m.MESH:us(s,d,l,p,r);break;case m.REPLICATOR:fs(s,d,l,p,r);break}}}}function vt(s,t,e,o){s.type[e]=s.type[t],s.energy[e]=s.energy[t],s.gene[e]=s.gene[t],s.age[e]=s.age[t],s.type[t]=m.EMPTY,s.energy[t]=0,s.gene[t]=0,s.age[t]=0,s.stamp[e]=o}function bt(s,t,e){return t>=0&&e>=0&&t<s.w&&e<s.h&&s.type[e*s.w+t]===m.EMPTY}function Qt(s,t,e,o,i){let r=s.fx[o],n=s.fy[o];if(r=r>0?1:r<0?-1:0,n=n>0?1:n<0?-1:0,r===0&&n===0&&(r=s.params.gx,n=s.params.gy),r===0&&n===0){if(!ot(s.rng,16384))return!1;const f=z(s.rng,4)*2;return r=q[f],n=Y[f],bt(s,t+r,e+n)?(vt(s,o,(e+n)*s.w+t+r,i),!0):!1}if(bt(s,t+r,e+n))return vt(s,o,(e+n)*s.w+t+r,i),!0;let a,c,u,l;if(r===0||n===0?(a=r===0?-1:r,c=n===0?-1:n,u=r===0?1:r,l=n===0?1:n):(a=r,c=0,u=0,l=n),jt(s.rng)&1){const f=a,d=c;a=u,c=l,u=f,l=d}return bt(s,t+a,e+c)?(vt(s,o,(e+c)*s.w+t+a,i),!0):bt(s,t+u,e+l)?(vt(s,o,(e+l)*s.w+t+u,i),!0):!1}function hs(s,t,e,o,i){const r=s.temp[o];if(r>it.CRYSTAL_MELT){s.type[o]=m.FEED,s.energy[o]=0,s.stamp[o]=i;return}if(r>it.CRYSTAL_GROW_MAX)return;const n=Math.floor((it.CRYSTAL_GROW_MAX-r)*4e4);if(!ot(s.rng,n))return;const a=Fe[s.gene[o]&3],c=a[z(s.rng,a.length)],u=t+q[c],l=e+Y[c];if(u<0||l<0||u>=s.w||l>=s.h)return;const f=l*s.w+u;s.type[f]===m.FEED&&(s.type[f]=m.CRYSTAL,s.gene[f]=s.gene[o],s.energy[f]=0,s.age[f]=0,s.stamp[f]=i)}function us(s,t,e,o,i){const r=s.w;if(s.temp[o]>it.MESH_BURN){s.type[o]=m.FEED,s.energy[o]=0,s.stamp[o]=i;return}let n=0;for(let d=0;d<8;d+=2){const p=t+q[d],b=e+Y[d];if(p<0||b<0||p>=r||b>=s.h)continue;const y=s.type[b*r+p];(y===m.MESH||y===m.WALL)&&n++}if(n===0){s.blue[o]=0,Qt(s,t,e,o,i);return}const a=z(s.rng,4)*2,c=t+q[a],u=e+Y[a];if(c<0||u<0||c>=r||u>=s.h)return;const l=u*r+c,f=s.type[l];if(f===m.FEED&&s.energy[o]<ns)s.type[l]=m.EMPTY,s.energy[o]=Math.min(255,s.energy[o]+rs),s.stamp[l]=i;else if(f===m.MESH){const d=s.energy[o]+s.energy[l],p=d>>1;s.energy[o]=p,s.energy[l]=d-p}else f===m.EMPTY&&s.blue[l]===m.MESH&&s.energy[o]>=ie&&s.temp[l]<it.MESH_REPAIR_MAX&&(s.type[l]=m.MESH,s.energy[o]-=ie,s.energy[l]=0,s.gene[l]=0,s.age[l]=0,s.stamp[l]=i)}function fs(s,t,e,o,i){const r=s.w,n=s.gene[o],a=s.age[o]+1;if(s.age[o]=a>65535?65535:a,s.temp[o]>Je(n)||a>Ze(n)){s.type[o]=m.FEED,s.energy[o]=0,s.gene[o]=0,s.age[o]=0,s.stamp[o]=i;return}if((a&1)===0){const f=3-yt(n),d=s.energy[o]+f;s.energy[o]=d>255?255:d}if(s.energy[o]>=Qe(n)){const f=gt(n),d=ot(s.rng,32768)?f:z(s.rng,8);for(let p=0;p<8;p++){const b=d+p&7,y=t+q[b],v=e+Y[b];if(y<0||v<0||y>=r||v>=s.h)continue;const x=v*r+y;if(s.type[x]!==m.FEED)continue;let g=n;s.params.mutation>0&&z(s.rng,1e3)<s.params.mutation&&(g=n^1<<z(s.rng,8));const _=s.energy[o]>>1;s.type[x]=m.REPLICATOR,s.gene[x]=g,s.energy[x]=_,s.age[x]=0,s.energy[o]-=_,s.stamp[x]=i,s.stamp[o]=i;return}}if(s.fx[o]!==0||s.fy[o]!==0){Qt(s,t,e,o,i);return}if(!ot(s.rng,16384))return;const c=ot(s.rng,32768)?gt(n):z(s.rng,8),u=t+q[c],l=e+Y[c];bt(s,u,l)&&vt(s,o,l*r+u,i)}const ds=128,ke=176;function De(){return{gx:0,gy:1,mutation:10,ambient:.2}}function Ce(s,t=ds,e=ke,o=De()){const i=t*e,r={w:t,h:e,n:i,tick:0,type:new Uint8Array(i),energy:new Uint8Array(i),gene:new Uint8Array(i),age:new Uint16Array(i),blue:new Uint8Array(i),temp:new Float32Array(i),fx:new Int8Array(i),fy:new Int8Array(i),rng:ts(s),params:{...o},tempB:new Float32Array(i),stamp:new Uint32Array(i)};return r.temp.fill(o.ambient),r}function kt(s){return{w:s.w,h:s.h,n:s.n,tick:s.tick,type:s.type.slice(),energy:s.energy.slice(),gene:s.gene.slice(),age:s.age.slice(),blue:s.blue.slice(),temp:s.temp.slice(),fx:s.fx.slice(),fy:s.fy.slice(),rng:s.rng.slice(),params:{...s.params},tempB:new Float32Array(s.n),stamp:new Uint32Array(s.n)}}function Pe(s,t){s.tick=t.tick,s.type.set(t.type),s.energy.set(t.energy),s.gene.set(t.gene),s.age.set(t.age),s.blue.set(t.blue),s.temp.set(t.temp),s.fx.set(t.fx),s.fy.set(t.fy),s.rng.set(t.rng),s.params={...t.params},s.stamp.fill(0)}function ms(s,t){let e=0;const o=s.type;for(let i=0;i<s.n;i++)o[i]===t&&e++;return e}const ct=s=>Math.round(ke*s),wt={bridgeDeckY:ct(.6),fireLatticeTop:ct(.2),fireLatticeBottom:ct(.76),fireFloorY:ct(.9)};function ps(s){for(let t=0;t<s.w;t++)H(s,t,m.WALL),H(s,(s.h-1)*s.w+t,m.WALL);for(let t=0;t<s.h;t++)H(s,t*s.w,m.WALL),H(s,t*s.w+s.w-1,m.WALL)}function O(s,t,e,o,i,r,n=0){for(let a=e;a<=i;a++)for(let c=t;c<=o;c++)c>=0&&a>=0&&c<s.w&&a<s.h&&H(s,a*s.w+c,r,n)}function J(s,t,e,o,i,r,n){for(let a=e;a<=i;a++)for(let c=t;c<=o;c++){const u=a*s.w+c;s.type[u]===m.EMPTY&&ot(s.rng,n)&&H(s,u,r)}}function rt(s,t){const e=Ce(s,void 0,void 0,{...De(),...t});return ps(e),e}const qt=[{id:"crystal-garden",name:"Crystal Garden",blurb:"Seeds capture drifting feed and grow lattices.",hint:"Draw crystal seeds or heat a branch to melt it.",build(s){const t=rt(s,{gx:0,gy:0,ambient:.15});J(t,1,1,t.w-2,t.h-2,m.FEED,Math.floor(65536*.28));for(let e=0;e<6;e++){const o=12+z(t.rng,t.w-24),i=20+z(t.rng,t.h-40);H(t,i*t.w+o,m.CRYSTAL,e&3)}return t}},{id:"healing-bridge",name:"Self-Healing Bridge",blurb:"Bonded mesh stores feed and rebuilds missing cells.",hint:"Use Cut on the bridge and watch it regrow.",build(s){const t=rt(s,{gx:0,gy:1,ambient:.2}),e=wt.bridgeDeckY;O(t,1,e,14,t.h-2,m.WALL),O(t,t.w-15,e,t.w-2,t.h-2,m.WALL),O(t,15,e-4,t.w-16,e+1,m.MESH);for(let o=20;o<t.w-20;o+=12)O(t,o,e-14,o+1,e-5,m.MESH);return O(t,15,e-16,t.w-16,e-15,m.MESH),J(t,16,12,t.w-17,e-40,m.FEED,Math.floor(65536*.4)),t}},{id:"fire-lattice",name:"Fire Lattice",blurb:"Heat burns mesh to debris; it rebuilds once it cools.",hint:"Heat the lattice, or erase the heater to let it heal.",build(s){const t=rt(s,{gx:0,gy:1,ambient:.2}),e=wt.fireLatticeTop,o=wt.fireLatticeBottom,i=wt.fireFloorY;for(let r=e;r<=o;r+=10)O(t,10,r,t.w-11,r+1,m.MESH);for(let r=10;r<=t.w-11;r+=12)O(t,r,e,r+1,o+1,m.MESH);return O(t,1,i,t.w-2,t.h-2,m.WALL),J(t,2,o+8,t.w-3,i-1,m.FEED,Math.floor(65536*.6)),J(t,2,3,t.w-3,e-6,m.FEED,Math.floor(65536*.3)),O(t,58,i-4,69,i-1,m.HEATER),t}},{id:"replicator-soup",name:"Replicator Soup",blurb:"Replicators copy their genome into feed, with mutation.",hint:"Colours are lineages. Raise mutation in the menu.",build(s){const t=rt(s,{gx:0,gy:0,ambient:.2,mutation:25});J(t,1,1,t.w-2,t.h-2,m.FEED,Math.floor(65536*.33));for(let e=0;e<8;e++){const o=8+z(t.rng,t.w-16),i=8+z(t.rng,t.h-16);H(t,i*t.w+o,m.REPLICATOR,e*37&231)}return t}},{id:"avalanche",name:"Avalanche",blurb:"Loose matter under gravity, deflected by shelves.",hint:"Push matter around or change gravity in the menu.",build(s){const t=rt(s,{gx:0,gy:1,ambient:.2});J(t,20,3,t.w-21,ct(.3),m.FEED,Math.floor(65536*.7));for(let e=0;e<6;e++){const o=ct(.36)+e*16,i=e%2===0;for(let r=0;r<50;r++){const n=i?8+r:t.w-9-r;O(t,n,o+(r>>2),n,o+(r>>2),m.WALL)}}return O(t,40,t.h-12,87,t.h-10,m.MESH),t}},{id:"selection-pressure",name:"Selection Pressure",blurb:"A hot zone lets only heat-tolerant lineages survive.",hint:"Watch new colours take the warm side over time.",build(s){const t=rt(s,{gx:0,gy:0,ambient:.2,mutation:60});O(t,1,1,2,t.h-2,m.HEATER);for(const e of[18,34,50])for(let o=3;o<t.h-3;o+=5)H(t,o*t.w+e,m.HEATER);J(t,3,1,t.w-2,t.h-2,m.FEED,Math.floor(65536*.35));for(let e=0;e<10;e++){const o=70+z(t.rng,50),i=10+z(t.rng,t.h-20);H(t,i*t.w+o,m.REPLICATOR,2|(e&1)<<6)}for(let e=0;e<t.h;e++)for(let o=0;o<t.w;o++){const i=.2+.75*Math.max(0,1-o/64);t.temp[e*t.w+o]=Math.fround(i)}return t}}];function Z(s){const t=qt.find(e=>e.id===s);if(!t)throw new Error(`Unknown experiment: ${s}`);return t}function W(s,t){for(let e=0;e<t.length;e++)s^=t[e],s=Math.imul(s,16777619);return s>>>0}const $=s=>new Uint8Array(s.buffer,s.byteOffset,s.byteLength);function Et(s){let t=2166136261;t=W(t,$(s.type)),t=W(t,$(s.energy)),t=W(t,$(s.gene)),t=W(t,$(s.age)),t=W(t,$(s.blue)),t=W(t,$(s.temp)),t=W(t,$(s.fx)),t=W(t,$(s.fy)),t=W(t,$(s.rng));const e=s.params,o=new Float64Array([s.tick,s.w,s.h,e.gx,e.gy,e.mutation,e.ambient]);return t=W(t,$(o)),t.toString(16).padStart(8,"0")}class Dt{constructor(t,e){h(this,"world");h(this,"base");h(this,"log",[]);h(this,"experimentId");h(this,"seed");h(this,"pending",[]);this.experimentId=t,this.seed=e,this.world=Z(t).build(e),this.base=kt(this.world)}static fromWorlds(t,e,o,i,r){const n=Object.create(Dt.prototype);return n.experimentId=t,n.seed=e,n.world=o,n.base=i,n.log=r.slice(),n.pending=[],n}reset(t=this.experimentId,e=this.seed){this.experimentId=t,this.seed=e,this.world=Z(t).build(e),this.base=kt(this.world),this.log=[],this.pending=[]}queue(t){this.pending.push({...t,t:this.world.tick})}flush(){if(this.pending.length!==0){for(const t of this.pending)t.t=this.world.tick,xt(this.world,t),this.log.push(t);this.pending.length=0}}tick(){this.flush(),Kt(this.world)}hash(){return Et(this.world)}replay(t=this.world.tick){return Be(this.base,this.log,t)}}function Be(s,t,e){const o=kt(s);Pe(o,s);let i=0;for(;i<t.length&&t[i].t<o.tick;)i++;for(;o.tick<e;){for(;i<t.length&&t[i].t===o.tick;)xt(o,t[i++]);Kt(o)}for(;i<t.length&&t[i].t===o.tick;)xt(o,t[i++]);return o}const Ue="morph-save",Nt=1;function X(s){const t=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);let e="";const o=32768;for(let i=0;i<t.length;i+=o)e+=String.fromCharCode.apply(null,t.subarray(i,i+o));return btoa(e)}function vs(s){const t=atob(s),e=new Uint8Array(t.length);for(let o=0;o<t.length;o++)e[o]=t.charCodeAt(o);return e}function j(s,t,e){const o=vs(t);if(o.byteLength!==s.byteLength)throw new Error(`Save is corrupt: ${e} has wrong size`);new Uint8Array(s.buffer,s.byteOffset,s.byteLength).set(o)}function oe(s){return{w:s.w,h:s.h,tick:s.tick,params:{...s.params},rng:X(s.rng),type:X(s.type),energy:X(s.energy),gene:X(s.gene),age:X(s.age),blue:X(s.blue),temp:X(s.temp),fx:X(s.fx),fy:X(s.fy)}}function re(s){if(!(s.w>0&&s.h>0&&s.w*s.h<=1<<20))throw new Error("Save is corrupt: bad grid size");const t=Ce(0,s.w,s.h,s.params);return t.tick=s.tick,j(t.rng,s.rng,"rng"),j(t.type,s.type,"type"),j(t.energy,s.energy,"energy"),j(t.gene,s.gene,"gene"),j(t.age,s.age,"age"),j(t.blue,s.blue,"blue"),j(t.temp,s.temp,"temp"),j(t.fx,s.fx,"fx"),j(t.fy,s.fy,"fy"),t}function bs(s,t,e,o,i,r){return{format:Ue,version:1,name:s,createdAt:new Date().toISOString(),experimentId:t,seed:e,hash:Et(o),current:oe(o),base:oe(i),log:r.slice()}}const ne={};function gs(s){if(!s||typeof s!="object")throw new Error("Not a MORPH save");let t=s;if(t.format!==Ue)throw new Error("Not a MORPH save");for(;typeof t.version=="number"&&t.version<Nt&&ne[t.version];)t=ne[t.version](t);if(t.version!==Nt)throw new Error(`Unsupported save version ${String(t.version)} (this build reads version ${Nt})`);const e=t,o=re(e.current),i=re(e.base),r=Et(o);if(r!==e.hash)throw new Error("Save is corrupt: state hash mismatch");return{name:e.name,createdAt:e.createdAt,experimentId:e.experimentId,seed:e.seed,hash:r,current:o,base:i,log:e.log}}async function Ne(s,t){const e=new Response(new Blob([s]).stream().pipeThrough(t));return new Uint8Array(await e.arrayBuffer())}async function xs(s){const t=new TextEncoder().encode(JSON.stringify(s));return Ne(t,new CompressionStream("gzip"))}async function ys(s){let t;try{t=new TextDecoder().decode(await Ne(s,new DecompressionStream("gzip")))}catch{throw new Error("Save is corrupt: cannot decompress")}let e;try{e=JSON.parse(t)}catch{throw new Error("Save is corrupt: bad JSON")}return gs(e)}const ae=1,ce=8,_t=(s,t,e)=>s<t?t:s>e?e:s;class Es{constructor(t,e){h(this,"zoom",1);h(this,"cx");h(this,"cy");h(this,"tz",1);h(this,"tcx");h(this,"tcy");this.gw=t,this.gh=e,this.cx=this.tcx=t/2,this.cy=this.tcy=e/2}get isZoomed(){return this.tz>1.001||this.zoom>1.001}clampTarget(){this.tz=_t(this.tz,ae,ce);const t=this.gw/(2*this.tz),e=this.gh/(2*this.tz);this.tcx=_t(this.tcx,t,this.gw-t),this.tcy=_t(this.tcy,e,this.gh-e)}zoomAt(t,e,o,i=!1){const r=_t(this.tz*t,ae,ce),n=r/this.tz;this.tcx=e-(e-this.tcx)/n,this.tcy=o-(o-this.tcy)/n,this.tz=r,this.clampTarget(),i&&this.snap()}pan(t,e,o=!1){this.tcx-=t,this.tcy-=e,this.clampTarget(),o&&this.snap()}reset(t=!1){this.tz=1,this.tcx=this.gw/2,this.tcy=this.gh/2,t&&this.snap()}copyFrom(t){this.tz=t.tz,this.tcx=t.tcx,this.tcy=t.tcy,this.snap()}snap(){this.zoom=this.tz,this.cx=this.tcx,this.cy=this.tcy}update(t){const e=1-Math.exp(-t*.016),o=this.tz-this.zoom,i=this.tcx-this.cx,r=this.tcy-this.cy;return Math.abs(o)<1e-4&&Math.abs(i)<.001&&Math.abs(r)<.001?(this.snap(),!1):(this.zoom+=o*e,this.cx+=i*e,this.cy+=r*e,!0)}view(t){const e=t.scale*this.zoom;return{x:t.x+t.w/2-this.cx*e,y:t.y+t.h/2-this.cy*e,w:this.gw*e,h:this.gh*e,scale:e}}}function As(s,t,e,o,i=0,r=0,n=0,a=0){const c=Math.max(s/2,e-n-a),u=Math.max(t/2,o-i-r),l=Math.min(c/s,u/t),f=s*l,d=t*l;return{x:a+(c-f)/2,y:i+(u-d)/2,w:f,h:d,scale:l}}function ws(s,t,e,o,i){const r=Math.floor((o-s.x)/s.scale),n=Math.floor((i-s.y)/s.scale);return r<0||n<0||r>=t||n>=e?null:{x:r,y:n}}class Pt{constructor(t,e){h(this,"camera");h(this,"fit",{x:0,y:0,w:1,h:1,scale:1});h(this,"cssW",1);h(this,"cssH",1);h(this,"dpr",1);this.gw=t,this.gh=e,this.camera=new Es(t,e)}layout(t,e,o,i=0,r=0,n=0,a=0){this.cssW=t,this.cssH=e,this.dpr=o,this.fit=As(this.gw,this.gh,t,e,i,r,n,a)}get rect(){return this.camera.view(this.fit)}toCell(t,e){return ws(this.rect,this.gw,this.gh,t,e)}toGrid(t,e){const o=this.rect;return{x:(t-o.x)/o.scale,y:(e-o.y)/o.scale}}}const N=(s,t,e)=>(255<<24|e<<16|t<<8|s)>>>0,K=s=>s<0?0:s>255?255:s|0;function _s(s,t,e){const o=t*Math.min(e,1-e),i=r=>{const n=(r+s/30)%12;return e-o*Math.max(-1,Math.min(n-3,9-n,1))};return[i(0)*255,i(8)*255,i(4)*255]}const nt=[6,8,15];function Ie(s){const t=yt(s),e=[190,140,40,0][t]+gt(s)*6-ut(s)*4;return _s((e+360)%360,.85,.52+ut(s)*.02)}class Rt{constructor(t,e,o){h(this,"kind","classic");h(this,"canvas");h(this,"view");h(this,"ctx");h(this,"off");h(this,"offCtx");h(this,"img");h(this,"px");h(this,"replPal",new Uint32Array(256));h(this,"crystalPal");h(this,"thermal",new Uint32Array(256));h(this,"heatView",!1);h(this,"dpr",1);this.canvas=t,this.view=new Pt(e,o);const i=t.getContext("2d",{alpha:!1});if(!i)throw new Error("Canvas 2D unavailable");this.ctx=i,this.off=document.createElement("canvas"),this.off.width=e,this.off.height=o;const r=this.off.getContext("2d");if(!r)throw new Error("Canvas 2D unavailable");this.offCtx=r,this.img=r.createImageData(e,o),this.px=new Uint32Array(this.img.data.buffer);for(let n=0;n<256;n++){const[a,c,u]=Ie(n);this.replPal[n]=N(a,c,u)}this.crystalPal=new Uint32Array([N(120,220,255),N(140,255,210),N(190,170,255),N(235,245,255)]);for(let n=0;n<256;n++){const a=n/255,c=a<.35?0:a<.7?(a-.35)/.35*255:255,u=a<.7?0:a<.9?(a-.7)/.2*230:230+(a-.9)/.1*25,l=a<.35?(.35-a)/.35*200:a>.9?(a-.9)/.1*255:0;this.thermal[n]=N(K(c),K(u),K(l))}}resize(t,e,o,i=0,r=0,n=0,a=0){this.dpr=o,this.canvas.width=Math.max(1,Math.round(t*o)),this.canvas.height=Math.max(1,Math.round(e*o)),this.canvas.style.width=`${t}px`,this.canvas.style.height=`${e}px`,this.view.layout(t,e,o,i,r,n,a)}get rect(){return this.view.rect}setTouch(){}stats(){return{renderer:"classic"}}dispose(){}draw(t,e=0,o=0){const{px:i,replPal:r,crystalPal:n,thermal:a}=this,{type:c,temp:u,energy:l,gene:f,blue:d}=t,p=t.w,b=this.heatView,y=nt[0],v=nt[1],x=nt[2];for(let A=0;A<t.n;A++){const S=c[A],M=u[A];let w;switch(S){case m.EMPTY:{if(d[A]===m.MESH)w=N(34,24,60);else{let R=y,T=v,L=x;if(M>.3){const D=(M-.3)*1.4;R+=120*D,T+=30*D*D}else M<.12&&(L+=(.12-M)*260);w=N(K(R),K(T),K(L))}break}case m.WALL:{const R=64+(A%p*7+(A/p|0)*13&7)*2;w=N(R,R+6,R+22);break}case m.FEED:{const R=(A*2654435761>>>28)*3;w=N(150+R,118+R,78+(R>>1));break}case m.CRYSTAL:w=n[f[A]&3];break;case m.MESH:{const R=.55+l[A]/255*.45;w=N(K(150*R),K(96*R),K(255*R));break}case m.REPLICATOR:w=r[f[A]];break;case m.HEATER:w=N(255,96+(A*31&31),40);break;default:w=N(255,0,255)}if(b){const R=a[M*255|0],T=(R&255)*.6+(w&255)*.4|0,L=(R>>8&255)*.6+(w>>8&255)*.4|0,D=(R>>16&255)*.6+(w>>16&255)*.4|0;w=N(T,L,D)}i[A]=w}this.offCtx.putImageData(this.img,0,0);const g=this.ctx,_=this.dpr;g.fillStyle=`rgb(${nt[0]},${nt[1]},${nt[2]})`,g.fillRect(0,0,this.canvas.width,this.canvas.height),g.imageSmoothingEnabled=!1;const E=this.rect;g.drawImage(this.off,Math.round(E.x*_),Math.round(E.y*_),Math.round(E.w*_),Math.round(E.h*_))}}const ht=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:150,detail:0},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:350,detail:.6},{name:"High",pixelRatio:2,bloomLevels:2,particles:600,detail:1},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:900,detail:1}],It=2,Rs=90,Ms=1500,Ts=500,Ss=20,Ls=17.6,Fs=2e3,ks=100,Ds=8e3,Cs=3e4;class Ps{constructor(t=It){h(this,"level");h(this,"mode","auto");h(this,"changes",[]);h(this,"buf",[]);h(this,"lastChange",0);h(this,"failedAt",new Map);h(this,"bufMs",0);h(this,"settleUntil",0);this.level=t}setMode(t,e=0){this.mode=t,this.buf=[],this.bufMs=0,this.lastChange=e,t!=="auto"?this.level=t:this.level=Math.min(this.level,It)}sample(t,e){if(this.mode!=="auto")return!1;if(t>1e3)return this.buf=[],this.bufMs=0,!1;if(e<this.settleUntil)return!1;const o=Math.min(t,250);this.buf.push(o),this.bufMs+=o;const i=this.buf.length>=3&&Math.min(...this.buf.slice(-3))>=ks;if(this.buf.length<Rs&&!(this.bufMs>=Ms&&this.buf.length>=10)&&!i)return!1;const r=this.buf.slice().sort((c,u)=>c-u);this.buf=[],this.bufMs=0;const n=r[Math.floor(r.length*.9)],a=e-this.lastChange;if(n>Ss&&this.level>0&&a>Fs)return this.failedAt.set(this.level,e),this.change(this.level-1,e,n);if(n<Ls&&this.level<It&&a>Ds){const c=this.failedAt.get(this.level+1);if(c===void 0||e-c>Cs)return this.change(this.level+1,e,n)}return!1}change(t,e,o){return this.changes.push({at:Math.round(e),from:this.level,to:t,p90:Math.round(o*10)/10}),this.changes.length>20&&this.changes.shift(),this.level=t,this.lastChange=e,this.settleUntil=e+Ts,!0}get current(){return ht[this.level]}}const ft=7;class ze{constructor(t=1200){h(this,"data");h(this,"vx");h(this,"vy");h(this,"life");h(this,"maxLife");h(this,"drag");h(this,"grav");h(this,"col");h(this,"size");h(this,"x");h(this,"y");h(this,"count",0);h(this,"cap",600);this.max=t,this.data=new Float32Array(t*ft),this.vx=new Float32Array(t),this.vy=new Float32Array(t),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.drag=new Float32Array(t),this.grav=new Float32Array(t),this.col=new Float32Array(t*3),this.size=new Float32Array(t),this.x=new Float32Array(t),this.y=new Float32Array(t)}spawn(t,e,o,i,r,n,a,c,u,l=0,f=1.5){if(this.count>=this.cap||this.count>=this.max)return;const d=this.count++;this.x[d]=t,this.y[d]=e,this.vx[d]=o,this.vy[d]=i,this.life[d]=this.maxLife[d]=r,this.col[d*3]=n,this.col[d*3+1]=a,this.col[d*3+2]=c,this.size[d]=u,this.grav[d]=l,this.drag[d]=f}burst(t,e,o,i,r,n,a,c,u,l=0){for(let f=0;f<o;f++){const d=Math.random()*Math.PI*2,p=i*(.4+Math.random()*.6);this.spawn(t,e,Math.cos(d)*p,Math.sin(d)*p,r*(.6+Math.random()*.4),n,a,c,u,l)}}update(t,e,o){let i=0;const r=this.data;for(let n=0;n<this.count;n++){const a=this.life[n]-t;if(a<=0)continue;const c=Math.exp(-this.drag[n]*t);let u=this.vx[n]*c+e*this.grav[n]*t,l=this.vy[n]*c+o*this.grav[n]*t;const f=this.x[n]+u*t,d=this.y[n]+l*t;this.x[i]=f,this.y[i]=d,this.vx[i]=u,this.vy[i]=l,this.life[i]=a,this.maxLife[i]=this.maxLife[n],this.drag[i]=this.drag[n],this.grav[i]=this.grav[n],this.size[i]=this.size[n],this.col[i*3]=this.col[n*3],this.col[i*3+1]=this.col[n*3+1],this.col[i*3+2]=this.col[n*3+2];const p=i*ft,b=a/this.maxLife[i];r[p]=f,r[p+1]=d,r[p+2]=this.col[i*3],r[p+3]=this.col[i*3+1],r[p+4]=this.col[i*3+2],r[p+5]=b*b*(3-2*b),r[p+6]=this.size[i],i++,u=l=0}this.count=i}clear(){this.count=0}}function le(s,t,e,o){const i=s.createShader(t);if(!i)throw new Error("createShader failed");if(s.shaderSource(i,e),s.compileShader(i),!s.getShaderParameter(i,s.COMPILE_STATUS)&&!s.isContextLost()){const r=s.getShaderInfoLog(i);throw s.deleteShader(i),new Error(`${o} shader: ${r}`)}return i}function C(s,t,e,o,i=[]){const r=s.createProgram();if(!r)throw new Error("createProgram failed");const n=le(s,s.VERTEX_SHADER,t,o+".vs"),a=le(s,s.FRAGMENT_SHADER,e,o+".fs");if(s.attachShader(r,n),s.attachShader(r,a),i.forEach((l,f)=>s.bindAttribLocation(r,f,l)),s.linkProgram(r),!s.getProgramParameter(r,s.LINK_STATUS)&&!s.isContextLost())throw new Error(`${o} link: ${s.getProgramInfoLog(r)}`);s.deleteShader(n),s.deleteShader(a);const c={},u=s.getProgramParameter(r,s.ACTIVE_UNIFORMS);for(let l=0;l<u;l++){const f=s.getActiveUniform(r,l);f&&(c[f.name.replace(/\[0\]$/,"")]=s.getUniformLocation(r,f.name))}return{prog:r,u:c}}function et(s,t,e,o,i=null,r=s.RGBA8,n=s.RGBA){const a=s.createTexture();if(!a)throw new Error("createTexture failed");return s.bindTexture(s.TEXTURE_2D,a),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,o?s.LINEAR:s.NEAREST),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,o?s.LINEAR:s.NEAREST),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texImage2D(s.TEXTURE_2D,0,r,t,e,0,n,s.UNSIGNED_BYTE,i),a}function I(s,t,e,o,i=1){const r=s.createFramebuffer();if(!r)throw new Error("createFramebuffer failed");s.bindFramebuffer(s.FRAMEBUFFER,r);const n=[],a=[];for(let u=0;u<i;u++){const l=et(s,t,e,o);s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+u,s.TEXTURE_2D,l,0),n.push(l),a.push(s.COLOR_ATTACHMENT0+u)}s.drawBuffers(a);const c=s.checkFramebufferStatus(s.FRAMEBUFFER);if(c!==s.FRAMEBUFFER_COMPLETE&&!s.isContextLost())throw new Error("framebuffer incomplete: 0x"+c.toString(16));return s.bindFramebuffer(s.FRAMEBUFFER,null),{fb:r,tex:n,w:t,h:e}}function st(s,t){t&&(s.deleteFramebuffer(t.fb),t.tex.forEach(e=>s.deleteTexture(e)))}const mt=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Oe=`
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
`,Bs=`#version 300 es
precision highp float;
precision highp int;
${Oe}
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
}`,Us=`#version 300 es
precision highp float;
precision highp int;
${Oe}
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
}`,Ns=`#version 300 es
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
}`,Is=`#version 300 es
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
}`,zs=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel; // 1 / source size
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,Os=`#version 300 es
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
}`,Vs=`#version 300 es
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
}`,Hs=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function Gs(s,t,e){const o=t*Math.min(e,1-e),i=r=>{const n=(r+s/30)%12;return e-o*Math.max(-1,Math.min(n-3,9-n,1))};return[i(0),i(8),i(4)]}function qs(s){const t=[190,140,40,0][yt(s)]+gt(s)*6-ut(s)*4;return Gs((t+360)%360,.85,.55)}class Ys{constructor(t,e,o,i){h(this,"kind","gl");h(this,"canvas");h(this,"view");h(this,"heatView",!1);h(this,"onLost",null);h(this,"lost",!1);h(this,"gl");h(this,"quad");h(this,"pAnim");h(this,"pScene");h(this,"pPart");h(this,"pDown");h(this,"pBlur");h(this,"pComp");h(this,"stateCur");h(this,"statePrev");h(this,"blueTex");h(this,"black");h(this,"anim");h(this,"animIdx",0);h(this,"scene",null);h(this,"b1",[]);h(this,"b2",[]);h(this,"glow");h(this,"partVao");h(this,"partBuf");h(this,"pack");h(this,"lastType");h(this,"lastWorld",null);h(this,"lastTick",-1);h(this,"needReset",!0);h(this,"particles",new ze);h(this,"touch",{x:0,y:0,s:0,on:!1});h(this,"time",0);h(this,"gw");h(this,"gh");h(this,"fboScale",1);h(this,"levelApplied",-1);h(this,"packMs",0);this.quality=i,this.canvas=t,this.gw=e,this.gh=o,this.view=new Pt(e,o);const r=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!r)throw new Error("WebGL 2 unavailable");this.gl=r,t.addEventListener("webglcontextlost",f=>{f.preventDefault(),this.lost=!0,this.onLost?.()}),this.pAnim=C(r,mt,Bs,"anim",["aPos"]),this.pScene=C(r,mt,Us,"scene",["aPos"]),this.pPart=C(r,Ns,Is,"particles",["aPos","aCol","aSize"]),this.pDown=C(r,mt,zs,"down",["aPos"]),this.pBlur=C(r,mt,Os,"blur",["aPos"]),this.pComp=C(r,mt,Vs,"composite",["aPos"]);const n=r.createVertexArray(),a=r.createBuffer();if(!n||!a)throw new Error("buffer alloc failed");this.quad=n,r.bindVertexArray(n),r.bindBuffer(r.ARRAY_BUFFER,a),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,0,0);const c=r.createVertexArray(),u=r.createBuffer();if(!c||!u)throw new Error("buffer alloc failed");this.partVao=c,this.partBuf=u,r.bindVertexArray(c),r.bindBuffer(r.ARRAY_BUFFER,u),r.bufferData(r.ARRAY_BUFFER,this.particles.data.byteLength,r.DYNAMIC_DRAW);const l=ft*4;r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,l,0),r.enableVertexAttribArray(1),r.vertexAttribPointer(1,4,r.FLOAT,!1,l,8),r.enableVertexAttribArray(2),r.vertexAttribPointer(2,1,r.FLOAT,!1,l,24),r.bindVertexArray(null),r.pixelStorei(r.UNPACK_ALIGNMENT,1),this.pack=new Uint8Array(e*o*4),this.lastType=new Uint8Array(e*o),this.stateCur=et(r,e,o,!1,this.pack),this.statePrev=et(r,e,o,!1,this.pack),this.blueTex=et(r,e,o,!1,new Uint8Array(e*o),r.R8,r.RED),this.black=et(r,1,1,!0,new Uint8Array([0,0,0,255])),this.glow=this.black,this.anim=[I(r,e,o,!1,2),I(r,e,o,!1,2)]}resize(t,e,o,i=0,r=0,n=0,a=0){this.view.layout(t,e,o,i,r,n,a),this.canvas.style.width=`${t}px`,this.canvas.style.height=`${e}px`,this.levelApplied=-1}applyQuality(){const t=this.gl,e=this.quality.level;if(e===this.levelApplied)return;this.levelApplied=e;const o=ht[e],i=this.view,r=i.dpr,n=o.pixelRatio===0?r:Math.min(r,o.pixelRatio),a=Math.max(1,Math.round(i.cssW*n)),c=Math.max(1,Math.round(i.cssH*n));(this.canvas.width!==a||this.canvas.height!==c)&&(this.canvas.width=a,this.canvas.height=c),this.fboScale=n,st(t,this.scene),this.b1.forEach(f=>st(t,f)),this.b2.forEach(f=>st(t,f)),this.scene=I(t,a,c,!0,2);const u=Math.max(1,Math.round(a/4)),l=Math.max(1,Math.round(c/4));this.b1=[I(t,u,l,!0),I(t,u,l,!0)],this.b2=o.bloomLevels>1?[I(t,Math.max(1,u>>1),Math.max(1,l>>1),!0),I(t,Math.max(1,u>>1),Math.max(1,l>>1),!0)]:[],this.glow=this.black,this.particles.cap=o.particles}setTouch(t,e,o){this.touch.x=t,this.touch.y=e,this.touch.on=o}upload(t,e){const o=performance.now(),{type:i,energy:r,gene:n,temp:a,blue:c}=t,u=this.pack,l=this.lastType,f=this.particles,d=t.w,p=!e&&f.count<f.cap;for(let v=0;v<t.n;v++){const x=i[v],g=v<<2;u[g]=x,u[g+1]=r[v],u[g+2]=n[v];const _=a[v];u[g+3]=_<=0?0:_>=1?255:_*255|0;const E=l[v];if(p&&x!==E)this.events(v%d,v/d|0,E,x,n[v],_,c[v]);else if(p&&x===m.HEATER&&Math.random()<.004){const A=v%d,S=v/d|0;f.spawn(A+Math.random(),S+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.6,1,.45,.15,.55,-6,.8)}l[v]=x}const b=this.gl,y=this.statePrev;this.statePrev=this.stateCur,this.stateCur=y,b.bindTexture(b.TEXTURE_2D,this.stateCur),b.texSubImage2D(b.TEXTURE_2D,0,0,0,this.gw,this.gh,b.RGBA,b.UNSIGNED_BYTE,u),e&&(b.bindTexture(b.TEXTURE_2D,this.statePrev),b.texSubImage2D(b.TEXTURE_2D,0,0,0,this.gw,this.gh,b.RGBA,b.UNSIGNED_BYTE,u)),b.bindTexture(b.TEXTURE_2D,this.blueTex),b.texSubImage2D(b.TEXTURE_2D,0,0,0,this.gw,this.gh,b.RED,b.UNSIGNED_BYTE,c),this.packMs=this.packMs*.9+(performance.now()-o)*.1}events(t,e,o,i,r,n,a){const c=this.particles,u=t+.5,l=e+.5,f=Math.random();if(i===m.CRYSTAL&&o===m.FEED){if(f<.3){const d=Hs[r&3];c.burst(u,l,1,3,.7,d[0]*1.2,d[1]*1.2,d[2]*1.2,.35)}}else if(i===m.MESH&&a===m.MESH&&o!==m.MESH)f<.6&&c.burst(u,l,2,5,.6,.75,.6,1.4,.4);else if(i===m.REPLICATOR&&o===m.FEED){if(f<.35){const d=qs(r);c.burst(u,l,1,2.5,.9,d[0]*1.3,d[1]*1.3,d[2]*1.3,.45)}}else o===m.MESH&&i===m.FEED&&n>.7?f<.7&&c.burst(u,l,2,7,1,1.2,.5,.12,.45,-5):o===m.CRYSTAL&&i===m.FEED?f<.3&&c.burst(u,l,1,2,.8,.5,.75,1,.4,-3):i===m.EMPTY&&(o===m.MESH||o===m.CRYSTAL||o===m.WALL)&&f<.25&&c.burst(u,l,1,6,.5,.6,.65,.9,.3,4)}fullscreen(){const t=this.gl;t.bindVertexArray(this.quad),t.drawArrays(t.TRIANGLES,0,3)}bindTex(t,e,o){const i=this.gl;i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,e),o&&i.uniform1i(o,t)}draw(t,e,o){const i=this.gl;if(this.lost||i.isContextLost())return;this.applyQuality();const r=this.scene,n=Math.min(Math.max(o,0),100)/1e3;this.time=(this.time+n)%3600;const a=this.needReset||t!==this.lastWorld||t.tick<this.lastTick||t.tick-this.lastTick>16;this.needReset=!1,a&&this.particles.clear(),this.lastWorld=t,this.lastTick=t.tick,this.upload(t,a);const c=this.anim[this.animIdx],u=this.anim[this.animIdx^1];this.animIdx^=1,i.disable(i.BLEND),i.bindFramebuffer(i.FRAMEBUFFER,u.fb),i.viewport(0,0,this.gw,this.gh);let l=this.pAnim;i.useProgram(l.prog),this.bindTex(0,this.stateCur,l.u.uCur),this.bindTex(1,this.statePrev,l.u.uPrev),this.bindTex(2,this.blueTex,l.u.uBlue),this.bindTex(3,c.tex[0],l.u.uAnimA),this.bindTex(4,c.tex[1],l.u.uAnimB),i.uniform1f(l.u.uDt,n),i.uniform1f(l.u.uReset,a?1:0),i.uniform2i(l.u.uGrid,this.gw,this.gh),this.fullscreen();const f=this.fboScale,d=this.view.rect;i.bindFramebuffer(i.FRAMEBUFFER,r.fb),i.viewport(0,0,r.w,r.h),l=this.pScene,i.useProgram(l.prog),this.bindTex(0,u.tex[0],l.u.uAnimA),this.bindTex(1,u.tex[1],l.u.uAnimB),this.bindTex(2,this.glow,l.u.uGlow),i.uniform2i(l.u.uGrid,this.gw,this.gh),i.uniform2f(l.u.uRes,r.w,r.h),i.uniform3f(l.u.uView,d.x*f,d.y*f,d.scale*f),i.uniform1f(l.u.uTime,this.time);const p=this.touch;p.s+=((p.on?1:0)-p.s)*(1-Math.exp(-n*(p.on?14:4))),i.uniform4f(l.u.uTouch,p.x,p.y,p.s,0),i.uniform1f(l.u.uHeatView,this.heatView?1:0),i.uniform1f(l.u.uDetail,ht[this.quality.level].detail),this.fullscreen();const b=this.particles;b.update(n,t.params.gx*20,t.params.gy*20),b.count>0&&(i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE),l=this.pPart,i.useProgram(l.prog),i.uniform2f(l.u.uRes,r.w,r.h),i.uniform3f(l.u.uView,d.x*f,d.y*f,d.scale*f),i.bindVertexArray(this.partVao),i.bindBuffer(i.ARRAY_BUFFER,this.partBuf),i.bufferSubData(i.ARRAY_BUFFER,0,b.data,0,b.count*ft),i.drawArrays(i.POINTS,0,b.count),i.disable(i.BLEND));const y=(g,_,E,A)=>{i.bindFramebuffer(i.FRAMEBUFFER,A.fb),i.viewport(0,0,A.w,A.h);const S=this.pDown;i.useProgram(S.prog),this.bindTex(0,g,S.u.uSrc),i.uniform2f(S.u.uTexel,1/_,1/E),this.fullscreen()},v=g=>{const _=this.pBlur;i.useProgram(_.prog),i.bindFramebuffer(i.FRAMEBUFFER,g[1].fb),i.viewport(0,0,g[1].w,g[1].h),this.bindTex(0,g[0].tex[0],_.u.uSrc),i.uniform2f(_.u.uDir,1/g[0].w,0),this.fullscreen(),i.bindFramebuffer(i.FRAMEBUFFER,g[0].fb),this.bindTex(0,g[1].tex[0],_.u.uSrc),i.uniform2f(_.u.uDir,0,1/g[0].h),this.fullscreen()};y(r.tex[1],r.w,r.h,this.b1[0]),v(this.b1);const x=this.b2.length===2;x&&(y(this.b1[0].tex[0],this.b1[0].w,this.b1[0].h,this.b2[0]),v(this.b2)),i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,this.canvas.width,this.canvas.height),l=this.pComp,i.useProgram(l.prog),this.bindTex(0,r.tex[0],l.u.uScene),this.bindTex(1,this.b1[0].tex[0],l.u.uBloom1),this.bindTex(2,x?this.b2[0].tex[0]:this.black,l.u.uBloom2),i.uniform1f(l.u.uBloom2On,x?1:0),i.uniform1f(l.u.uBloomGain,1),i.uniform2f(l.u.uRes,this.canvas.width,this.canvas.height),this.fullscreen(),this.glow=x?this.b2[0].tex[0]:this.b1[0].tex[0]}snap(){this.needReset=!0}stats(){return{renderer:"gl",quality:ht[this.quality.level].name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],particles:this.particles.count,packMs:Math.round(this.packMs*1e3)/1e3,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const Ve=1,He=2,Yt=5,he=6e3,Ws=7,$s=3,Xs=3.2,zt=(()=>{const s=[];for(let t=-3;t<=3;t++)for(let e=-3;e<=3;e++){if(e===0&&t===0)continue;const o=e*e+t*t;o<=10&&s.push([e,t,o])}return s.sort((t,e)=>t[2]-e[2]||Math.abs(t[0]*t[1])-Math.abs(e[0]*e[1])||t[1]-e[1]||t[0]-e[0]),s.map(([t,e])=>[t,e])})();function ue(s){let t=s+2654435769|0;return t=Math.imul(t^t>>>16,2246822507),t=Math.imul(t^t>>>13,3266489909),(t^t>>>16)&255}class js{constructor(t,e){h(this,"ox");h(this,"oy");h(this,"grow");h(this,"seed");h(this,"prevType");h(this,"events",new Int32Array(he*Yt));h(this,"eventCount",0);h(this,"moves",0);h(this,"births",0);h(this,"deaths",0);h(this,"pOx");h(this,"pOy");h(this,"pGrow");h(this,"pSeed");h(this,"dep");h(this,"frame",0);h(this,"started",!1);this.w=t,this.h=e;const o=t*e;this.ox=new Float32Array(o),this.oy=new Float32Array(o),this.grow=new Float32Array(o),this.seed=new Uint8Array(o),this.prevType=new Uint8Array(o),this.pOx=new Float32Array(o),this.pOy=new Float32Array(o),this.pGrow=new Float32Array(o),this.pSeed=new Uint8Array(o),this.dep=new Int32Array(o)}reset(t){const e=t.n;this.prevType.set(t.type),this.ox.fill(0),this.oy.fill(0),this.grow.fill(1);for(let o=0;o<e;o++)this.seed[o]=ue(o);this.dep.fill(0),this.eventCount=0,this.started=!0}emit(t,e,o,i){if(this.eventCount>=he)return;const r=this.eventCount++*Yt,n=this.events;n[r]=t,n[r+1]=e%this.w,n[r+2]=e/this.w|0,n[r+3]=o,n[r+4]=i}update(t,e,o=!1){if(o||!this.started){this.reset(t);return}const i=this.w,r=this.h,n=t.n,a=t.type,c=this.prevType,u=this.dep,l=++this.frame;this.eventCount=0,this.moves=this.births=this.deaths=0,this.pOx.set(this.ox),this.pOy.set(this.oy),this.pGrow.set(this.grow),this.pSeed.set(this.seed);for(let v=0;v<n;v++){const x=c[v];x!==m.EMPTY&&a[v]!==x&&(u[v]=l)}for(let v=0;v<n;v++){const x=a[v],g=c[v];if(x===g||x===m.EMPTY)continue;const _=v%i,E=v/i|0;let A=-1;for(let S=0;S<zt.length;S++){const M=_+zt[S][0],w=E+zt[S][1];if(M<0||w<0||M>=i||w>=r)continue;const R=w*i+M;if(u[R]===l&&c[R]===x){A=R;break}}if(A>=0){u[A]=-l;let S=this.pOx[A]+(A%i-_),M=this.pOy[A]+((A/i|0)-E);Math.hypot(S,M)>$s&&(S=M=0),this.ox[v]=S,this.oy[v]=M,this.grow[v]=this.pGrow[A],this.seed[v]=this.pSeed[A],this.moves++}else this.ox[v]=0,this.oy[v]=0,this.grow[v]=0,this.seed[v]=ue(v+t.tick*7919),this.births++,this.emit(Ve,v,x,g)}for(let v=0;v<n;v++)u[v]===l&&a[v]===m.EMPTY&&(this.deaths++,this.emit(He,v,c[v],m.EMPTY),this.ox[v]=this.oy[v]=0);const f=Math.exp(-22*Math.max(0,Math.min(e,.1))),d=Xs*Math.max(0,Math.min(e,.1)),p=this.ox,b=this.oy,y=this.grow;for(let v=0;v<n;v++){if(a[v]===m.EMPTY){(p[v]!==0||b[v]!==0)&&(p[v]=b[v]=0);continue}let x=p[v],g=b[v];(x!==0||g!==0)&&(x*=f,g*=f,x*x+g*g<1e-5&&(x=g=0),p[v]=x,b[v]=g),y[v]<1&&(y[v]=Math.min(1,y[v]+d))}c.set(a)}}function Ks(s,t,e){const o=s.w,i=s.h,r=e*o+t,n=s.type[r];let a=0;if(n===m.WALL)for(let c=0;c<8;c++){const u=t+q[c],l=e+Y[c];u>=0&&l>=0&&u<o&&l<i&&s.type[l*o+u]===m.WALL&&(a|=1<<c)}else if(n===m.MESH)for(let c=0;c<8;c+=2){const u=t+q[c],l=e+Y[c];if(u<0||l<0||u>=o||l>=i)continue;const f=s.type[l*o+u];(f===m.MESH||f===m.WALL)&&(a|=1<<c)}else if(n===m.CRYSTAL){const c=s.gene[r]&3,u=Fe[c];for(let l=0;l<u.length;l++){const f=u[l],d=t+q[f],p=e+Y[f];if(d<0||p<0||d>=o||p>=i)continue;const b=p*o+d;s.type[b]===m.CRYSTAL&&(s.gene[b]&3)===c&&(a|=1<<f)}}else if(n===m.REPLICATOR||n===m.HEATER){const c=s.gene[r];for(let u=0;u<8;u++){const l=t+q[u],f=e+Y[u];if(l<0||f<0||l>=o||f>=i)continue;const d=f*o+l;s.type[d]===n&&(n===m.HEATER||s.gene[d]===c)&&(a|=1<<u)}}else if(n===m.EMPTY&&s.blue[r]===m.MESH)for(let c=0;c<8;c+=2){const u=t+q[c],l=e+Y[c];if(u<0||l<0||u>=o||l>=i)continue;const f=l*o+u;(s.blue[f]===m.MESH||s.type[f]===m.MESH)&&(a|=1<<c)}return a}const Zt=`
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
`,pt=`#version 300 es
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Qs=`#version 300 es
precision highp float;
${Zt}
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
}`,Zs=`#version 300 es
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
}`,Js=`#version 300 es
precision highp float;
${Zt}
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
}`,fe=`#version 300 es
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
}`,ti=`#version 300 es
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
}`,ei=`#version 300 es
precision mediump float;
in vec4 vCol;
out vec4 o;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 > 1.0) discard;
  o = vec4(vCol.rgb * exp(-r2 * 4.0) * vCol.a * 0.55, 0.0);
}`,si=`#version 300 es
precision mediump float;
uniform vec4 uColor;
out vec4 o;
void main() { o = uColor; }`,ii=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel;
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,oi=`#version 300 es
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
}`,ri=`#version 300 es
precision highp float;
${Zt}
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
}`,Wt=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:300,detail:0,trails:!1,distort:!1,shadows:!1},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:900,detail:.6,trails:!0,distort:!1,shadows:!0},{name:"High",pixelRatio:2,bloomLevels:2,particles:1800,detail:1,trails:!0,distort:!0,shadows:!0},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:2600,detail:1,trails:!0,distort:!0,shadows:!0}],tt=20,ni=3e3,de=260,ai=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function ci(s,t,e){const o=t*Math.min(e,1-e),i=r=>{const n=(r+s/30)%12;return e-o*Math.max(-1,Math.min(n-3,9-n,1))};return[i(0),i(8),i(4)]}function me(s){const t=[190,140,40,0][yt(s)]+gt(s)*6-ut(s)*4;return ci((t+360)%360,.85,.55)}const li=[0,255,170,235,235,210,220,0];class hi{constructor(t,e,o,i){h(this,"kind","living");h(this,"canvas");h(this,"view");h(this,"heatView",!1);h(this,"onLost",null);h(this,"onRestored",null);h(this,"lost",!1);h(this,"restores",0);h(this,"s");h(this,"gw");h(this,"gh");h(this,"tracker");h(this,"inst");h(this,"f32");h(this,"u8");h(this,"i8");h(this,"fieldData");h(this,"count",0);h(this,"particles",new ze(ni));h(this,"touch",{x:0,y:0,s:0,on:!1});h(this,"time",0);h(this,"lastWorld",null);h(this,"lastTick",-1);h(this,"needReset",!0);h(this,"levelApplied",-1);h(this,"fboScale",1);h(this,"trailClear",!0);h(this,"ticksPerFrame",1);h(this,"totals",{moves:0,births:0,deaths:0,resets:0,frames:0});h(this,"packMs",0);h(this,"skip",0);h(this,"trackMs",0);this.quality=i,this.canvas=t,this.gw=e,this.gh=o,this.view=new Pt(e,o);const r=e*o;this.tracker=new js(e,o),this.inst=new ArrayBuffer(r*tt),this.f32=new Float32Array(this.inst),this.u8=new Uint8Array(this.inst),this.i8=new Int8Array(this.inst),this.fieldData=new Uint8Array(r*2);const n=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!n)throw new Error("WebGL 2 unavailable");this.initGL(n),t.addEventListener("webglcontextlost",a=>{a.preventDefault(),this.lost=!0,this.onLost?.()}),t.addEventListener("webglcontextrestored",()=>{try{this.initGL(n),this.lost=!1,this.restores++,this.levelApplied=-1,this.needReset=!0,this.onRestored?.()}catch(a){console.warn("v3 renderer could not rebuild after context restore",a)}})}initGL(t){const e=(d,p)=>{if(!d)throw new Error(p+" alloc failed");return d},o=e(t.createVertexArray(),"vao");t.bindVertexArray(o);const i=e(t.createBuffer(),"buffer");t.bindBuffer(t.ARRAY_BUFFER,i),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0);const r=e(t.createVertexArray(),"vao");t.bindVertexArray(r);const n=e(t.createBuffer(),"buffer");t.bindBuffer(t.ARRAY_BUFFER,n),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0);const a=e(t.createBuffer(),"buffer");t.bindBuffer(t.ARRAY_BUFFER,a),t.bufferData(t.ARRAY_BUFFER,this.inst.byteLength,t.DYNAMIC_DRAW),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,2,t.FLOAT,!1,tt,0),t.vertexAttribDivisor(1,1),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,4,t.UNSIGNED_BYTE,!1,tt,8),t.vertexAttribDivisor(2,1),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.UNSIGNED_BYTE,!1,tt,12),t.vertexAttribDivisor(3,1),t.enableVertexAttribArray(4),t.vertexAttribPointer(4,2,t.BYTE,!0,tt,16),t.vertexAttribDivisor(4,1);const c=e(t.createVertexArray(),"vao");t.bindVertexArray(c);const u=e(t.createBuffer(),"buffer");t.bindBuffer(t.ARRAY_BUFFER,u),t.bufferData(t.ARRAY_BUFFER,this.particles.data.byteLength,t.DYNAMIC_DRAW);const l=ft*4;t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,l,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,l,8),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,1,t.FLOAT,!1,l,24),t.bindVertexArray(null),t.pixelStorei(t.UNPACK_ALIGNMENT,1);const f=et(t,1,1,!0,new Uint8Array([0,0,0,255]));this.s={gl:t,quad:o,bodyVao:r,bodyBuf:a,partVao:c,partBuf:u,pBg:C(t,pt,Qs,"v3.background"),pBody:C(t,Zs,Js,"v3.body"),pPart:C(t,fe,ti,"v3.particles"),pTrail:C(t,fe,ei,"v3.trail"),pSolid:C(t,pt,si,"v3.solid"),pDown:C(t,pt,ii,"v3.down"),pBlur:C(t,pt,oi,"v3.blur"),pComp:C(t,pt,ri,"v3.composite"),field:et(t,this.gw,this.gh,!0,this.fieldData,t.RG8,t.RG),black:f,scene:null,b1:[],b2:[],trail:null,glow:f}}get level(){return Wt[this.quality.level]}resize(t,e,o,i=0,r=0,n=0,a=0){this.view.layout(t,e,o,i,r,n,a),this.canvas.style.width=`${t}px`,this.canvas.style.height=`${e}px`,this.levelApplied=-1}applyQuality(){const t=this.quality.level;if(t===this.levelApplied)return;this.levelApplied=t;const e=this.s,o=e.gl,i=Wt[t],r=this.view,n=i.pixelRatio===0?r.dpr:Math.min(r.dpr,i.pixelRatio),a=Math.max(1,Math.round(r.cssW*n)),c=Math.max(1,Math.round(r.cssH*n));(this.canvas.width!==a||this.canvas.height!==c)&&(this.canvas.width=a,this.canvas.height=c),this.fboScale=n,st(o,e.scene),e.b1.forEach(f=>st(o,f)),e.b2.forEach(f=>st(o,f)),st(o,e.trail),e.scene=I(o,a,c,!0,2);const u=Math.max(1,Math.round(a/4)),l=Math.max(1,Math.round(c/4));e.b1=[I(o,u,l,!0),I(o,u,l,!0)],e.b2=i.bloomLevels>1?[I(o,Math.max(1,u>>1),Math.max(1,l>>1),!0),I(o,Math.max(1,u>>1),Math.max(1,l>>1),!0)]:[],e.trail=i.trails?I(o,Math.max(1,a>>1),Math.max(1,c>>1),!0):null,this.trailClear=!0,e.glow=e.black,this.particles.cap=i.particles}setTouch(t,e,o){this.touch.x=t,this.touch.y=e,this.touch.on=o}pack(t){const e=performance.now(),{type:o,energy:i,gene:r,temp:n,blue:a}=t,c=t.w,u=this.tracker,l=this.f32,f=this.u8,d=this.i8,p=this.fieldData,b=this.particles,y=b.count<b.cap;let v=0;for(let x=0;x<t.n;x++){const g=o[x],_=n[x],E=_<=0?0:_>=1?255:_*255|0;p[x*2+1]=E;const A=g===m.EMPTY&&a[x]===m.MESH;if(g===m.EMPTY&&!A){p[x*2]=0;continue}const S=A?Ws:g;p[x*2]=li[S];const M=x%c,w=x/c|0,R=u.ox[x],T=u.oy[x],L=v*5;l[L]=M+.5+R,l[L+1]=w+.5+T;const D=v*tt;f[D+8]=S,f[D+9]=i[x],f[D+10]=r[x],f[D+11]=E,f[D+12]=Ks(t,M,w),f[D+13]=u.seed[x],f[D+14]=A?255:u.grow[x]*255|0,f[D+15]=0;const B=R*42,F=T*42;d[D+16]=B>127?127:B<-127?-127:B|0,d[D+17]=F>127?127:F<-127?-127:F|0,v++,y&&g===m.HEATER&&Math.random()<.006&&b.spawn(M+Math.random(),w+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.7,1.3,.5,.15,.5,-6,.8)}this.count=v,this.packMs=this.packMs*.9+(performance.now()-e)*.1}events(t){const e=this.tracker,o=this.particles,i=e.eventCount;if(i===0||o.count>=o.cap)return;const r=i>de?de/i:1,n=e.events,a=t.w;for(let c=0;c<i;c++){if(r<1&&Math.random()>r)continue;const u=c*Yt,l=n[u],f=n[u+1],d=n[u+2],p=n[u+3],b=n[u+4],y=f+.5,v=d+.5,x=d*a+f;if(l===Ve)if(p===m.CRYSTAL&&b===m.FEED){const g=ai[t.gene[x]&3];o.burst(y,v,2,2.6,.55,g[0]*1.5,g[1]*1.5,g[2]*1.5,.32)}else if(p===m.MESH&&t.blue[x]===m.MESH&&b===m.EMPTY)for(let g=0;g<4;g++){const _=Math.random()*Math.PI*2,E=1.3+Math.random()*.6;o.spawn(y+Math.cos(_)*E,v+Math.sin(_)*E,-Math.cos(_)*E*3.2,-Math.sin(_)*E*3.2,.32,.9,.75,1.7,.36,0,.6)}else if(p===m.REPLICATOR&&b===m.FEED){const g=me(t.gene[x]);o.burst(y,v,2,2.2,.8,g[0]*1.4,g[1]*1.4,g[2]*1.4,.38)}else p===m.FEED&&b===m.MESH?(o.burst(y,v,3,6,1,1.4,.55,.14,.42,-5),o.burst(y,v,1,4,.7,.6,.45,1,.3,6)):p===m.FEED&&b===m.CRYSTAL?o.burst(y,v,2,2.5,.8,.55,.85,1.2,.3,4):b===m.EMPTY&&this.ticksPerFrame<=2&&Math.random()<.35&&o.burst(y,v,1,1.2,.35,.7,.75,.95,.3);else if(l===He)if(p===m.FEED)for(let g=0;g<8;g+=2){const _=f+(g===0?1:g===4?-1:0),E=d+(g===2?1:g===6?-1:0);if(_<0||E<0||_>=a||E>=t.h)continue;if(t.type[E*a+_]===m.MESH){o.spawn(y,v,(_-f)*5,(E-d)*5,.28,.95,.75,1.3,.32,0,.5);break}}else if(p===m.MESH||p===m.CRYSTAL||p===m.WALL){const g=p===m.MESH?[.6,.48,1.1]:p===m.CRYSTAL?[.5,.9,1.2]:[.45,.5,.62];o.burst(y,v,3,5,.9,g[0],g[1],g[2],.34,7)}else if(p===m.REPLICATOR){const g=me(t.gene[x]);o.burst(y,v,1,1.5,1.1,g[0]*.6,g[1]*.6,g[2]*.6,.4,-1)}else p===m.HEATER&&o.burst(y,v,3,4,.8,1.4,.5,.15,.4,-4);if(o.count>=o.cap)break}}fullscreen(){const t=this.s.gl;t.bindVertexArray(this.s.quad),t.drawArrays(t.TRIANGLES,0,3)}bindTex(t,e,o){const i=this.s.gl;i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,e),o&&i.uniform1i(o,t)}draw(t,e,o){const i=this.s,r=i.gl;if(this.lost||r.isContextLost())return;this.applyQuality();const n=i.scene,a=this.level,c=Math.min(Math.max(o,0),100)/1e3;this.time=(this.time+c)%3600;const u=t.tick-this.lastTick,l=this.needReset||t!==this.lastWorld||u<0||u>48;this.ticksPerFrame=u>0&&!l?u:this.ticksPerFrame,this.needReset=!1,l&&(this.particles.clear(),this.trailClear=!0),this.lastWorld=t,this.lastTick=t.tick;const f=performance.now();this.tracker.update(t,c,l);const d=this.totals;d.frames++,l?d.resets++:(d.moves+=this.tracker.moves,d.births+=this.tracker.births,d.deaths+=this.tracker.deaths),l||this.events(t),this.trackMs=this.trackMs*.9+(performance.now()-f)*.1,this.pack(t),this.particles.update(c,t.params.gx*20,t.params.gy*20),r.bindTexture(r.TEXTURE_2D,i.field),r.texSubImage2D(r.TEXTURE_2D,0,0,0,this.gw,this.gh,r.RG,r.UNSIGNED_BYTE,this.fieldData),r.bindBuffer(r.ARRAY_BUFFER,i.bodyBuf),r.bufferSubData(r.ARRAY_BUFFER,0,this.u8,0,this.count*tt);const p=this.particles;p.count>0&&(r.bindBuffer(r.ARRAY_BUFFER,i.partBuf),r.bufferSubData(r.ARRAY_BUFFER,0,p.data,0,p.count*ft));const b=this.fboScale,y=this.view.rect,v=y.x*b,x=y.y*b,g=y.scale*b,_=this.touch;_.s+=((_.on?1:0)-_.s)*(1-Math.exp(-c*(_.on?14:4))),r.disable(r.BLEND),r.bindFramebuffer(r.FRAMEBUFFER,n.fb),r.viewport(0,0,n.w,n.h);let E=i.pBg;r.useProgram(E.prog),r.uniform2f(E.u.uRes,n.w,n.h),r.uniform3f(E.u.uView,v,x,g),r.uniform2f(E.u.uGrid,this.gw,this.gh),this.bindTex(0,i.field,E.u.uField),this.bindTex(1,i.glow,E.u.uGlow),r.uniform1f(E.u.uTime,this.time),r.uniform4f(E.u.uTouch,_.x,_.y,_.s,0),r.uniform1f(E.u.uShadows,a.shadows?1:0),r.uniform1f(E.u.uDetail,a.detail),this.fullscreen(),this.count>0&&!(this.skip&1)&&(r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),E=i.pBody,r.useProgram(E.prog),r.uniform2f(E.u.uRes,n.w,n.h),r.uniform3f(E.u.uView,v,x,g),r.uniform1f(E.u.uScale,g),r.uniform1f(E.u.uTime,this.time),this.bindTex(0,i.glow,E.u.uGlow),r.uniform4f(E.u.uTouch,_.x,_.y,_.s,0),r.uniform1f(E.u.uDetail,a.detail),r.uniform1f(E.u.uHeatView,this.heatView?1:0),r.bindVertexArray(i.bodyVao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,this.count)),p.count>0&&!(this.skip&2)&&(r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE),E=i.pPart,r.useProgram(E.prog),r.uniform2f(E.u.uRes,n.w,n.h),r.uniform3f(E.u.uView,v,x,g),r.uniform1f(E.u.uSizeK,2.4),r.bindVertexArray(i.partVao),r.drawArrays(r.POINTS,0,p.count));const A=i.trail;if(A){r.bindFramebuffer(r.FRAMEBUFFER,A.fb),r.viewport(0,0,A.w,A.h),this.trailClear&&(r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT),this.trailClear=!1),r.enable(r.BLEND),E=i.pSolid,r.useProgram(E.prog);const L=1-Math.pow(1-.16,c*60);if(r.blendFunc(r.ZERO,r.ONE_MINUS_SRC_ALPHA),r.uniform4f(E.u.uColor,0,0,0,Math.min(1,Math.max(.02,L))),this.fullscreen(),r.blendEquation(r.FUNC_REVERSE_SUBTRACT),r.blendFunc(r.ONE,r.ONE),r.uniform4f(E.u.uColor,1.5/255,1.5/255,1.5/255,0),this.fullscreen(),r.blendEquation(r.FUNC_ADD),p.count>0){E=i.pTrail,r.useProgram(E.prog),r.uniform2f(E.u.uRes,A.w,A.h);const D=A.w/n.w;r.uniform3f(E.u.uView,v*D,x*D,g*D),r.uniform1f(E.u.uSizeK,2),r.bindVertexArray(i.partVao),r.drawArrays(r.POINTS,0,p.count)}}r.disable(r.BLEND);const S=(T,L,D,B)=>{r.bindFramebuffer(r.FRAMEBUFFER,B.fb),r.viewport(0,0,B.w,B.h);const F=i.pDown;r.useProgram(F.prog),this.bindTex(0,T,F.u.uSrc),r.uniform2f(F.u.uTexel,1/L,1/D),this.fullscreen()},M=T=>{const L=i.pBlur;r.useProgram(L.prog),r.bindFramebuffer(r.FRAMEBUFFER,T[1].fb),r.viewport(0,0,T[1].w,T[1].h),this.bindTex(0,T[0].tex[0],L.u.uSrc),r.uniform2f(L.u.uDir,1/T[0].w,0),this.fullscreen(),r.bindFramebuffer(r.FRAMEBUFFER,T[0].fb),this.bindTex(0,T[1].tex[0],L.u.uSrc),r.uniform2f(L.u.uDir,0,1/T[0].h),this.fullscreen()};S(n.tex[1],n.w,n.h,i.b1[0]),M(i.b1);const w=i.b2.length===2;w&&(S(i.b1[0].tex[0],i.b1[0].w,i.b1[0].h,i.b2[0]),M(i.b2)),r.bindFramebuffer(r.FRAMEBUFFER,null),r.viewport(0,0,this.canvas.width,this.canvas.height),E=i.pComp,r.useProgram(E.prog),this.bindTex(0,n.tex[0],E.u.uScene),this.bindTex(1,i.b1[0].tex[0],E.u.uBloom1),this.bindTex(2,w?i.b2[0].tex[0]:i.black,E.u.uBloom2),this.bindTex(3,A?A.tex[0]:i.black,E.u.uTrail),this.bindTex(4,i.field,E.u.uField),r.uniform1f(E.u.uBloom2On,w?1:0),r.uniform1f(E.u.uTrailOn,A?1:0),r.uniform1f(E.u.uDistort,a.distort?1:0),r.uniform2f(E.u.uRes,this.canvas.width,this.canvas.height);const R=this.canvas.width/n.w;r.uniform3f(E.u.uView,v*R,x*R,g*R),r.uniform2f(E.u.uGrid,this.gw,this.gh),r.uniform1f(E.u.uTime,this.time),this.fullscreen(),i.glow=w?i.b2[0].tex[0]:i.b1[0].tex[0]}snap(){this.needReset=!0}stats(){const t=this.level;return{renderer:"living",engine:"v3",quality:t.name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],bodies:this.count,particles:this.particles.count,moves:this.tracker.moves,births:this.tracker.births,deaths:this.tracker.deaths,ticksPerFrame:this.ticksPerFrame,totals:{...this.totals},packMs:Math.round(this.packMs*1e3)/1e3,trackMs:Math.round(this.trackMs*1e3)/1e3,trails:t.trails,distort:t.distort,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.s.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const Mt=()=>{const s=new Float32Array(16);return s[0]=s[5]=s[10]=s[15]=1,s};function ui(s,t,e){for(let o=0;o<4;o++){const i=e[o*4],r=e[o*4+1],n=e[o*4+2],a=e[o*4+3];s[o*4]=t[0]*i+t[4]*r+t[8]*n+t[12]*a,s[o*4+1]=t[1]*i+t[5]*r+t[9]*n+t[13]*a,s[o*4+2]=t[2]*i+t[6]*r+t[10]*n+t[14]*a,s[o*4+3]=t[3]*i+t[7]*r+t[11]*n+t[15]*a}return s}function fi(s,t,e,o,i,r=0,n=0){const a=1/Math.tan(t/2);return s.fill(0),s[0]=a/e,s[5]=a,s[8]=-r,s[9]=-n,s[10]=(i+o)/(o-i),s[11]=-1,s[14]=2*i*o/(o-i),s}function di(s,t,e,o,i,r,n,a=0,c=1,u=0){let l=t-i,f=e-r,d=o-n,p=Math.hypot(l,f,d)||1;l/=p,f/=p,d/=p;let b=c*d-u*f,y=u*l-a*d,v=a*f-c*l;p=Math.hypot(b,y,v)||1,b/=p,y/=p,v/=p;const x=f*v-d*y,g=d*b-l*v,_=l*y-f*b;return s[0]=b,s[1]=x,s[2]=l,s[3]=0,s[4]=y,s[5]=g,s[6]=f,s[7]=0,s[8]=v,s[9]=_,s[10]=d,s[11]=0,s[12]=-(b*t+y*e+v*o),s[13]=-(x*t+g*e+_*o),s[14]=-(l*t+f*e+d*o),s[15]=1,s}function mi(s,t){const e=t[0],o=t[1],i=t[2],r=t[3],n=t[4],a=t[5],c=t[6],u=t[7],l=t[8],f=t[9],d=t[10],p=t[11],b=t[12],y=t[13],v=t[14],x=t[15],g=e*a-o*n,_=e*c-i*n,E=e*u-r*n,A=o*c-i*a,S=o*u-r*a,M=i*u-r*c,w=l*y-f*b,R=l*v-d*b,T=l*x-p*b,L=f*v-d*y,D=f*x-p*y,B=d*x-p*v;let F=g*B-_*D+E*L+A*T-S*R+M*w;return F?(F=1/F,s[0]=(a*B-c*D+u*L)*F,s[1]=(i*D-o*B-r*L)*F,s[2]=(y*M-v*S+x*A)*F,s[3]=(d*S-f*M-p*A)*F,s[4]=(c*T-n*B-u*R)*F,s[5]=(e*B-i*T+r*R)*F,s[6]=(v*E-b*M-x*_)*F,s[7]=(l*M-d*E+p*_)*F,s[8]=(n*D-a*T+u*w)*F,s[9]=(o*T-e*D-r*w)*F,s[10]=(b*S-y*E+x*g)*F,s[11]=(f*E-l*S-p*g)*F,s[12]=(a*R-n*L-c*w)*F,s[13]=(e*L-o*R+i*w)*F,s[14]=(y*_-b*A-v*g)*F,s[15]=(l*A-f*_+d*g)*F,s):null}const $t=(s,t,e)=>s<t?t:s>e?e:s,pi=(s,t,e)=>{const o=$t((e-s)/(t-s),0,1);return o*o*(3-2*o)},pe=1.2;class vi extends Pt{constructor(){super(...arguments);h(this,"proj",Mt());h(this,"viewM",Mt());h(this,"viewProj",Mt());h(this,"inv",Mt());h(this,"eye",[0,0,1]);h(this,"fovy",34*Math.PI/180);h(this,"basePitch",.2);h(this,"macroPitch",.42);h(this,"orbit",{yaw:0,pitch:0});h(this,"near",1);h(this,"far",2e3)}update(){const e=this.fit,o=this.camera,i=e.scale*o.zoom,r=Math.tan(this.fovy/2),n=this.cssH/(i*2*r),a=$t(this.basePitch+this.macroPitch*pi(1,6,o.zoom)+this.orbit.pitch,-.2,1.2),c=$t(this.orbit.yaw,-.9,.9),u=o.cx,l=-o.cy,f=pe,d=u+n*Math.sin(c)*Math.cos(a),p=l+n*Math.sin(a),b=f+n*Math.cos(a)*Math.cos(c);this.eye=[d,p,b];const y=e.x+e.w/2,v=e.y+e.h/2,x=y/this.cssW*2-1,g=1-v/this.cssH*2;this.near=Math.max(.5,n*.05),this.far=n*4+400,fi(this.proj,this.fovy,this.cssW/this.cssH,this.near,this.far,x,g),di(this.viewM,d,p,b,u,l,f),ui(this.viewProj,this.proj,this.viewM),mi(this.inv,this.viewProj)}toGrid(e,o){this.update();const i=e/this.cssW*2-1,r=1-o/this.cssH*2,n=ve(this.inv,i,r,-1),a=ve(this.inv,i,r,1),c=a[2]-n[2],u=Math.abs(c)<1e-9?0:(pe-n[2])/c,l=n[0]+(a[0]-n[0])*u,f=n[1]+(a[1]-n[1])*u;return{x:l,y:-f}}toCell(e,o){const i=this.toGrid(e,o),r=Math.floor(i.x),n=Math.floor(i.y);return r<0||n<0||r>=this.gw||n>=this.gh?null:{x:r,y:n}}project(e,o,i){const r=this.viewProj,n=r[0]*e+r[4]*o+r[8]*i+r[12],a=r[1]*e+r[5]*o+r[9]*i+r[13],c=r[3]*e+r[7]*o+r[11]*i+r[15];return{x:(n/c+1)/2*this.cssW,y:(1-a/c)/2*this.cssH}}}function ve(s,t,e,o){const i=s[0]*t+s[4]*e+s[8]*o+s[12],r=s[1]*t+s[5]*e+s[9]*o+s[13],n=s[2]*t+s[6]*e+s[10]*o+s[14],a=s[3]*t+s[7]*e+s[11]*o+s[15];return[i/a,r/a,n/a]}const Ge=1,qe=2,dt=new Uint8Array(8);dt[m.MESH]=1;dt[m.CRYSTAL]=1;dt[m.REPLICATOR]=1;dt[m.WALL]=1;class bi{constructor(t,e,o=600){h(this,"n");h(this,"presence");h(this,"visMat");h(this,"prevType");h(this,"field");h(this,"attr");h(this,"events");h(this,"lastTick",-1);h(this,"frames",0);h(this,"maxDepth",4);h(this,"shapes",[]);this.w=t,this.h=e,this.eventCap=o,this.n=t*e,this.presence=new Float32Array(this.n),this.visMat=new Uint8Array(this.n),this.prevType=new Uint8Array(this.n),this.field=new Uint8Array(this.n*4),this.attr=new Uint8Array(this.n*4),this.events={count:0,x:new Int16Array(o),y:new Int16Array(o),mat:new Uint8Array(o),kind:new Uint8Array(o)}}update(t,e){const o=this.n,i=t.type,r=this.presence,n=this.visMat,a=this.prevType,c=this.events;c.count=0;const u=this.lastTick<0||t.tick<this.lastTick||t.tick-this.lastTick>48,l=u?1:1-Math.exp(-e/65),f=u?1:1-Math.exp(-e/50),d=this.w;if(!u&&t.tick!==this.lastTick)for(let A=0;A<o;A++){const S=a[A],M=i[A];if(S!==M){if(c.count>=this.eventCap)break;if(dt[S]&&S!==m.WALL){const w=c.count++;c.x[w]=A%d,c.y[w]=A/d|0,c.mat[w]=S,c.kind[w]=Ge}else if(dt[M]&&M!==m.WALL){const w=c.count++;c.x[w]=A%d,c.y[w]=A/d|0,c.mat[w]=M,c.kind[w]=qe}}}const p=this.shapes,b=this.maxDepth,y=this.field,v=this.attr,x=t.temp,g=t.energy,_=t.gene,E=t.params.ambient;for(let A=0;A<o;A++){const S=i[A];let M=r[A];S!==0?(n[A]!==S&&(n[A]===0&&(M=u?1:M),n[A]=S),M+=(1-M)*l):(M-=M*f,M<.004&&(M=0,n[A]=0)),r[A]=M,a[A]=S;const w=n[A],R=p[w],T=A*4;if(w===0||!R)y[T]=0,y[T+1]=0,y[T+3]=0;else{const D=M*R.cover;y[T]=D*255+.5|0,y[T+1]=D*R.depth/b*255+.5|0,y[T+3]=M*R.grain*255+.5|0}let L=(x[A]-Math.max(E,.3))*1.6;S===m.HEATER&&(L=1),y[T+2]=L<=0?0:L>=1?255:L*255|0,v[T]=w,v[T+1]=g[A],v[T+2]=_[A],v[T+3]=Math.min(255,Math.max(0,x[A]*255))|0}return this.closeGaps(),this.lastTick=t.tick,this.frames++,u}closeGaps(){const t=this.w,e=this.h,o=this.field,i=this.visMat,r=this.presence,n=this.maxDepth;for(let a=1;a<e-1;a++)for(let c=1;c<t-1;c++){const u=a*t+c,l=i[u];if(l===m.CRYSTAL||l===m.MESH||l===m.WALL)continue;const f=i[u-1],d=i[u+1],p=i[u-t],b=i[u+t],y=f===m.WALL||f===m.MESH||f===m.CRYSTAL?f:d===m.WALL||d===m.MESH||d===m.CRYSTAL?d:0;if(y&&(p===y||b===y?y:0)&&l!==m.FEED){const w=this.shapes[y];if(w&&w.cover>0){const R=.42*w.cover,T=u*4,L=R*255+.5|0;L>o[T]&&(o[T]=L,o[T+1]=Math.max(o[T+1],R*w.depth/n*255+.5|0))}}let x=0,g=0,_=0;for(let w=-1;w<=1;w++)for(let R=-1;R<=1;R++){if(!R&&!w)continue;const T=u+w*t+R,L=i[T];(L===m.CRYSTAL||L===m.MESH)&&(g===0||L===g)&&(g=L,x++,_+=r[T])}if(x<5)continue;const E=this.shapes[g];if(!E)continue;const A=_/x*.9*E.cover,S=u*4,M=A*255+.5|0;M>o[S]&&(o[S]=M,o[S+1]=Math.max(o[S+1],A*E.depth/n*255+.5|0),o[S+3]=0)}}}const be={metal:0,organic:1,nano:2},Ft={shape:{depth:0,cover:0,grain:0},albedo:[0,0,0],metal:0,rough:1,emit:0,emitColor:[0,0,0],special:0,sss:0},U=s=>({...Ft,...s});function Ot(s){const t=Math.hypot(s[0],s[1],s[2]);return[s[0]/t,s[1]/t,s[2]/t]}const ge={metal:{id:"metal",name:"A · Programmable metal",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:Ot([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const s=[];return s[m.EMPTY]=Ft,s[m.WALL]=U({shape:{depth:3.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),s[m.FEED]=U({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.46,special:3}),s[m.CRYSTAL]=U({shape:{depth:2.9,cover:1,grain:0},albedo:[.14,.62,.58],metal:.15,rough:.05,special:1,emit:.1,emitColor:[.3,1,.85]}),s[m.MESH]=U({shape:{depth:2.3,cover:1,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),s[m.REPLICATOR]=U({shape:{depth:2.1,cover:1,grain:.15},albedo:[.92,.94,.97],metal:1,rough:.16,special:2}),s[m.HEATER]=U({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:.55,emitColor:[1,.42,.12]}),s})()},organic:{id:"organic",name:"B · Artificial biology",maxDepth:4,iso:[.08,.66,.5,1],plate:[.02,0,.6,1],light:{dir:Ot([-.45,.7,.6]),color:[1,.95,.9]},exposure:1.15,bloom:.7,mats:(()=>{const s=[];return s[m.EMPTY]=Ft,s[m.WALL]=U({shape:{depth:3.2,cover:1,grain:0},albedo:[.62,.52,.42],rough:.5,sss:.9}),s[m.FEED]=U({shape:{depth:1.9,cover:.95,grain:.85},albedo:[.92,.85,.42],rough:.3,special:3,sss:.6}),s[m.CRYSTAL]=U({shape:{depth:2.8,cover:1,grain:0},albedo:[.5,.95,.95],rough:.15,special:1,sss:.75,emit:.2,emitColor:[.3,1,.9]}),s[m.MESH]=U({shape:{depth:2.4,cover:1,grain:0},albedo:[.85,.38,.82],rough:.35,special:4,sss:.55}),s[m.REPLICATOR]=U({shape:{depth:2.5,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.5}),s[m.HEATER]=U({shape:{depth:2.6,cover:1,grain:0},albedo:[1,.32,.22],rough:.4,special:5,emit:1.4,emitColor:[1,.3,.12],sss:.8}),s})()},nano:{id:"nano",name:"C · Nanostructures",maxDepth:4,iso:[.16,.6,0,.35],plate:[.085,.35,.48,1],light:{dir:Ot([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const s=[];return s[m.EMPTY]=Ft,s[m.WALL]=U({shape:{depth:2.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),s[m.FEED]=U({shape:{depth:0,cover:0,grain:0},albedo:[.95,.72,.38],metal:1,rough:.28,special:3}),s[m.CRYSTAL]=U({shape:{depth:0,cover:0,grain:0},albedo:[.3,.95,.82],metal:.2,rough:.06,special:1}),s[m.MESH]=U({shape:{depth:0,cover:0,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),s[m.REPLICATOR]=U({shape:{depth:0,cover:0,grain:0},albedo:[.92,.94,.97],metal:1,rough:.12,special:2}),s[m.HEATER]=U({shape:{depth:0,cover:0,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:1.6,emitColor:[1,.42,.12]}),s})()}};function xe(s){const t=new Float32Array(32),e=new Float32Array(32),o=new Float32Array(24);return s.mats.forEach((i,r)=>{i&&(t.set([...i.albedo,i.metal],r*4),e.set([i.rough,i.emit,i.special,i.sss],r*4),o.set(i.emitColor,r*3))}),{A:t,B:e,E:o}}function gi(s,t,e,o,i){const r=Math.round((e-s)*i)+1,n=Math.round((o-t)*i)+1,a=new Float32Array(r*n*2);for(let l=0;l<n;l++)for(let f=0;f<r;f++){const d=(l*r+f)*2;a[d]=s+f/(r-1)*(e-s),a[d+1]=t+l/(n-1)*(o-t)}const c=new Uint32Array((r-1)*(n-1)*6);let u=0;for(let l=0;l<n-1;l++)for(let f=0;f<r-1;f++){const d=l*r+f,p=d+1,b=d+r,y=b+1;f+l&1?(c[u++]=d,c[u++]=b,c[u++]=p,c[u++]=p,c[u++]=b,c[u++]=y):(c[u++]=d,c[u++]=b,c[u++]=y,c[u++]=d,c[u++]=y,c[u++]=p)}return{pos:a,idx:c}}class at{constructor(){h(this,"p",[]);h(this,"n",[]);h(this,"i",[])}tri(t,e,o,i=!1,r){const n=this.p.length/3;let a,c,u;const l=e[0]-t[0],f=e[1]-t[1],d=e[2]-t[2],p=o[0]-t[0],b=o[1]-t[1],y=o[2]-t[2];a=f*y-d*b,c=d*p-l*y,u=l*b-f*p;const v=Math.hypot(a,c,u)||1;a/=v,c/=v,u/=v;for(const x of[t,e,o])if(this.p.push(x[0],x[1],x[2]),i&&r){const g=x[0]-r[0],_=x[1]-r[1],E=x[2]-r[2],A=Math.hypot(g,_,E)||1;this.n.push(g/A,_/A,E/A)}else this.n.push(a,c,u);this.i.push(n,n+1,n+2)}build(){return{pos:new Float32Array(this.p),nrm:new Float32Array(this.n),idx:new Uint16Array(this.i)}}}function xi(s){const t=(1+Math.sqrt(5))/2;let e=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]].map(i=>{const r=Math.hypot(i[0],i[1],i[2]);return[i[0]/r,i[1]/r,i[2]/r]}),o=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let i=0;i<s;i++){const r=new Map,n=(c,u)=>{const l=c<u?`${c}_${u}`:`${u}_${c}`,f=r.get(l);if(f!==void 0)return f;const d=[(e[c][0]+e[u][0])/2,(e[c][1]+e[u][1])/2,(e[c][2]+e[u][2])/2],p=Math.hypot(d[0],d[1],d[2]);return e.push([d[0]/p,d[1]/p,d[2]/p]),r.set(l,e.length-1),e.length-1},a=[];for(const[c,u,l]of o){const f=n(c,u),d=n(u,l),p=n(l,c);a.push([c,f,p],[u,d,f],[l,p,d],[f,d,p])}o=a,e=e.slice()}return{v:e,f:o}}function Vt(s,t,e,o){const{v:i,f:r}=xi(o);for(const[n,a,c]of r){const u=[n,a,c].map(f=>[t[0]+i[f][0]*e[0],t[1]+i[f][1]*e[1],t[2]+i[f][2]*e[2]]),l=s.p.length/3;for(let f=0;f<3;f++){const d=[n,a,c][f];s.p.push(u[f][0],u[f][1],u[f][2]);const p=i[d][0]/e[0],b=i[d][1]/e[1],y=i[d][2]/e[2],v=Math.hypot(p,b,y);s.n.push(p/v,b/v,y/v)}s.i.push(l,l+1,l+2)}}function Ht(s,t,e,o,i,r,n,a){const c=i/2,u=r/2,l=[];for(const f of[-1,1])for(const d of[-1,1])for(const p of[0,1]){const b=t+f*c,y=e+d*u,v=o+p*n;l.push([b-f*a,y,v],[b,y-d*a,v],[b,y,v-(p?1:-1)*a])}Ye(s,l)}function Ye(s,t){const e=t.length,o=[0,0,0];for(const a of t)o[0]+=a[0]/e,o[1]+=a[1]/e,o[2]+=a[2]/e;const i=[];for(let a=0;a<e;a++)for(let c=a+1;c<e;c++)for(let u=c+1;u<e;u++){const l=t[a],f=t[c],d=t[u],p=f[0]-l[0],b=f[1]-l[1],y=f[2]-l[2],v=d[0]-l[0],x=d[1]-l[1],g=d[2]-l[2];let _=b*g-y*x,E=y*v-p*g,A=p*x-b*v;const S=Math.hypot(_,E,A);if(S<1e-9)continue;_/=S,E/=S,A/=S;let M=0,w=0;for(let L=0;L<e;L++){const D=(t[L][0]-l[0])*_+(t[L][1]-l[1])*E+(t[L][2]-l[2])*A;if(D>1e-6?M++:D<-1e-6&&w++,M&&w)break}if(M&&w)continue;const R=(o[0]-l[0])*_+(o[1]-l[1])*E+(o[2]-l[2])*A,T=`${Math.round(_*1e4)},${Math.round(E*1e4)},${Math.round(A*1e4)}`;i.push([a,c,u,R>0?1:0,0]),i[i.length-1].key=T}const r=new Map,n=new Map;for(const a of i){const c=a.key,u=r.get(c)??new Set;u.add(a[0]),u.add(a[1]),u.add(a[2]),r.set(c,u),n.set(c,a[3])}for(const[a,c]of r){const[u,l,f]=a.split(",").map(M=>Number(M)/1e4);let d=[u,l,f];n.get(a)&&(d=[-u,-l,-f]);const p=[...c],b=[0,0,0];for(const M of p)b[0]+=t[M][0]/p.length,b[1]+=t[M][1]/p.length,b[2]+=t[M][2]/p.length;const y=Math.abs(d[0])<.9?[1,0,0]:[0,1,0];let v=d[1]*y[2]-d[2]*y[1],x=d[2]*y[0]-d[0]*y[2],g=d[0]*y[1]-d[1]*y[0];const _=Math.hypot(v,x,g);v/=_,x/=_,g/=_;const E=d[1]*g-d[2]*x,A=d[2]*v-d[0]*g,S=d[0]*x-d[1]*v;p.sort((M,w)=>{const R=t[M],T=t[w],L=Math.atan2((R[0]-b[0])*E+(R[1]-b[1])*A+(R[2]-b[2])*S,(R[0]-b[0])*v+(R[1]-b[1])*x+(R[2]-b[2])*g),D=Math.atan2((T[0]-b[0])*E+(T[1]-b[1])*A+(T[2]-b[2])*S,(T[0]-b[0])*v+(T[1]-b[1])*x+(T[2]-b[2])*g);return L-D});for(let M=1;M+1<p.length;M++){const w=t[p[0]],R=t[p[M]],T=t[p[M+1]],L=s.p.length/3;s.p.push(...w,...R,...T),s.n.push(...d,...d,...d);const D=(R[1]-w[1])*(T[2]-w[2])-(R[2]-w[2])*(T[1]-w[1]),B=(R[2]-w[2])*(T[0]-w[0])-(R[0]-w[0])*(T[2]-w[2]),F=(R[0]-w[0])*(T[1]-w[1])-(R[1]-w[1])*(T[0]-w[0]);D*d[0]+B*d[1]+F*d[2]>=0?s.i.push(L,L+1,L+2):s.i.push(L,L+2,L+1)}}}function yi(){const s=[];{const t=new at;Vt(t,[0,0,.4],[.42,.42,.36],1),s.push(t.build())}{const t=new at,e=[];for(let o=0;o<6;o++){const i=o/6*Math.PI*2;e.push([Math.cos(i)*.48,Math.sin(i)*.48,.62])}Ye(t,[...e,[0,0,1.55],[0,0,.05]]),s.push(t.build())}{const t=new at;Ht(t,0,0,.35,.5,.5,.5,.1),s.push(t.build())}{const t=new at;Vt(t,[0,0,.42],[.46,.34,.32],1),Vt(t,[.22,0,.62],[.15,.15,.12],1),s.push(t.build())}{const t=new at;Ht(t,0,0,0,.94,.94,.9,.16),s.push(t.build())}{const t=new at;Ht(t,.5,0,.5,1,.16,.16,.04),s.push(t.build())}return s}const lt=8;class ye{constructor(t){h(this,"x");h(this,"y");h(this,"z");h(this,"vx");h(this,"vy");h(this,"vz");h(this,"life");h(this,"max");h(this,"size");h(this,"r");h(this,"g");h(this,"b");h(this,"tx");h(this,"ty");h(this,"out");h(this,"count",0);h(this,"cap");this.capacity=t;const e=()=>new Float32Array(t);this.x=e(),this.y=e(),this.z=e(),this.vx=e(),this.vy=e(),this.vz=e(),this.life=e(),this.max=e(),this.size=e(),this.r=e(),this.g=e(),this.b=e(),this.tx=e(),this.ty=e(),this.out=new Float32Array(t*lt),this.cap=t}spawn(t,e,o,i,r,n,a,c,u,l,f,d=NaN,p=NaN){if(this.count>=this.cap)return;const b=this.count++;this.x[b]=t,this.y[b]=e,this.z[b]=o,this.vx[b]=i,this.vy[b]=r,this.vz[b]=n,this.life[b]=this.max[b]=a,this.size[b]=c,this.r[b]=u,this.g[b]=l,this.b[b]=f,this.tx[b]=d,this.ty[b]=p}step(t,e,o,i,r){let n=0;const a=Math.exp(-r*t);for(;n<this.count;){if(this.life[n]-=t,this.life[n]<=0){this.kill(n);continue}if(this.tx[n]===this.tx[n]){const c=1-Math.exp(-t*9);this.x[n]+=(this.tx[n]-this.x[n])*c,this.y[n]+=(this.ty[n]-this.y[n])*c,this.z[n]+=(.9-this.z[n])*c}else this.vx[n]=this.vx[n]*a+e*i*t,this.vy[n]=this.vy[n]*a+o*i*t,this.vz[n]=this.vz[n]*a-i*.6*t,this.x[n]+=this.vx[n]*t,this.y[n]+=this.vy[n]*t,this.z[n]+=this.vz[n]*t,this.z[n]<.15&&(this.z[n]=.15,this.vz[n]=Math.abs(this.vz[n])*.35,this.vx[n]*=.6,this.vy[n]*=.6);n++}return this.count}kill(t){const e=--this.count;t!==e&&(this.x[t]=this.x[e],this.y[t]=this.y[e],this.z[t]=this.z[e],this.vx[t]=this.vx[e],this.vy[t]=this.vy[e],this.vz[t]=this.vz[e],this.life[t]=this.life[e],this.max[t]=this.max[e],this.size[t]=this.size[e],this.r[t]=this.r[e],this.g[t]=this.g[e],this.b[t]=this.b[e],this.tx[t]=this.tx[e],this.ty[t]=this.ty[e])}pack(t){const e=this.out;for(let o=0;o<this.count;o++){const i=this.life[o]/this.max[o],r=o*lt;e[r]=this.x[o],e[r+1]=this.y[o],e[r+2]=this.z[o],e[r+3]=this.size[o]*(t?.4+.6*i:1),e[r+4]=this.r[o],e[r+5]=this.g[o],e[r+6]=this.b[o],e[r+7]=Math.min(1,i*2.5)}return this.count}clear(){this.count=0}}const G=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,Jt=`
uniform sampler2D u_field;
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

float heightF(vec2 g, vec4 F) {
  float c = F.r;
  float s = shapeOf(c);
  float d = F.g / max(c, 1e-3) * u_maxDepth;
  float h = d * s;
  float gr = F.a / max(c, 1e-3);
  if (gr > 0.02 && u_iso.z > 0.0) {
    // packed granules: jittered cellular pebbles at a scale off the sim grid, so piles never read as a lattice
    vec2 pg = g * 1.27 + vec2(0.0, 0.37);
    vec2 ip = floor(pg), fp = fract(pg);
    float best = 9.0, r2 = 1.0;
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
      vec2 o = vec2(float(i), float(j));
      vec2 hc = ip + o;
      float hx = fract(sin(dot(hc, vec2(127.1, 311.7))) * 43758.5453);
      float hy = fract(sin(dot(hc, vec2(269.5, 183.3))) * 43758.5453);
      vec2 d = o + vec2(hx, hy) * 0.72 + 0.14 - fp;
      float rr = 0.42 + 0.16 * hx;
      float q = dot(d, d) / (rr * rr);
      if (q < best) { best = q; r2 = rr; }
    }
    float dome = sqrt(max(0.0, 1.0 - best));
    h += gr * s * (dome * (0.55 + r2) - 0.45) * u_iso.z;
  }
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
`,We=`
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
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float t = 0.3 * (0.55 + 0.9 * ign);
  for (int k = 0; k < 16; k++) {
    if (k >= u_shadowSteps) break;
    vec3 q = p + L * t;
    if (q.z > u_maxDepth + 1.5) break;
    float hq = heightLin(q.xy, 0.0);
    res = min(res, smoothstep(-0.25, 0.55, (q.z - hq) / (0.12 + 0.22 * t)));
    t *= 1.42;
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
`,At=`
vec3 aces(vec3 x) {
  const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}
vec3 toSRGB(vec3 c) { return pow(c, vec3(1.0 / 2.2)); }
`;function Ei(s){return`${G}#define STYLE ${s}
${Jt}
uniform mat4 u_viewProj;
layout(location = 0) in vec2 a_g;
out vec2 v_g;
void main() {
  v_g = a_g;
  float h = heightAt(a_g);
  gl_Position = u_viewProj * vec4(a_g.x, -a_g.y, h, 1.0);
}`}function Ai(s,t){return`${G}#define STYLE ${s}
${t?"#define DIRECT 1":""}
${Jt}
#if STYLE == 2
uniform sampler2D u_occ;
float shadowH(vec2 g, float lod) {
  float o = textureLod(u_occ, g / u_grid, lod).r;
  return max(heightLin(g, lod), smoothstep(0.15, 0.7, o) * 1.15 * inside(g));
}
#else
float shadowH(vec2 g, float lod) { return heightLin(g, lod); }
#endif
#define heightLin shadowH
${We}
#undef heightLin
${At}
uniform vec4 u_mA[8];  // albedo.rgb, metal
uniform vec4 u_mB[8];  // rough, emit, special, sss
uniform vec3 u_mE[8];  // emissive colour
uniform vec4 u_plate;  // albedo grey, metal, rough, brightness
uniform float u_heatView;
const vec3 CRYSTALS[4] = vec3[4](vec3(0.16, 0.48, 0.74), vec3(0.14, 0.62, 0.50), vec3(0.40, 0.32, 0.76), vec3(0.60, 0.66, 0.74));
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

void main() {
  vec2 g = v_g;
  vec4 F = fieldB(g);
  float h = heightF(g, F);
  // gradient from three samples on a triangle centred on g (least-squares plane fit): one fewer
  // reconstruction than central differences, still unbiased, so the shading stays on the silhouette
  float e = 0.3;
  const vec2 D0 = vec2(1.0, 0.0), D1 = vec2(-0.5, 0.8660254), D2 = vec2(-0.5, -0.8660254);
  vec2 gr = (heightAt(g + D0 * e) * D0 + heightAt(g + D1 * e) * D1 + heightAt(g + D2 * e) * D2) * (2.0 / (3.0 * e));
  vec3 N = normalize(vec3(-gr.x, gr.y, 1.0));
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
#if STYLE != 1
      // metal: each growth direction (the lineage's identity) is its own alloy; tolerance shifts the shade.
      // Blended in RGB, so neighbouring lineages meet as alloys rather than through the colour wheel.
      al = ALLOYS[gn & 7] * (0.84 + 0.08 * float((gn >> 3) & 3));
#endif
    }
    if (sp > 0.5 && sp < 1.5) {
      wCrystal += w;
      // lattice genes keep their identity colour, as in v1 to v3 (ice, mint, violet, white)
      al = CRYSTALS[int(A.b * 255.0 + 0.5) & 3];
    }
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
    wCrystal /= wsum; wRepl /= wsum;
    mw = smoothstep(0.0, 0.35, s);
  }
  if (wRepl > 0.0) {
    float hue = atan(hueS, hueC) / 6.2832;
#if STYLE == 1
    alb = mix(alb, hue2rgb(hue) * 0.85 + 0.1, wRepl);
#endif
  }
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

  float ao = fieldAO(g, h);
  float sh = u_shadowSteps > 0 ? softShadow(vec3(g, h + 0.06)) : 1.0;
  float heatS = F.b;
  float glowL = fieldLin(g, 3.2).b;
  vec3 plate = plateColor(g, V, sh, ao);
  plate += vec3(1.0, 0.38, 0.1) * glowL * 0.3;
  vec3 col = plate;

  if (mw > 0.0) {
    vec3 m;
    float NoV = max(dot(N, V), 0.0);
#if STYLE == 1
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
    m = mix(behind, body, alpha);
    m += emitC * (0.6 + heatS);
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
}`}const wi=`
uniform sampler2D u_occ;
float shadowH(vec2 g, float lod) {
  float o = textureLod(u_occ, g / u_grid, lod).r;
  return max(heightLin(g, lod), smoothstep(0.15, 0.7, o) * 1.15 * inside(g));
}
#define heightLin shadowH
${We}
#undef heightLin
`,_i=`${G}
uniform mat4 u_viewProj;
uniform float u_time;
uniform int u_kind; // mesh kind: 0 bead, 1 crystal, 2 node, 3 bot, 4 heater, 5 bond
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
  vec3 wp = vec3(a_i0.x + 0.5 + jit.x + local.x, -(a_i0.y + 0.5 + jit.y) + local.y, local.z + zoff + bob);
  v_wp = wp;
  v_n = R * a_nrm;
  v_lp = a_pos;
  v_i1 = a_i1;
  v_p = p;
  gl_Position = u_viewProj * vec4(wp, 1.0);
}`,Ri=`${G}
${Jt}
${wi}
${At}
uniform vec4 u_mA[8];
uniform vec4 u_mB[8];
uniform vec3 u_mE[8];
uniform int u_kind;
uniform int u_direct;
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
  float heat = clamp((v_i1.w - 0.35) * 1.6, 0.0, 1.0);
  col += blackbody(heat) * heat;
  col += (1.0 - v_p) * alb * 2.0; // assembling matter glows
  if (u_direct == 1) col = toSRGB(aces(col * 1.1));
  o = vec4(col, 1.0);
}`,Ee=`${G}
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
}`,Mi=`${G}
in vec2 v_uv;
in vec4 v_c;
in vec3 v_wp;
out vec4 o;
void main() {
  float r2 = dot(v_uv, v_uv);
  if (r2 > 1.0) discard;
  float core = exp(-r2 * 7.0);
  float halo = (1.0 - r2) * 0.25;
  o = vec4(v_c.rgb * (core * 3.0 + halo) * v_c.a, 0.0);
}`,Ti=`${G}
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
${At}
void main() {
  float r2 = dot(v_uv, v_uv);
  if (r2 > 1.0) discard;
  vec3 V = normalize(u_eye - v_wp);
  vec3 N = normalize(u_camR * v_uv.x + u_camU * v_uv.y + V * sqrt(1.0 - r2));
  vec3 L = u_lightDir;
  vec3 H = normalize(L + V);
  float d = max(dot(N, L), 0.0);
  float s = pow(max(dot(N, H), 0.0), 40.0);
  float fr = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  vec3 col = v_c.rgb * (0.12 + d * 0.9 * u_lightCol) + u_lightCol * s * 2.0 + v_c.rgb * fr * 0.5;
  if (u_direct == 1) col = toSRGB(aces(col));
  o = vec4(col, v_c.a);
}`,Tt=`${G}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,Si=`${G}
uniform int u_style;
uniform int u_direct;
in vec2 v_uv;
out vec4 o;
${At}
void main() {
  vec3 top = u_style == 1 ? vec3(0.004, 0.016, 0.02) : vec3(0.012, 0.014, 0.02);
  vec3 bot = u_style == 1 ? vec3(0.002, 0.006, 0.008) : vec3(0.004, 0.005, 0.008);
  vec3 c = mix(bot, top, v_uv.y);
  if (u_direct == 1) c = toSRGB(aces(c));
  o = vec4(c, 1.0);
}`,Li=`${G}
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
}`,Fi=`${G}
uniform sampler2D u_src;
uniform vec2 u_dir;
in vec2 v_uv;
out vec4 o;
void main() {
  vec3 c = texture(u_src, v_uv).rgb * 0.227;
  c += (texture(u_src, v_uv + u_dir * 1.385).rgb + texture(u_src, v_uv - u_dir * 1.385).rgb) * 0.316;
  c += (texture(u_src, v_uv + u_dir * 3.231).rgb + texture(u_src, v_uv - u_dir * 3.231).rgb) * 0.07;
  o = vec4(c, 1.0);
}`,ki=`${G}
uniform sampler2D u_scene;
uniform sampler2D u_bloom1;
uniform sampler2D u_bloom2;
uniform float u_bloom;
uniform float u_exposure;
in vec2 v_uv;
out vec4 o;
${At}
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
}`,Xt=[{name:"Low",pixelRatio:1,density:1,shadowSteps:5,bloom:!1,detail:0,shards:250,sparks:300},{name:"Medium",pixelRatio:1.6,density:2,shadowSteps:7,bloom:!0,detail:.6,shards:600,sparks:700},{name:"High",pixelRatio:2,density:3,shadowSteps:9,bloom:!0,detail:1,shards:1e3,sparks:1200},{name:"Ultra",pixelRatio:0,density:3,shadowSteps:11,bloom:!0,detail:1,shards:1600,sparks:2e3}],St=8,Ae=[-1,-1,0,1,2,3,4];function Di(s){let t=s*2654435761>>>0;return t^=t>>>15,t=Math.imul(t,2246822519)>>>0,t^=t>>>13,(t>>>8)/16777216}class Ci{constructor(t,e,o,i,r="metal"){h(this,"kind","engine");h(this,"view");h(this,"heatView",!1);h(this,"fieldF");h(this,"fieldHalf",!0);h(this,"lost",!1);h(this,"onLost",null);h(this,"onRestored",null);h(this,"style");h(this,"gl");h(this,"hdr",!1);h(this,"direct",!1);h(this,"vs");h(this,"occ");h(this,"levelApplied",-1);h(this,"time",0);h(this,"touch",{x:0,y:0,s:0,on:!1});h(this,"shards");h(this,"sparks");h(this,"frameMs",0);h(this,"uploadMs",0);h(this,"drawCalls",0);h(this,"tris",0);h(this,"instCount",0);h(this,"restores",0);h(this,"P",{});h(this,"texField");h(this,"texAttr");h(this,"texOcc");h(this,"quad");h(this,"relief",new Map);h(this,"micro",[]);h(this,"instBuf");h(this,"instF32");h(this,"instU8");h(this,"instAB");h(this,"kindCount",new Int32Array(6));h(this,"kindOff",new Int32Array(6));h(this,"partVao");h(this,"partBuf");h(this,"scene",null);h(this,"bloomA",[]);h(this,"bloomB",[]);h(this,"mats");this.canvas=t,this.gw=e,this.gh=o,this.quality=i,this.view=new vi(e,o),this.style=ge[r],this.mats=xe(this.style),this.vs=new bi(e,o),this.fieldF=new Float32Array(e*o*4),this.applyStyleShapes(),this.occ=new Uint8Array(e*o);const n=e*o*3;this.instAB=new ArrayBuffer(n*20),this.instF32=new Float32Array(this.instAB),this.instU8=new Uint8Array(this.instAB),this.shards=new ye(1600),this.sparks=new ye(2e3);const a=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!a)throw new Error("WebGL 2 unavailable");this.initGL(a),t.addEventListener("webglcontextlost",c=>{c.preventDefault(),this.lost=!0,this.onLost?.()}),t.addEventListener("webglcontextrestored",()=>{try{this.initGL(a),this.lost=!1,this.restores++,this.levelApplied=-1,this.onRestored?.()}catch(c){console.warn("engine rebuild failed",c)}})}applyStyleShapes(){this.vs.shapes=this.style.mats.map(t=>t?t.shape:{depth:0,cover:0,grain:0}),this.vs.maxDepth=this.style.maxDepth}setStyle(t){this.style.id!==t&&(this.style=ge[t],this.mats=xe(this.style),this.applyStyleShapes(),this.vs.lastTick=-1,this.buildPrograms())}initGL(t){this.gl=t,this.relief.clear();const e=t.getExtension("EXT_color_buffer_float")||t.getExtension("EXT_color_buffer_half_float");this.hdr=!!e,this.direct=!this.hdr,this.buildPrograms();const o=(n,a,c,u,l,f,d=t.UNSIGNED_BYTE)=>{const p=t.createTexture();return t.bindTexture(t.TEXTURE_2D,p),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,l?f?t.LINEAR_MIPMAP_LINEAR:t.LINEAR:t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,l?t.LINEAR:t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,c,n,a,0,u,d,null),f&&t.generateMipmap(t.TEXTURE_2D),p};t.pixelStorei(t.UNPACK_ALIGNMENT,1),this.fieldHalf=this.hdr,this.texField=this.fieldHalf?o(this.gw,this.gh,t.RGBA16F,t.RGBA,!0,!0,t.FLOAT):o(this.gw,this.gh,t.RGBA8,t.RGBA,!0,!0),this.texAttr=o(this.gw,this.gh,t.RGBA8,t.RGBA,!1,!1),this.texOcc=o(this.gw,this.gh,t.R8,t.RED,!0,!0),this.quad=t.createVertexArray(),t.bindVertexArray(this.quad);const i=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,i),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),this.instBuf=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,this.instBuf),t.bufferData(t.ARRAY_BUFFER,this.instAB.byteLength,t.DYNAMIC_DRAW),this.micro=yi().map(n=>{const a=t.createVertexArray();t.bindVertexArray(a);const c=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,c),t.bufferData(t.ARRAY_BUFFER,n.pos,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,0,0);const u=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,u),t.bufferData(t.ARRAY_BUFFER,n.nrm,t.STATIC_DRAW),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,0,0);const l=t.createBuffer();return t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,l),t.bufferData(t.ELEMENT_ARRAY_BUFFER,n.idx,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,this.instBuf),t.enableVertexAttribArray(2),t.vertexAttribDivisor(2,1),t.enableVertexAttribArray(3),t.vertexAttribDivisor(3,1),{vao:a,count:n.idx.length}}),this.partVao=t.createVertexArray(),t.bindVertexArray(this.partVao);const r=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,r),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),this.partBuf=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,this.partBuf),t.bufferData(t.ARRAY_BUFFER,2e3*lt*4,t.DYNAMIC_DRAW),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,lt*4,0),t.vertexAttribDivisor(1,1),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,4,t.FLOAT,!1,lt*4,16),t.vertexAttribDivisor(2,1),t.bindVertexArray(null),this.scene=null,this.bloomA=[],this.bloomB=[]}buildPrograms(){const t=this.gl,e=be[this.style.id];for(const o of Object.values(this.P))t.deleteProgram(o.prog);this.P={surface:C(t,Ei(e),Ai(e,this.direct),"surface"),nano:C(t,_i,Ri,"nano"),spark:C(t,Ee,Mi,"spark"),shard:C(t,Ee,Ti,"shard"),bg:C(t,Tt,Si,"bg"),bright:C(t,Tt,Li,"bright"),blur:C(t,Tt,Fi,"blur"),comp:C(t,Tt,ki,"composite")}}reliefMesh(t){const e=this.relief.get(t);if(e)return e;const o=this.gl,i=gi(-St,-St,this.gw+St,this.gh+St,t),r=o.createVertexArray();o.bindVertexArray(r);const n=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,n),o.bufferData(o.ARRAY_BUFFER,i.pos,o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0);const a=o.createBuffer();o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,a),o.bufferData(o.ELEMENT_ARRAY_BUFFER,i.idx,o.STATIC_DRAW),o.bindVertexArray(null);const c={vao:r,count:i.idx.length,type:o.UNSIGNED_INT};return this.relief.set(t,c),c}get level(){return Xt[this.quality.level]}resize(t,e,o,i=0,r=0,n=0,a=0){this.view.layout(t,e,o,i,r,n,a),this.canvas.style.width=`${t}px`,this.canvas.style.height=`${e}px`,this.levelApplied=-1}freeT(t){if(!t)return;const e=this.gl;e.deleteFramebuffer(t.fb),e.deleteTexture(t.tex),t.depth&&e.deleteRenderbuffer(t.depth)}makeT(t,e,o){const i=this.gl,r=i.createTexture();i.bindTexture(i.TEXTURE_2D,r),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texImage2D(i.TEXTURE_2D,0,i.RGBA16F,t,e,0,i.RGBA,i.HALF_FLOAT,null);const n=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,n),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,r,0);let a=null;o&&(a=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,a),i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_COMPONENT24,t,e),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,a));const c=i.checkFramebufferStatus(i.FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE;i.bindFramebuffer(i.FRAMEBUFFER,null);const u={fb:n,tex:r,depth:a,w:t,h:e};return c?u:(this.freeT(u),null)}applyQuality(){const t=this.quality.level;if(t===this.levelApplied)return;this.levelApplied=t;const e=Xt[t],o=this.view,i=e.pixelRatio===0?o.dpr:Math.min(o.dpr,e.pixelRatio),r=Math.max(1,Math.round(o.cssW*i)),n=Math.max(1,Math.round(o.cssH*i));if((this.canvas.width!==r||this.canvas.height!==n)&&(this.canvas.width=r,this.canvas.height=n),this.freeT(this.scene),this.bloomA.forEach(a=>this.freeT(a)),this.bloomB.forEach(a=>this.freeT(a)),this.scene=null,this.bloomA=[],this.bloomB=[],this.hdr)if(this.scene=this.makeT(r,n,!0),!this.scene)this.hdr=!1,this.direct=!0,this.buildPrograms();else for(const a of[2,4,8]){const c=this.makeT(Math.max(1,Math.round(r/a)),Math.max(1,Math.round(n/a)),!1),u=this.makeT(Math.max(1,Math.round(r/a)),Math.max(1,Math.round(n/a)),!1);c&&u&&(this.bloomA.push(c),this.bloomB.push(u))}this.shards.cap=Math.min(this.shards.capacity,e.shards),this.sparks.cap=Math.min(this.sparks.capacity,e.sparks)}snap(){this.vs.lastTick=-1}setTouch(t,e,o){this.touch.on=o,o&&(this.touch.x=t,this.touch.y=e)}spawnEvents(t){const e=this.vs.events,o=this.style,i=this.level,r=Math.min(e.count,i.shards>500?140:60);for(let a=0;a<r;a++){const c=e.count<=r?a:Math.floor(a*e.count/r),u=e.x[c]+.5,l=e.y[c]+.5,f=e.mat[c],d=o.mats[f]?.albedo??[1,1,1];if(e.kind[c]===Ge){const p=f===m.REPLICATOR?1:2;for(let y=0;y<p;y++){const v=Math.random()*Math.PI*2,x=2+Math.random()*5;this.shards.spawn(u,l,1.2,Math.cos(v)*x,Math.sin(v)*x-2,3+Math.random()*5,.7+Math.random()*.8,.16+Math.random()*.18,d[0],d[1],d[2])}t.temp[e.y[c]*t.w+e.x[c]]>.6&&this.sparks.spawn(u,l,1.5,(Math.random()-.5)*6,-3-Math.random()*4,2+Math.random()*3,.5+Math.random()*.5,.35,1,.45,.12)}else if(e.kind[c]===qe){const p=Math.random()*Math.PI*2,b=2+Math.random()*2.5;this.sparks.spawn(u+Math.cos(p)*b,l+Math.sin(p)*b,2.5,0,0,0,.32,.4,d[0]*.9+.2,d[1]*.9+.2,d[2]*.9+.2,u,l)}}const n=this.vs.field;for(let a=0;a<24;a++){const c=Math.random()*t.n|0;if(n[c*4+2]>170&&Math.random()<.5){const u=t.params.gx,l=t.params.gy;this.sparks.spawn(c%t.w+Math.random(),(c/t.w|0)+Math.random(),1+Math.random()*2,-u*3+(Math.random()-.5)*2,-l*3-Math.random()*3-(l===0?2:0),1+Math.random()*2,.8+Math.random()*.9,.22,1,.42+Math.random()*.2,.1)}}}packInstances(t){const e=this.vs,o=e.presence,i=e.visMat,r=this.gw,n=t.n,a=this.kindCount;a.fill(0);for(let p=0;p<n;p++){const b=i[p];if(b===0||o[p]<.02)continue;const y=Ae[b];if(!(y<0)&&(a[y]++,b===m.MESH)){const x=p%r+1<r?t.type[p+1]:0,g=p+r<n?t.type[p+r]:0;(x===m.MESH||x===m.WALL)&&a[5]++,(g===m.MESH||g===m.WALL)&&a[5]++}}let c=0;for(let p=0;p<6;p++)this.kindOff[p]=c,c+=a[p];const u=this.kindOff.slice(),l=this.instF32,f=this.instU8,d=(p,b,y,v,x,g,_)=>{const E=u[p]++;l[E*5]=b,l[E*5+1]=y,l[E*5+2]=v,l[E*5+3]=x;const A=E*20+16;f[A]=_,f[A+1]=t.energy[g],f[A+2]=t.gene[g],f[A+3]=Math.min(255,t.temp[g]*255)|0};for(let p=0;p<n;p++){const b=i[p];if(b===0||o[p]<.02)continue;const y=Ae[b];if(y<0)continue;const v=p%r,x=p/r|0;if(d(y,v,x,o[p],Di(p),p,b),b===m.MESH){const g=v+1<r?t.type[p+1]:0,_=p+r<n?t.type[p+r]:0;(g===m.MESH||g===m.WALL)&&d(5,v,x,o[p],0,p,b),(_===m.MESH||_===m.WALL)&&d(5,v,x,o[p],-Math.PI/2,p,b)}}return c}bindCommon(t){const e=this.gl,o=t.u,i=this.style,r=this.level;e.useProgram(t.prog),e.uniformMatrix4fv(o.u_viewProj,!1,this.view.viewProj),e.uniform2f(o.u_grid,this.gw,this.gh),e.uniform1f(o.u_maxDepth,i.maxDepth),e.uniform4fv(o.u_iso,i.iso),e.uniform4f(o.u_touch,this.touch.x,this.touch.y,this.touch.s,3.5),e.uniform1f(o.u_time,this.time),e.uniform3fv(o.u_eye,this.view.eye),e.uniform3fv(o.u_lightDir,i.light.dir),e.uniform3fv(o.u_lightCol,i.light.color),e.uniform1f(o.u_detail,r.detail),e.uniform1i(o.u_shadowSteps,r.shadowSteps),e.uniform4fv(o.u_mA,this.mats.A),e.uniform4fv(o.u_mB,this.mats.B),e.uniform3fv(o.u_mE,this.mats.E),e.uniform4fv(o.u_plate,i.plate),e.uniform1i(o.u_direct,this.direct?1:0),e.uniform1f(o.u_heatView,this.heatView?1:0),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.texField),e.uniform1i(o.u_field,0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,this.texAttr),e.uniform1i(o.u_attr,1),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,this.texOcc),e.uniform1i(o.u_occ,2)}draw(t,e,o){const i=this.gl;if(this.lost||i.isContextLost())return;const r=performance.now();this.applyQuality();const n=this.level,a=Math.min(Math.max(o,0),100)/1e3;this.time=(this.time+a)%3600,this.touch.s+=((this.touch.on?1:0)-this.touch.s)*(1-Math.exp(-a*14)),this.vs.update(t,Math.min(o,100))?(this.shards.clear(),this.sparks.clear()):this.spawnEvents(t);const u=this.vs.presence;for(let S=0;S<this.occ.length;S++)this.occ[S]=u[S]*255|0;if(i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,this.texField),this.fieldHalf){const S=this.vs.field,M=this.fieldF;for(let w=0;w<S.length;w++)M[w]=S[w]*(1/255);i.texSubImage2D(i.TEXTURE_2D,0,0,0,this.gw,this.gh,i.RGBA,i.FLOAT,this.fieldF)}else i.texSubImage2D(i.TEXTURE_2D,0,0,0,this.gw,this.gh,i.RGBA,i.UNSIGNED_BYTE,this.vs.field);i.generateMipmap(i.TEXTURE_2D),i.bindTexture(i.TEXTURE_2D,this.texAttr),i.texSubImage2D(i.TEXTURE_2D,0,0,0,this.gw,this.gh,i.RGBA,i.UNSIGNED_BYTE,this.vs.attr);const l=this.style.id==="nano";l&&(i.bindTexture(i.TEXTURE_2D,this.texOcc),i.texSubImage2D(i.TEXTURE_2D,0,0,0,this.gw,this.gh,i.RED,i.UNSIGNED_BYTE,this.occ),i.generateMipmap(i.TEXTURE_2D));let f=0;l&&(f=this.packInstances(t),i.bindBuffer(i.ARRAY_BUFFER,this.instBuf),i.bufferSubData(i.ARRAY_BUFFER,0,this.instU8,0,f*20)),this.instCount=f,this.shards.step(a,t.params.gx,t.params.gy,14,1.2),this.sparks.step(a,t.params.gx,t.params.gy,2,1.8);const d=this.shards.pack(!1),p=this.sparks.pack(!0);this.uploadMs=performance.now()-r;const b=this.view;b.update();const y=b.viewM,v=[y[0],y[4],y[8]],x=[y[1],y[5],y[9]],g=this.scene;i.bindFramebuffer(i.FRAMEBUFFER,g?g.fb:null),i.viewport(0,0,this.canvas.width,this.canvas.height),i.disable(i.BLEND),i.disable(i.DEPTH_TEST),i.depthMask(!0),i.clear(i.DEPTH_BUFFER_BIT);let _=0,E=0;i.useProgram(this.P.bg.prog),i.uniform1i(this.P.bg.u.u_style,be[this.style.id]),i.uniform1i(this.P.bg.u.u_direct,this.direct?1:0),i.bindVertexArray(this.quad),i.drawArrays(i.TRIANGLE_STRIP,0,4),_++,i.enable(i.DEPTH_TEST),i.depthFunc(i.LEQUAL);const A=this.reliefMesh(n.density);if(this.bindCommon(this.P.surface),i.bindVertexArray(A.vao),i.drawElements(i.TRIANGLES,A.count,A.type,0),_++,E+=A.count/3,l&&f>0){const S=this.P.nano;this.bindCommon(S);for(let M=0;M<6;M++){const w=this.kindCount[M];if(!w)continue;const R=this.micro[M];i.bindVertexArray(R.vao),i.bindBuffer(i.ARRAY_BUFFER,this.instBuf);const T=this.kindOff[M]*20;i.vertexAttribPointer(2,4,i.FLOAT,!1,20,T),i.vertexAttribPointer(3,4,i.UNSIGNED_BYTE,!0,20,T+16),i.uniform1i(S.u.u_kind,M),i.drawElementsInstanced(i.TRIANGLES,R.count,i.UNSIGNED_SHORT,0,w),_++,E+=R.count/3*w}}if(d+p>0){i.bindVertexArray(this.partVao),i.bindBuffer(i.ARRAY_BUFFER,this.partBuf);const S=(M,w,R)=>{i.bufferSubData(i.ARRAY_BUFFER,0,M.out,0,w*lt),i.useProgram(R.prog),i.uniformMatrix4fv(R.u.u_viewProj,!1,b.viewProj),i.uniform3fv(R.u.u_camR,v),i.uniform3fv(R.u.u_camU,x),i.uniform3fv(R.u.u_eye,b.eye),i.uniform3fv(R.u.u_lightDir,this.style.light.dir),i.uniform3fv(R.u.u_lightCol,this.style.light.color),i.uniform1i(R.u.u_direct,this.direct?1:0),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,w),_++,E+=w*2};d&&(i.enable(i.BLEND),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA),S(this.shards,d,this.P.shard)),p&&(i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE),i.depthMask(!1),S(this.sparks,p,this.P.spark),i.depthMask(!0)),i.disable(i.BLEND)}if(i.disable(i.DEPTH_TEST),g){const S=n.bloom&&this.bloomA.length===3;if(i.bindVertexArray(this.quad),S){const w=(F,$e,Ut,Xe)=>{i.bindFramebuffer(i.FRAMEBUFFER,Ut.fb),i.viewport(0,0,Ut.w,Ut.h),i.useProgram(F.prog),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,$e),i.uniform1i(F.u.u_src,0),Xe(F.u),i.drawArrays(i.TRIANGLE_STRIP,0,4),_++},[R,T,L]=this.bloomA,[,D,B]=this.bloomB;w(this.P.bright,g.tex,R,F=>i.uniform2f(F.u_texel,.5/g.w,.5/g.h)),w(this.P.blur,R.tex,T,F=>i.uniform2f(F.u_dir,1/R.w,0)),w(this.P.blur,T.tex,D,F=>i.uniform2f(F.u_dir,1/T.w,0)),w(this.P.blur,D.tex,T,F=>i.uniform2f(F.u_dir,0,1/T.h)),w(this.P.blur,T.tex,L,F=>i.uniform2f(F.u_dir,1/T.w,0)),w(this.P.blur,L.tex,B,F=>i.uniform2f(F.u_dir,0,1/L.h)),w(this.P.blur,B.tex,L,F=>i.uniform2f(F.u_dir,2/L.w,0)),w(this.P.blur,L.tex,B,F=>i.uniform2f(F.u_dir,0,2/L.h))}i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,this.canvas.width,this.canvas.height);const M=this.P.comp;i.useProgram(M.prog),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,g.tex),i.uniform1i(M.u.u_scene,0),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,S?this.bloomA[1].tex:g.tex),i.uniform1i(M.u.u_bloom1,1),i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,S?this.bloomB[2].tex:g.tex),i.uniform1i(M.u.u_bloom2,2),i.uniform1f(M.u.u_bloom,S?this.style.bloom:0),i.uniform1f(M.u.u_exposure,this.style.exposure),i.drawArrays(i.TRIANGLE_STRIP,0,4),_++}i.bindVertexArray(null),this.drawCalls=_,this.tris=Math.round(E),this.frameMs=performance.now()-r}stats(){return{renderer:"engine",engine:"v4",style:this.style.id,quality:this.level.name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],hdr:this.hdr,draws:this.drawCalls,triangles:this.tris,instances:this.instCount,shards:this.shards.count,sparks:this.sparks.count,cpuMs:Math.round(this.frameMs*100)/100,uploadMs:Math.round(this.uploadMs*100)/100,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const Pi="morph",Ct="saves";function Bi(){return new Promise((s,t)=>{const e=indexedDB.open(Pi,1);e.onupgradeneeded=()=>{e.result.objectStoreNames.contains(Ct)||e.result.createObjectStore(Ct,{keyPath:"id"})},e.onsuccess=()=>s(e.result),e.onerror=()=>t(e.error??new Error("IndexedDB unavailable"))})}async function Bt(s,t){const e=await Bi();try{return await new Promise((o,i)=>{const r=e.transaction(Ct,s),n=t(r.objectStore(Ct));r.oncomplete=()=>o(n.result),r.onerror=()=>i(r.error??new Error("Storage error")),r.onabort=()=>i(r.error??new Error("Storage aborted (quota?)"))})}finally{e.close()}}const we=s=>Bt("readwrite",t=>t.put(s)).then(()=>{}),Ui=s=>Bt("readonly",t=>t.get(s)),Ni=s=>Bt("readwrite",t=>t.delete(s)).then(()=>{});async function Ii(){return(await Bt("readonly",t=>t.getAll())??[]).map(({bytes:t,...e})=>({...e,size:t.byteLength})).sort((t,e)=>e.createdAt.localeCompare(t.createdAt))}async function zi(){try{return await navigator.storage?.persist?.()??!1}catch{return!1}}const V=s=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`,Q={zoomOut:V('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M8 11h6"/>'),expand:V('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),collapse:V('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),draw:V('<path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16l-1 4z"/>'),erase:V('<path d="M7 21h10M5 15l7-7 6 6-5 5H9z"/><path d="M12 8l3-3 6 6-3 3"/>'),cut:V('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>'),heat:V('<path d="M12 22a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-3-2 2-3 4-3 7a6 6 0 0 0 6 6z"/>'),cool:V('<path d="M12 2v20M4.9 6l14.2 12M19.1 6L4.9 18M9 4l3 2 3-2M9 20l3-2 3 2"/>'),push:V('<path d="M5 12h14M13 6l6 6-6 6"/>'),play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l13-7.5z"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',step:V('<path d="M6 5v14l9-7zM18 5v14"/>'),reset:V('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),menu:V('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>')},Gt=1e3/60,_e=16,Oi=70,Lt=[.25,.5,1,2,4],Vi=[m.FEED,m.CRYSTAL,m.MESH,m.REPLICATOR,m.WALL,m.HEATER],Hi={[m.FEED]:"radial-gradient(circle at 35% 30%, #d9b27a, #8a6438)",[m.CRYSTAL]:"linear-gradient(135deg, #e8fbff 0%, #6fdcff 45%, #2a6f9c 100%)",[m.MESH]:"linear-gradient(160deg, #f2eeff 0%, #a497d8 40%, #4b3f82 100%)",[m.REPLICATOR]:`radial-gradient(circle at 40% 40%, #fff 0 12%, rgb(${Ie(2).map(s=>s|0).join(",")}) 30%, #12331f 100%)`,[m.WALL]:"linear-gradient(160deg, #5c6478, #2a3040)",[m.HEATER]:"radial-gradient(circle at 50% 50%, #fff3c0 0 10%, #ff9a30 35%, #ff2d55 100%)"},Gi=2500,qi=2,Re="morph.v4.renderer",Me="morph.quality";function Te(s){try{return localStorage.getItem(s)}catch{return null}}function Se(s,t){try{localStorage.setItem(s,t)}catch{}}const Yi=[{id:"draw",label:"Draw"},{id:"erase",label:"Erase"},{id:"cut",label:"Cut"},{id:"heat",label:"Heat"},{id:"cool",label:"Cool"},{id:"push",label:"Push"}],k=(s,t=document)=>t.querySelector(s),P=s=>{const t=document.createElement("template");return t.innerHTML=s.trim(),t.content.firstElementChild};class Wi{constructor(t){h(this,"engine");h(this,"renderer");h(this,"quality",new Ps);h(this,"rendererPref","engine");h(this,"rebuilds",0);h(this,"restoreTimer",0);h(this,"rendererNote","");h(this,"immersive",!1);h(this,"tool","draw");h(this,"mat",m.FEED);h(this,"brush",2);h(this,"playing",!0);h(this,"speedIdx",2);h(this,"strokeCount",0);h(this,"replay",null);h(this,"dirty",!1);h(this,"fps",0);h(this,"stepMs",0);h(this,"drawMs",0);h(this,"frameTimes",[]);h(this,"acc",0);h(this,"last",0);h(this,"pointers",new Map);h(this,"touches",new Map);h(this,"gesture",null);h(this,"gestureLock",!1);h(this,"pendingStroke",null);h(this,"root");h(this,"toastTimer",0);h(this,"frame",t=>{const e=this.last?Math.min(t-this.last,250):Gt;this.last=t,this.frameTimes.push(e),this.frameTimes.length>240&&this.frameTimes.shift();const o=performance.now();if(this.replay)this.advanceReplay(Math.max(1,Lt[this.speedIdx]*4));else if(this.playing){this.acc+=e*Lt[this.speedIdx];let c=0;for(;this.acc>=Gt&&c<_e;)this.engine.tick(),this.acc-=Gt,c++;c===_e&&(this.acc=0),c>0&&(this.dirty=!0)}else this.engine.flush();const i=performance.now(),r=this.renderer.view.camera;r.update(e);const n=k("#zoom-reset");n.hidden===r.isZoomed&&(n.hidden=!r.isZoomed),this.quality.sample(e,t)&&this.syncMenu(),this.renderer.draw(this.replay?this.replay.world:this.engine.world,t,e);const a=performance.now();this.stepMs=this.stepMs*.9+(i-o)*.1,this.drawMs=this.drawMs*.9+(a-i)*.1,this.fps=this.fps*.95+1e3/Math.max(e,1)*.05,((this.engine.world.tick&15)===0||!this.playing)&&(k("#st-a").textContent=`tick ${this.engine.world.tick}`,k("#st-b").textContent=this.renderer.kind!=="classic"?`${this.fps.toFixed(0)} fps · ${this.quality.current.name}`:`${this.fps.toFixed(0)} fps`),requestAnimationFrame(this.frame)});t.innerHTML="",this.root=t,this.engine=new Dt(qt[0].id,1);const e=new URLSearchParams(location.search),o=e.get("renderer");this.rendererPref=Le(o)??Le(Te(Re))??"engine";const i=e.get("quality")??Te(Me)??"auto";this.quality.setMode(i==="auto"||!/^[0-3]$/.test(i)?"auto":Number(i)),this.renderer=this.makeRenderer(this.rendererPref),this.buildUI(t),this.onResize(),window.addEventListener("resize",()=>this.onResize()),window.visualViewport?.addEventListener("resize",()=>this.onResize()),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&this.autosave()}),window.addEventListener("pagehide",()=>void this.autosave()),setInterval(()=>void this.autosave(),15e3)}makeRenderer(t){const e=P('<canvas id="world" aria-label="Simulation canvas"></canvas>'),o=document.getElementById("world");o?o.replaceWith(e):this.root.prepend(e);const{w:i,h:r}=this.engine.world;let n;if(this.rendererNote="",t==="engine")try{const a=new Ci(e,i,r,this.quality,"metal");a.onLost=()=>this.onGpuLost(a,"engine"),a.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},n=a}catch(a){console.warn("MORPH Engine unavailable, using Classic",a),this.rendererNote="The MORPH Engine needs WebGL 2; using Classic.";const c=P('<canvas id="world" aria-label="Simulation canvas"></canvas>');e.replaceWith(c),n=new Rt(c,i,r)}else if(t==="living")try{const a=new hi(e,i,r,this.quality);a.onLost=()=>this.onGpuLost(a,"living"),a.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},n=a}catch(a){console.warn("v3 renderer unavailable, using Classic",a),this.rendererNote="Living graphics need WebGL 2; using Classic.";const c=P('<canvas id="world" aria-label="Simulation canvas"></canvas>');e.replaceWith(c),n=new Rt(c,i,r)}else if(t==="enhanced")try{const a=new Ys(e,i,r,this.quality);a.onLost=()=>{this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)},n=a}catch(a){console.warn("WebGL 2 renderer unavailable, using Classic",a),this.rendererNote="Enhanced graphics need WebGL 2; using Classic.";const c=P('<canvas id="world" aria-label="Simulation canvas"></canvas>');e.replaceWith(c),n=new Rt(c,i,r)}else n=new Rt(e,i,r);return this.renderer&&(n.view.camera.copyFrom(this.renderer.view.camera),n.heatView=this.renderer.heatView,this.renderer.dispose()),this.bindCanvas(n.canvas),n}onGpuLost(t,e){window.clearTimeout(this.restoreTimer),this.restoreTimer=window.setTimeout(()=>{this.renderer!==t||!t.lost||(this.rebuilds<qi?(this.rebuilds++,this.rendererNote="",this.switchRenderer(e,!1)):(this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)))},Gi)}switchRenderer(t,e=!0){this.rendererPref=t,e&&Se(Re,t),this.renderer=this.makeRenderer(t),this.onResize(),this.syncMenu()}setQuality(t){this.quality.setMode(t,performance.now()),Se(Me,String(t)),this.syncMenu()}setImmersive(t){this.immersive=t,document.body.classList.toggle("immersive",t),this.onResize()}buildUI(t){t.append(P(`<div class="hud-top">
        <button class="pill" id="exp-btn" aria-haspopup="dialog"><span id="exp-name"></span><span class="caret">▼</span></button>
        <div class="stats" id="stats" aria-live="off"><div id="st-a">tick 0</div><div id="st-b">-- fps</div></div>
        <button class="icon-btn" id="zoom-reset" aria-label="Reset zoom" hidden>${Q.zoomOut}</button>
        <button class="icon-btn" id="immersive-btn" aria-label="Immersive view">${Q.expand}</button>
        <button class="icon-btn" id="menu-btn" aria-label="Menu">${Q.menu}</button>
      </div>`),P(`<button class="icon-btn exit-immersive" id="exit-immersive" aria-label="Show controls">${Q.collapse}</button>`),P('<div class="replay-banner" id="replay-banner">Replaying…</div>'),P('<div class="toast" id="toast" role="status"></div>'),P('<div id="safe-probe" aria-hidden="true"></div>'));const e=P('<div class="dock" id="dock"></div>'),o=P('<div class="row mats" id="mats" role="toolbar" aria-label="Material"></div>');for(const n of Vi)o.append(P(`<button class="chip" data-mat="${n}" aria-pressed="false"><span class="sw" style="background:${Hi[n]}"></span>${te[n]}</button>`));const i=P('<div class="row tools" id="tools" role="toolbar" aria-label="Tools"></div>');for(const n of Yi)i.append(P(`<button class="tool" data-tool="${n.id}" aria-pressed="false">${Q[n.id]}<span>${n.label}</span></button>`));const r=P(`<div class="row transport">
      <button class="tbtn" id="reset-btn" aria-label="Reset experiment">${Q.reset}</button>
      <button class="tbtn" id="step-btn" aria-label="Single step">${Q.step}</button>
      <button class="tbtn primary" id="play-btn" aria-label="Pause"></button>
      <button class="tbtn" id="speed-btn" aria-label="Speed">1x</button>
      <button class="tbtn" id="brush-btn" aria-label="Brush size"><span class="brush-dot"></span></button>
    </div>`);e.append(o,i,r),t.append(e),t.append(P('<div class="scrim" id="scrim"></div>')),t.append(this.buildExperimentSheet(),this.buildMenuSheet()),k("#exp-btn").addEventListener("click",()=>this.openSheet("exp-sheet")),k("#menu-btn").addEventListener("click",()=>{this.refreshSlots(),this.syncMenu(),this.openSheet("menu-sheet")}),k("#scrim").addEventListener("click",()=>this.closeSheets()),k("#zoom-reset").addEventListener("click",()=>this.renderer.view.camera.reset()),k("#immersive-btn").addEventListener("click",()=>this.setImmersive(!0)),k("#exit-immersive").addEventListener("click",()=>this.setImmersive(!1)),o.addEventListener("click",n=>{const a=n.target.closest("[data-mat]");a&&(this.mat=Number(a.dataset.mat),this.tool="draw",this.syncControls())}),i.addEventListener("click",n=>{const a=n.target.closest("[data-tool]");a&&(this.tool=a.dataset.tool,this.syncControls())}),k("#play-btn").addEventListener("click",()=>{this.playing=!this.playing,this.syncControls()}),k("#step-btn").addEventListener("click",()=>{this.replay||(this.playing=!1,this.engine.tick(),this.dirty=!0,this.syncControls())}),k("#speed-btn").addEventListener("click",()=>{this.speedIdx=(this.speedIdx+1)%Lt.length,this.syncControls()}),k("#brush-btn").addEventListener("click",()=>{this.brush=this.brush%4+1,this.syncControls()}),k("#reset-btn").addEventListener("click",()=>this.loadExperiment(this.engine.experimentId,this.engine.seed)),this.syncControls()}buildExperimentSheet(){const t=P('<div class="sheet" id="exp-sheet" role="dialog" aria-label="Experiments"><div class="grab"></div><h2>Experiments</h2><div class="cards" id="exp-cards"></div></div>'),e=k("#exp-cards",t);return qt.forEach((o,i)=>{const r=P(`<button class="card" data-exp="${o.id}"><span class="t">${i+1}. ${o.name}</span><span class="d">${o.blurb}</span></button>`);r.addEventListener("click",()=>{this.loadExperiment(o.id,1),this.closeSheets()}),e.append(r)}),t}buildMenuSheet(){const t=P(`<div class="sheet" id="menu-sheet" role="dialog" aria-label="Menu"><div class="grab"></div>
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
        <button data-q="auto">Auto</button>${ht.map((e,o)=>`<button data-q="${o}">${e.name}</button>`).join("")}
      </div>
      <p class="muted small" id="gfx-note"></p>
      <div class="row-between"><span>Heat overlay</span><button class="switch" id="heat-view" role="switch" aria-checked="false" aria-label="Heat overlay"></button></div>
      <h3>Run</h3>
      <div class="btn-row"><button class="btn" id="reseed-btn">New random seed</button></div>
      <p class="muted" id="about"></p>
    </div>`);return k("#save-btn",t).addEventListener("click",()=>void this.saveSlot()),k("#replay-btn",t).addEventListener("click",()=>{this.closeSheets(),this.startReplay()}),k("#grav",t).addEventListener("click",e=>{const o=e.target.closest("[data-g]");if(!o)return;const[i,r]=(o.dataset.g??"0,1").split(",").map(Number);this.engine.queue({k:"param",key:"gx",value:i}),this.engine.queue({k:"param",key:"gy",value:r}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),k("#mut",t).addEventListener("change",e=>{this.engine.queue({k:"param",key:"mutation",value:Number(e.target.value)}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),k("#rend",t).addEventListener("click",e=>{const o=e.target.closest("[data-r]");o&&this.switchRenderer(o.dataset.r)}),k("#qual",t).addEventListener("click",e=>{const o=e.target.closest("[data-q]");o&&this.setQuality(o.dataset.q==="auto"?"auto":Number(o.dataset.q))}),k("#heat-view",t).addEventListener("click",()=>{this.renderer.heatView=!this.renderer.heatView,this.syncMenu()}),k("#reseed-btn",t).addEventListener("click",()=>{this.loadExperiment(this.engine.experimentId,Date.now()%1e6+2),this.closeSheets()}),t}openSheet(t){this.closeSheets(),k("#scrim").classList.add("open"),k("#"+t).classList.add("open")}closeSheets(){k("#scrim").classList.remove("open"),document.querySelectorAll(".sheet.open").forEach(t=>t.classList.remove("open"))}syncControls(){document.querySelectorAll("[data-tool]").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.tool===this.tool))),document.querySelectorAll("[data-mat]").forEach(r=>r.setAttribute("aria-pressed",String(this.tool==="draw"&&Number(r.dataset.mat)===this.mat)));const t=k("#play-btn");t.innerHTML=this.playing?`${Q.pause}<span>Pause</span>`:`${Q.play}<span>Play</span>`,t.setAttribute("aria-label",this.playing?"Pause":"Play"),t.classList.toggle("paused",!this.playing),k("#speed-btn").textContent=`${Lt[this.speedIdx]}x`;const e=k(".brush-dot"),o=4+this.brush*4;e.style.width=e.style.height=`${o}px`,k("#brush-btn").setAttribute("aria-label",`Brush size ${this.brush}`);const i=Z(this.engine.experimentId);k("#exp-name").textContent=i.name,document.querySelectorAll("[data-exp]").forEach(r=>r.setAttribute("aria-current",String(r.dataset.exp===i.id)))}syncMenu(){const t=this.engine.world.params;document.querySelectorAll("#grav [data-g]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.g===`${t.gx},${t.gy}`))),k("#mut").value=String(t.mutation),k("#mut-val").textContent=`(${(t.mutation/10).toFixed(1)}%)`,k("#heat-view").setAttribute("aria-checked",String(this.renderer.heatView));const e=this.renderer.kind,o=e!=="classic",i=e==="engine"?"engine":e==="living"?"living":e==="gl"?"enhanced":"classic";document.querySelectorAll("#rend [data-r]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.r===i))),document.querySelectorAll("#qual [data-q]").forEach(n=>{n.setAttribute("aria-pressed",String(n.dataset.q===String(this.quality.mode))),n.disabled=!o}),k("#gfx-note").textContent=this.rendererNote||(o?`${e==="engine"?"MORPH Engine (3D)":e==="living"?"Living matter (v3)":"WebGL 2 (v2)"} · ${(e==="engine"?Xt:e==="living"?Wt:ht)[this.quality.level].name}${this.quality.mode==="auto"?" (auto)":""}`:"Canvas 2D (v1 look)");const r="serviceWorker"in navigator?navigator.serviceWorker.controller?"Available offline.":"Offline cache not active yet.":"Offline mode not supported here.";k("#about").textContent=`v4.0.0-rc.1 · seed ${this.engine.seed} · ${r}`}toast(t,e="",o=2600){const i=k("#toast");i.textContent=t,i.className=`toast show ${e}`,clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>i.classList.remove("show"),o)}loadExperiment(t,e){this.replay=null,k("#replay-banner").classList.remove("on"),this.engine.reset(t,e),this.renderer.snap?.(),this.acc=0,this.dirty=!0,this.syncControls(),this.toast(Z(t).hint,"",3600)}currentSaveBytes(){const t=this.engine;return xs(bs(Z(t.experimentId).name,t.experimentId,t.seed,t.world,t.base,t.log))}async autosave(){if(!(!this.dirty||this.replay)){this.dirty=!1;try{const t=await this.currentSaveBytes();await we({id:"autosave",name:"Autosave",createdAt:new Date().toISOString(),experimentId:this.engine.experimentId,tick:this.engine.world.tick,bytes:t})}catch(t){this.dirty=!0,console.warn("autosave failed",t)}}}async saveSlot(){try{const t=await this.currentSaveBytes(),e=`slot-${Date.now()}`,o=Z(this.engine.experimentId);await we({id:e,name:o.name,createdAt:new Date().toISOString(),experimentId:o.id,tick:this.engine.world.tick,bytes:t}),zi(),this.toast(`Saved ${o.name} at tick ${this.engine.world.tick}`,"ok"),await this.refreshSlots()}catch(t){this.toast(`Save failed: ${t.message}`,"err",4e3)}}async loadSlot(t,e=!1){try{const o=await Ui(t);if(!o)throw new Error("Save not found");const i=await ys(o.bytes);return Z(i.experimentId),this.engine=Dt.fromWorlds(i.experimentId,i.seed,i.current,i.base,i.log),this.renderer.snap?.(),this.replay=null,this.acc=0,this.syncControls(),e||(this.toast(`Loaded ${i.name} · tick ${i.current.tick}`,"ok"),this.closeSheets()),!0}catch(o){return e||this.toast(`Could not load: ${o.message}`,"err",4e3),!1}}async refreshSlots(){const t=k("#slots");let e=[];try{e=await Ii()}catch{t.innerHTML='<p class="muted">Storage is unavailable in this browser mode.</p>';return}t.innerHTML=e.length?"":'<p class="muted">No saves yet.</p>';for(const o of e){const i=new Date(o.createdAt).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),r=P(`<div class="slot" data-slot="${o.id}"><div class="meta"><div class="n"></div><div class="s"></div></div>
        <button class="btn" data-act="load">Load</button>${o.id==="autosave"?"":'<button class="btn del" data-act="del" aria-label="Delete save">✕</button>'}</div>`);k(".n",r).textContent=o.name,k(".s",r).textContent=`${i} · tick ${o.tick} · ${(o.size/1024).toFixed(0)} KB`,r.addEventListener("click",async n=>{const a=n.target.closest("[data-act]");a&&(a.dataset.act==="load"?await this.loadSlot(o.id):(await Ni(o.id),await this.refreshSlots()))}),t.append(r)}}startReplay(){this.engine.flush();const t=this.engine;if(t.world.tick===t.base.tick){this.toast("Nothing to replay yet.");return}const e=kt(t.base);for(Pe(e,t.base),this.replay={world:e,log:t.log.slice(),li:0,target:t.world.tick,expectHash:t.hash()};this.replay.li<this.replay.log.length&&this.replay.log[this.replay.li].t<e.tick;)this.replay.li++;k("#replay-banner").classList.add("on")}advanceReplay(t){const e=this.replay;if(e){for(let o=0;o<t&&e.world.tick<e.target;o++){for(;e.li<e.log.length&&e.log[e.li].t===e.world.tick;)xt(e.world,e.log[e.li++]);Kt(e.world)}if(k("#replay-banner").textContent=`Replaying ${e.world.tick} / ${e.target}`,e.world.tick>=e.target){for(;e.li<e.log.length&&e.log[e.li].t===e.world.tick;)xt(e.world,e.log[e.li++]);const o=Et(e.world),i=o===e.expectHash;this.replay=null,k("#replay-banner").classList.remove("on"),window.__morphLastReplay={ok:i,got:o,expected:e.expectHash,tick:e.target},this.toast(i?`Replay matched exactly (hash ${o})`:`Replay mismatch: ${o} ≠ ${e.expectHash}`,i?"ok":"err",4200)}}}bindCanvas(t){const e=n=>{const a=t.getBoundingClientRect();return{x:n.clientX-a.left,y:n.clientY-a.top}},o=()=>{const n=[...this.touches.values()],a=n[0],c=n[1];return{cx:(a.x+c.x)/2,cy:(a.y+c.y)/2,d:Math.max(8,Math.hypot(a.x-c.x,a.y-c.y))}},i=n=>{const a=this.pendingStroke;!a||a.id!==n||(clearTimeout(a.timer),this.pendingStroke=null,!(this.replay||this.gestureLock)&&(this.strokeCount++,this.pointers.set(n,a.c),this.brushAt(a.c.x,a.c.y,0,0)))};t.addEventListener("pointerdown",n=>{if(n.preventDefault(),t.setPointerCapture(n.pointerId),this.touches.set(n.pointerId,e(n)),this.touches.size>=2){this.pendingStroke&&clearTimeout(this.pendingStroke.timer),this.pendingStroke=null,this.pointers.clear(),this.gestureLock=!0,this.renderer.setTouch(0,0,!1),this.gesture=o();return}if(this.replay||this.gestureLock)return;const a=e(n),c=this.renderer.view.toCell(a.x,a.y);if(!c)return;const u=this.renderer.view.toGrid(a.x,a.y);if(this.renderer.setTouch(u.x,u.y,!0),n.pointerType!=="touch"){this.strokeCount++,this.pointers.set(n.pointerId,c),this.brushAt(c.x,c.y,0,0);return}const l=n.pointerId;this.pendingStroke={id:l,c,timer:window.setTimeout(()=>i(l),Oi)}}),t.addEventListener("pointermove",n=>{if(this.touches.has(n.pointerId)&&this.touches.set(n.pointerId,e(n)),this.gesture&&this.touches.size>=2){n.preventDefault();const v=o(),x=this.renderer.view.camera,g=this.renderer.view.toGrid(this.gesture.cx,this.gesture.cy);x.zoomAt(v.d/this.gesture.d,g.x,g.y,!0);const _=this.renderer.view.rect.scale;x.pan((v.cx-this.gesture.cx)/_,(v.cy-this.gesture.cy)/_,!0),this.gesture=v;return}if(this.pendingStroke?.id===n.pointerId){const v=e(n),x=this.renderer.view.toCell(v.x,v.y),g=this.pendingStroke.c;x&&(x.x!==g.x||x.y!==g.y)&&i(n.pointerId)}const a=this.pointers.get(n.pointerId);if(!a||this.replay)return;n.preventDefault();const c=e(n),u=this.renderer.view.toGrid(c.x,c.y);this.renderer.setTouch(u.x,u.y,!0);const l=this.renderer.view.toCell(c.x,c.y);if(!l)return;const f=l.x-a.x,d=l.y-a.y,p=Math.max(Math.abs(f),Math.abs(d));if(p===0)return;const b=Math.max(1,Math.floor(this.brush/2)),y=Math.ceil(p/b);for(let v=1;v<=y;v++)this.brushAt(Math.round(a.x+f*v/y),Math.round(a.y+d*v/y),f,d);this.pointers.set(n.pointerId,l)});const r=n=>{n.type==="pointerup"?i(n.pointerId):this.pendingStroke?.id===n.pointerId&&(clearTimeout(this.pendingStroke.timer),this.pendingStroke=null),this.pointers.delete(n.pointerId),this.touches.delete(n.pointerId),this.touches.size<2&&(this.gesture=null),this.touches.size===0&&(this.gestureLock=!1),this.pointers.size===0&&this.renderer.setTouch(0,0,!1)};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("contextmenu",n=>n.preventDefault()),t.addEventListener("wheel",n=>{n.preventDefault();const a=t.getBoundingClientRect(),c=this.renderer.view.toGrid(n.clientX-a.left,n.clientY-a.top);this.renderer.view.camera.zoomAt(Math.exp(-n.deltaY*.0015),c.x,c.y)},{passive:!1}),document.addEventListener("gesturestart",n=>n.preventDefault())}brushAt(t,e,o,i){if(this.tool==="push"&&o===0&&i===0)return;const r=this.mat===m.CRYSTAL?this.strokeCount&3:this.mat===m.REPLICATOR?2:0;this.engine.queue({k:"brush",tool:this.tool,mat:this.tool==="draw"?this.mat:void 0,gene:r,x:t,y:e,r:this.brush-1,dx:Math.sign(o),dy:Math.sign(i)}),this.dirty=!0}onResize(){const t=window.visualViewport,e=Math.round(t?.width??window.innerWidth),o=Math.round(t?.height??window.innerHeight),i=k(".hud-top").getBoundingClientRect().bottom-4,r=k("#dock").getBoundingClientRect(),n=Math.min(window.devicePixelRatio||1,3);if(this.immersive)this.renderer.resize(e,o,n,0,0);else if(r.top<o/2){const a=k("#safe-probe").getBoundingClientRect();this.renderer.resize(e,o,n,Math.max(0,i),a.height+4,Math.max(0,e-r.left+2),a.width)}else this.renderer.resize(e,o,n,Math.max(0,i),Math.max(0,o-r.top+2))}start(){const t=e=>e.addEventListener("scroll",()=>{(e.scrollTop||e.scrollLeft)&&e.scrollTo(0,0)},{passive:!0});t(document.documentElement),t(document.body),t(this.root),window.addEventListener("scroll",()=>{(window.scrollX||window.scrollY)&&window.scrollTo(0,0)},{passive:!0}),requestAnimationFrame(this.frame)}debug(){const t=this.engine.world,e=this.frameTimes.slice().sort((o,i)=>o-i);return{experiment:this.engine.experimentId,tick:t.tick,hash:this.engine.hash(),playing:this.playing,tool:this.tool,mat:this.mat,logLength:this.engine.log.length,counts:Object.fromEntries([1,2,3,4,5,6].map(o=>[te[o],ms(t,o)])),fps:this.fps,stepMs:this.stepMs,drawMs:this.drawMs,frameP50:e[Math.floor(e.length*.5)]??0,frameP95:e[Math.floor(e.length*.95)]??0,rect:this.renderer.view.rect,zoom:this.renderer.view.camera.zoom,render:this.renderer.stats(),replaying:!!this.replay,swControlled:!!navigator.serviceWorker?.controller}}}async function $i(){const s=new Wi(document.getElementById("app"));window.__morph=s,await s.loadSlot("autosave",!0)?s.toast(`Resumed ${Z(s.engine.experimentId).name} at tick ${s.engine.world.tick}`):s.toast(Z(s.engine.experimentId).hint,"",3600),s.start();try{sessionStorage.removeItem("morph.v4.bridge")}catch{}"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(e=>console.warn("SW registration failed",e))}$i();window.__morphReplayLog=Be;window.__morphHash=Et;function Le(s){return s==="engine"||s==="v4"?"engine":s==="living"||s==="v3"?"living":s==="enhanced"||s==="gl"||s==="v2"?"enhanced":s==="classic"?"classic":null}
