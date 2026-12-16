var tt=Object.defineProperty;var st=(t,e,s)=>e in t?tt(t,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):t[e]=s;var l=(t,e,s)=>st(t,typeof e!="symbol"?e+"":e,s);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function s(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=s(i);fetch(i.href,r)}})();const u={EMPTY:0,WALL:1,FEED:2,CRYSTAL:3,MESH:4,REPLICATOR:5,HEATER:6},Le={0:"Empty",1:"Wall",2:"Feed",3:"Crystal",4:"Mesh",5:"Replicator",6:"Heater"},W={CRYSTAL_MELT:.72,CRYSTAL_GROW_MAX:.55,MESH_BURN:.8,MESH_REPAIR_MAX:.6,REPL_KILL_BASE:.45,REPL_KILL_STEP:.12},fe=t=>t&7,be=t=>t>>3&3,re=t=>t>>5&7,it=t=>50+re(t)*25,nt=t=>500+re(t)*60,rt=t=>W.REPL_KILL_BASE+be(t)*W.REPL_KILL_STEP,Q=[1,1,0,-1,-1,-1,0,1],Z=[0,1,1,1,0,-1,-1,-1],at=[[0,2,4,6],[1,3,5,7],[0,1,3,4,5,7],[0,1,2,3,4,5,6,7]];function ot(t){const e=new Uint32Array(4);let s=t>>>0;for(let n=0;n<4;n++){s=s+2654435769>>>0;let i=s;i=Math.imul(i^i>>>16,2246822507)>>>0,i=Math.imul(i^i>>>13,3266489909)>>>0,e[n]=(i^i>>>16)>>>0}return(e[0]|e[1]|e[2]|e[3])===0&&(e[0]=1),e}function Se(t){const e=Math.imul(Ce(Math.imul(t[1],5),7),9)>>>0,s=t[1]<<9;return t[2]^=t[0],t[3]^=t[1],t[1]^=t[2],t[0]^=t[3],t[2]^=s,t[3]=Ce(t[3],11),e}function Ce(t,e){return(t<<e|t>>>32-e)>>>0}function L(t,e){return(Se(t)>>>16)*e>>>16}function Y(t,e){return Se(t)>>>16<e}function ae(t,e){if(e.k==="param"){ct(t,e.key,e.value);return}const s=Math.max(0,Math.min(8,e.r|0)),n=s*s+s,i=e.x|0,r=e.y|0;for(let a=-s;a<=s;a++)for(let o=-s;o<=s;o++){if(o*o+a*a>n)continue;const h=i+o,d=r+a;h<0||d<0||h>=t.w||d>=t.h||lt(t,e,d*t.w+h)}}function ct(t,e,s){const n=t.params;e==="gx"||e==="gy"?n[e]=s>0?1:s<0?-1:0:e==="mutation"?n.mutation=Math.max(0,Math.min(1e3,Math.round(s))):e==="ambient"&&(n.ambient=Math.max(0,Math.min(1,Math.fround(s))))}function ke(t,e){t.type[e]=u.EMPTY,t.energy[e]=0,t.gene[e]=0,t.age[e]=0}function _(t,e,s,n=0){t.type[e]=s,t.gene[e]=n&255,t.age[e]=0,t.energy[e]=s===u.MESH?60:s===u.REPLICATOR?40:0,t.blue[e]=s===u.MESH?u.MESH:0}function lt(t,e,s){switch(e.tool){case"draw":{const n=e.mat??u.FEED,i=t.type[s];n===u.FEED?i===u.EMPTY&&Y(t.rng,32768)&&_(t,s,n):(i===u.EMPTY||i===u.FEED||n===u.WALL||n===u.HEATER)&&_(t,s,n,e.gene??0);break}case"erase":ke(t,s),t.blue[s]=0;break;case"cut":t.type[s]!==u.WALL&&t.type[s]!==u.HEATER&&ke(t,s);break;case"heat":t.temp[s]=Math.min(1,t.temp[s]+.35);break;case"cool":t.temp[s]=Math.max(0,t.temp[s]-.35);break;case"push":{const n=Math.sign(e.dx??0),i=Math.sign(e.dy??0);t.fx[s]=n*6,t.fy[s]=i*6;break}}}const ht=.2,ut=.0015,dt=40,ft=220,_e=30;function Re(t){pt(t),gt(t),mt(t),t.tick++}function pt(t){const{w:e,h:s,temp:n,tempB:i,type:r}=t,a=t.params.ambient;for(let o=0;o<s;o++){const h=o*e;for(let d=0;d<e;d++){const c=h+d;if(r[c]===u.HEATER){i[c]=1;continue}const f=n[c],p=d>0?n[c-1]:f,m=d<e-1?n[c+1]:f,b=o>0?n[c-e]:f,M=o<s-1?n[c+e]:f;let v=f+ht*((p+m+b+M)*.25-f);v+=ut*(a-v),i[c]=v<0?0:v>1?1:v}}t.temp.set(i)}function mt(t){const{fx:e,fy:s,n}=t;for(let i=0;i<n;i++){const r=e[i];r!==0&&(e[i]=r>0?r-1:r+1);const a=s[i];a!==0&&(s[i]=a>0?a-1:a+1)}}function gt(t){const e=t.w,s=t.h,n=t.type,i=t.stamp,r=t.tick+1>>>0,a=t.params.gy,o=(t.tick&1)===0,h=a>0||a===0&&(t.tick&2)===0;for(let d=0;d<s;d++){const c=h?s-1-d:d;for(let f=0;f<e;f++){const p=o?f:e-1-f,m=c*e+p;if(i[m]===r)continue;switch(n[m]){case u.FEED:Te(t,p,c,m,r);break;case u.CRYSTAL:vt(t,p,c,m,r);break;case u.MESH:bt(t,p,c,m,r);break;case u.REPLICATOR:yt(t,p,c,m,r);break}}}}function se(t,e,s,n){t.type[s]=t.type[e],t.energy[s]=t.energy[e],t.gene[s]=t.gene[e],t.age[s]=t.age[e],t.type[e]=u.EMPTY,t.energy[e]=0,t.gene[e]=0,t.age[e]=0,t.stamp[s]=n}function ie(t,e,s){return e>=0&&s>=0&&e<t.w&&s<t.h&&t.type[s*t.w+e]===u.EMPTY}function Te(t,e,s,n,i){let r=t.fx[n],a=t.fy[n];if(r=r>0?1:r<0?-1:0,a=a>0?1:a<0?-1:0,r===0&&a===0&&(r=t.params.gx,a=t.params.gy),r===0&&a===0){if(!Y(t.rng,16384))return!1;const f=L(t.rng,4)*2;return r=Q[f],a=Z[f],ie(t,e+r,s+a)?(se(t,n,(s+a)*t.w+e+r,i),!0):!1}if(ie(t,e+r,s+a))return se(t,n,(s+a)*t.w+e+r,i),!0;let o,h,d,c;if(r===0||a===0?(o=r===0?-1:r,h=a===0?-1:a,d=r===0?1:r,c=a===0?1:a):(o=r,h=0,d=0,c=a),Se(t.rng)&1){const f=o,p=h;o=d,h=c,d=f,c=p}return ie(t,e+o,s+h)?(se(t,n,(s+h)*t.w+e+o,i),!0):ie(t,e+d,s+c)?(se(t,n,(s+c)*t.w+e+d,i),!0):!1}function vt(t,e,s,n,i){const r=t.temp[n];if(r>W.CRYSTAL_MELT){t.type[n]=u.FEED,t.energy[n]=0,t.stamp[n]=i;return}if(r>W.CRYSTAL_GROW_MAX)return;const a=Math.floor((W.CRYSTAL_GROW_MAX-r)*4e4);if(!Y(t.rng,a))return;const o=at[t.gene[n]&3],h=o[L(t.rng,o.length)],d=e+Q[h],c=s+Z[h];if(d<0||c<0||d>=t.w||c>=t.h)return;const f=c*t.w+d;t.type[f]===u.FEED&&(t.type[f]=u.CRYSTAL,t.gene[f]=t.gene[n],t.energy[f]=0,t.age[f]=0,t.stamp[f]=i)}function bt(t,e,s,n,i){const r=t.w;if(t.temp[n]>W.MESH_BURN){t.type[n]=u.FEED,t.energy[n]=0,t.stamp[n]=i;return}let a=0;for(let p=0;p<8;p+=2){const m=e+Q[p],b=s+Z[p];if(m<0||b<0||m>=r||b>=t.h)continue;const M=t.type[b*r+m];(M===u.MESH||M===u.WALL)&&a++}if(a===0){t.blue[n]=0,Te(t,e,s,n,i);return}const o=L(t.rng,4)*2,h=e+Q[o],d=s+Z[o];if(h<0||d<0||h>=r||d>=t.h)return;const c=d*r+h,f=t.type[c];if(f===u.FEED&&t.energy[n]<ft)t.type[c]=u.EMPTY,t.energy[n]=Math.min(255,t.energy[n]+dt),t.stamp[c]=i;else if(f===u.MESH){const p=t.energy[n]+t.energy[c],m=p>>1;t.energy[n]=m,t.energy[c]=p-m}else f===u.EMPTY&&t.blue[c]===u.MESH&&t.energy[n]>=_e&&t.temp[c]<W.MESH_REPAIR_MAX&&(t.type[c]=u.MESH,t.energy[n]-=_e,t.energy[c]=0,t.gene[c]=0,t.age[c]=0,t.stamp[c]=i)}function yt(t,e,s,n,i){const r=t.w,a=t.gene[n],o=t.age[n]+1;if(t.age[n]=o>65535?65535:o,t.temp[n]>rt(a)||o>nt(a)){t.type[n]=u.FEED,t.energy[n]=0,t.gene[n]=0,t.age[n]=0,t.stamp[n]=i;return}if((o&1)===0){const f=3-be(a),p=t.energy[n]+f;t.energy[n]=p>255?255:p}if(t.energy[n]>=it(a)){const f=fe(a),p=Y(t.rng,32768)?f:L(t.rng,8);for(let m=0;m<8;m++){const b=p+m&7,M=e+Q[b],v=s+Z[b];if(M<0||v<0||M>=r||v>=t.h)continue;const x=v*r+M;if(t.type[x]!==u.FEED)continue;let y=a;t.params.mutation>0&&L(t.rng,1e3)<t.params.mutation&&(y=a^1<<L(t.rng,8));const E=t.energy[n]>>1;t.type[x]=u.REPLICATOR,t.gene[x]=y,t.energy[x]=E,t.age[x]=0,t.energy[n]-=E,t.stamp[x]=i,t.stamp[n]=i;return}}if(t.fx[n]!==0||t.fy[n]!==0){Te(t,e,s,n,i);return}if(!Y(t.rng,16384))return;const h=Y(t.rng,32768)?fe(a):L(t.rng,8),d=e+Q[h],c=s+Z[h];ie(t,d,c)&&se(t,n,c*r+d,i)}const xt=128,Ye=176;function Ge(){return{gx:0,gy:1,mutation:10,ambient:.2}}function Ve(t,e=xt,s=Ye,n=Ge()){const i=e*s,r={w:e,h:s,n:i,tick:0,type:new Uint8Array(i),energy:new Uint8Array(i),gene:new Uint8Array(i),age:new Uint16Array(i),blue:new Uint8Array(i),temp:new Float32Array(i),fx:new Int8Array(i),fy:new Int8Array(i),rng:ot(t),params:{...n},tempB:new Float32Array(i),stamp:new Uint32Array(i)};return r.temp.fill(n.ambient),r}function pe(t){return{w:t.w,h:t.h,n:t.n,tick:t.tick,type:t.type.slice(),energy:t.energy.slice(),gene:t.gene.slice(),age:t.age.slice(),blue:t.blue.slice(),temp:t.temp.slice(),fx:t.fx.slice(),fy:t.fy.slice(),rng:t.rng.slice(),params:{...t.params},tempB:new Float32Array(t.n),stamp:new Uint32Array(t.n)}}function Xe(t,e){t.tick=e.tick,t.type.set(e.type),t.energy.set(e.energy),t.gene.set(e.gene),t.age.set(e.age),t.blue.set(e.blue),t.temp.set(e.temp),t.fx.set(e.fx),t.fy.set(e.fy),t.rng.set(e.rng),t.params={...e.params},t.stamp.fill(0)}function Et(t,e){let s=0;const n=t.type;for(let i=0;i<t.n;i++)n[i]===e&&s++;return s}const j=t=>Math.round(Ye*t),he={bridgeDeckY:j(.6),fireLatticeTop:j(.2),fireLatticeBottom:j(.76),fireFloorY:j(.9)};function Mt(t){for(let e=0;e<t.w;e++)_(t,e,u.WALL),_(t,(t.h-1)*t.w+e,u.WALL);for(let e=0;e<t.h;e++)_(t,e*t.w,u.WALL),_(t,e*t.w+t.w-1,u.WALL)}function C(t,e,s,n,i,r,a=0){for(let o=s;o<=i;o++)for(let h=e;h<=n;h++)h>=0&&o>=0&&h<t.w&&o<t.h&&_(t,o*t.w+h,r,a)}function q(t,e,s,n,i,r,a){for(let o=s;o<=i;o++)for(let h=e;h<=n;h++){const d=o*t.w+h;t.type[d]===u.EMPTY&&Y(t.rng,a)&&_(t,d,r)}}function G(t,e){const s=Ve(t,void 0,void 0,{...Ge(),...e});return Mt(s),s}const we=[{id:"crystal-garden",name:"Crystal Garden",blurb:"Seeds capture drifting feed and grow lattices.",hint:"Draw crystal seeds or heat a branch to melt it.",build(t){const e=G(t,{gx:0,gy:0,ambient:.15});q(e,1,1,e.w-2,e.h-2,u.FEED,Math.floor(65536*.28));for(let s=0;s<6;s++){const n=12+L(e.rng,e.w-24),i=20+L(e.rng,e.h-40);_(e,i*e.w+n,u.CRYSTAL,s&3)}return e}},{id:"healing-bridge",name:"Self-Healing Bridge",blurb:"Bonded mesh stores feed and rebuilds missing cells.",hint:"Use Cut on the bridge and watch it regrow.",build(t){const e=G(t,{gx:0,gy:1,ambient:.2}),s=he.bridgeDeckY;C(e,1,s,14,e.h-2,u.WALL),C(e,e.w-15,s,e.w-2,e.h-2,u.WALL),C(e,15,s-4,e.w-16,s+1,u.MESH);for(let n=20;n<e.w-20;n+=12)C(e,n,s-14,n+1,s-5,u.MESH);return C(e,15,s-16,e.w-16,s-15,u.MESH),q(e,16,12,e.w-17,s-40,u.FEED,Math.floor(65536*.4)),e}},{id:"fire-lattice",name:"Fire Lattice",blurb:"Heat burns mesh to debris; it rebuilds once it cools.",hint:"Heat the lattice, or erase the heater to let it heal.",build(t){const e=G(t,{gx:0,gy:1,ambient:.2}),s=he.fireLatticeTop,n=he.fireLatticeBottom,i=he.fireFloorY;for(let r=s;r<=n;r+=10)C(e,10,r,e.w-11,r+1,u.MESH);for(let r=10;r<=e.w-11;r+=12)C(e,r,s,r+1,n+1,u.MESH);return C(e,1,i,e.w-2,e.h-2,u.WALL),q(e,2,n+8,e.w-3,i-1,u.FEED,Math.floor(65536*.6)),q(e,2,3,e.w-3,s-6,u.FEED,Math.floor(65536*.3)),C(e,58,i-4,69,i-1,u.HEATER),e}},{id:"replicator-soup",name:"Replicator Soup",blurb:"Replicators copy their genome into feed, with mutation.",hint:"Colours are lineages. Raise mutation in the menu.",build(t){const e=G(t,{gx:0,gy:0,ambient:.2,mutation:25});q(e,1,1,e.w-2,e.h-2,u.FEED,Math.floor(65536*.33));for(let s=0;s<8;s++){const n=8+L(e.rng,e.w-16),i=8+L(e.rng,e.h-16);_(e,i*e.w+n,u.REPLICATOR,s*37&231)}return e}},{id:"avalanche",name:"Avalanche",blurb:"Loose matter under gravity, deflected by shelves.",hint:"Push matter around or change gravity in the menu.",build(t){const e=G(t,{gx:0,gy:1,ambient:.2});q(e,20,3,e.w-21,j(.3),u.FEED,Math.floor(65536*.7));for(let s=0;s<6;s++){const n=j(.36)+s*16,i=s%2===0;for(let r=0;r<50;r++){const a=i?8+r:e.w-9-r;C(e,a,n+(r>>2),a,n+(r>>2),u.WALL)}}return C(e,40,e.h-12,87,e.h-10,u.MESH),e}},{id:"selection-pressure",name:"Selection Pressure",blurb:"A hot zone lets only heat-tolerant lineages survive.",hint:"Watch new colours take the warm side over time.",build(t){const e=G(t,{gx:0,gy:0,ambient:.2,mutation:60});C(e,1,1,2,e.h-2,u.HEATER);for(const s of[18,34,50])for(let n=3;n<e.h-3;n+=5)_(e,n*e.w+s,u.HEATER);q(e,3,1,e.w-2,e.h-2,u.FEED,Math.floor(65536*.35));for(let s=0;s<10;s++){const n=70+L(e.rng,50),i=10+L(e.rng,e.h-20);_(e,i*e.w+n,u.REPLICATOR,2|(s&1)<<6)}for(let s=0;s<e.h;s++)for(let n=0;n<e.w;n++){const i=.2+.75*Math.max(0,1-n/64);e.temp[s*e.w+n]=Math.fround(i)}return e}}];function H(t){const e=we.find(s=>s.id===t);if(!e)throw new Error(`Unknown experiment: ${t}`);return e}function F(t,e){for(let s=0;s<e.length;s++)t^=e[s],t=Math.imul(t,16777619);return t>>>0}const P=t=>new Uint8Array(t.buffer,t.byteOffset,t.byteLength);function oe(t){let e=2166136261;e=F(e,P(t.type)),e=F(e,P(t.energy)),e=F(e,P(t.gene)),e=F(e,P(t.age)),e=F(e,P(t.blue)),e=F(e,P(t.temp)),e=F(e,P(t.fx)),e=F(e,P(t.fy)),e=F(e,P(t.rng));const s=t.params,n=new Float64Array([t.tick,t.w,t.h,s.gx,s.gy,s.mutation,s.ambient]);return e=F(e,P(n)),e.toString(16).padStart(8,"0")}class me{constructor(e,s){l(this,"world");l(this,"base");l(this,"log",[]);l(this,"experimentId");l(this,"seed");l(this,"pending",[]);this.experimentId=e,this.seed=s,this.world=H(e).build(s),this.base=pe(this.world)}static fromWorlds(e,s,n,i,r){const a=Object.create(me.prototype);return a.experimentId=e,a.seed=s,a.world=n,a.base=i,a.log=r.slice(),a.pending=[],a}reset(e=this.experimentId,s=this.seed){this.experimentId=e,this.seed=s,this.world=H(e).build(s),this.base=pe(this.world),this.log=[],this.pending=[]}queue(e){this.pending.push({...e,t:this.world.tick})}flush(){if(this.pending.length!==0){for(const e of this.pending)e.t=this.world.tick,ae(this.world,e),this.log.push(e);this.pending.length=0}}tick(){this.flush(),Re(this.world)}hash(){return oe(this.world)}replay(e=this.world.tick){return je(this.base,this.log,e)}}function je(t,e,s){const n=pe(t);Xe(n,t);let i=0;for(;i<e.length&&e[i].t<n.tick;)i++;for(;n.tick<s;){for(;i<e.length&&e[i].t===n.tick;)ae(n,e[i++]);Re(n)}for(;i<e.length&&e[i].t===n.tick;)ae(n,e[i++]);return n}const Ke="morph-save",xe=1;function O(t){const e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength);let s="";const n=32768;for(let i=0;i<e.length;i+=n)s+=String.fromCharCode.apply(null,e.subarray(i,i+n));return btoa(s)}function At(t){const e=atob(t),s=new Uint8Array(e.length);for(let n=0;n<e.length;n++)s[n]=e.charCodeAt(n);return s}function B(t,e,s){const n=At(e);if(n.byteLength!==t.byteLength)throw new Error(`Save is corrupt: ${s} has wrong size`);new Uint8Array(t.buffer,t.byteOffset,t.byteLength).set(n)}function De(t){return{w:t.w,h:t.h,tick:t.tick,params:{...t.params},rng:O(t.rng),type:O(t.type),energy:O(t.energy),gene:O(t.gene),age:O(t.age),blue:O(t.blue),temp:O(t.temp),fx:O(t.fx),fy:O(t.fy)}}function Fe(t){if(!(t.w>0&&t.h>0&&t.w*t.h<=1<<20))throw new Error("Save is corrupt: bad grid size");const e=Ve(0,t.w,t.h,t.params);return e.tick=t.tick,B(e.rng,t.rng,"rng"),B(e.type,t.type,"type"),B(e.energy,t.energy,"energy"),B(e.gene,t.gene,"gene"),B(e.age,t.age,"age"),B(e.blue,t.blue,"blue"),B(e.temp,t.temp,"temp"),B(e.fx,t.fx,"fx"),B(e.fy,t.fy,"fy"),e}function wt(t,e,s,n,i,r){return{format:Ke,version:1,name:t,createdAt:new Date().toISOString(),experimentId:e,seed:s,hash:oe(n),current:De(n),base:De(i),log:r.slice()}}const Pe={};function St(t){if(!t||typeof t!="object")throw new Error("Not a MORPH save");let e=t;if(e.format!==Ke)throw new Error("Not a MORPH save");for(;typeof e.version=="number"&&e.version<xe&&Pe[e.version];)e=Pe[e.version](e);if(e.version!==xe)throw new Error(`Unsupported save version ${String(e.version)} (this build reads version ${xe})`);const s=e,n=Fe(s.current),i=Fe(s.base),r=oe(n);if(r!==s.hash)throw new Error("Save is corrupt: state hash mismatch");return{name:s.name,createdAt:s.createdAt,experimentId:s.experimentId,seed:s.seed,hash:r,current:n,base:i,log:s.log}}async function Qe(t,e){const s=new Response(new Blob([t]).stream().pipeThrough(e));return new Uint8Array(await s.arrayBuffer())}async function Rt(t){const e=new TextEncoder().encode(JSON.stringify(t));return Qe(e,new CompressionStream("gzip"))}async function Tt(t){let e;try{e=new TextDecoder().decode(await Qe(t,new DecompressionStream("gzip")))}catch{throw new Error("Save is corrupt: cannot decompress")}let s;try{s=JSON.parse(e)}catch{throw new Error("Save is corrupt: bad JSON")}return St(s)}const Ie=1,Oe=8,ue=(t,e,s)=>t<e?e:t>s?s:t;class Lt{constructor(e,s){l(this,"zoom",1);l(this,"cx");l(this,"cy");l(this,"tz",1);l(this,"tcx");l(this,"tcy");this.gw=e,this.gh=s,this.cx=this.tcx=e/2,this.cy=this.tcy=s/2}get isZoomed(){return this.tz>1.001||this.zoom>1.001}clampTarget(){this.tz=ue(this.tz,Ie,Oe);const e=this.gw/(2*this.tz),s=this.gh/(2*this.tz);this.tcx=ue(this.tcx,e,this.gw-e),this.tcy=ue(this.tcy,s,this.gh-s)}zoomAt(e,s,n,i=!1){const r=ue(this.tz*e,Ie,Oe),a=r/this.tz;this.tcx=s-(s-this.tcx)/a,this.tcy=n-(n-this.tcy)/a,this.tz=r,this.clampTarget(),i&&this.snap()}pan(e,s,n=!1){this.tcx-=e,this.tcy-=s,this.clampTarget(),n&&this.snap()}reset(e=!1){this.tz=1,this.tcx=this.gw/2,this.tcy=this.gh/2,e&&this.snap()}copyFrom(e){this.tz=e.tz,this.tcx=e.tcx,this.tcy=e.tcy,this.snap()}snap(){this.zoom=this.tz,this.cx=this.tcx,this.cy=this.tcy}update(e){const s=1-Math.exp(-e*.016),n=this.tz-this.zoom,i=this.tcx-this.cx,r=this.tcy-this.cy;return Math.abs(n)<1e-4&&Math.abs(i)<.001&&Math.abs(r)<.001?(this.snap(),!1):(this.zoom+=n*s,this.cx+=i*s,this.cy+=r*s,!0)}view(e){const s=e.scale*this.zoom;return{x:e.x+e.w/2-this.cx*s,y:e.y+e.h/2-this.cy*s,w:this.gw*s,h:this.gh*s,scale:s}}}function Ct(t,e,s,n,i=0,r=0,a=0,o=0){const h=Math.max(t/2,s-a-o),d=Math.max(e/2,n-i-r),c=Math.min(h/t,d/e),f=t*c,p=e*c;return{x:o+(h-f)/2,y:i+(d-p)/2,w:f,h:p,scale:c}}function kt(t,e,s,n,i){const r=Math.floor((n-t.x)/t.scale),a=Math.floor((i-t.y)/t.scale);return r<0||a<0||r>=e||a>=s?null:{x:r,y:a}}class Ze{constructor(e,s){l(this,"camera");l(this,"fit",{x:0,y:0,w:1,h:1,scale:1});l(this,"cssW",1);l(this,"cssH",1);l(this,"dpr",1);this.gw=e,this.gh=s,this.camera=new Lt(e,s)}layout(e,s,n,i=0,r=0,a=0,o=0){this.cssW=e,this.cssH=s,this.dpr=n,this.fit=Ct(this.gw,this.gh,e,s,i,r,a,o)}get rect(){return this.camera.view(this.fit)}toCell(e,s){return kt(this.rect,this.gw,this.gh,e,s)}toGrid(e,s){const n=this.rect;return{x:(e-n.x)/n.scale,y:(s-n.y)/n.scale}}}const T=(t,e,s)=>(255<<24|s<<16|e<<8|t)>>>0,z=t=>t<0?0:t>255?255:t|0;function _t(t,e,s){const n=e*Math.min(s,1-s),i=r=>{const a=(r+t/30)%12;return s-n*Math.max(-1,Math.min(a-3,9-a,1))};return[i(0)*255,i(8)*255,i(4)*255]}const V=[6,8,15];function Je(t){const e=be(t),s=[190,140,40,0][e]+fe(t)*6-re(t)*4;return _t((s+360)%360,.85,.52+re(t)*.02)}class Be{constructor(e,s,n){l(this,"kind","classic");l(this,"canvas");l(this,"view");l(this,"ctx");l(this,"off");l(this,"offCtx");l(this,"img");l(this,"px");l(this,"replPal",new Uint32Array(256));l(this,"crystalPal");l(this,"thermal",new Uint32Array(256));l(this,"heatView",!1);l(this,"dpr",1);this.canvas=e,this.view=new Ze(s,n);const i=e.getContext("2d",{alpha:!1});if(!i)throw new Error("Canvas 2D unavailable");this.ctx=i,this.off=document.createElement("canvas"),this.off.width=s,this.off.height=n;const r=this.off.getContext("2d");if(!r)throw new Error("Canvas 2D unavailable");this.offCtx=r,this.img=r.createImageData(s,n),this.px=new Uint32Array(this.img.data.buffer);for(let a=0;a<256;a++){const[o,h,d]=Je(a);this.replPal[a]=T(o,h,d)}this.crystalPal=new Uint32Array([T(120,220,255),T(140,255,210),T(190,170,255),T(235,245,255)]);for(let a=0;a<256;a++){const o=a/255,h=o<.35?0:o<.7?(o-.35)/.35*255:255,d=o<.7?0:o<.9?(o-.7)/.2*230:230+(o-.9)/.1*25,c=o<.35?(.35-o)/.35*200:o>.9?(o-.9)/.1*255:0;this.thermal[a]=T(z(h),z(d),z(c))}}resize(e,s,n,i=0,r=0,a=0,o=0){this.dpr=n,this.canvas.width=Math.max(1,Math.round(e*n)),this.canvas.height=Math.max(1,Math.round(s*n)),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${s}px`,this.view.layout(e,s,n,i,r,a,o)}get rect(){return this.view.rect}setTouch(){}stats(){return{renderer:"classic"}}dispose(){}draw(e,s=0,n=0){const{px:i,replPal:r,crystalPal:a,thermal:o}=this,{type:h,temp:d,energy:c,gene:f,blue:p}=e,m=e.w,b=this.heatView,M=V[0],v=V[1],x=V[2];for(let A=0;A<e.n;A++){const N=h[A],J=d[A];let R;switch(N){case u.EMPTY:{if(p[A]===u.MESH)R=T(34,24,60);else{let w=M,ce=v,le=x;if(J>.3){const ee=(J-.3)*1.4;w+=120*ee,ce+=30*ee*ee}else J<.12&&(le+=(.12-J)*260);R=T(z(w),z(ce),z(le))}break}case u.WALL:{const w=64+(A%m*7+(A/m|0)*13&7)*2;R=T(w,w+6,w+22);break}case u.FEED:{const w=(A*2654435761>>>28)*3;R=T(150+w,118+w,78+(w>>1));break}case u.CRYSTAL:R=a[f[A]&3];break;case u.MESH:{const w=.55+c[A]/255*.45;R=T(z(150*w),z(96*w),z(255*w));break}case u.REPLICATOR:R=r[f[A]];break;case u.HEATER:R=T(255,96+(A*31&31),40);break;default:R=T(255,0,255)}if(b){const w=o[J*255|0],ce=(w&255)*.6+(R&255)*.4|0,le=(w>>8&255)*.6+(R>>8&255)*.4|0,ee=(w>>16&255)*.6+(R>>16&255)*.4|0;R=T(ce,le,ee)}i[A]=R}this.offCtx.putImageData(this.img,0,0);const y=this.ctx,E=this.dpr;y.fillStyle=`rgb(${V[0]},${V[1]},${V[2]})`,y.fillRect(0,0,this.canvas.width,this.canvas.height),y.imageSmoothingEnabled=!1;const I=this.rect;y.drawImage(this.off,Math.round(I.x*E),Math.round(I.y*E),Math.round(I.w*E),Math.round(I.h*E))}}const K=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:150,detail:0},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:350,detail:.6},{name:"High",pixelRatio:2,bloomLevels:2,particles:600,detail:1},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:900,detail:1}],Ee=2,Dt=90,Ft=1500,Pt=500,It=20,Ot=17.6,Bt=2e3,zt=8e3,Ut=3e4;class Ht{constructor(e=Ee){l(this,"level");l(this,"mode","auto");l(this,"changes",[]);l(this,"buf",[]);l(this,"lastChange",0);l(this,"failedAt",new Map);l(this,"bufMs",0);l(this,"settleUntil",0);this.level=e}setMode(e,s=0){this.mode=e,this.buf=[],this.bufMs=0,this.lastChange=s,e!=="auto"?this.level=e:this.level=Math.min(this.level,Ee)}sample(e,s){if(this.mode!=="auto")return!1;if(e>1e3)return this.buf=[],this.bufMs=0,!1;if(s<this.settleUntil)return!1;const n=Math.min(e,250);if(this.buf.push(n),this.bufMs+=n,this.buf.length<Dt&&!(this.bufMs>=Ft&&this.buf.length>=10))return!1;const i=this.buf.slice().sort((o,h)=>o-h);this.buf=[],this.bufMs=0;const r=i[Math.floor(i.length*.9)],a=s-this.lastChange;if(r>It&&this.level>0&&a>Bt)return this.failedAt.set(this.level,s),this.change(this.level-1,s,r);if(r<Ot&&this.level<Ee&&a>zt){const o=this.failedAt.get(this.level+1);if(o===void 0||s-o>Ut)return this.change(this.level+1,s,r)}return!1}change(e,s,n){return this.changes.push({at:Math.round(s),from:this.level,to:e,p90:Math.round(n*10)/10}),this.changes.length>20&&this.changes.shift(),this.level=e,this.lastChange=s,this.settleUntil=s+Pt,!0}get current(){return K[this.level]}}const ge=7,D=1200;class Nt{constructor(){l(this,"data",new Float32Array(D*ge));l(this,"vx",new Float32Array(D));l(this,"vy",new Float32Array(D));l(this,"life",new Float32Array(D));l(this,"maxLife",new Float32Array(D));l(this,"drag",new Float32Array(D));l(this,"grav",new Float32Array(D));l(this,"col",new Float32Array(D*3));l(this,"size",new Float32Array(D));l(this,"x",new Float32Array(D));l(this,"y",new Float32Array(D));l(this,"count",0);l(this,"cap",600)}spawn(e,s,n,i,r,a,o,h,d,c=0,f=1.5){if(this.count>=this.cap)return;const p=this.count++;this.x[p]=e,this.y[p]=s,this.vx[p]=n,this.vy[p]=i,this.life[p]=this.maxLife[p]=r,this.col[p*3]=a,this.col[p*3+1]=o,this.col[p*3+2]=h,this.size[p]=d,this.grav[p]=c,this.drag[p]=f}burst(e,s,n,i,r,a,o,h,d,c=0){for(let f=0;f<n;f++){const p=Math.random()*Math.PI*2,m=i*(.4+Math.random()*.6);this.spawn(e,s,Math.cos(p)*m,Math.sin(p)*m,r*(.6+Math.random()*.4),a,o,h,d,c)}}update(e,s,n){let i=0;const r=this.data;for(let a=0;a<this.count;a++){const o=this.life[a]-e;if(o<=0)continue;const h=Math.exp(-this.drag[a]*e);let d=this.vx[a]*h+s*this.grav[a]*e,c=this.vy[a]*h+n*this.grav[a]*e;const f=this.x[a]+d*e,p=this.y[a]+c*e;this.x[i]=f,this.y[i]=p,this.vx[i]=d,this.vy[i]=c,this.life[i]=o,this.maxLife[i]=this.maxLife[a],this.drag[i]=this.drag[a],this.grav[i]=this.grav[a],this.size[i]=this.size[a],this.col[i*3]=this.col[a*3],this.col[i*3+1]=this.col[a*3+1],this.col[i*3+2]=this.col[a*3+2];const m=i*ge,b=o/this.maxLife[i];r[m]=f,r[m+1]=p,r[m+2]=this.col[i*3],r[m+3]=this.col[i*3+1],r[m+4]=this.col[i*3+2],r[m+5]=b*b*(3-2*b),r[m+6]=this.size[i],i++,d=c=0}this.count=i}clear(){this.count=0}}function ze(t,e,s,n){const i=t.createShader(e);if(!i)throw new Error("createShader failed");if(t.shaderSource(i,s),t.compileShader(i),!t.getShaderParameter(i,t.COMPILE_STATUS)&&!t.isContextLost()){const r=t.getShaderInfoLog(i);throw t.deleteShader(i),new Error(`${n} shader: ${r}`)}return i}function X(t,e,s,n,i=[]){const r=t.createProgram();if(!r)throw new Error("createProgram failed");const a=ze(t,t.VERTEX_SHADER,e,n+".vs"),o=ze(t,t.FRAGMENT_SHADER,s,n+".fs");if(t.attachShader(r,a),t.attachShader(r,o),i.forEach((c,f)=>t.bindAttribLocation(r,f,c)),t.linkProgram(r),!t.getProgramParameter(r,t.LINK_STATUS)&&!t.isContextLost())throw new Error(`${n} link: ${t.getProgramInfoLog(r)}`);t.deleteShader(a),t.deleteShader(o);const h={},d=t.getProgramParameter(r,t.ACTIVE_UNIFORMS);for(let c=0;c<d;c++){const f=t.getActiveUniform(r,c);f&&(h[f.name.replace(/\[0\]$/,"")]=t.getUniformLocation(r,f.name))}return{prog:r,u:h}}function ne(t,e,s,n,i=null,r=t.RGBA8,a=t.RGBA){const o=t.createTexture();if(!o)throw new Error("createTexture failed");return t.bindTexture(t.TEXTURE_2D,o),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n?t.LINEAR:t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n?t.LINEAR:t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,r,e,s,0,a,t.UNSIGNED_BYTE,i),o}function $(t,e,s,n,i=1){const r=t.createFramebuffer();if(!r)throw new Error("createFramebuffer failed");t.bindFramebuffer(t.FRAMEBUFFER,r);const a=[],o=[];for(let d=0;d<i;d++){const c=ne(t,e,s,n);t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+d,t.TEXTURE_2D,c,0),a.push(c),o.push(t.COLOR_ATTACHMENT0+d)}t.drawBuffers(o);const h=t.checkFramebufferStatus(t.FRAMEBUFFER);if(h!==t.FRAMEBUFFER_COMPLETE&&!t.isContextLost())throw new Error("framebuffer incomplete: 0x"+h.toString(16));return t.bindFramebuffer(t.FRAMEBUFFER,null),{fb:r,tex:a,w:e,h:s}}function Me(t,e){e&&(t.deleteFramebuffer(e.fb),e.tex.forEach(s=>t.deleteTexture(s)))}const te=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,et=`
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
`,qt=`#version 300 es
precision highp float;
precision highp int;
${et}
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
}`,$t=`#version 300 es
precision highp float;
precision highp int;
${et}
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
}`,Wt=`#version 300 es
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
}`,Yt=`#version 300 es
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
}`,Gt=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel; // 1 / source size
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,Vt=`#version 300 es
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
}`,Xt=`#version 300 es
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
}`,jt=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function Kt(t,e,s){const n=e*Math.min(s,1-s),i=r=>{const a=(r+t/30)%12;return s-n*Math.max(-1,Math.min(a-3,9-a,1))};return[i(0),i(8),i(4)]}function Qt(t){const e=[190,140,40,0][be(t)]+fe(t)*6-re(t)*4;return Kt((e+360)%360,.85,.55)}class Zt{constructor(e,s,n,i){l(this,"kind","gl");l(this,"canvas");l(this,"view");l(this,"heatView",!1);l(this,"onLost",null);l(this,"lost",!1);l(this,"gl");l(this,"quad");l(this,"pAnim");l(this,"pScene");l(this,"pPart");l(this,"pDown");l(this,"pBlur");l(this,"pComp");l(this,"stateCur");l(this,"statePrev");l(this,"blueTex");l(this,"black");l(this,"anim");l(this,"animIdx",0);l(this,"scene",null);l(this,"b1",[]);l(this,"b2",[]);l(this,"glow");l(this,"partVao");l(this,"partBuf");l(this,"pack");l(this,"lastType");l(this,"lastWorld",null);l(this,"lastTick",-1);l(this,"needReset",!0);l(this,"particles",new Nt);l(this,"touch",{x:0,y:0,s:0,on:!1});l(this,"time",0);l(this,"gw");l(this,"gh");l(this,"fboScale",1);l(this,"levelApplied",-1);l(this,"packMs",0);this.quality=i,this.canvas=e,this.gw=s,this.gh=n,this.view=new Ze(s,n);const r=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!r)throw new Error("WebGL 2 unavailable");this.gl=r,e.addEventListener("webglcontextlost",f=>{f.preventDefault(),this.lost=!0,this.onLost?.()}),this.pAnim=X(r,te,qt,"anim",["aPos"]),this.pScene=X(r,te,$t,"scene",["aPos"]),this.pPart=X(r,Wt,Yt,"particles",["aPos","aCol","aSize"]),this.pDown=X(r,te,Gt,"down",["aPos"]),this.pBlur=X(r,te,Vt,"blur",["aPos"]),this.pComp=X(r,te,Xt,"composite",["aPos"]);const a=r.createVertexArray(),o=r.createBuffer();if(!a||!o)throw new Error("buffer alloc failed");this.quad=a,r.bindVertexArray(a),r.bindBuffer(r.ARRAY_BUFFER,o),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,0,0);const h=r.createVertexArray(),d=r.createBuffer();if(!h||!d)throw new Error("buffer alloc failed");this.partVao=h,this.partBuf=d,r.bindVertexArray(h),r.bindBuffer(r.ARRAY_BUFFER,d),r.bufferData(r.ARRAY_BUFFER,this.particles.data.byteLength,r.DYNAMIC_DRAW);const c=ge*4;r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,c,0),r.enableVertexAttribArray(1),r.vertexAttribPointer(1,4,r.FLOAT,!1,c,8),r.enableVertexAttribArray(2),r.vertexAttribPointer(2,1,r.FLOAT,!1,c,24),r.bindVertexArray(null),r.pixelStorei(r.UNPACK_ALIGNMENT,1),this.pack=new Uint8Array(s*n*4),this.lastType=new Uint8Array(s*n),this.stateCur=ne(r,s,n,!1,this.pack),this.statePrev=ne(r,s,n,!1,this.pack),this.blueTex=ne(r,s,n,!1,new Uint8Array(s*n),r.R8,r.RED),this.black=ne(r,1,1,!0,new Uint8Array([0,0,0,255])),this.glow=this.black,this.anim=[$(r,s,n,!1,2),$(r,s,n,!1,2)]}resize(e,s,n,i=0,r=0,a=0,o=0){this.view.layout(e,s,n,i,r,a,o),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${s}px`,this.levelApplied=-1}applyQuality(){const e=this.gl,s=this.quality.level;if(s===this.levelApplied)return;this.levelApplied=s;const n=K[s],i=this.view,r=i.dpr,a=n.pixelRatio===0?r:Math.min(r,n.pixelRatio),o=Math.max(1,Math.round(i.cssW*a)),h=Math.max(1,Math.round(i.cssH*a));(this.canvas.width!==o||this.canvas.height!==h)&&(this.canvas.width=o,this.canvas.height=h),this.fboScale=a,Me(e,this.scene),this.b1.forEach(f=>Me(e,f)),this.b2.forEach(f=>Me(e,f)),this.scene=$(e,o,h,!0,2);const d=Math.max(1,Math.round(o/4)),c=Math.max(1,Math.round(h/4));this.b1=[$(e,d,c,!0),$(e,d,c,!0)],this.b2=n.bloomLevels>1?[$(e,Math.max(1,d>>1),Math.max(1,c>>1),!0),$(e,Math.max(1,d>>1),Math.max(1,c>>1),!0)]:[],this.glow=this.black,this.particles.cap=n.particles}setTouch(e,s,n){this.touch.x=e,this.touch.y=s,this.touch.on=n}upload(e,s){const n=performance.now(),{type:i,energy:r,gene:a,temp:o,blue:h}=e,d=this.pack,c=this.lastType,f=this.particles,p=e.w,m=!s&&f.count<f.cap;for(let v=0;v<e.n;v++){const x=i[v],y=v<<2;d[y]=x,d[y+1]=r[v],d[y+2]=a[v];const E=o[v];d[y+3]=E<=0?0:E>=1?255:E*255|0;const I=c[v];if(m&&x!==I)this.events(v%p,v/p|0,I,x,a[v],E,h[v]);else if(m&&x===u.HEATER&&Math.random()<.004){const A=v%p,N=v/p|0;f.spawn(A+Math.random(),N+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.6,1,.45,.15,.55,-6,.8)}c[v]=x}const b=this.gl,M=this.statePrev;this.statePrev=this.stateCur,this.stateCur=M,b.bindTexture(b.TEXTURE_2D,this.stateCur),b.texSubImage2D(b.TEXTURE_2D,0,0,0,this.gw,this.gh,b.RGBA,b.UNSIGNED_BYTE,d),s&&(b.bindTexture(b.TEXTURE_2D,this.statePrev),b.texSubImage2D(b.TEXTURE_2D,0,0,0,this.gw,this.gh,b.RGBA,b.UNSIGNED_BYTE,d)),b.bindTexture(b.TEXTURE_2D,this.blueTex),b.texSubImage2D(b.TEXTURE_2D,0,0,0,this.gw,this.gh,b.RED,b.UNSIGNED_BYTE,h),this.packMs=this.packMs*.9+(performance.now()-n)*.1}events(e,s,n,i,r,a,o){const h=this.particles,d=e+.5,c=s+.5,f=Math.random();if(i===u.CRYSTAL&&n===u.FEED){if(f<.3){const p=jt[r&3];h.burst(d,c,1,3,.7,p[0]*1.2,p[1]*1.2,p[2]*1.2,.35)}}else if(i===u.MESH&&o===u.MESH&&n!==u.MESH)f<.6&&h.burst(d,c,2,5,.6,.75,.6,1.4,.4);else if(i===u.REPLICATOR&&n===u.FEED){if(f<.35){const p=Qt(r);h.burst(d,c,1,2.5,.9,p[0]*1.3,p[1]*1.3,p[2]*1.3,.45)}}else n===u.MESH&&i===u.FEED&&a>.7?f<.7&&h.burst(d,c,2,7,1,1.2,.5,.12,.45,-5):n===u.CRYSTAL&&i===u.FEED?f<.3&&h.burst(d,c,1,2,.8,.5,.75,1,.4,-3):i===u.EMPTY&&(n===u.MESH||n===u.CRYSTAL||n===u.WALL)&&f<.25&&h.burst(d,c,1,6,.5,.6,.65,.9,.3,4)}fullscreen(){const e=this.gl;e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,s,n){const i=this.gl;i.activeTexture(i.TEXTURE0+e),i.bindTexture(i.TEXTURE_2D,s),n&&i.uniform1i(n,e)}draw(e,s,n){const i=this.gl;if(this.lost||i.isContextLost())return;this.applyQuality();const r=this.scene,a=Math.min(Math.max(n,0),100)/1e3;this.time=(this.time+a)%3600;const o=this.needReset||e!==this.lastWorld||e.tick<this.lastTick||e.tick-this.lastTick>16;this.needReset=!1,o&&this.particles.clear(),this.lastWorld=e,this.lastTick=e.tick,this.upload(e,o);const h=this.anim[this.animIdx],d=this.anim[this.animIdx^1];this.animIdx^=1,i.disable(i.BLEND),i.bindFramebuffer(i.FRAMEBUFFER,d.fb),i.viewport(0,0,this.gw,this.gh);let c=this.pAnim;i.useProgram(c.prog),this.bindTex(0,this.stateCur,c.u.uCur),this.bindTex(1,this.statePrev,c.u.uPrev),this.bindTex(2,this.blueTex,c.u.uBlue),this.bindTex(3,h.tex[0],c.u.uAnimA),this.bindTex(4,h.tex[1],c.u.uAnimB),i.uniform1f(c.u.uDt,a),i.uniform1f(c.u.uReset,o?1:0),i.uniform2i(c.u.uGrid,this.gw,this.gh),this.fullscreen();const f=this.fboScale,p=this.view.rect;i.bindFramebuffer(i.FRAMEBUFFER,r.fb),i.viewport(0,0,r.w,r.h),c=this.pScene,i.useProgram(c.prog),this.bindTex(0,d.tex[0],c.u.uAnimA),this.bindTex(1,d.tex[1],c.u.uAnimB),this.bindTex(2,this.glow,c.u.uGlow),i.uniform2i(c.u.uGrid,this.gw,this.gh),i.uniform2f(c.u.uRes,r.w,r.h),i.uniform3f(c.u.uView,p.x*f,p.y*f,p.scale*f),i.uniform1f(c.u.uTime,this.time);const m=this.touch;m.s+=((m.on?1:0)-m.s)*(1-Math.exp(-a*(m.on?14:4))),i.uniform4f(c.u.uTouch,m.x,m.y,m.s,0),i.uniform1f(c.u.uHeatView,this.heatView?1:0),i.uniform1f(c.u.uDetail,K[this.quality.level].detail),this.fullscreen();const b=this.particles;b.update(a,e.params.gx*20,e.params.gy*20),b.count>0&&(i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE),c=this.pPart,i.useProgram(c.prog),i.uniform2f(c.u.uRes,r.w,r.h),i.uniform3f(c.u.uView,p.x*f,p.y*f,p.scale*f),i.bindVertexArray(this.partVao),i.bindBuffer(i.ARRAY_BUFFER,this.partBuf),i.bufferSubData(i.ARRAY_BUFFER,0,b.data,0,b.count*ge),i.drawArrays(i.POINTS,0,b.count),i.disable(i.BLEND));const M=(y,E,I,A)=>{i.bindFramebuffer(i.FRAMEBUFFER,A.fb),i.viewport(0,0,A.w,A.h);const N=this.pDown;i.useProgram(N.prog),this.bindTex(0,y,N.u.uSrc),i.uniform2f(N.u.uTexel,1/E,1/I),this.fullscreen()},v=y=>{const E=this.pBlur;i.useProgram(E.prog),i.bindFramebuffer(i.FRAMEBUFFER,y[1].fb),i.viewport(0,0,y[1].w,y[1].h),this.bindTex(0,y[0].tex[0],E.u.uSrc),i.uniform2f(E.u.uDir,1/y[0].w,0),this.fullscreen(),i.bindFramebuffer(i.FRAMEBUFFER,y[0].fb),this.bindTex(0,y[1].tex[0],E.u.uSrc),i.uniform2f(E.u.uDir,0,1/y[0].h),this.fullscreen()};M(r.tex[1],r.w,r.h,this.b1[0]),v(this.b1);const x=this.b2.length===2;x&&(M(this.b1[0].tex[0],this.b1[0].w,this.b1[0].h,this.b2[0]),v(this.b2)),i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,this.canvas.width,this.canvas.height),c=this.pComp,i.useProgram(c.prog),this.bindTex(0,r.tex[0],c.u.uScene),this.bindTex(1,this.b1[0].tex[0],c.u.uBloom1),this.bindTex(2,x?this.b2[0].tex[0]:this.black,c.u.uBloom2),i.uniform1f(c.u.uBloom2On,x?1:0),i.uniform1f(c.u.uBloomGain,1),i.uniform2f(c.u.uRes,this.canvas.width,this.canvas.height),this.fullscreen(),this.glow=x?this.b2[0].tex[0]:this.b1[0].tex[0]}snap(){this.needReset=!0}stats(){return{renderer:"gl",quality:K[this.quality.level].name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],particles:this.particles.count,packMs:Math.round(this.packMs*1e3)/1e3,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const Jt="morph",ve="saves";function es(){return new Promise((t,e)=>{const s=indexedDB.open(Jt,1);s.onupgradeneeded=()=>{s.result.objectStoreNames.contains(ve)||s.result.createObjectStore(ve,{keyPath:"id"})},s.onsuccess=()=>t(s.result),s.onerror=()=>e(s.error??new Error("IndexedDB unavailable"))})}async function ye(t,e){const s=await es();try{return await new Promise((n,i)=>{const r=s.transaction(ve,t),a=e(r.objectStore(ve));r.oncomplete=()=>n(a.result),r.onerror=()=>i(r.error??new Error("Storage error")),r.onabort=()=>i(r.error??new Error("Storage aborted (quota?)"))})}finally{s.close()}}const Ue=t=>ye("readwrite",e=>e.put(t)).then(()=>{}),ts=t=>ye("readonly",e=>e.get(t)),ss=t=>ye("readwrite",e=>e.delete(t)).then(()=>{});async function is(){return(await ye("readonly",e=>e.getAll())??[]).map(({bytes:e,...s})=>({...s,size:e.byteLength})).sort((e,s)=>s.createdAt.localeCompare(e.createdAt))}async function ns(){try{return await navigator.storage?.persist?.()??!1}catch{return!1}}const k=t=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`,U={zoomOut:k('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M8 11h6"/>'),expand:k('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),collapse:k('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),draw:k('<path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16l-1 4z"/>'),erase:k('<path d="M7 21h10M5 15l7-7 6 6-5 5H9z"/><path d="M12 8l3-3 6 6-3 3"/>'),cut:k('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>'),heat:k('<path d="M12 22a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-3-2 2-3 4-3 7a6 6 0 0 0 6 6z"/>'),cool:k('<path d="M12 2v20M4.9 6l14.2 12M19.1 6L4.9 18M9 4l3 2 3-2M9 20l3-2 3 2"/>'),push:k('<path d="M5 12h14M13 6l6 6-6 6"/>'),play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l13-7.5z"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',step:k('<path d="M6 5v14l9-7zM18 5v14"/>'),reset:k('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),menu:k('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>')},Ae=1e3/60,He=8,rs=70,de=[.25,.5,1,2,4],as=[u.FEED,u.CRYSTAL,u.MESH,u.REPLICATOR,u.WALL,u.HEATER],os={[u.FEED]:"radial-gradient(circle at 35% 30%, #d9b27a, #8a6438)",[u.CRYSTAL]:"linear-gradient(135deg, #e8fbff 0%, #6fdcff 45%, #2a6f9c 100%)",[u.MESH]:"linear-gradient(160deg, #f2eeff 0%, #a497d8 40%, #4b3f82 100%)",[u.REPLICATOR]:`radial-gradient(circle at 40% 40%, #fff 0 12%, rgb(${Je(2).map(t=>t|0).join(",")}) 30%, #12331f 100%)`,[u.WALL]:"linear-gradient(160deg, #5c6478, #2a3040)",[u.HEATER]:"radial-gradient(circle at 50% 50%, #fff3c0 0 10%, #ff9a30 35%, #ff2d55 100%)"},Ne="morph.renderer",qe="morph.quality";function $e(t){try{return localStorage.getItem(t)}catch{return null}}function We(t,e){try{localStorage.setItem(t,e)}catch{}}const cs=[{id:"draw",label:"Draw"},{id:"erase",label:"Erase"},{id:"cut",label:"Cut"},{id:"heat",label:"Heat"},{id:"cool",label:"Cool"},{id:"push",label:"Push"}],g=(t,e=document)=>e.querySelector(t),S=t=>{const e=document.createElement("template");return e.innerHTML=t.trim(),e.content.firstElementChild};class ls{constructor(e){l(this,"engine");l(this,"renderer");l(this,"quality",new Ht);l(this,"rendererPref","enhanced");l(this,"rendererNote","");l(this,"immersive",!1);l(this,"tool","draw");l(this,"mat",u.FEED);l(this,"brush",2);l(this,"playing",!0);l(this,"speedIdx",2);l(this,"strokeCount",0);l(this,"replay",null);l(this,"dirty",!1);l(this,"fps",0);l(this,"stepMs",0);l(this,"drawMs",0);l(this,"frameTimes",[]);l(this,"acc",0);l(this,"last",0);l(this,"pointers",new Map);l(this,"touches",new Map);l(this,"gesture",null);l(this,"gestureLock",!1);l(this,"pendingStroke",null);l(this,"root");l(this,"toastTimer",0);l(this,"frame",e=>{const s=this.last?Math.min(e-this.last,250):Ae;this.last=e,this.frameTimes.push(s),this.frameTimes.length>240&&this.frameTimes.shift();const n=performance.now();if(this.replay)this.advanceReplay(Math.max(1,de[this.speedIdx]*4));else if(this.playing){this.acc+=s*de[this.speedIdx];let h=0;for(;this.acc>=Ae&&h<He;)this.engine.tick(),this.acc-=Ae,h++;h===He&&(this.acc=0),h>0&&(this.dirty=!0)}else this.engine.flush();const i=performance.now(),r=this.renderer.view.camera;r.update(s);const a=g("#zoom-reset");a.hidden===r.isZoomed&&(a.hidden=!r.isZoomed),this.quality.sample(s,e)&&this.syncMenu(),this.renderer.draw(this.replay?this.replay.world:this.engine.world,e,s);const o=performance.now();this.stepMs=this.stepMs*.9+(i-n)*.1,this.drawMs=this.drawMs*.9+(o-i)*.1,this.fps=this.fps*.95+1e3/Math.max(s,1)*.05,((this.engine.world.tick&15)===0||!this.playing)&&(g("#st-a").textContent=`tick ${this.engine.world.tick}`,g("#st-b").textContent=this.renderer.kind==="gl"?`${this.fps.toFixed(0)} fps · ${this.quality.current.name}`:`${this.fps.toFixed(0)} fps`),requestAnimationFrame(this.frame)});e.innerHTML="",this.root=e,this.engine=new me(we[0].id,1);const s=new URLSearchParams(location.search),n=s.get("renderer");this.rendererPref=n==="classic"?"classic":n==="gl"||n==="enhanced"?"enhanced":$e(Ne)==="classic"?"classic":"enhanced";const i=s.get("quality")??$e(qe)??"auto";this.quality.setMode(i==="auto"||!/^[0-3]$/.test(i)?"auto":Number(i)),this.renderer=this.makeRenderer(this.rendererPref),this.buildUI(e),this.onResize(),window.addEventListener("resize",()=>this.onResize()),window.visualViewport?.addEventListener("resize",()=>this.onResize()),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&this.autosave()}),window.addEventListener("pagehide",()=>void this.autosave()),setInterval(()=>void this.autosave(),15e3)}makeRenderer(e){const s=S('<canvas id="world" aria-label="Simulation canvas"></canvas>'),n=document.getElementById("world");n?n.replaceWith(s):this.root.prepend(s);const{w:i,h:r}=this.engine.world;let a;if(this.rendererNote="",e==="enhanced")try{const o=new Zt(s,i,r,this.quality);o.onLost=()=>{this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)},a=o}catch(o){console.warn("WebGL 2 renderer unavailable, using Classic",o),this.rendererNote="Enhanced graphics need WebGL 2; using Classic.";const h=S('<canvas id="world" aria-label="Simulation canvas"></canvas>');s.replaceWith(h),a=new Be(h,i,r)}else a=new Be(s,i,r);return this.renderer&&(a.view.camera.copyFrom(this.renderer.view.camera),a.heatView=this.renderer.heatView,this.renderer.dispose()),this.bindCanvas(a.canvas),a}switchRenderer(e,s=!0){this.rendererPref=e,s&&We(Ne,e),this.renderer=this.makeRenderer(e),this.onResize(),this.syncMenu()}setQuality(e){this.quality.setMode(e,performance.now()),We(qe,String(e)),this.syncMenu()}setImmersive(e){this.immersive=e,document.body.classList.toggle("immersive",e),this.onResize()}buildUI(e){e.append(S(`<div class="hud-top">
        <button class="pill" id="exp-btn" aria-haspopup="dialog"><span id="exp-name"></span><span class="caret">▼</span></button>
        <div class="stats" id="stats" aria-live="off"><div id="st-a">tick 0</div><div id="st-b">-- fps</div></div>
        <button class="icon-btn" id="zoom-reset" aria-label="Reset zoom" hidden>${U.zoomOut}</button>
        <button class="icon-btn" id="immersive-btn" aria-label="Immersive view">${U.expand}</button>
        <button class="icon-btn" id="menu-btn" aria-label="Menu">${U.menu}</button>
      </div>`),S(`<button class="icon-btn exit-immersive" id="exit-immersive" aria-label="Show controls">${U.collapse}</button>`),S('<div class="replay-banner" id="replay-banner">Replaying…</div>'),S('<div class="toast" id="toast" role="status"></div>'),S('<div id="safe-probe" aria-hidden="true"></div>'));const s=S('<div class="dock" id="dock"></div>'),n=S('<div class="row mats" id="mats" role="toolbar" aria-label="Material"></div>');for(const a of as)n.append(S(`<button class="chip" data-mat="${a}" aria-pressed="false"><span class="sw" style="background:${os[a]}"></span>${Le[a]}</button>`));const i=S('<div class="row tools" id="tools" role="toolbar" aria-label="Tools"></div>');for(const a of cs)i.append(S(`<button class="tool" data-tool="${a.id}" aria-pressed="false">${U[a.id]}<span>${a.label}</span></button>`));const r=S(`<div class="row transport">
      <button class="tbtn" id="reset-btn" aria-label="Reset experiment">${U.reset}</button>
      <button class="tbtn" id="step-btn" aria-label="Single step">${U.step}</button>
      <button class="tbtn primary" id="play-btn" aria-label="Pause"></button>
      <button class="tbtn" id="speed-btn" aria-label="Speed">1x</button>
      <button class="tbtn" id="brush-btn" aria-label="Brush size"><span class="brush-dot"></span></button>
    </div>`);s.append(n,i,r),e.append(s),e.append(S('<div class="scrim" id="scrim"></div>')),e.append(this.buildExperimentSheet(),this.buildMenuSheet()),g("#exp-btn").addEventListener("click",()=>this.openSheet("exp-sheet")),g("#menu-btn").addEventListener("click",()=>{this.refreshSlots(),this.syncMenu(),this.openSheet("menu-sheet")}),g("#scrim").addEventListener("click",()=>this.closeSheets()),g("#zoom-reset").addEventListener("click",()=>this.renderer.view.camera.reset()),g("#immersive-btn").addEventListener("click",()=>this.setImmersive(!0)),g("#exit-immersive").addEventListener("click",()=>this.setImmersive(!1)),n.addEventListener("click",a=>{const o=a.target.closest("[data-mat]");o&&(this.mat=Number(o.dataset.mat),this.tool="draw",this.syncControls())}),i.addEventListener("click",a=>{const o=a.target.closest("[data-tool]");o&&(this.tool=o.dataset.tool,this.syncControls())}),g("#play-btn").addEventListener("click",()=>{this.playing=!this.playing,this.syncControls()}),g("#step-btn").addEventListener("click",()=>{this.replay||(this.playing=!1,this.engine.tick(),this.dirty=!0,this.syncControls())}),g("#speed-btn").addEventListener("click",()=>{this.speedIdx=(this.speedIdx+1)%de.length,this.syncControls()}),g("#brush-btn").addEventListener("click",()=>{this.brush=this.brush%4+1,this.syncControls()}),g("#reset-btn").addEventListener("click",()=>this.loadExperiment(this.engine.experimentId,this.engine.seed)),this.syncControls()}buildExperimentSheet(){const e=S('<div class="sheet" id="exp-sheet" role="dialog" aria-label="Experiments"><div class="grab"></div><h2>Experiments</h2><div class="cards" id="exp-cards"></div></div>'),s=g("#exp-cards",e);return we.forEach((n,i)=>{const r=S(`<button class="card" data-exp="${n.id}"><span class="t">${i+1}. ${n.name}</span><span class="d">${n.blurb}</span></button>`);r.addEventListener("click",()=>{this.loadExperiment(n.id,1),this.closeSheets()}),s.append(r)}),e}buildMenuSheet(){const e=S(`<div class="sheet" id="menu-sheet" role="dialog" aria-label="Menu"><div class="grab"></div>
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
        <button data-r="enhanced">Enhanced</button><button data-r="classic">Classic</button>
      </div>
      <div class="seg" id="qual">
        <button data-q="auto">Auto</button>${K.map((s,n)=>`<button data-q="${n}">${s.name}</button>`).join("")}
      </div>
      <p class="muted small" id="gfx-note"></p>
      <div class="row-between"><span>Heat overlay</span><button class="switch" id="heat-view" role="switch" aria-checked="false" aria-label="Heat overlay"></button></div>
      <h3>Run</h3>
      <div class="btn-row"><button class="btn" id="reseed-btn">New random seed</button></div>
      <p class="muted" id="about"></p>
    </div>`);return g("#save-btn",e).addEventListener("click",()=>void this.saveSlot()),g("#replay-btn",e).addEventListener("click",()=>{this.closeSheets(),this.startReplay()}),g("#grav",e).addEventListener("click",s=>{const n=s.target.closest("[data-g]");if(!n)return;const[i,r]=(n.dataset.g??"0,1").split(",").map(Number);this.engine.queue({k:"param",key:"gx",value:i}),this.engine.queue({k:"param",key:"gy",value:r}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),g("#mut",e).addEventListener("change",s=>{this.engine.queue({k:"param",key:"mutation",value:Number(s.target.value)}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),g("#rend",e).addEventListener("click",s=>{const n=s.target.closest("[data-r]");n&&this.switchRenderer(n.dataset.r)}),g("#qual",e).addEventListener("click",s=>{const n=s.target.closest("[data-q]");n&&this.setQuality(n.dataset.q==="auto"?"auto":Number(n.dataset.q))}),g("#heat-view",e).addEventListener("click",()=>{this.renderer.heatView=!this.renderer.heatView,this.syncMenu()}),g("#reseed-btn",e).addEventListener("click",()=>{this.loadExperiment(this.engine.experimentId,Date.now()%1e6+2),this.closeSheets()}),e}openSheet(e){this.closeSheets(),g("#scrim").classList.add("open"),g("#"+e).classList.add("open")}closeSheets(){g("#scrim").classList.remove("open"),document.querySelectorAll(".sheet.open").forEach(e=>e.classList.remove("open"))}syncControls(){document.querySelectorAll("[data-tool]").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.tool===this.tool))),document.querySelectorAll("[data-mat]").forEach(r=>r.setAttribute("aria-pressed",String(this.tool==="draw"&&Number(r.dataset.mat)===this.mat)));const e=g("#play-btn");e.innerHTML=this.playing?`${U.pause}<span>Pause</span>`:`${U.play}<span>Play</span>`,e.setAttribute("aria-label",this.playing?"Pause":"Play"),e.classList.toggle("paused",!this.playing),g("#speed-btn").textContent=`${de[this.speedIdx]}x`;const s=g(".brush-dot"),n=4+this.brush*4;s.style.width=s.style.height=`${n}px`,g("#brush-btn").setAttribute("aria-label",`Brush size ${this.brush}`);const i=H(this.engine.experimentId);g("#exp-name").textContent=i.name,document.querySelectorAll("[data-exp]").forEach(r=>r.setAttribute("aria-current",String(r.dataset.exp===i.id)))}syncMenu(){const e=this.engine.world.params;document.querySelectorAll("#grav [data-g]").forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.g===`${e.gx},${e.gy}`))),g("#mut").value=String(e.mutation),g("#mut-val").textContent=`(${(e.mutation/10).toFixed(1)}%)`,g("#heat-view").setAttribute("aria-checked",String(this.renderer.heatView));const s=this.renderer.kind==="gl";document.querySelectorAll("#rend [data-r]").forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.r===(s?"enhanced":"classic")))),document.querySelectorAll("#qual [data-q]").forEach(i=>{i.setAttribute("aria-pressed",String(i.dataset.q===String(this.quality.mode))),i.disabled=!s}),g("#gfx-note").textContent=this.rendererNote||(s?`WebGL 2 · ${K[this.quality.level].name}${this.quality.mode==="auto"?" (auto)":""}`:"Canvas 2D (v1 look)");const n="serviceWorker"in navigator?navigator.serviceWorker.controller?"Available offline.":"Offline cache not active yet.":"Offline mode not supported here.";g("#about").textContent=`v2.0.0-rc.1 · seed ${this.engine.seed} · ${n}`}toast(e,s="",n=2600){const i=g("#toast");i.textContent=e,i.className=`toast show ${s}`,clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>i.classList.remove("show"),n)}loadExperiment(e,s){this.replay=null,g("#replay-banner").classList.remove("on"),this.engine.reset(e,s),this.renderer.snap?.(),this.acc=0,this.dirty=!0,this.syncControls(),this.toast(H(e).hint,"",3600)}currentSaveBytes(){const e=this.engine;return Rt(wt(H(e.experimentId).name,e.experimentId,e.seed,e.world,e.base,e.log))}async autosave(){if(!(!this.dirty||this.replay)){this.dirty=!1;try{const e=await this.currentSaveBytes();await Ue({id:"autosave",name:"Autosave",createdAt:new Date().toISOString(),experimentId:this.engine.experimentId,tick:this.engine.world.tick,bytes:e})}catch(e){this.dirty=!0,console.warn("autosave failed",e)}}}async saveSlot(){try{const e=await this.currentSaveBytes(),s=`slot-${Date.now()}`,n=H(this.engine.experimentId);await Ue({id:s,name:n.name,createdAt:new Date().toISOString(),experimentId:n.id,tick:this.engine.world.tick,bytes:e}),ns(),this.toast(`Saved ${n.name} at tick ${this.engine.world.tick}`,"ok"),await this.refreshSlots()}catch(e){this.toast(`Save failed: ${e.message}`,"err",4e3)}}async loadSlot(e,s=!1){try{const n=await ts(e);if(!n)throw new Error("Save not found");const i=await Tt(n.bytes);return H(i.experimentId),this.engine=me.fromWorlds(i.experimentId,i.seed,i.current,i.base,i.log),this.renderer.snap?.(),this.replay=null,this.acc=0,this.syncControls(),s||(this.toast(`Loaded ${i.name} · tick ${i.current.tick}`,"ok"),this.closeSheets()),!0}catch(n){return s||this.toast(`Could not load: ${n.message}`,"err",4e3),!1}}async refreshSlots(){const e=g("#slots");let s=[];try{s=await is()}catch{e.innerHTML='<p class="muted">Storage is unavailable in this browser mode.</p>';return}e.innerHTML=s.length?"":'<p class="muted">No saves yet.</p>';for(const n of s){const i=new Date(n.createdAt).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),r=S(`<div class="slot" data-slot="${n.id}"><div class="meta"><div class="n"></div><div class="s"></div></div>
        <button class="btn" data-act="load">Load</button>${n.id==="autosave"?"":'<button class="btn del" data-act="del" aria-label="Delete save">✕</button>'}</div>`);g(".n",r).textContent=n.name,g(".s",r).textContent=`${i} · tick ${n.tick} · ${(n.size/1024).toFixed(0)} KB`,r.addEventListener("click",async a=>{const o=a.target.closest("[data-act]");o&&(o.dataset.act==="load"?await this.loadSlot(n.id):(await ss(n.id),await this.refreshSlots()))}),e.append(r)}}startReplay(){this.engine.flush();const e=this.engine;if(e.world.tick===e.base.tick){this.toast("Nothing to replay yet.");return}const s=pe(e.base);for(Xe(s,e.base),this.replay={world:s,log:e.log.slice(),li:0,target:e.world.tick,expectHash:e.hash()};this.replay.li<this.replay.log.length&&this.replay.log[this.replay.li].t<s.tick;)this.replay.li++;g("#replay-banner").classList.add("on")}advanceReplay(e){const s=this.replay;if(s){for(let n=0;n<e&&s.world.tick<s.target;n++){for(;s.li<s.log.length&&s.log[s.li].t===s.world.tick;)ae(s.world,s.log[s.li++]);Re(s.world)}if(g("#replay-banner").textContent=`Replaying ${s.world.tick} / ${s.target}`,s.world.tick>=s.target){for(;s.li<s.log.length&&s.log[s.li].t===s.world.tick;)ae(s.world,s.log[s.li++]);const n=oe(s.world),i=n===s.expectHash;this.replay=null,g("#replay-banner").classList.remove("on"),window.__morphLastReplay={ok:i,got:n,expected:s.expectHash,tick:s.target},this.toast(i?`Replay matched exactly (hash ${n})`:`Replay mismatch: ${n} ≠ ${s.expectHash}`,i?"ok":"err",4200)}}}bindCanvas(e){const s=a=>{const o=e.getBoundingClientRect();return{x:a.clientX-o.left,y:a.clientY-o.top}},n=()=>{const a=[...this.touches.values()],o=a[0],h=a[1];return{cx:(o.x+h.x)/2,cy:(o.y+h.y)/2,d:Math.max(8,Math.hypot(o.x-h.x,o.y-h.y))}},i=a=>{const o=this.pendingStroke;!o||o.id!==a||(clearTimeout(o.timer),this.pendingStroke=null,!(this.replay||this.gestureLock)&&(this.strokeCount++,this.pointers.set(a,o.c),this.brushAt(o.c.x,o.c.y,0,0)))};e.addEventListener("pointerdown",a=>{if(a.preventDefault(),e.setPointerCapture(a.pointerId),this.touches.set(a.pointerId,s(a)),this.touches.size>=2){this.pendingStroke&&clearTimeout(this.pendingStroke.timer),this.pendingStroke=null,this.pointers.clear(),this.gestureLock=!0,this.renderer.setTouch(0,0,!1),this.gesture=n();return}if(this.replay||this.gestureLock)return;const o=s(a),h=this.renderer.view.toCell(o.x,o.y);if(!h)return;const d=this.renderer.view.toGrid(o.x,o.y);if(this.renderer.setTouch(d.x,d.y,!0),a.pointerType!=="touch"){this.strokeCount++,this.pointers.set(a.pointerId,h),this.brushAt(h.x,h.y,0,0);return}const c=a.pointerId;this.pendingStroke={id:c,c:h,timer:window.setTimeout(()=>i(c),rs)}}),e.addEventListener("pointermove",a=>{if(this.touches.has(a.pointerId)&&this.touches.set(a.pointerId,s(a)),this.gesture&&this.touches.size>=2){a.preventDefault();const v=n(),x=this.renderer.view.camera,y=this.renderer.view.toGrid(this.gesture.cx,this.gesture.cy);x.zoomAt(v.d/this.gesture.d,y.x,y.y,!0);const E=this.renderer.view.rect.scale;x.pan((v.cx-this.gesture.cx)/E,(v.cy-this.gesture.cy)/E,!0),this.gesture=v;return}if(this.pendingStroke?.id===a.pointerId){const v=s(a),x=this.renderer.view.toCell(v.x,v.y),y=this.pendingStroke.c;x&&(x.x!==y.x||x.y!==y.y)&&i(a.pointerId)}const o=this.pointers.get(a.pointerId);if(!o||this.replay)return;a.preventDefault();const h=s(a),d=this.renderer.view.toGrid(h.x,h.y);this.renderer.setTouch(d.x,d.y,!0);const c=this.renderer.view.toCell(h.x,h.y);if(!c)return;const f=c.x-o.x,p=c.y-o.y,m=Math.max(Math.abs(f),Math.abs(p));if(m===0)return;const b=Math.max(1,Math.floor(this.brush/2)),M=Math.ceil(m/b);for(let v=1;v<=M;v++)this.brushAt(Math.round(o.x+f*v/M),Math.round(o.y+p*v/M),f,p);this.pointers.set(a.pointerId,c)});const r=a=>{a.type==="pointerup"?i(a.pointerId):this.pendingStroke?.id===a.pointerId&&(clearTimeout(this.pendingStroke.timer),this.pendingStroke=null),this.pointers.delete(a.pointerId),this.touches.delete(a.pointerId),this.touches.size<2&&(this.gesture=null),this.touches.size===0&&(this.gestureLock=!1),this.pointers.size===0&&this.renderer.setTouch(0,0,!1)};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("contextmenu",a=>a.preventDefault()),e.addEventListener("wheel",a=>{a.preventDefault();const o=e.getBoundingClientRect(),h=this.renderer.view.toGrid(a.clientX-o.left,a.clientY-o.top);this.renderer.view.camera.zoomAt(Math.exp(-a.deltaY*.0015),h.x,h.y)},{passive:!1}),document.addEventListener("gesturestart",a=>a.preventDefault())}brushAt(e,s,n,i){if(this.tool==="push"&&n===0&&i===0)return;const r=this.mat===u.CRYSTAL?this.strokeCount&3:this.mat===u.REPLICATOR?2:0;this.engine.queue({k:"brush",tool:this.tool,mat:this.tool==="draw"?this.mat:void 0,gene:r,x:e,y:s,r:this.brush-1,dx:Math.sign(n),dy:Math.sign(i)}),this.dirty=!0}onResize(){const e=window.visualViewport,s=Math.round(e?.width??window.innerWidth),n=Math.round(e?.height??window.innerHeight),i=g(".hud-top").getBoundingClientRect().bottom-4,r=g("#dock").getBoundingClientRect(),a=Math.min(window.devicePixelRatio||1,3);if(this.immersive)this.renderer.resize(s,n,a,0,0);else if(r.top<n/2){const o=g("#safe-probe").getBoundingClientRect();this.renderer.resize(s,n,a,Math.max(0,i),o.height+4,Math.max(0,s-r.left+2),o.width)}else this.renderer.resize(s,n,a,Math.max(0,i),Math.max(0,n-r.top+2))}start(){requestAnimationFrame(this.frame)}debug(){const e=this.engine.world,s=this.frameTimes.slice().sort((n,i)=>n-i);return{experiment:this.engine.experimentId,tick:e.tick,hash:this.engine.hash(),playing:this.playing,tool:this.tool,mat:this.mat,logLength:this.engine.log.length,counts:Object.fromEntries([1,2,3,4,5,6].map(n=>[Le[n],Et(e,n)])),fps:this.fps,stepMs:this.stepMs,drawMs:this.drawMs,frameP50:s[Math.floor(s.length*.5)]??0,frameP95:s[Math.floor(s.length*.95)]??0,rect:this.renderer.view.rect,zoom:this.renderer.view.camera.zoom,render:this.renderer.stats(),replaying:!!this.replay,swControlled:!!navigator.serviceWorker?.controller}}}async function hs(){const t=new ls(document.getElementById("app"));window.__morph=t,await t.loadSlot("autosave",!0)?t.toast(`Resumed ${H(t.engine.experimentId).name} at tick ${t.engine.world.tick}`):t.toast(H(t.engine.experimentId).hint,"",3600),t.start(),"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(s=>console.warn("SW registration failed",s))}hs();window.__morphReplayLog=je;window.__morphHash=oe;
