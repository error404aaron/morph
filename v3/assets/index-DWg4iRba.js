var gt=Object.defineProperty;var yt=(t,e,s)=>e in t?gt(t,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):t[e]=s;var l=(t,e,s)=>yt(t,typeof e!="symbol"?e+"":e,s);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))o(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function s(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(n){if(n.ep)return;n.ep=!0;const i=s(n);fetch(n.href,i)}})();const u={EMPTY:0,WALL:1,FEED:2,CRYSTAL:3,MESH:4,REPLICATOR:5,HEATER:6},Ue={0:"Empty",1:"Wall",2:"Feed",3:"Crystal",4:"Mesh",5:"Replicator",6:"Heater"},te={CRYSTAL_MELT:.72,CRYSTAL_GROW_MAX:.55,MESH_BURN:.8,MESH_REPAIR_MAX:.6,REPL_KILL_BASE:.45,REPL_KILL_STEP:.12},fe=t=>t&7,me=t=>t>>3&3,ae=t=>t>>5&7,xt=t=>50+ae(t)*25,Et=t=>500+ae(t)*60,Mt=t=>te.REPL_KILL_BASE+me(t)*te.REPL_KILL_STEP,H=[1,1,0,-1,-1,-1,0,1],N=[0,1,1,1,0,-1,-1,-1],ot=[[0,2,4,6],[1,3,5,7],[0,1,3,4,5,7],[0,1,2,3,4,5,6,7]];function wt(t){const e=new Uint32Array(4);let s=t>>>0;for(let o=0;o<4;o++){s=s+2654435769>>>0;let n=s;n=Math.imul(n^n>>>16,2246822507)>>>0,n=Math.imul(n^n>>>13,3266489909)>>>0,e[o]=(n^n>>>16)>>>0}return(e[0]|e[1]|e[2]|e[3])===0&&(e[0]=1),e}function _e(t){const e=Math.imul(Oe(Math.imul(t[1],5),7),9)>>>0,s=t[1]<<9;return t[2]^=t[0],t[3]^=t[1],t[1]^=t[2],t[0]^=t[3],t[2]^=s,t[3]=Oe(t[3],11),e}function Oe(t,e){return(t<<e|t>>>32-e)>>>0}function I(t,e){return(_e(t)>>>16)*e>>>16}function se(t,e){return _e(t)>>>16<e}function pe(t,e){if(e.k==="param"){At(t,e.key,e.value);return}const s=Math.max(0,Math.min(8,e.r|0)),o=s*s+s,n=e.x|0,i=e.y|0;for(let r=-s;r<=s;r++)for(let a=-s;a<=s;a++){if(a*a+r*r>o)continue;const h=n+a,d=i+r;h<0||d<0||h>=t.w||d>=t.h||Rt(t,e,d*t.w+h)}}function At(t,e,s){const o=t.params;e==="gx"||e==="gy"?o[e]=s>0?1:s<0?-1:0:e==="mutation"?o.mutation=Math.max(0,Math.min(1e3,Math.round(s))):e==="ambient"&&(o.ambient=Math.max(0,Math.min(1,Math.fround(s))))}function ze(t,e){t.type[e]=u.EMPTY,t.energy[e]=0,t.gene[e]=0,t.age[e]=0}function z(t,e,s,o=0){t.type[e]=s,t.gene[e]=o&255,t.age[e]=0,t.energy[e]=s===u.MESH?60:s===u.REPLICATOR?40:0,t.blue[e]=s===u.MESH?u.MESH:0}function Rt(t,e,s){switch(e.tool){case"draw":{const o=e.mat??u.FEED,n=t.type[s];o===u.FEED?n===u.EMPTY&&se(t.rng,32768)&&z(t,s,o):(n===u.EMPTY||n===u.FEED||o===u.WALL||o===u.HEATER)&&z(t,s,o,e.gene??0);break}case"erase":ze(t,s),t.blue[s]=0;break;case"cut":t.type[s]!==u.WALL&&t.type[s]!==u.HEATER&&ze(t,s);break;case"heat":t.temp[s]=Math.min(1,t.temp[s]+.35);break;case"cool":t.temp[s]=Math.max(0,t.temp[s]-.35);break;case"push":{const o=Math.sign(e.dx??0),n=Math.sign(e.dy??0);t.fx[s]=o*6,t.fy[s]=n*6;break}}}const Tt=.2,St=.0015,Lt=40,Ct=220,He=30;function De(t){kt(t),_t(t),Ft(t),t.tick++}function kt(t){const{w:e,h:s,temp:o,tempB:n,type:i}=t,r=t.params.ambient;for(let a=0;a<s;a++){const h=a*e;for(let d=0;d<e;d++){const c=h+d;if(i[c]===u.HEATER){n[c]=1;continue}const f=o[c],m=d>0?o[c-1]:f,v=d<e-1?o[c+1]:f,x=a>0?o[c-e]:f,A=a<s-1?o[c+e]:f;let p=f+Tt*((m+v+x+A)*.25-f);p+=St*(r-p),n[c]=p<0?0:p>1?1:p}}t.temp.set(n)}function Ft(t){const{fx:e,fy:s,n:o}=t;for(let n=0;n<o;n++){const i=e[n];i!==0&&(e[n]=i>0?i-1:i+1);const r=s[n];r!==0&&(s[n]=r>0?r-1:r+1)}}function _t(t){const e=t.w,s=t.h,o=t.type,n=t.stamp,i=t.tick+1>>>0,r=t.params.gy,a=(t.tick&1)===0,h=r>0||r===0&&(t.tick&2)===0;for(let d=0;d<s;d++){const c=h?s-1-d:d;for(let f=0;f<e;f++){const m=a?f:e-1-f,v=c*e+m;if(n[v]===i)continue;switch(o[v]){case u.FEED:Pe(t,m,c,v,i);break;case u.CRYSTAL:Dt(t,m,c,v,i);break;case u.MESH:Pt(t,m,c,v,i);break;case u.REPLICATOR:Bt(t,m,c,v,i);break}}}}function ue(t,e,s,o){t.type[s]=t.type[e],t.energy[s]=t.energy[e],t.gene[s]=t.gene[e],t.age[s]=t.age[e],t.type[e]=u.EMPTY,t.energy[e]=0,t.gene[e]=0,t.age[e]=0,t.stamp[s]=o}function de(t,e,s){return e>=0&&s>=0&&e<t.w&&s<t.h&&t.type[s*t.w+e]===u.EMPTY}function Pe(t,e,s,o,n){let i=t.fx[o],r=t.fy[o];if(i=i>0?1:i<0?-1:0,r=r>0?1:r<0?-1:0,i===0&&r===0&&(i=t.params.gx,r=t.params.gy),i===0&&r===0){if(!se(t.rng,16384))return!1;const f=I(t.rng,4)*2;return i=H[f],r=N[f],de(t,e+i,s+r)?(ue(t,o,(s+r)*t.w+e+i,n),!0):!1}if(de(t,e+i,s+r))return ue(t,o,(s+r)*t.w+e+i,n),!0;let a,h,d,c;if(i===0||r===0?(a=i===0?-1:i,h=r===0?-1:r,d=i===0?1:i,c=r===0?1:r):(a=i,h=0,d=0,c=r),_e(t.rng)&1){const f=a,m=h;a=d,h=c,d=f,c=m}return de(t,e+a,s+h)?(ue(t,o,(s+h)*t.w+e+a,n),!0):de(t,e+d,s+c)?(ue(t,o,(s+c)*t.w+e+d,n),!0):!1}function Dt(t,e,s,o,n){const i=t.temp[o];if(i>te.CRYSTAL_MELT){t.type[o]=u.FEED,t.energy[o]=0,t.stamp[o]=n;return}if(i>te.CRYSTAL_GROW_MAX)return;const r=Math.floor((te.CRYSTAL_GROW_MAX-i)*4e4);if(!se(t.rng,r))return;const a=ot[t.gene[o]&3],h=a[I(t.rng,a.length)],d=e+H[h],c=s+N[h];if(d<0||c<0||d>=t.w||c>=t.h)return;const f=c*t.w+d;t.type[f]===u.FEED&&(t.type[f]=u.CRYSTAL,t.gene[f]=t.gene[o],t.energy[f]=0,t.age[f]=0,t.stamp[f]=n)}function Pt(t,e,s,o,n){const i=t.w;if(t.temp[o]>te.MESH_BURN){t.type[o]=u.FEED,t.energy[o]=0,t.stamp[o]=n;return}let r=0;for(let m=0;m<8;m+=2){const v=e+H[m],x=s+N[m];if(v<0||x<0||v>=i||x>=t.h)continue;const A=t.type[x*i+v];(A===u.MESH||A===u.WALL)&&r++}if(r===0){t.blue[o]=0,Pe(t,e,s,o,n);return}const a=I(t.rng,4)*2,h=e+H[a],d=s+N[a];if(h<0||d<0||h>=i||d>=t.h)return;const c=d*i+h,f=t.type[c];if(f===u.FEED&&t.energy[o]<Ct)t.type[c]=u.EMPTY,t.energy[o]=Math.min(255,t.energy[o]+Lt),t.stamp[c]=n;else if(f===u.MESH){const m=t.energy[o]+t.energy[c],v=m>>1;t.energy[o]=v,t.energy[c]=m-v}else f===u.EMPTY&&t.blue[c]===u.MESH&&t.energy[o]>=He&&t.temp[c]<te.MESH_REPAIR_MAX&&(t.type[c]=u.MESH,t.energy[o]-=He,t.energy[c]=0,t.gene[c]=0,t.age[c]=0,t.stamp[c]=n)}function Bt(t,e,s,o,n){const i=t.w,r=t.gene[o],a=t.age[o]+1;if(t.age[o]=a>65535?65535:a,t.temp[o]>Mt(r)||a>Et(r)){t.type[o]=u.FEED,t.energy[o]=0,t.gene[o]=0,t.age[o]=0,t.stamp[o]=n;return}if((a&1)===0){const f=3-me(r),m=t.energy[o]+f;t.energy[o]=m>255?255:m}if(t.energy[o]>=xt(r)){const f=fe(r),m=se(t.rng,32768)?f:I(t.rng,8);for(let v=0;v<8;v++){const x=m+v&7,A=e+H[x],p=s+N[x];if(A<0||p<0||A>=i||p>=t.h)continue;const y=p*i+A;if(t.type[y]!==u.FEED)continue;let b=r;t.params.mutation>0&&I(t.rng,1e3)<t.params.mutation&&(b=r^1<<I(t.rng,8));const E=t.energy[o]>>1;t.type[y]=u.REPLICATOR,t.gene[y]=b,t.energy[y]=E,t.age[y]=0,t.energy[o]-=E,t.stamp[y]=n,t.stamp[o]=n;return}}if(t.fx[o]!==0||t.fy[o]!==0){Pe(t,e,s,o,n);return}if(!se(t.rng,16384))return;const h=se(t.rng,32768)?fe(r):I(t.rng,8),d=e+H[h],c=s+N[h];de(t,d,c)&&ue(t,o,c*i+d,n)}const It=128,rt=176;function at(){return{gx:0,gy:1,mutation:10,ambient:.2}}function ct(t,e=It,s=rt,o=at()){const n=e*s,i={w:e,h:s,n,tick:0,type:new Uint8Array(n),energy:new Uint8Array(n),gene:new Uint8Array(n),age:new Uint16Array(n),blue:new Uint8Array(n),temp:new Float32Array(n),fx:new Int8Array(n),fy:new Int8Array(n),rng:wt(t),params:{...o},tempB:new Float32Array(n),stamp:new Uint32Array(n)};return i.temp.fill(o.ambient),i}function xe(t){return{w:t.w,h:t.h,n:t.n,tick:t.tick,type:t.type.slice(),energy:t.energy.slice(),gene:t.gene.slice(),age:t.age.slice(),blue:t.blue.slice(),temp:t.temp.slice(),fx:t.fx.slice(),fy:t.fy.slice(),rng:t.rng.slice(),params:{...t.params},tempB:new Float32Array(t.n),stamp:new Uint32Array(t.n)}}function lt(t,e){t.tick=e.tick,t.type.set(e.type),t.energy.set(e.energy),t.gene.set(e.gene),t.age.set(e.age),t.blue.set(e.blue),t.temp.set(e.temp),t.fx.set(e.fx),t.fy.set(e.fy),t.rng.set(e.rng),t.params={...e.params},t.stamp.fill(0)}function Ut(t,e){let s=0;const o=t.type;for(let n=0;n<t.n;n++)o[n]===e&&s++;return s}const oe=t=>Math.round(rt*t),be={bridgeDeckY:oe(.6),fireLatticeTop:oe(.2),fireLatticeBottom:oe(.76),fireFloorY:oe(.9)};function Ot(t){for(let e=0;e<t.w;e++)z(t,e,u.WALL),z(t,(t.h-1)*t.w+e,u.WALL);for(let e=0;e<t.h;e++)z(t,e*t.w,u.WALL),z(t,e*t.w+t.w-1,u.WALL)}function U(t,e,s,o,n,i,r=0){for(let a=s;a<=n;a++)for(let h=e;h<=o;h++)h>=0&&a>=0&&h<t.w&&a<t.h&&z(t,a*t.w+h,i,r)}function Q(t,e,s,o,n,i,r){for(let a=s;a<=n;a++)for(let h=e;h<=o;h++){const d=a*t.w+h;t.type[d]===u.EMPTY&&se(t.rng,r)&&z(t,d,i)}}function ie(t,e){const s=ct(t,void 0,void 0,{...at(),...e});return Ot(s),s}const Ce=[{id:"crystal-garden",name:"Crystal Garden",blurb:"Seeds capture drifting feed and grow lattices.",hint:"Draw crystal seeds or heat a branch to melt it.",build(t){const e=ie(t,{gx:0,gy:0,ambient:.15});Q(e,1,1,e.w-2,e.h-2,u.FEED,Math.floor(65536*.28));for(let s=0;s<6;s++){const o=12+I(e.rng,e.w-24),n=20+I(e.rng,e.h-40);z(e,n*e.w+o,u.CRYSTAL,s&3)}return e}},{id:"healing-bridge",name:"Self-Healing Bridge",blurb:"Bonded mesh stores feed and rebuilds missing cells.",hint:"Use Cut on the bridge and watch it regrow.",build(t){const e=ie(t,{gx:0,gy:1,ambient:.2}),s=be.bridgeDeckY;U(e,1,s,14,e.h-2,u.WALL),U(e,e.w-15,s,e.w-2,e.h-2,u.WALL),U(e,15,s-4,e.w-16,s+1,u.MESH);for(let o=20;o<e.w-20;o+=12)U(e,o,s-14,o+1,s-5,u.MESH);return U(e,15,s-16,e.w-16,s-15,u.MESH),Q(e,16,12,e.w-17,s-40,u.FEED,Math.floor(65536*.4)),e}},{id:"fire-lattice",name:"Fire Lattice",blurb:"Heat burns mesh to debris; it rebuilds once it cools.",hint:"Heat the lattice, or erase the heater to let it heal.",build(t){const e=ie(t,{gx:0,gy:1,ambient:.2}),s=be.fireLatticeTop,o=be.fireLatticeBottom,n=be.fireFloorY;for(let i=s;i<=o;i+=10)U(e,10,i,e.w-11,i+1,u.MESH);for(let i=10;i<=e.w-11;i+=12)U(e,i,s,i+1,o+1,u.MESH);return U(e,1,n,e.w-2,e.h-2,u.WALL),Q(e,2,o+8,e.w-3,n-1,u.FEED,Math.floor(65536*.6)),Q(e,2,3,e.w-3,s-6,u.FEED,Math.floor(65536*.3)),U(e,58,n-4,69,n-1,u.HEATER),e}},{id:"replicator-soup",name:"Replicator Soup",blurb:"Replicators copy their genome into feed, with mutation.",hint:"Colours are lineages. Raise mutation in the menu.",build(t){const e=ie(t,{gx:0,gy:0,ambient:.2,mutation:25});Q(e,1,1,e.w-2,e.h-2,u.FEED,Math.floor(65536*.33));for(let s=0;s<8;s++){const o=8+I(e.rng,e.w-16),n=8+I(e.rng,e.h-16);z(e,n*e.w+o,u.REPLICATOR,s*37&231)}return e}},{id:"avalanche",name:"Avalanche",blurb:"Loose matter under gravity, deflected by shelves.",hint:"Push matter around or change gravity in the menu.",build(t){const e=ie(t,{gx:0,gy:1,ambient:.2});Q(e,20,3,e.w-21,oe(.3),u.FEED,Math.floor(65536*.7));for(let s=0;s<6;s++){const o=oe(.36)+s*16,n=s%2===0;for(let i=0;i<50;i++){const r=n?8+i:e.w-9-i;U(e,r,o+(i>>2),r,o+(i>>2),u.WALL)}}return U(e,40,e.h-12,87,e.h-10,u.MESH),e}},{id:"selection-pressure",name:"Selection Pressure",blurb:"A hot zone lets only heat-tolerant lineages survive.",hint:"Watch new colours take the warm side over time.",build(t){const e=ie(t,{gx:0,gy:0,ambient:.2,mutation:60});U(e,1,1,2,e.h-2,u.HEATER);for(const s of[18,34,50])for(let o=3;o<e.h-3;o+=5)z(e,o*e.w+s,u.HEATER);Q(e,3,1,e.w-2,e.h-2,u.FEED,Math.floor(65536*.35));for(let s=0;s<10;s++){const o=70+I(e.rng,50),n=10+I(e.rng,e.h-20);z(e,n*e.w+o,u.REPLICATOR,2|(s&1)<<6)}for(let s=0;s<e.h;s++)for(let o=0;o<e.w;o++){const n=.2+.75*Math.max(0,1-o/64);e.temp[s*e.w+o]=Math.fround(n)}return e}}];function X(t){const e=Ce.find(s=>s.id===t);if(!e)throw new Error(`Unknown experiment: ${t}`);return e}function V(t,e){for(let s=0;s<e.length;s++)t^=e[s],t=Math.imul(t,16777619);return t>>>0}const q=t=>new Uint8Array(t.buffer,t.byteOffset,t.byteLength);function ve(t){let e=2166136261;e=V(e,q(t.type)),e=V(e,q(t.energy)),e=V(e,q(t.gene)),e=V(e,q(t.age)),e=V(e,q(t.blue)),e=V(e,q(t.temp)),e=V(e,q(t.fx)),e=V(e,q(t.fy)),e=V(e,q(t.rng));const s=t.params,o=new Float64Array([t.tick,t.w,t.h,s.gx,s.gy,s.mutation,s.ambient]);return e=V(e,q(o)),e.toString(16).padStart(8,"0")}class Ee{constructor(e,s){l(this,"world");l(this,"base");l(this,"log",[]);l(this,"experimentId");l(this,"seed");l(this,"pending",[]);this.experimentId=e,this.seed=s,this.world=X(e).build(s),this.base=xe(this.world)}static fromWorlds(e,s,o,n,i){const r=Object.create(Ee.prototype);return r.experimentId=e,r.seed=s,r.world=o,r.base=n,r.log=i.slice(),r.pending=[],r}reset(e=this.experimentId,s=this.seed){this.experimentId=e,this.seed=s,this.world=X(e).build(s),this.base=xe(this.world),this.log=[],this.pending=[]}queue(e){this.pending.push({...e,t:this.world.tick})}flush(){if(this.pending.length!==0){for(const e of this.pending)e.t=this.world.tick,pe(this.world,e),this.log.push(e);this.pending.length=0}}tick(){this.flush(),De(this.world)}hash(){return ve(this.world)}replay(e=this.world.tick){return ht(this.base,this.log,e)}}function ht(t,e,s){const o=xe(t);lt(o,t);let n=0;for(;n<e.length&&e[n].t<o.tick;)n++;for(;o.tick<s;){for(;n<e.length&&e[n].t===o.tick;)pe(o,e[n++]);De(o)}for(;n<e.length&&e[n].t===o.tick;)pe(o,e[n++]);return o}const ut="morph-save",Ae=1;function G(t){const e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength);let s="";const o=32768;for(let n=0;n<e.length;n+=o)s+=String.fromCharCode.apply(null,e.subarray(n,n+o));return btoa(s)}function zt(t){const e=atob(t),s=new Uint8Array(e.length);for(let o=0;o<e.length;o++)s[o]=e.charCodeAt(o);return s}function Y(t,e,s){const o=zt(e);if(o.byteLength!==t.byteLength)throw new Error(`Save is corrupt: ${s} has wrong size`);new Uint8Array(t.buffer,t.byteOffset,t.byteLength).set(o)}function Ne(t){return{w:t.w,h:t.h,tick:t.tick,params:{...t.params},rng:G(t.rng),type:G(t.type),energy:G(t.energy),gene:G(t.gene),age:G(t.age),blue:G(t.blue),temp:G(t.temp),fx:G(t.fx),fy:G(t.fy)}}function Ve(t){if(!(t.w>0&&t.h>0&&t.w*t.h<=1<<20))throw new Error("Save is corrupt: bad grid size");const e=ct(0,t.w,t.h,t.params);return e.tick=t.tick,Y(e.rng,t.rng,"rng"),Y(e.type,t.type,"type"),Y(e.energy,t.energy,"energy"),Y(e.gene,t.gene,"gene"),Y(e.age,t.age,"age"),Y(e.blue,t.blue,"blue"),Y(e.temp,t.temp,"temp"),Y(e.fx,t.fx,"fx"),Y(e.fy,t.fy,"fy"),e}function Ht(t,e,s,o,n,i){return{format:ut,version:1,name:t,createdAt:new Date().toISOString(),experimentId:e,seed:s,hash:ve(o),current:Ne(o),base:Ne(n),log:i.slice()}}const qe={};function Nt(t){if(!t||typeof t!="object")throw new Error("Not a MORPH save");let e=t;if(e.format!==ut)throw new Error("Not a MORPH save");for(;typeof e.version=="number"&&e.version<Ae&&qe[e.version];)e=qe[e.version](e);if(e.version!==Ae)throw new Error(`Unsupported save version ${String(e.version)} (this build reads version ${Ae})`);const s=e,o=Ve(s.current),n=Ve(s.base),i=ve(o);if(i!==s.hash)throw new Error("Save is corrupt: state hash mismatch");return{name:s.name,createdAt:s.createdAt,experimentId:s.experimentId,seed:s.seed,hash:i,current:o,base:n,log:s.log}}async function dt(t,e){const s=new Response(new Blob([t]).stream().pipeThrough(e));return new Uint8Array(await s.arrayBuffer())}async function Vt(t){const e=new TextEncoder().encode(JSON.stringify(t));return dt(e,new CompressionStream("gzip"))}async function qt(t){let e;try{e=new TextDecoder().decode(await dt(t,new DecompressionStream("gzip")))}catch{throw new Error("Save is corrupt: cannot decompress")}let s;try{s=JSON.parse(e)}catch{throw new Error("Save is corrupt: bad JSON")}return Nt(s)}const Ge=1,Ye=8,ge=(t,e,s)=>t<e?e:t>s?s:t;class Gt{constructor(e,s){l(this,"zoom",1);l(this,"cx");l(this,"cy");l(this,"tz",1);l(this,"tcx");l(this,"tcy");this.gw=e,this.gh=s,this.cx=this.tcx=e/2,this.cy=this.tcy=s/2}get isZoomed(){return this.tz>1.001||this.zoom>1.001}clampTarget(){this.tz=ge(this.tz,Ge,Ye);const e=this.gw/(2*this.tz),s=this.gh/(2*this.tz);this.tcx=ge(this.tcx,e,this.gw-e),this.tcy=ge(this.tcy,s,this.gh-s)}zoomAt(e,s,o,n=!1){const i=ge(this.tz*e,Ge,Ye),r=i/this.tz;this.tcx=s-(s-this.tcx)/r,this.tcy=o-(o-this.tcy)/r,this.tz=i,this.clampTarget(),n&&this.snap()}pan(e,s,o=!1){this.tcx-=e,this.tcy-=s,this.clampTarget(),o&&this.snap()}reset(e=!1){this.tz=1,this.tcx=this.gw/2,this.tcy=this.gh/2,e&&this.snap()}copyFrom(e){this.tz=e.tz,this.tcx=e.tcx,this.tcy=e.tcy,this.snap()}snap(){this.zoom=this.tz,this.cx=this.tcx,this.cy=this.tcy}update(e){const s=1-Math.exp(-e*.016),o=this.tz-this.zoom,n=this.tcx-this.cx,i=this.tcy-this.cy;return Math.abs(o)<1e-4&&Math.abs(n)<.001&&Math.abs(i)<.001?(this.snap(),!1):(this.zoom+=o*s,this.cx+=n*s,this.cy+=i*s,!0)}view(e){const s=e.scale*this.zoom;return{x:e.x+e.w/2-this.cx*s,y:e.y+e.h/2-this.cy*s,w:this.gw*s,h:this.gh*s,scale:s}}}function Yt(t,e,s,o,n=0,i=0,r=0,a=0){const h=Math.max(t/2,s-r-a),d=Math.max(e/2,o-n-i),c=Math.min(h/t,d/e),f=t*c,m=e*c;return{x:a+(h-f)/2,y:n+(d-m)/2,w:f,h:m,scale:c}}function Wt(t,e,s,o,n){const i=Math.floor((o-t.x)/t.scale),r=Math.floor((n-t.y)/t.scale);return i<0||r<0||i>=e||r>=s?null:{x:i,y:r}}class Be{constructor(e,s){l(this,"camera");l(this,"fit",{x:0,y:0,w:1,h:1,scale:1});l(this,"cssW",1);l(this,"cssH",1);l(this,"dpr",1);this.gw=e,this.gh=s,this.camera=new Gt(e,s)}layout(e,s,o,n=0,i=0,r=0,a=0){this.cssW=e,this.cssH=s,this.dpr=o,this.fit=Yt(this.gw,this.gh,e,s,n,i,r,a)}get rect(){return this.camera.view(this.fit)}toCell(e,s){return Wt(this.rect,this.gw,this.gh,e,s)}toGrid(e,s){const o=this.rect;return{x:(e-o.x)/o.scale,y:(s-o.y)/o.scale}}}const D=(t,e,s)=>(255<<24|s<<16|e<<8|t)>>>0,W=t=>t<0?0:t>255?255:t|0;function $t(t,e,s){const o=e*Math.min(s,1-s),n=i=>{const r=(i+t/30)%12;return s-o*Math.max(-1,Math.min(r-3,9-r,1))};return[n(0)*255,n(8)*255,n(4)*255]}const ne=[6,8,15];function ft(t){const e=me(t),s=[190,140,40,0][e]+fe(t)*6-ae(t)*4;return $t((s+360)%360,.85,.52+ae(t)*.02)}class Re{constructor(e,s,o){l(this,"kind","classic");l(this,"canvas");l(this,"view");l(this,"ctx");l(this,"off");l(this,"offCtx");l(this,"img");l(this,"px");l(this,"replPal",new Uint32Array(256));l(this,"crystalPal");l(this,"thermal",new Uint32Array(256));l(this,"heatView",!1);l(this,"dpr",1);this.canvas=e,this.view=new Be(s,o);const n=e.getContext("2d",{alpha:!1});if(!n)throw new Error("Canvas 2D unavailable");this.ctx=n,this.off=document.createElement("canvas"),this.off.width=s,this.off.height=o;const i=this.off.getContext("2d");if(!i)throw new Error("Canvas 2D unavailable");this.offCtx=i,this.img=i.createImageData(s,o),this.px=new Uint32Array(this.img.data.buffer);for(let r=0;r<256;r++){const[a,h,d]=ft(r);this.replPal[r]=D(a,h,d)}this.crystalPal=new Uint32Array([D(120,220,255),D(140,255,210),D(190,170,255),D(235,245,255)]);for(let r=0;r<256;r++){const a=r/255,h=a<.35?0:a<.7?(a-.35)/.35*255:255,d=a<.7?0:a<.9?(a-.7)/.2*230:230+(a-.9)/.1*25,c=a<.35?(.35-a)/.35*200:a>.9?(a-.9)/.1*255:0;this.thermal[r]=D(W(h),W(d),W(c))}}resize(e,s,o,n=0,i=0,r=0,a=0){this.dpr=o,this.canvas.width=Math.max(1,Math.round(e*o)),this.canvas.height=Math.max(1,Math.round(s*o)),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${s}px`,this.view.layout(e,s,o,n,i,r,a)}get rect(){return this.view.rect}setTouch(){}stats(){return{renderer:"classic"}}dispose(){}draw(e,s=0,o=0){const{px:n,replPal:i,crystalPal:r,thermal:a}=this,{type:h,temp:d,energy:c,gene:f,blue:m}=e,v=e.w,x=this.heatView,A=ne[0],p=ne[1],y=ne[2];for(let w=0;w<e.n;w++){const S=h[w],C=d[w];let T;switch(S){case u.EMPTY:{if(m[w]===u.MESH)T=D(34,24,60);else{let R=A,k=p,_=y;if(C>.3){const L=(C-.3)*1.4;R+=120*L,k+=30*L*L}else C<.12&&(_+=(.12-C)*260);T=D(W(R),W(k),W(_))}break}case u.WALL:{const R=64+(w%v*7+(w/v|0)*13&7)*2;T=D(R,R+6,R+22);break}case u.FEED:{const R=(w*2654435761>>>28)*3;T=D(150+R,118+R,78+(R>>1));break}case u.CRYSTAL:T=r[f[w]&3];break;case u.MESH:{const R=.55+c[w]/255*.45;T=D(W(150*R),W(96*R),W(255*R));break}case u.REPLICATOR:T=i[f[w]];break;case u.HEATER:T=D(255,96+(w*31&31),40);break;default:T=D(255,0,255)}if(x){const R=a[C*255|0],k=(R&255)*.6+(T&255)*.4|0,_=(R>>8&255)*.6+(T>>8&255)*.4|0,L=(R>>16&255)*.6+(T>>16&255)*.4|0;T=D(k,_,L)}n[w]=T}this.offCtx.putImageData(this.img,0,0);const b=this.ctx,E=this.dpr;b.fillStyle=`rgb(${ne[0]},${ne[1]},${ne[2]})`,b.fillRect(0,0,this.canvas.width,this.canvas.height),b.imageSmoothingEnabled=!1;const g=this.rect;b.drawImage(this.off,Math.round(g.x*E),Math.round(g.y*E),Math.round(g.w*E),Math.round(g.h*E))}}const re=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:150,detail:0},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:350,detail:.6},{name:"High",pixelRatio:2,bloomLevels:2,particles:600,detail:1},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:900,detail:1}],Te=2,Xt=90,jt=1500,Kt=500,Qt=20,Zt=17.6,Jt=2e3,es=8e3,ts=3e4;class ss{constructor(e=Te){l(this,"level");l(this,"mode","auto");l(this,"changes",[]);l(this,"buf",[]);l(this,"lastChange",0);l(this,"failedAt",new Map);l(this,"bufMs",0);l(this,"settleUntil",0);this.level=e}setMode(e,s=0){this.mode=e,this.buf=[],this.bufMs=0,this.lastChange=s,e!=="auto"?this.level=e:this.level=Math.min(this.level,Te)}sample(e,s){if(this.mode!=="auto")return!1;if(e>1e3)return this.buf=[],this.bufMs=0,!1;if(s<this.settleUntil)return!1;const o=Math.min(e,250);if(this.buf.push(o),this.bufMs+=o,this.buf.length<Xt&&!(this.bufMs>=jt&&this.buf.length>=10))return!1;const n=this.buf.slice().sort((a,h)=>a-h);this.buf=[],this.bufMs=0;const i=n[Math.floor(n.length*.9)],r=s-this.lastChange;if(i>Qt&&this.level>0&&r>Jt)return this.failedAt.set(this.level,s),this.change(this.level-1,s,i);if(i<Zt&&this.level<Te&&r>es){const a=this.failedAt.get(this.level+1);if(a===void 0||s-a>ts)return this.change(this.level+1,s,i)}return!1}change(e,s,o){return this.changes.push({at:Math.round(s),from:this.level,to:e,p90:Math.round(o*10)/10}),this.changes.length>20&&this.changes.shift(),this.level=e,this.lastChange=s,this.settleUntil=s+Kt,!0}get current(){return re[this.level]}}const ce=7;class pt{constructor(e=1200){l(this,"data");l(this,"vx");l(this,"vy");l(this,"life");l(this,"maxLife");l(this,"drag");l(this,"grav");l(this,"col");l(this,"size");l(this,"x");l(this,"y");l(this,"count",0);l(this,"cap",600);this.max=e,this.data=new Float32Array(e*ce),this.vx=new Float32Array(e),this.vy=new Float32Array(e),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.drag=new Float32Array(e),this.grav=new Float32Array(e),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.x=new Float32Array(e),this.y=new Float32Array(e)}spawn(e,s,o,n,i,r,a,h,d,c=0,f=1.5){if(this.count>=this.cap||this.count>=this.max)return;const m=this.count++;this.x[m]=e,this.y[m]=s,this.vx[m]=o,this.vy[m]=n,this.life[m]=this.maxLife[m]=i,this.col[m*3]=r,this.col[m*3+1]=a,this.col[m*3+2]=h,this.size[m]=d,this.grav[m]=c,this.drag[m]=f}burst(e,s,o,n,i,r,a,h,d,c=0){for(let f=0;f<o;f++){const m=Math.random()*Math.PI*2,v=n*(.4+Math.random()*.6);this.spawn(e,s,Math.cos(m)*v,Math.sin(m)*v,i*(.6+Math.random()*.4),r,a,h,d,c)}}update(e,s,o){let n=0;const i=this.data;for(let r=0;r<this.count;r++){const a=this.life[r]-e;if(a<=0)continue;const h=Math.exp(-this.drag[r]*e);let d=this.vx[r]*h+s*this.grav[r]*e,c=this.vy[r]*h+o*this.grav[r]*e;const f=this.x[r]+d*e,m=this.y[r]+c*e;this.x[n]=f,this.y[n]=m,this.vx[n]=d,this.vy[n]=c,this.life[n]=a,this.maxLife[n]=this.maxLife[r],this.drag[n]=this.drag[r],this.grav[n]=this.grav[r],this.size[n]=this.size[r],this.col[n*3]=this.col[r*3],this.col[n*3+1]=this.col[r*3+1],this.col[n*3+2]=this.col[r*3+2];const v=n*ce,x=a/this.maxLife[n];i[v]=f,i[v+1]=m,i[v+2]=this.col[n*3],i[v+3]=this.col[n*3+1],i[v+4]=this.col[n*3+2],i[v+5]=x*x*(3-2*x),i[v+6]=this.size[n],n++,d=c=0}this.count=n}clear(){this.count=0}}function We(t,e,s,o){const n=t.createShader(e);if(!n)throw new Error("createShader failed");if(t.shaderSource(n,s),t.compileShader(n),!t.getShaderParameter(n,t.COMPILE_STATUS)&&!t.isContextLost()){const i=t.getShaderInfoLog(n);throw t.deleteShader(n),new Error(`${o} shader: ${i}`)}return n}function P(t,e,s,o,n=[]){const i=t.createProgram();if(!i)throw new Error("createProgram failed");const r=We(t,t.VERTEX_SHADER,e,o+".vs"),a=We(t,t.FRAGMENT_SHADER,s,o+".fs");if(t.attachShader(i,r),t.attachShader(i,a),n.forEach((c,f)=>t.bindAttribLocation(i,f,c)),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS)&&!t.isContextLost())throw new Error(`${o} link: ${t.getProgramInfoLog(i)}`);t.deleteShader(r),t.deleteShader(a);const h={},d=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let c=0;c<d;c++){const f=t.getActiveUniform(i,c);f&&(h[f.name.replace(/\[0\]$/,"")]=t.getUniformLocation(i,f.name))}return{prog:i,u:h}}function J(t,e,s,o,n=null,i=t.RGBA8,r=t.RGBA){const a=t.createTexture();if(!a)throw new Error("createTexture failed");return t.bindTexture(t.TEXTURE_2D,a),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,o?t.LINEAR:t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,o?t.LINEAR:t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,i,e,s,0,r,t.UNSIGNED_BYTE,n),a}function B(t,e,s,o,n=1){const i=t.createFramebuffer();if(!i)throw new Error("createFramebuffer failed");t.bindFramebuffer(t.FRAMEBUFFER,i);const r=[],a=[];for(let d=0;d<n;d++){const c=J(t,e,s,o);t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+d,t.TEXTURE_2D,c,0),r.push(c),a.push(t.COLOR_ATTACHMENT0+d)}t.drawBuffers(a);const h=t.checkFramebufferStatus(t.FRAMEBUFFER);if(h!==t.FRAMEBUFFER_COMPLETE&&!t.isContextLost())throw new Error("framebuffer incomplete: 0x"+h.toString(16));return t.bindFramebuffer(t.FRAMEBUFFER,null),{fb:i,tex:r,w:e,h:s}}function ee(t,e){e&&(t.deleteFramebuffer(e.fb),e.tex.forEach(s=>t.deleteTexture(s)))}const le=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,mt=`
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
`,is=`#version 300 es
precision highp float;
precision highp int;
${mt}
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
}`,ns=`#version 300 es
precision highp float;
precision highp int;
${mt}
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
}`,os=`#version 300 es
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
}`,rs=`#version 300 es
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
}`,as=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel; // 1 / source size
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,cs=`#version 300 es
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
}`,ls=`#version 300 es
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
}`,hs=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function us(t,e,s){const o=e*Math.min(s,1-s),n=i=>{const r=(i+t/30)%12;return s-o*Math.max(-1,Math.min(r-3,9-r,1))};return[n(0),n(8),n(4)]}function ds(t){const e=[190,140,40,0][me(t)]+fe(t)*6-ae(t)*4;return us((e+360)%360,.85,.55)}class fs{constructor(e,s,o,n){l(this,"kind","gl");l(this,"canvas");l(this,"view");l(this,"heatView",!1);l(this,"onLost",null);l(this,"lost",!1);l(this,"gl");l(this,"quad");l(this,"pAnim");l(this,"pScene");l(this,"pPart");l(this,"pDown");l(this,"pBlur");l(this,"pComp");l(this,"stateCur");l(this,"statePrev");l(this,"blueTex");l(this,"black");l(this,"anim");l(this,"animIdx",0);l(this,"scene",null);l(this,"b1",[]);l(this,"b2",[]);l(this,"glow");l(this,"partVao");l(this,"partBuf");l(this,"pack");l(this,"lastType");l(this,"lastWorld",null);l(this,"lastTick",-1);l(this,"needReset",!0);l(this,"particles",new pt);l(this,"touch",{x:0,y:0,s:0,on:!1});l(this,"time",0);l(this,"gw");l(this,"gh");l(this,"fboScale",1);l(this,"levelApplied",-1);l(this,"packMs",0);this.quality=n,this.canvas=e,this.gw=s,this.gh=o,this.view=new Be(s,o);const i=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!i)throw new Error("WebGL 2 unavailable");this.gl=i,e.addEventListener("webglcontextlost",f=>{f.preventDefault(),this.lost=!0,this.onLost?.()}),this.pAnim=P(i,le,is,"anim",["aPos"]),this.pScene=P(i,le,ns,"scene",["aPos"]),this.pPart=P(i,os,rs,"particles",["aPos","aCol","aSize"]),this.pDown=P(i,le,as,"down",["aPos"]),this.pBlur=P(i,le,cs,"blur",["aPos"]),this.pComp=P(i,le,ls,"composite",["aPos"]);const r=i.createVertexArray(),a=i.createBuffer();if(!r||!a)throw new Error("buffer alloc failed");this.quad=r,i.bindVertexArray(r),i.bindBuffer(i.ARRAY_BUFFER,a),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),i.STATIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,2,i.FLOAT,!1,0,0);const h=i.createVertexArray(),d=i.createBuffer();if(!h||!d)throw new Error("buffer alloc failed");this.partVao=h,this.partBuf=d,i.bindVertexArray(h),i.bindBuffer(i.ARRAY_BUFFER,d),i.bufferData(i.ARRAY_BUFFER,this.particles.data.byteLength,i.DYNAMIC_DRAW);const c=ce*4;i.enableVertexAttribArray(0),i.vertexAttribPointer(0,2,i.FLOAT,!1,c,0),i.enableVertexAttribArray(1),i.vertexAttribPointer(1,4,i.FLOAT,!1,c,8),i.enableVertexAttribArray(2),i.vertexAttribPointer(2,1,i.FLOAT,!1,c,24),i.bindVertexArray(null),i.pixelStorei(i.UNPACK_ALIGNMENT,1),this.pack=new Uint8Array(s*o*4),this.lastType=new Uint8Array(s*o),this.stateCur=J(i,s,o,!1,this.pack),this.statePrev=J(i,s,o,!1,this.pack),this.blueTex=J(i,s,o,!1,new Uint8Array(s*o),i.R8,i.RED),this.black=J(i,1,1,!0,new Uint8Array([0,0,0,255])),this.glow=this.black,this.anim=[B(i,s,o,!1,2),B(i,s,o,!1,2)]}resize(e,s,o,n=0,i=0,r=0,a=0){this.view.layout(e,s,o,n,i,r,a),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${s}px`,this.levelApplied=-1}applyQuality(){const e=this.gl,s=this.quality.level;if(s===this.levelApplied)return;this.levelApplied=s;const o=re[s],n=this.view,i=n.dpr,r=o.pixelRatio===0?i:Math.min(i,o.pixelRatio),a=Math.max(1,Math.round(n.cssW*r)),h=Math.max(1,Math.round(n.cssH*r));(this.canvas.width!==a||this.canvas.height!==h)&&(this.canvas.width=a,this.canvas.height=h),this.fboScale=r,ee(e,this.scene),this.b1.forEach(f=>ee(e,f)),this.b2.forEach(f=>ee(e,f)),this.scene=B(e,a,h,!0,2);const d=Math.max(1,Math.round(a/4)),c=Math.max(1,Math.round(h/4));this.b1=[B(e,d,c,!0),B(e,d,c,!0)],this.b2=o.bloomLevels>1?[B(e,Math.max(1,d>>1),Math.max(1,c>>1),!0),B(e,Math.max(1,d>>1),Math.max(1,c>>1),!0)]:[],this.glow=this.black,this.particles.cap=o.particles}setTouch(e,s,o){this.touch.x=e,this.touch.y=s,this.touch.on=o}upload(e,s){const o=performance.now(),{type:n,energy:i,gene:r,temp:a,blue:h}=e,d=this.pack,c=this.lastType,f=this.particles,m=e.w,v=!s&&f.count<f.cap;for(let p=0;p<e.n;p++){const y=n[p],b=p<<2;d[b]=y,d[b+1]=i[p],d[b+2]=r[p];const E=a[p];d[b+3]=E<=0?0:E>=1?255:E*255|0;const g=c[p];if(v&&y!==g)this.events(p%m,p/m|0,g,y,r[p],E,h[p]);else if(v&&y===u.HEATER&&Math.random()<.004){const w=p%m,S=p/m|0;f.spawn(w+Math.random(),S+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.6,1,.45,.15,.55,-6,.8)}c[p]=y}const x=this.gl,A=this.statePrev;this.statePrev=this.stateCur,this.stateCur=A,x.bindTexture(x.TEXTURE_2D,this.stateCur),x.texSubImage2D(x.TEXTURE_2D,0,0,0,this.gw,this.gh,x.RGBA,x.UNSIGNED_BYTE,d),s&&(x.bindTexture(x.TEXTURE_2D,this.statePrev),x.texSubImage2D(x.TEXTURE_2D,0,0,0,this.gw,this.gh,x.RGBA,x.UNSIGNED_BYTE,d)),x.bindTexture(x.TEXTURE_2D,this.blueTex),x.texSubImage2D(x.TEXTURE_2D,0,0,0,this.gw,this.gh,x.RED,x.UNSIGNED_BYTE,h),this.packMs=this.packMs*.9+(performance.now()-o)*.1}events(e,s,o,n,i,r,a){const h=this.particles,d=e+.5,c=s+.5,f=Math.random();if(n===u.CRYSTAL&&o===u.FEED){if(f<.3){const m=hs[i&3];h.burst(d,c,1,3,.7,m[0]*1.2,m[1]*1.2,m[2]*1.2,.35)}}else if(n===u.MESH&&a===u.MESH&&o!==u.MESH)f<.6&&h.burst(d,c,2,5,.6,.75,.6,1.4,.4);else if(n===u.REPLICATOR&&o===u.FEED){if(f<.35){const m=ds(i);h.burst(d,c,1,2.5,.9,m[0]*1.3,m[1]*1.3,m[2]*1.3,.45)}}else o===u.MESH&&n===u.FEED&&r>.7?f<.7&&h.burst(d,c,2,7,1,1.2,.5,.12,.45,-5):o===u.CRYSTAL&&n===u.FEED?f<.3&&h.burst(d,c,1,2,.8,.5,.75,1,.4,-3):n===u.EMPTY&&(o===u.MESH||o===u.CRYSTAL||o===u.WALL)&&f<.25&&h.burst(d,c,1,6,.5,.6,.65,.9,.3,4)}fullscreen(){const e=this.gl;e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,s,o){const n=this.gl;n.activeTexture(n.TEXTURE0+e),n.bindTexture(n.TEXTURE_2D,s),o&&n.uniform1i(o,e)}draw(e,s,o){const n=this.gl;if(this.lost||n.isContextLost())return;this.applyQuality();const i=this.scene,r=Math.min(Math.max(o,0),100)/1e3;this.time=(this.time+r)%3600;const a=this.needReset||e!==this.lastWorld||e.tick<this.lastTick||e.tick-this.lastTick>16;this.needReset=!1,a&&this.particles.clear(),this.lastWorld=e,this.lastTick=e.tick,this.upload(e,a);const h=this.anim[this.animIdx],d=this.anim[this.animIdx^1];this.animIdx^=1,n.disable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,d.fb),n.viewport(0,0,this.gw,this.gh);let c=this.pAnim;n.useProgram(c.prog),this.bindTex(0,this.stateCur,c.u.uCur),this.bindTex(1,this.statePrev,c.u.uPrev),this.bindTex(2,this.blueTex,c.u.uBlue),this.bindTex(3,h.tex[0],c.u.uAnimA),this.bindTex(4,h.tex[1],c.u.uAnimB),n.uniform1f(c.u.uDt,r),n.uniform1f(c.u.uReset,a?1:0),n.uniform2i(c.u.uGrid,this.gw,this.gh),this.fullscreen();const f=this.fboScale,m=this.view.rect;n.bindFramebuffer(n.FRAMEBUFFER,i.fb),n.viewport(0,0,i.w,i.h),c=this.pScene,n.useProgram(c.prog),this.bindTex(0,d.tex[0],c.u.uAnimA),this.bindTex(1,d.tex[1],c.u.uAnimB),this.bindTex(2,this.glow,c.u.uGlow),n.uniform2i(c.u.uGrid,this.gw,this.gh),n.uniform2f(c.u.uRes,i.w,i.h),n.uniform3f(c.u.uView,m.x*f,m.y*f,m.scale*f),n.uniform1f(c.u.uTime,this.time);const v=this.touch;v.s+=((v.on?1:0)-v.s)*(1-Math.exp(-r*(v.on?14:4))),n.uniform4f(c.u.uTouch,v.x,v.y,v.s,0),n.uniform1f(c.u.uHeatView,this.heatView?1:0),n.uniform1f(c.u.uDetail,re[this.quality.level].detail),this.fullscreen();const x=this.particles;x.update(r,e.params.gx*20,e.params.gy*20),x.count>0&&(n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE),c=this.pPart,n.useProgram(c.prog),n.uniform2f(c.u.uRes,i.w,i.h),n.uniform3f(c.u.uView,m.x*f,m.y*f,m.scale*f),n.bindVertexArray(this.partVao),n.bindBuffer(n.ARRAY_BUFFER,this.partBuf),n.bufferSubData(n.ARRAY_BUFFER,0,x.data,0,x.count*ce),n.drawArrays(n.POINTS,0,x.count),n.disable(n.BLEND));const A=(b,E,g,w)=>{n.bindFramebuffer(n.FRAMEBUFFER,w.fb),n.viewport(0,0,w.w,w.h);const S=this.pDown;n.useProgram(S.prog),this.bindTex(0,b,S.u.uSrc),n.uniform2f(S.u.uTexel,1/E,1/g),this.fullscreen()},p=b=>{const E=this.pBlur;n.useProgram(E.prog),n.bindFramebuffer(n.FRAMEBUFFER,b[1].fb),n.viewport(0,0,b[1].w,b[1].h),this.bindTex(0,b[0].tex[0],E.u.uSrc),n.uniform2f(E.u.uDir,1/b[0].w,0),this.fullscreen(),n.bindFramebuffer(n.FRAMEBUFFER,b[0].fb),this.bindTex(0,b[1].tex[0],E.u.uSrc),n.uniform2f(E.u.uDir,0,1/b[0].h),this.fullscreen()};A(i.tex[1],i.w,i.h,this.b1[0]),p(this.b1);const y=this.b2.length===2;y&&(A(this.b1[0].tex[0],this.b1[0].w,this.b1[0].h,this.b2[0]),p(this.b2)),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,this.canvas.width,this.canvas.height),c=this.pComp,n.useProgram(c.prog),this.bindTex(0,i.tex[0],c.u.uScene),this.bindTex(1,this.b1[0].tex[0],c.u.uBloom1),this.bindTex(2,y?this.b2[0].tex[0]:this.black,c.u.uBloom2),n.uniform1f(c.u.uBloom2On,y?1:0),n.uniform1f(c.u.uBloomGain,1),n.uniform2f(c.u.uRes,this.canvas.width,this.canvas.height),this.fullscreen(),this.glow=y?this.b2[0].tex[0]:this.b1[0].tex[0]}snap(){this.needReset=!0}stats(){return{renderer:"gl",quality:re[this.quality.level].name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],particles:this.particles.count,packMs:Math.round(this.packMs*1e3)/1e3,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const vt=1,bt=2,ke=5,$e=6e3,ps=7,ms=3,vs=3.2,Se=(()=>{const t=[];for(let e=-3;e<=3;e++)for(let s=-3;s<=3;s++){if(s===0&&e===0)continue;const o=s*s+e*e;o<=10&&t.push([s,e,o])}return t.sort((e,s)=>e[2]-s[2]||Math.abs(e[0]*e[1])-Math.abs(s[0]*s[1])||e[1]-s[1]||e[0]-s[0]),t.map(([e,s])=>[e,s])})();function Xe(t){let e=t+2654435769|0;return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^e>>>16)&255}class bs{constructor(e,s){l(this,"ox");l(this,"oy");l(this,"grow");l(this,"seed");l(this,"prevType");l(this,"events",new Int32Array($e*ke));l(this,"eventCount",0);l(this,"moves",0);l(this,"births",0);l(this,"deaths",0);l(this,"pOx");l(this,"pOy");l(this,"pGrow");l(this,"pSeed");l(this,"dep");l(this,"frame",0);l(this,"started",!1);this.w=e,this.h=s;const o=e*s;this.ox=new Float32Array(o),this.oy=new Float32Array(o),this.grow=new Float32Array(o),this.seed=new Uint8Array(o),this.prevType=new Uint8Array(o),this.pOx=new Float32Array(o),this.pOy=new Float32Array(o),this.pGrow=new Float32Array(o),this.pSeed=new Uint8Array(o),this.dep=new Int32Array(o)}reset(e){const s=e.n;this.prevType.set(e.type),this.ox.fill(0),this.oy.fill(0),this.grow.fill(1);for(let o=0;o<s;o++)this.seed[o]=Xe(o);this.dep.fill(0),this.eventCount=0,this.started=!0}emit(e,s,o,n){if(this.eventCount>=$e)return;const i=this.eventCount++*ke,r=this.events;r[i]=e,r[i+1]=s%this.w,r[i+2]=s/this.w|0,r[i+3]=o,r[i+4]=n}update(e,s,o=!1){if(o||!this.started){this.reset(e);return}const n=this.w,i=this.h,r=e.n,a=e.type,h=this.prevType,d=this.dep,c=++this.frame;this.eventCount=0,this.moves=this.births=this.deaths=0,this.pOx.set(this.ox),this.pOy.set(this.oy),this.pGrow.set(this.grow),this.pSeed.set(this.seed);for(let p=0;p<r;p++){const y=h[p];y!==u.EMPTY&&a[p]!==y&&(d[p]=c)}for(let p=0;p<r;p++){const y=a[p],b=h[p];if(y===b||y===u.EMPTY)continue;const E=p%n,g=p/n|0;let w=-1;for(let S=0;S<Se.length;S++){const C=E+Se[S][0],T=g+Se[S][1];if(C<0||T<0||C>=n||T>=i)continue;const R=T*n+C;if(d[R]===c&&h[R]===y){w=R;break}}if(w>=0){d[w]=-c;let S=this.pOx[w]+(w%n-E),C=this.pOy[w]+((w/n|0)-g);Math.hypot(S,C)>ms&&(S=C=0),this.ox[p]=S,this.oy[p]=C,this.grow[p]=this.pGrow[w],this.seed[p]=this.pSeed[w],this.moves++}else this.ox[p]=0,this.oy[p]=0,this.grow[p]=0,this.seed[p]=Xe(p+e.tick*7919),this.births++,this.emit(vt,p,y,b)}for(let p=0;p<r;p++)d[p]===c&&a[p]===u.EMPTY&&(this.deaths++,this.emit(bt,p,h[p],u.EMPTY),this.ox[p]=this.oy[p]=0);const f=Math.exp(-22*Math.max(0,Math.min(s,.1))),m=vs*Math.max(0,Math.min(s,.1)),v=this.ox,x=this.oy,A=this.grow;for(let p=0;p<r;p++){if(a[p]===u.EMPTY){(v[p]!==0||x[p]!==0)&&(v[p]=x[p]=0);continue}let y=v[p],b=x[p];(y!==0||b!==0)&&(y*=f,b*=f,y*y+b*b<1e-5&&(y=b=0),v[p]=y,x[p]=b),A[p]<1&&(A[p]=Math.min(1,A[p]+m))}h.set(a)}}function gs(t,e,s){const o=t.w,n=t.h,i=s*o+e,r=t.type[i];let a=0;if(r===u.WALL)for(let h=0;h<8;h++){const d=e+H[h],c=s+N[h];d>=0&&c>=0&&d<o&&c<n&&t.type[c*o+d]===u.WALL&&(a|=1<<h)}else if(r===u.MESH)for(let h=0;h<8;h+=2){const d=e+H[h],c=s+N[h];if(d<0||c<0||d>=o||c>=n)continue;const f=t.type[c*o+d];(f===u.MESH||f===u.WALL)&&(a|=1<<h)}else if(r===u.CRYSTAL){const h=t.gene[i]&3,d=ot[h];for(let c=0;c<d.length;c++){const f=d[c],m=e+H[f],v=s+N[f];if(m<0||v<0||m>=o||v>=n)continue;const x=v*o+m;t.type[x]===u.CRYSTAL&&(t.gene[x]&3)===h&&(a|=1<<f)}}else if(r===u.REPLICATOR||r===u.HEATER){const h=t.gene[i];for(let d=0;d<8;d++){const c=e+H[d],f=s+N[d];if(c<0||f<0||c>=o||f>=n)continue;const m=f*o+c;t.type[m]===r&&(r===u.HEATER||t.gene[m]===h)&&(a|=1<<d)}}else if(r===u.EMPTY&&t.blue[i]===u.MESH)for(let h=0;h<8;h+=2){const d=e+H[h],c=s+N[h];if(d<0||c<0||d>=o||c>=n)continue;const f=c*o+d;(t.blue[f]===u.MESH||t.type[f]===u.MESH)&&(a|=1<<h)}return a}const Ie=`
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
`,he=`#version 300 es
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,ys=`#version 300 es
precision highp float;
${Ie}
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
}`,xs=`#version 300 es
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
}`,Es=`#version 300 es
precision highp float;
${Ie}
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
}`,je=`#version 300 es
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
}`,Ms=`#version 300 es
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
}`,ws=`#version 300 es
precision mediump float;
in vec4 vCol;
out vec4 o;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 > 1.0) discard;
  o = vec4(vCol.rgb * exp(-r2 * 4.0) * vCol.a * 0.55, 0.0);
}`,As=`#version 300 es
precision mediump float;
uniform vec4 uColor;
out vec4 o;
void main() { o = uColor; }`,Rs=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel;
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,Ts=`#version 300 es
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
}`,Ss=`#version 300 es
precision highp float;
${Ie}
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
}`,Fe=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:300,detail:0,trails:!1,distort:!1,shadows:!1},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:900,detail:.6,trails:!0,distort:!1,shadows:!0},{name:"High",pixelRatio:2,bloomLevels:2,particles:1800,detail:1,trails:!0,distort:!0,shadows:!0},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:2600,detail:1,trails:!0,distort:!0,shadows:!0}],Z=20,Ls=3e3,Ke=260,Cs=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function ks(t,e,s){const o=e*Math.min(s,1-s),n=i=>{const r=(i+t/30)%12;return s-o*Math.max(-1,Math.min(r-3,9-r,1))};return[n(0),n(8),n(4)]}function Qe(t){const e=[190,140,40,0][me(t)]+fe(t)*6-ae(t)*4;return ks((e+360)%360,.85,.55)}const Fs=[0,255,170,235,235,210,220,0];class _s{constructor(e,s,o,n){l(this,"kind","living");l(this,"canvas");l(this,"view");l(this,"heatView",!1);l(this,"onLost",null);l(this,"onRestored",null);l(this,"lost",!1);l(this,"restores",0);l(this,"s");l(this,"gw");l(this,"gh");l(this,"tracker");l(this,"inst");l(this,"f32");l(this,"u8");l(this,"i8");l(this,"fieldData");l(this,"count",0);l(this,"particles",new pt(Ls));l(this,"touch",{x:0,y:0,s:0,on:!1});l(this,"time",0);l(this,"lastWorld",null);l(this,"lastTick",-1);l(this,"needReset",!0);l(this,"levelApplied",-1);l(this,"fboScale",1);l(this,"trailClear",!0);l(this,"ticksPerFrame",1);l(this,"totals",{moves:0,births:0,deaths:0,resets:0,frames:0});l(this,"packMs",0);l(this,"skip",0);l(this,"trackMs",0);this.quality=n,this.canvas=e,this.gw=s,this.gh=o,this.view=new Be(s,o);const i=s*o;this.tracker=new bs(s,o),this.inst=new ArrayBuffer(i*Z),this.f32=new Float32Array(this.inst),this.u8=new Uint8Array(this.inst),this.i8=new Int8Array(this.inst),this.fieldData=new Uint8Array(i*2);const r=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!r)throw new Error("WebGL 2 unavailable");this.initGL(r),e.addEventListener("webglcontextlost",a=>{a.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(r),this.lost=!1,this.restores++,this.levelApplied=-1,this.needReset=!0,this.onRestored?.()}catch(a){console.warn("v3 renderer could not rebuild after context restore",a)}})}initGL(e){const s=(m,v)=>{if(!m)throw new Error(v+" alloc failed");return m},o=s(e.createVertexArray(),"vao");e.bindVertexArray(o);const n=s(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const i=s(e.createVertexArray(),"vao");e.bindVertexArray(i);const r=s(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const a=s(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,this.inst.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,Z,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!1,Z,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!1,Z,12),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,2,e.BYTE,!0,Z,16),e.vertexAttribDivisor(4,1);const h=s(e.createVertexArray(),"vao");e.bindVertexArray(h);const d=s(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,d),e.bufferData(e.ARRAY_BUFFER,this.particles.data.byteLength,e.DYNAMIC_DRAW);const c=ce*4;e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,c,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,c,8),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,c,24),e.bindVertexArray(null),e.pixelStorei(e.UNPACK_ALIGNMENT,1);const f=J(e,1,1,!0,new Uint8Array([0,0,0,255]));this.s={gl:e,quad:o,bodyVao:i,bodyBuf:a,partVao:h,partBuf:d,pBg:P(e,he,ys,"v3.background"),pBody:P(e,xs,Es,"v3.body"),pPart:P(e,je,Ms,"v3.particles"),pTrail:P(e,je,ws,"v3.trail"),pSolid:P(e,he,As,"v3.solid"),pDown:P(e,he,Rs,"v3.down"),pBlur:P(e,he,Ts,"v3.blur"),pComp:P(e,he,Ss,"v3.composite"),field:J(e,this.gw,this.gh,!0,this.fieldData,e.RG8,e.RG),black:f,scene:null,b1:[],b2:[],trail:null,glow:f}}get level(){return Fe[this.quality.level]}resize(e,s,o,n=0,i=0,r=0,a=0){this.view.layout(e,s,o,n,i,r,a),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${s}px`,this.levelApplied=-1}applyQuality(){const e=this.quality.level;if(e===this.levelApplied)return;this.levelApplied=e;const s=this.s,o=s.gl,n=Fe[e],i=this.view,r=n.pixelRatio===0?i.dpr:Math.min(i.dpr,n.pixelRatio),a=Math.max(1,Math.round(i.cssW*r)),h=Math.max(1,Math.round(i.cssH*r));(this.canvas.width!==a||this.canvas.height!==h)&&(this.canvas.width=a,this.canvas.height=h),this.fboScale=r,ee(o,s.scene),s.b1.forEach(f=>ee(o,f)),s.b2.forEach(f=>ee(o,f)),ee(o,s.trail),s.scene=B(o,a,h,!0,2);const d=Math.max(1,Math.round(a/4)),c=Math.max(1,Math.round(h/4));s.b1=[B(o,d,c,!0),B(o,d,c,!0)],s.b2=n.bloomLevels>1?[B(o,Math.max(1,d>>1),Math.max(1,c>>1),!0),B(o,Math.max(1,d>>1),Math.max(1,c>>1),!0)]:[],s.trail=n.trails?B(o,Math.max(1,a>>1),Math.max(1,h>>1),!0):null,this.trailClear=!0,s.glow=s.black,this.particles.cap=n.particles}setTouch(e,s,o){this.touch.x=e,this.touch.y=s,this.touch.on=o}pack(e){const s=performance.now(),{type:o,energy:n,gene:i,temp:r,blue:a}=e,h=e.w,d=this.tracker,c=this.f32,f=this.u8,m=this.i8,v=this.fieldData,x=this.particles,A=x.count<x.cap;let p=0;for(let y=0;y<e.n;y++){const b=o[y],E=r[y],g=E<=0?0:E>=1?255:E*255|0;v[y*2+1]=g;const w=b===u.EMPTY&&a[y]===u.MESH;if(b===u.EMPTY&&!w){v[y*2]=0;continue}const S=w?ps:b;v[y*2]=Fs[S];const C=y%h,T=y/h|0,R=d.ox[y],k=d.oy[y],_=p*5;c[_]=C+.5+R,c[_+1]=T+.5+k;const L=p*Z;f[L+8]=S,f[L+9]=n[y],f[L+10]=i[y],f[L+11]=g,f[L+12]=gs(e,C,T),f[L+13]=d.seed[y],f[L+14]=w?255:d.grow[y]*255|0,f[L+15]=0;const j=R*42,K=k*42;m[L+16]=j>127?127:j<-127?-127:j|0,m[L+17]=K>127?127:K<-127?-127:K|0,p++,A&&b===u.HEATER&&Math.random()<.006&&x.spawn(C+Math.random(),T+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.7,1.3,.5,.15,.5,-6,.8)}this.count=p,this.packMs=this.packMs*.9+(performance.now()-s)*.1}events(e){const s=this.tracker,o=this.particles,n=s.eventCount;if(n===0||o.count>=o.cap)return;const i=n>Ke?Ke/n:1,r=s.events,a=e.w;for(let h=0;h<n;h++){if(i<1&&Math.random()>i)continue;const d=h*ke,c=r[d],f=r[d+1],m=r[d+2],v=r[d+3],x=r[d+4],A=f+.5,p=m+.5,y=m*a+f;if(c===vt)if(v===u.CRYSTAL&&x===u.FEED){const b=Cs[e.gene[y]&3];o.burst(A,p,2,2.6,.55,b[0]*1.5,b[1]*1.5,b[2]*1.5,.32)}else if(v===u.MESH&&e.blue[y]===u.MESH&&x===u.EMPTY)for(let b=0;b<4;b++){const E=Math.random()*Math.PI*2,g=1.3+Math.random()*.6;o.spawn(A+Math.cos(E)*g,p+Math.sin(E)*g,-Math.cos(E)*g*3.2,-Math.sin(E)*g*3.2,.32,.9,.75,1.7,.36,0,.6)}else if(v===u.REPLICATOR&&x===u.FEED){const b=Qe(e.gene[y]);o.burst(A,p,2,2.2,.8,b[0]*1.4,b[1]*1.4,b[2]*1.4,.38)}else v===u.FEED&&x===u.MESH?(o.burst(A,p,3,6,1,1.4,.55,.14,.42,-5),o.burst(A,p,1,4,.7,.6,.45,1,.3,6)):v===u.FEED&&x===u.CRYSTAL?o.burst(A,p,2,2.5,.8,.55,.85,1.2,.3,4):x===u.EMPTY&&this.ticksPerFrame<=2&&Math.random()<.35&&o.burst(A,p,1,1.2,.35,.7,.75,.95,.3);else if(c===bt)if(v===u.FEED)for(let b=0;b<8;b+=2){const E=f+(b===0?1:b===4?-1:0),g=m+(b===2?1:b===6?-1:0);if(E<0||g<0||E>=a||g>=e.h)continue;if(e.type[g*a+E]===u.MESH){o.spawn(A,p,(E-f)*5,(g-m)*5,.28,.95,.75,1.3,.32,0,.5);break}}else if(v===u.MESH||v===u.CRYSTAL||v===u.WALL){const b=v===u.MESH?[.6,.48,1.1]:v===u.CRYSTAL?[.5,.9,1.2]:[.45,.5,.62];o.burst(A,p,3,5,.9,b[0],b[1],b[2],.34,7)}else if(v===u.REPLICATOR){const b=Qe(e.gene[y]);o.burst(A,p,1,1.5,1.1,b[0]*.6,b[1]*.6,b[2]*.6,.4,-1)}else v===u.HEATER&&o.burst(A,p,3,4,.8,1.4,.5,.15,.4,-4);if(o.count>=o.cap)break}}fullscreen(){const e=this.s.gl;e.bindVertexArray(this.s.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,s,o){const n=this.s.gl;n.activeTexture(n.TEXTURE0+e),n.bindTexture(n.TEXTURE_2D,s),o&&n.uniform1i(o,e)}draw(e,s,o){const n=this.s,i=n.gl;if(this.lost||i.isContextLost())return;this.applyQuality();const r=n.scene,a=this.level,h=Math.min(Math.max(o,0),100)/1e3;this.time=(this.time+h)%3600;const d=e.tick-this.lastTick,c=this.needReset||e!==this.lastWorld||d<0||d>48;this.ticksPerFrame=d>0&&!c?d:this.ticksPerFrame,this.needReset=!1,c&&(this.particles.clear(),this.trailClear=!0),this.lastWorld=e,this.lastTick=e.tick;const f=performance.now();this.tracker.update(e,h,c);const m=this.totals;m.frames++,c?m.resets++:(m.moves+=this.tracker.moves,m.births+=this.tracker.births,m.deaths+=this.tracker.deaths),c||this.events(e),this.trackMs=this.trackMs*.9+(performance.now()-f)*.1,this.pack(e),this.particles.update(h,e.params.gx*20,e.params.gy*20),i.bindTexture(i.TEXTURE_2D,n.field),i.texSubImage2D(i.TEXTURE_2D,0,0,0,this.gw,this.gh,i.RG,i.UNSIGNED_BYTE,this.fieldData),i.bindBuffer(i.ARRAY_BUFFER,n.bodyBuf),i.bufferSubData(i.ARRAY_BUFFER,0,this.u8,0,this.count*Z);const v=this.particles;v.count>0&&(i.bindBuffer(i.ARRAY_BUFFER,n.partBuf),i.bufferSubData(i.ARRAY_BUFFER,0,v.data,0,v.count*ce));const x=this.fboScale,A=this.view.rect,p=A.x*x,y=A.y*x,b=A.scale*x,E=this.touch;E.s+=((E.on?1:0)-E.s)*(1-Math.exp(-h*(E.on?14:4))),i.disable(i.BLEND),i.bindFramebuffer(i.FRAMEBUFFER,r.fb),i.viewport(0,0,r.w,r.h);let g=n.pBg;i.useProgram(g.prog),i.uniform2f(g.u.uRes,r.w,r.h),i.uniform3f(g.u.uView,p,y,b),i.uniform2f(g.u.uGrid,this.gw,this.gh),this.bindTex(0,n.field,g.u.uField),this.bindTex(1,n.glow,g.u.uGlow),i.uniform1f(g.u.uTime,this.time),i.uniform4f(g.u.uTouch,E.x,E.y,E.s,0),i.uniform1f(g.u.uShadows,a.shadows?1:0),i.uniform1f(g.u.uDetail,a.detail),this.fullscreen(),this.count>0&&!(this.skip&1)&&(i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA),g=n.pBody,i.useProgram(g.prog),i.uniform2f(g.u.uRes,r.w,r.h),i.uniform3f(g.u.uView,p,y,b),i.uniform1f(g.u.uScale,b),i.uniform1f(g.u.uTime,this.time),this.bindTex(0,n.glow,g.u.uGlow),i.uniform4f(g.u.uTouch,E.x,E.y,E.s,0),i.uniform1f(g.u.uDetail,a.detail),i.uniform1f(g.u.uHeatView,this.heatView?1:0),i.bindVertexArray(n.bodyVao),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,this.count)),v.count>0&&!(this.skip&2)&&(i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE),g=n.pPart,i.useProgram(g.prog),i.uniform2f(g.u.uRes,r.w,r.h),i.uniform3f(g.u.uView,p,y,b),i.uniform1f(g.u.uSizeK,2.4),i.bindVertexArray(n.partVao),i.drawArrays(i.POINTS,0,v.count));const w=n.trail;if(w){i.bindFramebuffer(i.FRAMEBUFFER,w.fb),i.viewport(0,0,w.w,w.h),this.trailClear&&(i.clearColor(0,0,0,1),i.clear(i.COLOR_BUFFER_BIT),this.trailClear=!1),i.enable(i.BLEND),g=n.pSolid,i.useProgram(g.prog);const _=1-Math.pow(1-.16,h*60);if(i.blendFunc(i.ZERO,i.ONE_MINUS_SRC_ALPHA),i.uniform4f(g.u.uColor,0,0,0,Math.min(1,Math.max(.02,_))),this.fullscreen(),i.blendEquation(i.FUNC_REVERSE_SUBTRACT),i.blendFunc(i.ONE,i.ONE),i.uniform4f(g.u.uColor,1.5/255,1.5/255,1.5/255,0),this.fullscreen(),i.blendEquation(i.FUNC_ADD),v.count>0){g=n.pTrail,i.useProgram(g.prog),i.uniform2f(g.u.uRes,w.w,w.h);const L=w.w/r.w;i.uniform3f(g.u.uView,p*L,y*L,b*L),i.uniform1f(g.u.uSizeK,2),i.bindVertexArray(n.partVao),i.drawArrays(i.POINTS,0,v.count)}}i.disable(i.BLEND);const S=(k,_,L,j)=>{i.bindFramebuffer(i.FRAMEBUFFER,j.fb),i.viewport(0,0,j.w,j.h);const K=n.pDown;i.useProgram(K.prog),this.bindTex(0,k,K.u.uSrc),i.uniform2f(K.u.uTexel,1/_,1/L),this.fullscreen()},C=k=>{const _=n.pBlur;i.useProgram(_.prog),i.bindFramebuffer(i.FRAMEBUFFER,k[1].fb),i.viewport(0,0,k[1].w,k[1].h),this.bindTex(0,k[0].tex[0],_.u.uSrc),i.uniform2f(_.u.uDir,1/k[0].w,0),this.fullscreen(),i.bindFramebuffer(i.FRAMEBUFFER,k[0].fb),this.bindTex(0,k[1].tex[0],_.u.uSrc),i.uniform2f(_.u.uDir,0,1/k[0].h),this.fullscreen()};S(r.tex[1],r.w,r.h,n.b1[0]),C(n.b1);const T=n.b2.length===2;T&&(S(n.b1[0].tex[0],n.b1[0].w,n.b1[0].h,n.b2[0]),C(n.b2)),i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,this.canvas.width,this.canvas.height),g=n.pComp,i.useProgram(g.prog),this.bindTex(0,r.tex[0],g.u.uScene),this.bindTex(1,n.b1[0].tex[0],g.u.uBloom1),this.bindTex(2,T?n.b2[0].tex[0]:n.black,g.u.uBloom2),this.bindTex(3,w?w.tex[0]:n.black,g.u.uTrail),this.bindTex(4,n.field,g.u.uField),i.uniform1f(g.u.uBloom2On,T?1:0),i.uniform1f(g.u.uTrailOn,w?1:0),i.uniform1f(g.u.uDistort,a.distort?1:0),i.uniform2f(g.u.uRes,this.canvas.width,this.canvas.height);const R=this.canvas.width/r.w;i.uniform3f(g.u.uView,p*R,y*R,b*R),i.uniform2f(g.u.uGrid,this.gw,this.gh),i.uniform1f(g.u.uTime,this.time),this.fullscreen(),n.glow=T?n.b2[0].tex[0]:n.b1[0].tex[0]}snap(){this.needReset=!0}stats(){const e=this.level;return{renderer:"living",engine:"v3",quality:e.name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],bodies:this.count,particles:this.particles.count,moves:this.tracker.moves,births:this.tracker.births,deaths:this.tracker.deaths,ticksPerFrame:this.ticksPerFrame,totals:{...this.totals},packMs:Math.round(this.packMs*1e3)/1e3,trackMs:Math.round(this.trackMs*1e3)/1e3,trails:e.trails,distort:e.distort,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.s.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const Ds="morph",Me="saves";function Ps(){return new Promise((t,e)=>{const s=indexedDB.open(Ds,1);s.onupgradeneeded=()=>{s.result.objectStoreNames.contains(Me)||s.result.createObjectStore(Me,{keyPath:"id"})},s.onsuccess=()=>t(s.result),s.onerror=()=>e(s.error??new Error("IndexedDB unavailable"))})}async function we(t,e){const s=await Ps();try{return await new Promise((o,n)=>{const i=s.transaction(Me,t),r=e(i.objectStore(Me));i.oncomplete=()=>o(r.result),i.onerror=()=>n(i.error??new Error("Storage error")),i.onabort=()=>n(i.error??new Error("Storage aborted (quota?)"))})}finally{s.close()}}const Ze=t=>we("readwrite",e=>e.put(t)).then(()=>{}),Bs=t=>we("readonly",e=>e.get(t)),Is=t=>we("readwrite",e=>e.delete(t)).then(()=>{});async function Us(){return(await we("readonly",e=>e.getAll())??[]).map(({bytes:e,...s})=>({...s,size:e.byteLength})).sort((e,s)=>s.createdAt.localeCompare(e.createdAt))}async function Os(){try{return await navigator.storage?.persist?.()??!1}catch{return!1}}const O=t=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`,$={zoomOut:O('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M8 11h6"/>'),expand:O('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),collapse:O('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),draw:O('<path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16l-1 4z"/>'),erase:O('<path d="M7 21h10M5 15l7-7 6 6-5 5H9z"/><path d="M12 8l3-3 6 6-3 3"/>'),cut:O('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>'),heat:O('<path d="M12 22a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-3-2 2-3 4-3 7a6 6 0 0 0 6 6z"/>'),cool:O('<path d="M12 2v20M4.9 6l14.2 12M19.1 6L4.9 18M9 4l3 2 3-2M9 20l3-2 3 2"/>'),push:O('<path d="M5 12h14M13 6l6 6-6 6"/>'),play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l13-7.5z"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',step:O('<path d="M6 5v14l9-7zM18 5v14"/>'),reset:O('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),menu:O('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>')},Le=1e3/60,Je=8,zs=70,ye=[.25,.5,1,2,4],Hs=[u.FEED,u.CRYSTAL,u.MESH,u.REPLICATOR,u.WALL,u.HEATER],Ns={[u.FEED]:"radial-gradient(circle at 35% 30%, #d9b27a, #8a6438)",[u.CRYSTAL]:"linear-gradient(135deg, #e8fbff 0%, #6fdcff 45%, #2a6f9c 100%)",[u.MESH]:"linear-gradient(160deg, #f2eeff 0%, #a497d8 40%, #4b3f82 100%)",[u.REPLICATOR]:`radial-gradient(circle at 40% 40%, #fff 0 12%, rgb(${ft(2).map(t=>t|0).join(",")}) 30%, #12331f 100%)`,[u.WALL]:"linear-gradient(160deg, #5c6478, #2a3040)",[u.HEATER]:"radial-gradient(circle at 50% 50%, #fff3c0 0 10%, #ff9a30 35%, #ff2d55 100%)"},Vs=2500,qs=2,et="morph.renderer",tt="morph.quality";function st(t){try{return localStorage.getItem(t)}catch{return null}}function it(t,e){try{localStorage.setItem(t,e)}catch{}}const Gs=[{id:"draw",label:"Draw"},{id:"erase",label:"Erase"},{id:"cut",label:"Cut"},{id:"heat",label:"Heat"},{id:"cool",label:"Cool"},{id:"push",label:"Push"}],M=(t,e=document)=>e.querySelector(t),F=t=>{const e=document.createElement("template");return e.innerHTML=t.trim(),e.content.firstElementChild};class Ys{constructor(e){l(this,"engine");l(this,"renderer");l(this,"quality",new ss);l(this,"rendererPref","living");l(this,"rebuilds",0);l(this,"restoreTimer",0);l(this,"rendererNote","");l(this,"immersive",!1);l(this,"tool","draw");l(this,"mat",u.FEED);l(this,"brush",2);l(this,"playing",!0);l(this,"speedIdx",2);l(this,"strokeCount",0);l(this,"replay",null);l(this,"dirty",!1);l(this,"fps",0);l(this,"stepMs",0);l(this,"drawMs",0);l(this,"frameTimes",[]);l(this,"acc",0);l(this,"last",0);l(this,"pointers",new Map);l(this,"touches",new Map);l(this,"gesture",null);l(this,"gestureLock",!1);l(this,"pendingStroke",null);l(this,"root");l(this,"toastTimer",0);l(this,"frame",e=>{const s=this.last?Math.min(e-this.last,250):Le;this.last=e,this.frameTimes.push(s),this.frameTimes.length>240&&this.frameTimes.shift();const o=performance.now();if(this.replay)this.advanceReplay(Math.max(1,ye[this.speedIdx]*4));else if(this.playing){this.acc+=s*ye[this.speedIdx];let h=0;for(;this.acc>=Le&&h<Je;)this.engine.tick(),this.acc-=Le,h++;h===Je&&(this.acc=0),h>0&&(this.dirty=!0)}else this.engine.flush();const n=performance.now(),i=this.renderer.view.camera;i.update(s);const r=M("#zoom-reset");r.hidden===i.isZoomed&&(r.hidden=!i.isZoomed),this.quality.sample(s,e)&&this.syncMenu(),this.renderer.draw(this.replay?this.replay.world:this.engine.world,e,s);const a=performance.now();this.stepMs=this.stepMs*.9+(n-o)*.1,this.drawMs=this.drawMs*.9+(a-n)*.1,this.fps=this.fps*.95+1e3/Math.max(s,1)*.05,((this.engine.world.tick&15)===0||!this.playing)&&(M("#st-a").textContent=`tick ${this.engine.world.tick}`,M("#st-b").textContent=this.renderer.kind!=="classic"?`${this.fps.toFixed(0)} fps · ${this.quality.current.name}`:`${this.fps.toFixed(0)} fps`),requestAnimationFrame(this.frame)});e.innerHTML="",this.root=e,this.engine=new Ee(Ce[0].id,1);const s=new URLSearchParams(location.search),o=s.get("renderer");this.rendererPref=nt(o)??nt(st(et))??"living";const n=s.get("quality")??st(tt)??"auto";this.quality.setMode(n==="auto"||!/^[0-3]$/.test(n)?"auto":Number(n)),this.renderer=this.makeRenderer(this.rendererPref),this.buildUI(e),this.onResize(),window.addEventListener("resize",()=>this.onResize()),window.visualViewport?.addEventListener("resize",()=>this.onResize()),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&this.autosave()}),window.addEventListener("pagehide",()=>void this.autosave()),setInterval(()=>void this.autosave(),15e3)}makeRenderer(e){const s=F('<canvas id="world" aria-label="Simulation canvas"></canvas>'),o=document.getElementById("world");o?o.replaceWith(s):this.root.prepend(s);const{w:n,h:i}=this.engine.world;let r;if(this.rendererNote="",e==="living")try{const a=new _s(s,n,i,this.quality);a.onLost=()=>this.onLivingLost(a),a.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},r=a}catch(a){console.warn("v3 renderer unavailable, using Classic",a),this.rendererNote="Living graphics need WebGL 2; using Classic.";const h=F('<canvas id="world" aria-label="Simulation canvas"></canvas>');s.replaceWith(h),r=new Re(h,n,i)}else if(e==="enhanced")try{const a=new fs(s,n,i,this.quality);a.onLost=()=>{this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)},r=a}catch(a){console.warn("WebGL 2 renderer unavailable, using Classic",a),this.rendererNote="Enhanced graphics need WebGL 2; using Classic.";const h=F('<canvas id="world" aria-label="Simulation canvas"></canvas>');s.replaceWith(h),r=new Re(h,n,i)}else r=new Re(s,n,i);return this.renderer&&(r.view.camera.copyFrom(this.renderer.view.camera),r.heatView=this.renderer.heatView,this.renderer.dispose()),this.bindCanvas(r.canvas),r}onLivingLost(e){window.clearTimeout(this.restoreTimer),this.restoreTimer=window.setTimeout(()=>{this.renderer!==e||!e.lost||(this.rebuilds<qs?(this.rebuilds++,this.rendererNote="",this.switchRenderer("living",!1)):(this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)))},Vs)}switchRenderer(e,s=!0){this.rendererPref=e,s&&it(et,e),this.renderer=this.makeRenderer(e),this.onResize(),this.syncMenu()}setQuality(e){this.quality.setMode(e,performance.now()),it(tt,String(e)),this.syncMenu()}setImmersive(e){this.immersive=e,document.body.classList.toggle("immersive",e),this.onResize()}buildUI(e){e.append(F(`<div class="hud-top">
        <button class="pill" id="exp-btn" aria-haspopup="dialog"><span id="exp-name"></span><span class="caret">▼</span></button>
        <div class="stats" id="stats" aria-live="off"><div id="st-a">tick 0</div><div id="st-b">-- fps</div></div>
        <button class="icon-btn" id="zoom-reset" aria-label="Reset zoom" hidden>${$.zoomOut}</button>
        <button class="icon-btn" id="immersive-btn" aria-label="Immersive view">${$.expand}</button>
        <button class="icon-btn" id="menu-btn" aria-label="Menu">${$.menu}</button>
      </div>`),F(`<button class="icon-btn exit-immersive" id="exit-immersive" aria-label="Show controls">${$.collapse}</button>`),F('<div class="replay-banner" id="replay-banner">Replaying…</div>'),F('<div class="toast" id="toast" role="status"></div>'),F('<div id="safe-probe" aria-hidden="true"></div>'));const s=F('<div class="dock" id="dock"></div>'),o=F('<div class="row mats" id="mats" role="toolbar" aria-label="Material"></div>');for(const r of Hs)o.append(F(`<button class="chip" data-mat="${r}" aria-pressed="false"><span class="sw" style="background:${Ns[r]}"></span>${Ue[r]}</button>`));const n=F('<div class="row tools" id="tools" role="toolbar" aria-label="Tools"></div>');for(const r of Gs)n.append(F(`<button class="tool" data-tool="${r.id}" aria-pressed="false">${$[r.id]}<span>${r.label}</span></button>`));const i=F(`<div class="row transport">
      <button class="tbtn" id="reset-btn" aria-label="Reset experiment">${$.reset}</button>
      <button class="tbtn" id="step-btn" aria-label="Single step">${$.step}</button>
      <button class="tbtn primary" id="play-btn" aria-label="Pause"></button>
      <button class="tbtn" id="speed-btn" aria-label="Speed">1x</button>
      <button class="tbtn" id="brush-btn" aria-label="Brush size"><span class="brush-dot"></span></button>
    </div>`);s.append(o,n,i),e.append(s),e.append(F('<div class="scrim" id="scrim"></div>')),e.append(this.buildExperimentSheet(),this.buildMenuSheet()),M("#exp-btn").addEventListener("click",()=>this.openSheet("exp-sheet")),M("#menu-btn").addEventListener("click",()=>{this.refreshSlots(),this.syncMenu(),this.openSheet("menu-sheet")}),M("#scrim").addEventListener("click",()=>this.closeSheets()),M("#zoom-reset").addEventListener("click",()=>this.renderer.view.camera.reset()),M("#immersive-btn").addEventListener("click",()=>this.setImmersive(!0)),M("#exit-immersive").addEventListener("click",()=>this.setImmersive(!1)),o.addEventListener("click",r=>{const a=r.target.closest("[data-mat]");a&&(this.mat=Number(a.dataset.mat),this.tool="draw",this.syncControls())}),n.addEventListener("click",r=>{const a=r.target.closest("[data-tool]");a&&(this.tool=a.dataset.tool,this.syncControls())}),M("#play-btn").addEventListener("click",()=>{this.playing=!this.playing,this.syncControls()}),M("#step-btn").addEventListener("click",()=>{this.replay||(this.playing=!1,this.engine.tick(),this.dirty=!0,this.syncControls())}),M("#speed-btn").addEventListener("click",()=>{this.speedIdx=(this.speedIdx+1)%ye.length,this.syncControls()}),M("#brush-btn").addEventListener("click",()=>{this.brush=this.brush%4+1,this.syncControls()}),M("#reset-btn").addEventListener("click",()=>this.loadExperiment(this.engine.experimentId,this.engine.seed)),this.syncControls()}buildExperimentSheet(){const e=F('<div class="sheet" id="exp-sheet" role="dialog" aria-label="Experiments"><div class="grab"></div><h2>Experiments</h2><div class="cards" id="exp-cards"></div></div>'),s=M("#exp-cards",e);return Ce.forEach((o,n)=>{const i=F(`<button class="card" data-exp="${o.id}"><span class="t">${n+1}. ${o.name}</span><span class="d">${o.blurb}</span></button>`);i.addEventListener("click",()=>{this.loadExperiment(o.id,1),this.closeSheets()}),s.append(i)}),e}buildMenuSheet(){const e=F(`<div class="sheet" id="menu-sheet" role="dialog" aria-label="Menu"><div class="grab"></div>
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
        <button data-r="living">Living</button><button data-r="enhanced">v2</button><button data-r="classic">Classic</button>
      </div>
      <div class="seg" id="qual">
        <button data-q="auto">Auto</button>${re.map((s,o)=>`<button data-q="${o}">${s.name}</button>`).join("")}
      </div>
      <p class="muted small" id="gfx-note"></p>
      <div class="row-between"><span>Heat overlay</span><button class="switch" id="heat-view" role="switch" aria-checked="false" aria-label="Heat overlay"></button></div>
      <h3>Run</h3>
      <div class="btn-row"><button class="btn" id="reseed-btn">New random seed</button></div>
      <p class="muted" id="about"></p>
    </div>`);return M("#save-btn",e).addEventListener("click",()=>void this.saveSlot()),M("#replay-btn",e).addEventListener("click",()=>{this.closeSheets(),this.startReplay()}),M("#grav",e).addEventListener("click",s=>{const o=s.target.closest("[data-g]");if(!o)return;const[n,i]=(o.dataset.g??"0,1").split(",").map(Number);this.engine.queue({k:"param",key:"gx",value:n}),this.engine.queue({k:"param",key:"gy",value:i}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),M("#mut",e).addEventListener("change",s=>{this.engine.queue({k:"param",key:"mutation",value:Number(s.target.value)}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),M("#rend",e).addEventListener("click",s=>{const o=s.target.closest("[data-r]");o&&this.switchRenderer(o.dataset.r)}),M("#qual",e).addEventListener("click",s=>{const o=s.target.closest("[data-q]");o&&this.setQuality(o.dataset.q==="auto"?"auto":Number(o.dataset.q))}),M("#heat-view",e).addEventListener("click",()=>{this.renderer.heatView=!this.renderer.heatView,this.syncMenu()}),M("#reseed-btn",e).addEventListener("click",()=>{this.loadExperiment(this.engine.experimentId,Date.now()%1e6+2),this.closeSheets()}),e}openSheet(e){this.closeSheets(),M("#scrim").classList.add("open"),M("#"+e).classList.add("open")}closeSheets(){M("#scrim").classList.remove("open"),document.querySelectorAll(".sheet.open").forEach(e=>e.classList.remove("open"))}syncControls(){document.querySelectorAll("[data-tool]").forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.tool===this.tool))),document.querySelectorAll("[data-mat]").forEach(i=>i.setAttribute("aria-pressed",String(this.tool==="draw"&&Number(i.dataset.mat)===this.mat)));const e=M("#play-btn");e.innerHTML=this.playing?`${$.pause}<span>Pause</span>`:`${$.play}<span>Play</span>`,e.setAttribute("aria-label",this.playing?"Pause":"Play"),e.classList.toggle("paused",!this.playing),M("#speed-btn").textContent=`${ye[this.speedIdx]}x`;const s=M(".brush-dot"),o=4+this.brush*4;s.style.width=s.style.height=`${o}px`,M("#brush-btn").setAttribute("aria-label",`Brush size ${this.brush}`);const n=X(this.engine.experimentId);M("#exp-name").textContent=n.name,document.querySelectorAll("[data-exp]").forEach(i=>i.setAttribute("aria-current",String(i.dataset.exp===n.id)))}syncMenu(){const e=this.engine.world.params;document.querySelectorAll("#grav [data-g]").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.g===`${e.gx},${e.gy}`))),M("#mut").value=String(e.mutation),M("#mut-val").textContent=`(${(e.mutation/10).toFixed(1)}%)`,M("#heat-view").setAttribute("aria-checked",String(this.renderer.heatView));const s=this.renderer.kind,o=s!=="classic",n=s==="living"?"living":s==="gl"?"enhanced":"classic";document.querySelectorAll("#rend [data-r]").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.r===n))),document.querySelectorAll("#qual [data-q]").forEach(r=>{r.setAttribute("aria-pressed",String(r.dataset.q===String(this.quality.mode))),r.disabled=!o}),M("#gfx-note").textContent=this.rendererNote||(o?`${s==="living"?"Living matter engine":"WebGL 2"} · ${(s==="living"?Fe:re)[this.quality.level].name}${this.quality.mode==="auto"?" (auto)":""}`:"Canvas 2D (v1 look)");const i="serviceWorker"in navigator?navigator.serviceWorker.controller?"Available offline.":"Offline cache not active yet.":"Offline mode not supported here.";M("#about").textContent=`v3.0.0-rc.1 · seed ${this.engine.seed} · ${i}`}toast(e,s="",o=2600){const n=M("#toast");n.textContent=e,n.className=`toast show ${s}`,clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>n.classList.remove("show"),o)}loadExperiment(e,s){this.replay=null,M("#replay-banner").classList.remove("on"),this.engine.reset(e,s),this.renderer.snap?.(),this.acc=0,this.dirty=!0,this.syncControls(),this.toast(X(e).hint,"",3600)}currentSaveBytes(){const e=this.engine;return Vt(Ht(X(e.experimentId).name,e.experimentId,e.seed,e.world,e.base,e.log))}async autosave(){if(!(!this.dirty||this.replay)){this.dirty=!1;try{const e=await this.currentSaveBytes();await Ze({id:"autosave",name:"Autosave",createdAt:new Date().toISOString(),experimentId:this.engine.experimentId,tick:this.engine.world.tick,bytes:e})}catch(e){this.dirty=!0,console.warn("autosave failed",e)}}}async saveSlot(){try{const e=await this.currentSaveBytes(),s=`slot-${Date.now()}`,o=X(this.engine.experimentId);await Ze({id:s,name:o.name,createdAt:new Date().toISOString(),experimentId:o.id,tick:this.engine.world.tick,bytes:e}),Os(),this.toast(`Saved ${o.name} at tick ${this.engine.world.tick}`,"ok"),await this.refreshSlots()}catch(e){this.toast(`Save failed: ${e.message}`,"err",4e3)}}async loadSlot(e,s=!1){try{const o=await Bs(e);if(!o)throw new Error("Save not found");const n=await qt(o.bytes);return X(n.experimentId),this.engine=Ee.fromWorlds(n.experimentId,n.seed,n.current,n.base,n.log),this.renderer.snap?.(),this.replay=null,this.acc=0,this.syncControls(),s||(this.toast(`Loaded ${n.name} · tick ${n.current.tick}`,"ok"),this.closeSheets()),!0}catch(o){return s||this.toast(`Could not load: ${o.message}`,"err",4e3),!1}}async refreshSlots(){const e=M("#slots");let s=[];try{s=await Us()}catch{e.innerHTML='<p class="muted">Storage is unavailable in this browser mode.</p>';return}e.innerHTML=s.length?"":'<p class="muted">No saves yet.</p>';for(const o of s){const n=new Date(o.createdAt).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),i=F(`<div class="slot" data-slot="${o.id}"><div class="meta"><div class="n"></div><div class="s"></div></div>
        <button class="btn" data-act="load">Load</button>${o.id==="autosave"?"":'<button class="btn del" data-act="del" aria-label="Delete save">✕</button>'}</div>`);M(".n",i).textContent=o.name,M(".s",i).textContent=`${n} · tick ${o.tick} · ${(o.size/1024).toFixed(0)} KB`,i.addEventListener("click",async r=>{const a=r.target.closest("[data-act]");a&&(a.dataset.act==="load"?await this.loadSlot(o.id):(await Is(o.id),await this.refreshSlots()))}),e.append(i)}}startReplay(){this.engine.flush();const e=this.engine;if(e.world.tick===e.base.tick){this.toast("Nothing to replay yet.");return}const s=xe(e.base);for(lt(s,e.base),this.replay={world:s,log:e.log.slice(),li:0,target:e.world.tick,expectHash:e.hash()};this.replay.li<this.replay.log.length&&this.replay.log[this.replay.li].t<s.tick;)this.replay.li++;M("#replay-banner").classList.add("on")}advanceReplay(e){const s=this.replay;if(s){for(let o=0;o<e&&s.world.tick<s.target;o++){for(;s.li<s.log.length&&s.log[s.li].t===s.world.tick;)pe(s.world,s.log[s.li++]);De(s.world)}if(M("#replay-banner").textContent=`Replaying ${s.world.tick} / ${s.target}`,s.world.tick>=s.target){for(;s.li<s.log.length&&s.log[s.li].t===s.world.tick;)pe(s.world,s.log[s.li++]);const o=ve(s.world),n=o===s.expectHash;this.replay=null,M("#replay-banner").classList.remove("on"),window.__morphLastReplay={ok:n,got:o,expected:s.expectHash,tick:s.target},this.toast(n?`Replay matched exactly (hash ${o})`:`Replay mismatch: ${o} ≠ ${s.expectHash}`,n?"ok":"err",4200)}}}bindCanvas(e){const s=r=>{const a=e.getBoundingClientRect();return{x:r.clientX-a.left,y:r.clientY-a.top}},o=()=>{const r=[...this.touches.values()],a=r[0],h=r[1];return{cx:(a.x+h.x)/2,cy:(a.y+h.y)/2,d:Math.max(8,Math.hypot(a.x-h.x,a.y-h.y))}},n=r=>{const a=this.pendingStroke;!a||a.id!==r||(clearTimeout(a.timer),this.pendingStroke=null,!(this.replay||this.gestureLock)&&(this.strokeCount++,this.pointers.set(r,a.c),this.brushAt(a.c.x,a.c.y,0,0)))};e.addEventListener("pointerdown",r=>{if(r.preventDefault(),e.setPointerCapture(r.pointerId),this.touches.set(r.pointerId,s(r)),this.touches.size>=2){this.pendingStroke&&clearTimeout(this.pendingStroke.timer),this.pendingStroke=null,this.pointers.clear(),this.gestureLock=!0,this.renderer.setTouch(0,0,!1),this.gesture=o();return}if(this.replay||this.gestureLock)return;const a=s(r),h=this.renderer.view.toCell(a.x,a.y);if(!h)return;const d=this.renderer.view.toGrid(a.x,a.y);if(this.renderer.setTouch(d.x,d.y,!0),r.pointerType!=="touch"){this.strokeCount++,this.pointers.set(r.pointerId,h),this.brushAt(h.x,h.y,0,0);return}const c=r.pointerId;this.pendingStroke={id:c,c:h,timer:window.setTimeout(()=>n(c),zs)}}),e.addEventListener("pointermove",r=>{if(this.touches.has(r.pointerId)&&this.touches.set(r.pointerId,s(r)),this.gesture&&this.touches.size>=2){r.preventDefault();const p=o(),y=this.renderer.view.camera,b=this.renderer.view.toGrid(this.gesture.cx,this.gesture.cy);y.zoomAt(p.d/this.gesture.d,b.x,b.y,!0);const E=this.renderer.view.rect.scale;y.pan((p.cx-this.gesture.cx)/E,(p.cy-this.gesture.cy)/E,!0),this.gesture=p;return}if(this.pendingStroke?.id===r.pointerId){const p=s(r),y=this.renderer.view.toCell(p.x,p.y),b=this.pendingStroke.c;y&&(y.x!==b.x||y.y!==b.y)&&n(r.pointerId)}const a=this.pointers.get(r.pointerId);if(!a||this.replay)return;r.preventDefault();const h=s(r),d=this.renderer.view.toGrid(h.x,h.y);this.renderer.setTouch(d.x,d.y,!0);const c=this.renderer.view.toCell(h.x,h.y);if(!c)return;const f=c.x-a.x,m=c.y-a.y,v=Math.max(Math.abs(f),Math.abs(m));if(v===0)return;const x=Math.max(1,Math.floor(this.brush/2)),A=Math.ceil(v/x);for(let p=1;p<=A;p++)this.brushAt(Math.round(a.x+f*p/A),Math.round(a.y+m*p/A),f,m);this.pointers.set(r.pointerId,c)});const i=r=>{r.type==="pointerup"?n(r.pointerId):this.pendingStroke?.id===r.pointerId&&(clearTimeout(this.pendingStroke.timer),this.pendingStroke=null),this.pointers.delete(r.pointerId),this.touches.delete(r.pointerId),this.touches.size<2&&(this.gesture=null),this.touches.size===0&&(this.gestureLock=!1),this.pointers.size===0&&this.renderer.setTouch(0,0,!1)};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("wheel",r=>{r.preventDefault();const a=e.getBoundingClientRect(),h=this.renderer.view.toGrid(r.clientX-a.left,r.clientY-a.top);this.renderer.view.camera.zoomAt(Math.exp(-r.deltaY*.0015),h.x,h.y)},{passive:!1}),document.addEventListener("gesturestart",r=>r.preventDefault())}brushAt(e,s,o,n){if(this.tool==="push"&&o===0&&n===0)return;const i=this.mat===u.CRYSTAL?this.strokeCount&3:this.mat===u.REPLICATOR?2:0;this.engine.queue({k:"brush",tool:this.tool,mat:this.tool==="draw"?this.mat:void 0,gene:i,x:e,y:s,r:this.brush-1,dx:Math.sign(o),dy:Math.sign(n)}),this.dirty=!0}onResize(){const e=window.visualViewport,s=Math.round(e?.width??window.innerWidth),o=Math.round(e?.height??window.innerHeight),n=M(".hud-top").getBoundingClientRect().bottom-4,i=M("#dock").getBoundingClientRect(),r=Math.min(window.devicePixelRatio||1,3);if(this.immersive)this.renderer.resize(s,o,r,0,0);else if(i.top<o/2){const a=M("#safe-probe").getBoundingClientRect();this.renderer.resize(s,o,r,Math.max(0,n),a.height+4,Math.max(0,s-i.left+2),a.width)}else this.renderer.resize(s,o,r,Math.max(0,n),Math.max(0,o-i.top+2))}start(){const e=s=>s.addEventListener("scroll",()=>{(s.scrollTop||s.scrollLeft)&&s.scrollTo(0,0)},{passive:!0});e(document.documentElement),e(document.body),e(this.root),window.addEventListener("scroll",()=>{(window.scrollX||window.scrollY)&&window.scrollTo(0,0)},{passive:!0}),requestAnimationFrame(this.frame)}debug(){const e=this.engine.world,s=this.frameTimes.slice().sort((o,n)=>o-n);return{experiment:this.engine.experimentId,tick:e.tick,hash:this.engine.hash(),playing:this.playing,tool:this.tool,mat:this.mat,logLength:this.engine.log.length,counts:Object.fromEntries([1,2,3,4,5,6].map(o=>[Ue[o],Ut(e,o)])),fps:this.fps,stepMs:this.stepMs,drawMs:this.drawMs,frameP50:s[Math.floor(s.length*.5)]??0,frameP95:s[Math.floor(s.length*.95)]??0,rect:this.renderer.view.rect,zoom:this.renderer.view.camera.zoom,render:this.renderer.stats(),replaying:!!this.replay,swControlled:!!navigator.serviceWorker?.controller}}}async function Ws(){const t=new Ys(document.getElementById("app"));window.__morph=t,await t.loadSlot("autosave",!0)?t.toast(`Resumed ${X(t.engine.experimentId).name} at tick ${t.engine.world.tick}`):t.toast(X(t.engine.experimentId).hint,"",3600),t.start();try{sessionStorage.removeItem("morph.v3.bridge")}catch{}"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(s=>console.warn("SW registration failed",s))}Ws();window.__morphReplayLog=ht;window.__morphHash=ve;function nt(t){return t==="living"||t==="v3"?"living":t==="enhanced"||t==="gl"||t==="v2"?"enhanced":t==="classic"?"classic":null}
